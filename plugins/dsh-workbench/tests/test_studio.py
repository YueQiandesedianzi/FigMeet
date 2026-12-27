"""Regression checks using only in-memory, synthetic materials."""
from io import BytesIO
from pathlib import Path
import sys
import unittest
from zipfile import ZipFile

from docx import Document
from PIL import Image
from pptx import Presentation

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from materials import read_word
from sharing import office, preflight, share
from studio import compose
from studio_materials import image_for, inventory, read_slides, safe_svg


def saved(doc):
    stream = BytesIO()
    doc.save(stream)
    return stream.getvalue()


def image():
    stream = BytesIO()
    Image.new("RGB", (160, 100), "teal").save(stream, "PNG")
    return stream.getvalue()


def material(data=b"ID,Load\nA,1\nB,2\n"):
    pictures = {"file": "fig", "anchor": "image", "kind": "image"}
    unit = {"file": "measure", "anchor": inventory("csv", data)[0]["id"], "range": [1, 3, 1, 2]}
    inputs = {"fig": ("png", image(), "example.png"), "measure": ("csv", data, "measure.csv")}
    return pictures, unit, inputs


def package():
    _, unit, inputs = material()
    items = [dict(unit, mode="column", unit="MPa"), dict(unit, mode="table")]
    return compose({"pages": [{"title": "Fixture", "objects": items}]}, inputs)


class LocalPages(unittest.TestCase):
    def test_word_table_and_picture_are_independently_selectable(self):
        doc = Document()
        doc.add_picture(BytesIO(image()))
        doc.add_paragraph("Figure 1", style="Caption")
        table = doc.add_table(rows=2, cols=2)
        for i, row in enumerate([("id", "value"), ("A", "1")]):
            for j, text in enumerate(row):
                table.cell(i, j).text = text
        raw = saved(doc)
        anchors = read_word(raw)
        picture = next(a for a in anchors if a["kind"] == "image")
        self.assertEqual(picture["caption"], "Figure 1")
        with Image.open(BytesIO(image_for("docx", raw, picture["id"]))) as img:
            self.assertEqual(img.size, (160, 100))
        self.assertEqual(next(a for a in anchors if "rows" in a)["rows"], [["id", "value"], ["A", "1"]])

    def test_one_to_four_images_reopen_at_expected_positions(self):
        pic, _, inputs = material()
        pages = [dict(title=f"Case {n}", objects=[pic] * n) for n in range(1, 5)]
        result = compose({"pages": pages}, inputs)
        self.assertEqual([s["images"] for s in preflight(result)["pages"]], [1, 2, 3, 4])
        for i, page in enumerate(read_slides(result)):
            boxes = [obj["box"] for obj in page["objects"] if obj["kind"] == "image"]
            self.assertEqual(len(set(map(tuple, boxes))), i + 1)
            for x, y, w, h in boxes:
                self.assertTrue(0 <= x < x+w <= 1 and 0 <= y < y+h <= 1)

    def test_replace_chart_preserves_frame_and_adjacent_table_without_stale_workbook(self):
        old = package()
        info = read_slides(old)[0]
        chart = next(o for o in info["objects"] if o["kind"] == "chart")
        table = next(o for o in info["objects"] if o["kind"] == "table")
        pic, _, files = material()
        files["before"] = ("pptx", old, "before.pptx")
        page = {"old": {"file": "before", "slide": 1}, "replacements": {str(chart["shape"]): pic}}
        revised = compose({"pages": [page]}, files)
        updated = read_slides(revised)[0]["objects"]
        self.assertEqual(next(o for o in updated if o["kind"] == "image")["box"], chart["box"])
        self.assertEqual(next(o for o in updated if o["kind"] == "table"), table)
        self.assertEqual(preflight(revised)["embedded"], 0)
        self.assertEqual(preflight(old)["embedded"], 1)
        page["layoutOnly"] = True
        layout = compose({"pages": [page]}, files)
        self.assertEqual([o["kind"] for o in read_slides(layout)[0]["objects"]], ["image"])
        self.assertEqual(preflight(layout)["embedded"], 0)

    def test_reject_external_vectors_and_formula_labels(self):
        self.assertIn(b"<rect", safe_svg(b'<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>'))
        for tag in (b'<script/>', b'<use href="https://example.invalid"/>', b'<g onload="x"/>'):
            with self.assertRaises(ValueError):
                safe_svg(b'<svg xmlns="http://www.w3.org/2000/svg">' + tag + b'</svg>')
        _, unit, files = material(b"label,MPa\n=1+1,1\nB,2")
        with self.assertRaises(ValueError):
            compose({"pages": [dict(title="Data", objects=[dict(unit, mode="line")])]}, files)

    def test_hidden_slide_cannot_be_copied(self):
        doc = Presentation(BytesIO(package()))
        doc.slides[0]._element.set("show", "0")
        data = saved(doc)
        self.assertFalse(preflight(data)["canShare"])
        with self.assertRaises(ValueError):
            share(data)

    @unittest.skipUnless(office(), "requires a local LibreOffice installation")
    def test_share_copy_rebuilt_from_pixels_only(self):
        original = package()
        result = share(original)
        summary = preflight(result)
        self.assertEqual([p["images"] for p in summary["pages"]], [1])
        self.assertEqual((summary["embedded"], summary["notes"], summary["external"]), (0, 0, 0))
        with ZipFile(BytesIO(result)) as archive:
            self.assertFalse(any(name.startswith(("ppt/embeddings/", "ppt/notesSlides/", "ppt/charts/"))
                                 for name in archive.namelist()))
        self.assertEqual(preflight(original)["embedded"], 1)
