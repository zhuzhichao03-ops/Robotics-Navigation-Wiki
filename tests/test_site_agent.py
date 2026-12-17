import unittest
from scripts.site_agent import replace, target


class SiteAgentTests(unittest.TestCase):
    def test_paths(self):
        self.assertTrue(target("src/main.js").is_file())
        for name in ["src/db.json", "src/../scripts/build.js", ".env",
                     ".github/workflows/pages.yml", "scripts/research.py", "src/missing.js"]:
            with self.assertRaises(ValueError):
                target(name)

    def test_edit(self):
        self.assertEqual(replace("aab", dict(old="b", new="c")), "aac")
        for old, new in [("a","d"), ("b"," "), ("b","b"), ("z","x"), ("b","x"*6001)]:
            with self.assertRaises(ValueError):
                replace("aab", dict(old=old, new=new))
