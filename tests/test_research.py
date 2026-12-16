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
