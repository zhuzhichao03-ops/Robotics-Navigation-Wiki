import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from scripts import demos, enrich


class Imports(unittest.TestCase):
    def test_video_sources(self):
        v=demos.Videos("https://example.github.io/task/")
        v.feed('<video><source src="clip.mp4"></video><iframe src="https://www.youtube.com/embed/abcdef12345"></iframe><a href="javascript:alert(1)"></a>')
        self.assertEqual(v.urls,["https://example.github.io/task/clip.mp4","https://www.youtube.com/watch?v=abcdef12345"])

    def test_numbered_review(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(enrich,"OUT",Path(folder)), \
                patch.object(enrich,"material",return_value=("We use only RGB navigation images.","摘要")), \
                patch.dict(os.environ,GITHUB_RUN_ID="123"), patch.object(enrich.time,"sleep"), \
                patch.object(enrich,"call",side_effect=[KeyError("bad"),{"input":["仅输入彩色图像",1],"output":["无依据的输出",2]},{"accept":["input","output"]}]):
            note=enrich.enrich(0,dict(id="A",source="test",provider="minimax"))
            self.assertEqual(note["fields"],{"input":["仅输入彩色图像","We use only RGB navigation images."]})
            self.assertNotEqual(note["reader"],note["reviewer"])
