import unittest
from scripts import research as r


class Research(unittest.TestCase):
    def test_atom(self):
        row = r.arxiv(b'<feed xmlns="http://www.w3.org/2005/Atom"><entry><id>http://arxiv.org/abs/2401.12345v3</id><title>Visual Navigation</title></entry></feed>')[0]
        self.assertEqual(row["source"], "https://arxiv.org/abs/2401.12345")
        self.assertEqual(r.select([row],[{"source":"https://arxiv.org/pdf/2401.12345v1.pdf"}]),[])

    def test_rss(self):
        rows = r.arxiv(b'<rss><channel><item><link>https://arxiv.org/abs/2401.12345</link><title>Vision-Language Navigation</title></item></channel></rss>')
        self.assertEqual(len(r.select(rows+rows,[])),1)
        self.assertEqual(r.select(rows,[{"title":"Vision language NAVIGATION"}]),[])

    def test_topics(self):
        self.assertFalse(r.classify("random VLNA"))
        self.assertTrue(r.classify("Semantic cost-map for legged navigation"))

    def test_week(self):
        old = [(None,dict(mode="daily",date=str(r.TODAY-r.dt.timedelta(days=i)),rows=[i])) for i in [0,6,7]]
        self.assertEqual(r.weekly(old),[0,6])

    def test_untrusted(self):
        self.assertNotIn("@",r.clean("@everyone [link](bad)"))

    def test_evidence_gate(self):
        from unittest.mock import patch
        import tempfile
        x = dict(source="https://arxiv.org/abs/2401.12345",abstract="uses a visual navigation policy")
        with tempfile.TemporaryDirectory() as tmp, patch.object(r,"OUT",r.Path(tmp)), patch.object(r,"paper_text",return_value=None), patch.object(r,"model") as model, patch.object(r,"STATUS",[]):
            model.return_value = '{"input":{"summary":"x","evidence":"not in the source"}}'
            with self.assertRaises(ValueError):
                r.draft(x)
            model.side_effect = ['{"method":{"summary":"x","evidence":"visual navigation policy"}}',"review"]
            r.draft(x)
            result = r.json.loads((r.OUT/"2401.12345.json").read_text(encoding="utf8"))
            self.assertEqual(result["status"], "unverified")
            self.assertEqual(result["scope"], "仅摘要")
            self.assertEqual(result["review"], "review")

    def test_numeric_evidence(self):
        from unittest.mock import patch
        import tempfile
        x = dict(source="https://arxiv.org/abs/2401.12345",abstract="We propose a visual navigation policy.")
        with tempfile.TemporaryDirectory() as tmp, patch.object(r,"OUT",r.Path(tmp)), patch.object(r,"paper_text",return_value=None), patch.object(r,"model") as model, patch.object(r,"STATUS",[]):
            model.side_effect = ['{"method":{"summary":"方法","evidence":1},"input":{"summary":"无依据","evidence":0}}',"review"]
            r.draft(x)
            fields = r.json.loads((r.OUT/"2401.12345.json").read_text(encoding="utf8"))["fields"]
            self.assertEqual(list(fields),["method"])
            self.assertEqual(fields["method"]["position"],0)

    def test_digest(self):
        from unittest.mock import patch
        row=dict(title="Navigation",source="https://arxiv.org/abs/2401.10001",kind="arXiv",topics=["VLN"])
        with patch.object(r.ROUTER,"enabled",True),patch.object(r,"STATUS",[]),patch.object(r,"model",return_value='{"0":{"gist":"导航速读","method":"不可推断","focus":"对读问题"}}'):
            r.enrich([row])
        self.assertEqual(row["brief"]["basis"],"仅据标题")
        self.assertNotIn("method",row["brief"])
        self.assertIn("导航速读"," ".join(r.overview([row],True)))
        self.assertIn("对读问题"," ".join(r.overview([row],False)))
