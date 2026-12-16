import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from scripts.archive_daily import archive


class Archive(unittest.TestCase):
    def test_public_snapshot(self):
        with TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder/"report.md").write_text("### 任务记录\n- read ✓\n<!-- private -->",encoding="utf8")
            row = dict(title="Paper",kind="arXiv",topics=[],source="https://arxiv.org/abs/2612.11111",abstract="private")
            (folder/"candidates.json").write_text(json.dumps([row]))
            snap = archive(folder,"2026-12-16","1")
            self.assertNotIn("private",json.dumps(snap))
            self.assertNotIn("ai",snap["items"][0])
            row["source"]="javascript:bad"
            (folder/"candidates.json").write_text(json.dumps([row]))
            with self.assertRaises(ValueError):
                archive(folder,"2026-12-17","2")
