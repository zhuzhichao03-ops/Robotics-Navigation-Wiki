import unittest
from unittest.mock import patch
from scripts import steward as s, model_client as m, site_agent as agent


class StewardTests(unittest.TestCase):
    def setUp(self):
        self.x = dict(id="Test", title="Visual navigation", source="https://arxiv.org/abs/2410.12345",
                      input="rgb", route="R", tags={"map":["SLAM"]})
        self.db = dict(routes={"R":["SLAM"]}, annotations={"Test":{"fields":{"output":1}}},
                       supplements={"Test":[{"fields":{"training":1}}]},edges=[])

    def test_queue(self):
        queue = s.plan(self.db,[self.x],set())
        self.assertEqual(queue[0]["id"],"Test")
        self.assertTrue({"input","output","training"}.isdisjoint(queue[0]["missing"]))
        self.assertFalse(s.plan(self.db,[self.x],{"Test"}))

    def test_edges(self):
        self.assertIn("→ SLAM",s.audit(self.db,[self.x]))
        self.db["edges"]=[dict(source="SLAM",target="Test")]
        self.assertNotIn("→ SLAM",s.audit(self.db,[self.x]))

    def test_multifile(self):
        self.assertEqual(len(agent.targets("src/main.js, src/style.css")),2)
        for invalid in ("src/main.js,src/main.js","src/main.js,.env","src/main.js,"):
            with self.assertRaises(ValueError):
                agent.targets(invalid)

    @patch.object(m.time,"sleep")
    @patch.object(m,"chat",side_effect=[TimeoutError(),("ok",{})])
    def test_retry(self,chat,sleep):
        router=m.Router({"USE_MODELS":"true","DEEPSEEK_API_KEY":"test"})
        self.assertEqual(router.run("read","","",False,lambda:"bad",[]),"ok")
        self.assertEqual(router.calls,2)

    @patch.object(s.reader.time,"sleep")
    @patch.object(s.reader,"call",side_effect=[{},{"accept":["input"]}])
    def test_review_retry(self,call,sleep):
        self.assertEqual(s.reader.invoke("qwen","",""),{"accept":["input"]})

    def test_comparison(self):
        x=dict(self.x,topics=["R"],ai={"fields":{"input":{"summary":"图像"}}})
        old=[({},dict(mode="daily",date=str(s.DAY-s.r.dt.timedelta(days=7)),rows=[x,x]))]
        lines=s.r.comparison([x],old)
        self.assertIn("上期 1 / 本期 1","".join(lines))
        self.assertIn("图像","".join(lines))
