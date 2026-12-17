import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from scripts import tasks as t


def event(**opts):
    task = dict(agent=t.READER,provider="qwen",task="核查输入",scope=["A"])
    task.update(opts)
    return dict(action="opened",repository={"owner":{"login":"owner"}},sender={"login":"owner"},
                issue=dict(user={"login":"owner"},title="[Wiki task] test",body="```json\n"+json.dumps(task)+"\n```"))


class Tasks(unittest.TestCase):
    def test_owner(self):
        self.assertEqual(t.parse(event())["provider"],"qwen")
        ev=event()
        ev["sender"]["login"]="other"
        with self.assertRaises(ValueError):
            t.parse(ev)
        for args in [dict(provider="custom"),dict(agent="shell"),dict(task=" "),dict(command="echo")]:
            with self.assertRaises(ValueError):
                t.parse(event(**args))

    def test_scope(self):
        db=dict(routes={"R":[]},items=[dict(type="Paper",route="R",id=str(i)) for i in range(6)])
        self.assertEqual(len(t.select(db,"route:R",t.READER)),6)
        for scope in (["1","1"],["missing"],"all","route:R",[]):
            with self.assertRaises(ValueError):
                t.select(db,scope,t.REVIEW)

    def test_reader(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(t.enrich,"OUT",Path(tmp)), \
                patch.object(t.enrich,"material",return_value=("We use a video camera for navigation","摘要")), \
                patch.object(t.enrich,"call",side_effect=[{"input":["输入是视频画面","We use a video camera"]},{"accept":["input"]}]) as model, \
                patch.dict(os.environ,GITHUB_RUN_ID="1234"):
            note=t.enrich.enrich(0,dict(id="A",source="test",provider="qwen",instruction="核查输入",missing=["input"]))
            self.assertEqual([c.args[0] for c in model.call_args_list],["qwen","minimax"])
            self.assertIn("核查输入",model.call_args_list[0].args[1])
            self.assertEqual(note["reader"],t.SERVICES["qwen"][2])

    def test_report(self):
        db=dict(items=[dict(type="Paper",id="A",title="test",source="source")],edges=[],routes={})
        with tempfile.TemporaryDirectory() as tmp,patch.object(t,"OUT",Path(tmp)),patch.object(t,"load",return_value=db), \
                patch.object(t,"chat",return_value=("报告",{})) as model,patch.dict(os.environ,DASHSCOPE_API_KEY="test",RESEARCH_MODELS="on"):
            self.assertEqual(t.run(t.parse(event(agent="research-analyst"))),"report")
            self.assertEqual(model.call_args.args[0],"qwen")
            self.assertIn("报告",(Path(tmp)/"report.md").read_text(encoding="utf8"))

    def test_partial_review(self):
        rows=[dict(id=k,source="test") for k in ["A","B"]]
        with tempfile.TemporaryDirectory() as tmp, patch.object(t,"OUT",Path(tmp)), \
                patch.object(t.enrich,"material",return_value=("source","摘要")), \
                patch.dict(os.environ,DASHSCOPE_API_KEY="test"), patch.object(t.time,"sleep"), \
                patch.object(t,"chat",side_effect=[t.Incomplete("output limit"),t.Incomplete("empty response"),("完成",{})]):
            self.assertEqual(t.review(rows,dict(annotations={},supplements={}),[],"qwen",""),"partial")
            report=(Path(tmp)/"report.md").read_text(encoding="utf8")
            self.assertIn("1/2",report)
            self.assertIn("empty response",report)
