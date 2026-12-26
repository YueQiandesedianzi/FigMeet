"""Convert only the offline gallery's sample bundles into editable group drafts."""
import argparse
from io import BytesIO
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from zipfile import ZipFile, BadZipFile

from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import generate_ppt as core

LABEL = "模拟示例"
COLORS = {"#255B96", "#24272D", "#047E7B", "#324C91", "#263F68", "#253F49"}
PAGE_LIMIT = 30
BYTES_LIMIT = 26 * 1024 * 1024


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read_sample(path, temp):
    """Read an exact member list in memory. No filesystem paths from a ZIP are extracted."""
    spec = json.loads((HERE / "catalog.json").read_text(encoding="utf8"))
    with ZipFile(path) as z:
        names = z.namelist()
        require(2 <= len(names) <= len(spec) + 1 and len(names) == len(set(names)),
                "样例包内的文件数量或名称无效")
        require("brief.yaml" in names and z.getinfo("brief.yaml").file_size < 200_000,
                "缺少有效的样例提纲")
        brief = json.loads(z.read("brief.yaml"))
        require(set(brief) == {"meta", "sections"} and brief["meta"] ==
                {"title": "组会样页 · 模拟示例", "sample_format": "synthetic-v1"},
                "仅接受样页库导出的模拟示例")
        expected = {"brief.yaml"}
        rows = brief["sections"]
        require(isinstance(rows, list) and len(rows) + 1 == len(names), "请删除多余附件")
        for row in rows:
            key = row.get("sample_id")
            require(key in spec, "未知样页编号")
            title, takeaway, count = spec[key]
            file = f"figures/{key}-sim.png"
            valid_note = [takeaway] if takeaway else []
            require(row.get("takeaways") in ([], valid_note)
                    and row.get("sample_accent") in COLORS and row == {
                        "sample_id": key, "sample_panels": count, "heading": title,
                        "takeaways": row.get("takeaways"), "type": "figure", "image": file,
                        "sample_accent": row.get("sample_accent"),
                        "caption": LABEL, "sample_label": LABEL}, "样页内容与公开目录不一致")
            expected.add(file)
        require(expected == set(names), "文件与目录不一致")
        (temp / "figures").mkdir()
        for file in sorted(expected - {"brief.yaml"}):
            require(z.getinfo(file).file_size <= 11_000_000, "图像文件过大")
            with Image.open(BytesIO(z.read(file)), formats=["PNG"]) as im:
                require(im.size == (2560, 1040) and not im.is_animated, "配图需使用原始样例尺寸")
                # Encode only rendered pixels, excluding ancillary metadata and trailing data.
                rgb = im.convert("RGB")
                rgb.info.clear()
                rgb.save(temp / file, format="PNG", compress_level=3)
    core.validate(brief, str(temp))
    return rows


def field(slide, th, name, value, rect, size, color, align, bold=True):
    text = core.add_text(slide, *(v / 96 for v in rect), anchor=core.MSO_ANCHOR.MIDDLE)
    slide.shapes[-1].name = name
    text.word_wrap = False
    p = text.paragraphs[0]
    p.alignment = align
    core.set_run(p.add_run(), value, th, size=size, bold=bold,
                 color=core.RGBColor.from_string(color.lstrip("#")))


def draw_sample(slide, sec, th, base_dir):
    """Use one composite body so the workbench can preview all panels in one picture."""
    image = Path(base_dir) / sec["image"]
    picture = slide.shapes.add_picture(str(image), 0, core.Inches(100 / 96),
                                       core.Inches(1280 / 96), core.Inches(520 / 96))
    picture.name = "模拟配图 " + sec["sample_id"]
    field(slide, th, "章节标题", sec["heading"], (58, 21, 958, 75), 32, "#141D28", core.PP_ALIGN.LEFT)
    notes = sec["takeaways"]
    if notes:
        field(slide, th, "主题", LABEL, (1024, 30, 198, 54), 15, "#576575", core.PP_ALIGN.RIGHT, False)
        field(slide, th, "已确认要点", notes[0], (50, 627, 1180, 66),
              min(20, 770 / len(notes[0])), sec["sample_accent"], core.PP_ALIGN.CENTER)
    else:
        field(slide, th, "主题", sec["sample_id"], (1004, 30, 91, 54), 15, "#576575", core.PP_ALIGN.RIGHT, False)
        field(slide, th, "已确认要点", LABEL, (1102, 30, 120, 54), 15, "#576575", core.PP_ALIGN.RIGHT, False)
    slide.notes_slide.notes_text_frame.text = "资料出处\n模拟示例 · " + sec["sample_id"]


def draft(rows, temp):
    """Register the figure handler only for this one CLI process."""
    th = core.Theme(core.load_yaml(str(ROOT / "templates" / "lab.yaml")))
    th.W, th.H = 1280 / 96, 720 / 96
    th.fonts.update(cjk="Microsoft YaHei", latin="Arial")
    before = core.DISPATCH["figure"]
    try:
        core.DISPATCH["figure"] = draw_sample
        presentation = core.build({"sections": rows}, th, SimpleNamespace(slide=None), str(temp))
    finally:
        core.DISPATCH["figure"] = before
    raw = BytesIO()
    presentation.save(raw)
    if raw.tell() > BYTES_LIMIT:
        require(len(rows) > 1, "单页超出工作台大小限制")
        half = len(rows) // 2
        yield from draft(rows[:half], temp)
        yield from draft(rows[half:], temp)
    else:
        yield raw.getvalue()


def render(path, out):
    with TemporaryDirectory() as folder:
        temp = Path(folder)
        rows = read_sample(path, temp)
        files = []
        for first in range(0, len(rows), PAGE_LIMIT):
            for raw in draft(rows[first:first + PAGE_LIMIT], temp):
                files.append(raw)
        out.mkdir(exist_ok=True, parents=True)
        titles = [out / f"synthetic-{i+1:02}.pptx" for i in range(len(files))]
        require(not any(t.exists() for t in titles), "输出文件已存在，请另选空目录")
        for t, raw in zip(titles, files):
            with t.open("xb") as f:
                f.write(raw)
        return titles


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="从组会样页库的 ZIP 生成模拟初稿")
    parser.add_argument("samples", type=Path)
    parser.add_argument("--out", type=Path, default=ROOT / "out" / "synthetic")
    args = parser.parse_args()
    try:
        for name in render(args.samples, args.out):
            print(name)
    except (OSError, ValueError, BadZipFile, TypeError, KeyError, AttributeError, RuntimeError) as exc:
        parser.error(str(exc))
