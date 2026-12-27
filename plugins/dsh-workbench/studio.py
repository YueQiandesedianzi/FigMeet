"""Compose a local page set, retaining selected original slides and native data objects."""
import base64
from io import BytesIO
import json
import math
import sys

from lxml import etree
from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION
from pptx.enum.shapes import MSO_SHAPE_TYPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.opc.package import Part
from pptx.oxml.ns import qn
from pptx.util import Pt

from studio_materials import b64, check_zip, image_for, png, read_grid, read_slides
from materials import read_word

ASVG = "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
COLORS = ["315D92", "CB512C", "008078", "865694", "B58C24", "263C52"]


def decode(s):
    return base64.b64decode(s, validate=True)


def box(deck, coords):
    return [round(d*n) for d, n in zip((deck.slide_width, deck.slide_height)*2, coords)]


def textbox(slide, rect, text, size, name, color="172638", bold=True):
    shape = slide.shapes.add_textbox(*rect)
    shape.name = name
    f = shape.text_frame
    f.word_wrap = True
    f.margin_top = f.margin_bottom = f.margin_left = f.margin_right = 0
    f.vertical_anchor = MSO_ANCHOR.MIDDLE
    f.text = text
    for para in f.paragraphs:
        para.font.name = "Microsoft YaHei"
        para.font.size = Pt(size)
        para.font.color.rgb = RGBColor.from_string(color)
        para.font.bold = bold
    return shape


def cells(rows, bounds):
    if bounds is None:
        return rows
    start, end, left, right = bounds
    if not (1 <= start < end <= len(rows) and 1 <= left < right <= max(map(len, rows))):
        raise ValueError("选区至少要有一行表头、一行数据和两列。")
    return [(row + [""] * right)[left-1:right] for row in rows[start-1:end]]


def as_chart(slide, rect, rows, mode, unit):
    if not 2 <= len(rows) <= 5000 or not 2 <= len(rows[0]) <= 7:
        raise ValueError("图表需要首列标签和 1 至 6 列数值。")
    # Embedded spreadsheets must never turn a label into a live formula or a link.
    labels = rows[0][1:] + [row[0] for row in rows[1:]]
    if any(label.strip().lower().startswith(("=", "{=", "http://", "https://", "ftp://",
                                             "mailto:", "internal:", "external:")) for label in labels):
        raise ValueError("图表标签含公式或链接，请改为普通文字。")
    data = CategoryChartData()
    data.categories = [r[0] for r in rows[1:]]
    for i, name in enumerate(rows[0][1:], 1):
        try:
            values = [float(row[i]) for row in rows[1:]]
            if not all(math.isfinite(n) for n in values):
                raise ValueError()
        except (IndexError, ValueError):
            raise ValueError("数据中有空白或非数值单元格，请检查所选区域及单位。") from None
        data.add_series(name, values)
    chart_type = XL_CHART_TYPE.LINE if mode == "line" else XL_CHART_TYPE.COLUMN_CLUSTERED
    frame = slide.shapes.add_chart(chart_type, *rect, data)
    chart = frame.chart
    chart.has_legend = len(rows[0]) > 2
    if chart.has_legend:
        chart.legend.position = XL_LEGEND_POSITION.BOTTOM
        chart.legend.include_in_layout = False
    chart.font.size = Pt(12)
    for series, color in zip(chart.series, COLORS):
        series.format.fill.solid()
        series.format.fill.fore_color.rgb = RGBColor.from_string(color)
        series.format.line.color.rgb = RGBColor.from_string(color)
        series.format.line.width = Pt(2)
    for axis, label in [(chart.category_axis, rows[0][0]), (chart.value_axis, unit or
                         (rows[0][1] if len(rows[0]) == 2 else ""))]:
        if label:
            axis.has_title = True
            axis.axis_title.text_frame.text = label
    return frame


def as_table(slide, rect, rows):
    w = max(map(len, rows))
    if len(rows) > 15 or w > 9:
        raise ValueError("单表最多展示 15 行、9 列，请缩小选区或改用图表。")
    frame = slide.shapes.add_table(len(rows), w, *rect)
    for i, row in enumerate(rows):
        for j, value in enumerate(row):
            cell = frame.table.cell(i, j)
            cell.text = value
            cell.fill.solid()
            cell.fill.fore_color.rgb = RGBColor.from_string("E8F1F0" if not i else "FFFFFF")
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            for p in cell.text_frame.paragraphs:
                p.font.bold = not i
                p.font.name = "Microsoft YaHei"
                p.font.size = Pt(max(10, min(17, rect[3]/len(rows)/19050, rect[2]/w/80000)))
                p.font.color.rgb = RGBColor.from_string("183642")
                p.alignment = PP_ALIGN.CENTER
    return frame


def render_object(slide, rect, spec, files, exact=False):
    ext, data, name = files[spec["file"]]
    key = spec["anchor"]
    mode = spec.get("mode")
    if mode in ("column", "line", "table"):
        if ext in ("xlsx", "csv"):
            items = read_grid(ext, data)
        elif ext == "docx":
            items = read_word(data)
        elif ext == "pptx":
            items = [obj for page in read_slides(data) for obj in page["objects"]]
        else:
            raise ValueError("无法定位表格来源。")
        rows = cells(next(a for a in items if a and a["id"] == key)["rows"], spec.get("range"))
        if mode == "table":
            return as_table(slide, rect, rows)
        return as_chart(slide, rect, rows, mode, spec.get("unit", ""))
    raw = image_for(ext, data, key, crop=spec.get("crop"))
    vector = ext == "svg"
    picture = png(decode(spec["raster"])) if vector else raw
    x, y, w, h = rect
    if not exact:
        from PIL import Image
        with Image.open(BytesIO(picture)) as im:
            scale = min(w/im.width, h/im.height)
            a, b = round(im.width*scale), round(im.height*scale)
            x, y, w, h = x+(w-a)//2, y+(h-b)//2, a, b
    shape = slide.shapes.add_picture(BytesIO(picture), x, y, w, h)
    if vector:
        # Office renders the native sanitized vector. Other readers use the PNG fallback.
        package = slide.part.package
        part = Part(package.next_partname("/ppt/media/vector%d.svg"), "image/svg+xml", package, raw)
        rel = slide.part.relate_to(part, RT.IMAGE)
        fill = shape._element.blipFill.blip
        ext_list = etree.SubElement(fill, qn("a:extLst"))
        node = etree.SubElement(ext_list, qn("a:ext"), uri="{96DAC541-7B7A-43D3-8B79-37D633B846F1}")
        etree.SubElement(node, f"{{{ASVG}}}svgBlip", {qn("r:embed"): rel}, nsmap={"asvg": ASVG})
    shape.name = "实验原图"
    return shape


def grid(n):
    if n == 1:
        return [(.055, .20, .89, .59)]
    if n == 2:
        return [(.04 + i*.47, .22, .45, .55) for i in range(2)]
    if n == 3:
        return [(.04, .19, .51, .62), (.57, .19, .39, .30), (.57, .51, .39, .30)]
    if n == 4:
        return [(.04 + i%2*.47, .19 + i//2*.32, .45, .30) for i in range(4)]
    raise ValueError("每页可放 1 至 4 个对象。")


def add_page(deck, item, files, index):
    title, statement = item["title"].strip(), item.get("text", "").strip()
    if not title or len(title) > 36 or len(statement) > 130:
        raise ValueError(f"第 {index} 页请使用 1 至 36 字标题和不超过 130 字的结论。")
    layout = min(deck.slide_layouts, key=lambda l: len(l.placeholders))
    slide = deck.slides.add_slide(layout)
    for ph in list(slide.placeholders):
        ph._element.getparent().remove(ph._element)
    slide._element.set("showMasterSp", "0")
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = RGBColor.from_string("FFFFFF")
    scale = deck.slide_width / 12192000
    textbox(slide, box(deck, (.043, .035, .915, .105)), title, (28 if len(title) < 27 else 22)*scale, "页面标题")
    rule = slide.shapes.add_shape(1, *box(deck, (.042, .146, .916, .0035)))
    rule.fill.solid()
    rule.fill.fore_color.rgb = RGBColor.from_string("942F26")
    rule.line.fill.background()
    objs = item.get("objects", [])
    if not objs and not statement:
        raise ValueError(f"第 {index} 页还没有内容。")
    for rect, spec in zip(grid(len(objs)) if objs else [], objs):
        render_object(slide, box(deck, rect), spec, files)
    if statement:
        rect = (.055, .826, .89, .15) if objs else (.065, .22, .87, .56)
        body = textbox(slide, box(deck, rect), statement, (19 if len(statement) <= 84 else 14)*scale, "结论")
        for p in body.text_frame.paragraphs:
            p.alignment = PP_ALIGN.CENTER if objs else PP_ALIGN.LEFT
    return slide


def drop_unused(slide, element):
    # Keep shared pictures, but drop relationships held only by the removed object.
    attrs = ".//@r:embed | .//@r:id | .//@r:link"
    live = set(slide._element.xpath(attrs))
    for rid in set(element.xpath(attrs)) - live:
        if rid in slide.part.rels:
            slide.part.drop_rel(rid)


def reuse(slide, item, files):
    if item.get("layoutOnly") and not (item.get("replacements") or
                                       any(v.strip() for v in item.get("edits", {}).values())):
        raise ValueError("复用版式时请先填入文字或图片。")
    valid = {str(shape.shape_id) for shape in slide.shapes}
    if not (set(item.get("replacements", {})) | set(item.get("edits", {}))) <= valid:
        raise ValueError("原稿对象已变更，请重新选择该页和替换位置。")
    for shape in list(slide.shapes):
        sid = str(shape.shape_id)
        text = item.get("edits", {}).get(sid)
        if text is not None and shape.has_text_frame and text != shape.text:
            lines = shape.text_frame.paragraphs
            if len(lines) == 1 and lines[0].runs:
                lines[0].runs[0].text = text
                for run in lines[0].runs[1:]:
                    run.text = ""
            else:
                shape.text = text
        replacement = item.get("replacements", {}).get(sid)
        if item.get('layoutOnly') and not replacement and not (text and shape.has_text_frame):
            shape._element.getparent().remove(shape._element)
            drop_unused(slide, shape._element)
            continue
        if replacement:
            rect = (shape.left, shape.top, shape.width, shape.height)
            new = render_object(slide, rect, replacement, files, True)
            new.rotation = shape.rotation
            new._element.xpath(".//p:cNvPr")[0].set("id", sid)
            parent = shape._element.getparent()
            parent.remove(new._element)
            parent.replace(shape._element, new._element)
            drop_unused(slide, shape._element)


def compose(payload, files):
    pages = payload["pages"]
    if not 1 <= len(pages) <= 80:
        raise ValueError("一次请选择 1 至 80 页。")
    donors = {p["old"]["file"] for p in pages if p.get("old")}
    if len(donors) > 1:
        raise ValueError("整页沿用限同一份原稿，跨稿请选单个对象。")
    if donors:
        original = files[next(iter(donors))][1]
        check_zip(original)
        deck = Presentation(BytesIO(original))
    else:
        deck = Presentation()
        deck.slide_width, deck.slide_height = 12192000, 6858000
    ids = deck.slides._sldIdLst
    originals, order = list(ids), []
    for i, item in enumerate(pages, 1):
        if item.get("old"):
            number = item["old"]["slide"]
            if not isinstance(number, int) or not 1 <= number <= len(originals):
                raise ValueError("原稿页码已变更，请重新选页。")
            part = originals[number - 1]
            if part in order:
                raise ValueError("一页旧稿只能沿用一次。")
            slide = deck.slides[list(ids).index(part)]
            reuse(slide, item, files)
        else:
            slide = add_page(deck, item, files, i)
            part = ids[-1]
        order.append(part)
        refs = [item["old"]] if item.get("old") else []
        refs += item.get("objects", []) + list(item.get("replacements", {}).values()) + item.get("refs", [])
        if refs:
            notes = slide.notes_slide.notes_text_frame
            if notes is not None and item.get("layoutOnly"):
                notes.text = ""

            if notes is not None:
                sources = [files[r["file"]][2] + " · " + r.get("label", r.get("anchor", "")) for r in refs]
                notes.text = (notes.text + "\n资料出处\n" + "\n".join(dict.fromkeys(sources))).strip()
    for part in list(ids):
        ids.remove(part)
        if part not in order:
            deck.part.drop_rel(part.rId)
    for part in order:
        ids.append(part)
    out = BytesIO()
    deck.save(out)
    return out.getvalue()


def main(p):
    from sharing import preflight, share
    action = p["action"]
    if action == "studio/check":
        return preflight(decode(p["draft"]))
    if action == "studio/share":
        return dict(pptx=b64(share(decode(p["draft"]))))
    files = {k: (v["ext"], decode(v["data"]), v["name"]) for k, v in p["files"].items()}
    if action == "studio/preview":
        ext, data, _ = files[p["file"]]
        return dict(data=b64(image_for(ext, data, p["anchor"], size=(1600, 1100))))
    return dict(pptx=b64(compose(p, files)))


if __name__ == "__main__":
    try:
        print(json.dumps(main(json.load(sys.stdin)), ensure_ascii=False))
    except (ValueError, OSError, KeyError, IndexError, TypeError, StopIteration, AttributeError, RuntimeError) as exc:
        print(json.dumps({"error": str(exc) if isinstance(exc, ValueError) and str(exc) else
                          "所选对象无法导入，请检查图片、数据范围或所需组件。"}, ensure_ascii=False))
