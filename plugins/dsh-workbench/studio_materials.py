"""Local-only material adapters. The review projection never includes image bytes."""
import base64
import csv
from io import BytesIO, StringIO
import re
from zipfile import ZipFile

from lxml import etree
from PIL import Image, ImageOps


def check_zip(data):
    with ZipFile(BytesIO(data)) as z:
        files = z.infolist()
        if len(files) > 5000 or sum(f.file_size for f in files) > 192 * 1024 * 1024:
            raise ValueError("文档展开后过大，请拆分文件。")
        if any("vbaproject" in f.filename.lower() for f in files):
            raise ValueError("请选择不含宏的文档。")


def safe_svg(data):
    """Restrict to static artwork and same-document references. Avoid reading local/remote resources."""
    if len(data) > 5 * 1024 * 1024 or b"<!ENTITY" in data.upper():
        raise ValueError("请使用不含实体、5 MB 以内的静态 SVG。")
    root = etree.fromstring(data, etree.XMLParser(resolve_entities=False, load_dtd=False,
                             no_network=True, remove_comments=True, remove_pis=True))
    svg_ns = "http://www.w3.org/2000/svg"
    if root.tag != "{%s}svg" % svg_ns:
        raise ValueError("未找到 SVG 图形。")
    for node in list(root.iter()):
        if not isinstance(node.tag, str):
            raise ValueError("SVG 包含不支持的内容。")
        q = etree.QName(node)
        if q.localname == "metadata":
            node.getparent().remove(node)
            continue
        if root not in node.iterancestors() and node is not root:
            continue
        if q.namespace != svg_ns or q.localname not in {
            "svg", "title", "desc", "g", "a", "defs", "clipPath", "path", "rect", "use", "symbol",
            "style", "line", "polyline", "polygon", "text", "tspan", "textPath", "linearGradient",
            "radialGradient", "stop", "circle", "ellipse", "marker", "pattern", "mask"
        }:
            raise ValueError("请将外链、脚本或动态效果转成静态 SVG，或改用 PNG。")
        for key, value in node.items():
            name = etree.QName(key).localname.lower()
            if name.startswith("on") or name in ("src", "base") or (name == "href" and not value.startswith("#")):
                raise ValueError("SVG 只接受图内引用。")
        for s in list(node.attrib.values()) + ([node.text or ""] if q.localname == "style" else []):
            if re.search(r"@|\\|/\*|url\s*\(\s*(?!#[\w:.-]+\s*\))", s, re.I):
                raise ValueError("SVG 包含外部样式或不安全的资源引用，请另存为静态图片。")
    return etree.tostring(root, encoding="utf-8")


def png(data, frame=0, size=None, crop=None):
    with Image.open(BytesIO(data), formats=["PNG", "JPEG", "WEBP", "TIFF", "BMP", "GIF"]) as img:
        img.seek(frame)
        if img.width * img.height > 32_000_000:
            raise ValueError("图片超过 3200 万像素，请先裁剪。")
        im = ImageOps.exif_transpose(img)
        # Preserve calibrated originals on disk. Explicitly labelled full-range preview only.
        if im.mode.startswith("I;16"):
            im = im.convert("I").point(lambda x: x / 257).convert("L")
        if im.mode in ("I", "F"):
            raise ValueError("请先指定数值图的显示范围，导出 PNG 后再排版。")
        if crop:
            x, y, w, h = crop
            if min(x, y) < 0 or min(w, h) < .01 or x + w > 1.00001 or y + h > 1.00001:
                raise ValueError("裁剪框超出原图。")
            im = im.crop((x*im.width, y*im.height, (x+w)*im.width, (y+h)*im.height))
        if size:
            im.thumbnail(size)
        output = BytesIO()
        im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info else "RGB").save(output, "PNG")
        return output.getvalue()


def b64(data):
    return base64.b64encode(data).decode()


def table_anchor(key, label, rows):
    rows = [["" if v is None else str(v) for v in row] for row in rows]
    if not rows or not any(any(row) for row in rows):
        return None
    if len(rows) > 5000 or max(map(len, rows)) > 80 or sum(map(len, rows)) > 60000:
        raise ValueError("表格过大，请另存需要的区域（最多 5000 行、80 列、共 6 万格）。")
    return dict(id=key, kind="table", label=label, rows=rows, text="\n".join("\t".join(r) for r in rows))


def read_grid(ext, data):
    if ext == "csv":
        try:
            text = data.decode("utf-8-sig")
        except UnicodeDecodeError:
            text = data.decode("gb18030")
        sep = max([",", "\t", ";"], key=lambda c: text.partition("\n")[0].count(c))
        rows = []
        for row in csv.reader(StringIO(text), delimiter=sep):
            rows.append(row)
            if len(rows) > 5000 or len(row) > 80:
                raise ValueError("请先缩小 CSV 范围，最多 5000 行、80 列。")
        return [table_anchor("sheet-1", "数据表", rows)]
    from openpyxl import load_workbook
    check_zip(data)
    wb = load_workbook(BytesIO(data), read_only=True, data_only=True, keep_links=False)
    try:
        result = []
        for i, s in enumerate(wb):
            if s.sheet_state != "visible":
                continue
            if (s.max_row or 0) > 5000 or (s.max_column or 0) > 80:
                raise ValueError("请把所需区域另存为较小的工作表。")
            result.append(table_anchor(f"sheet-{i+1}", s.title, s.iter_rows(values_only=True)))
        return result
    finally:
        wb.close()


def read_slides(data):
    from pptx import Presentation
    from pptx.enum.shapes import MSO_SHAPE_TYPE
    check_zip(data)
    deck = Presentation(BytesIO(data))
    result = []
    for i, slide in enumerate(deck.slides, 1):
        parts = []
        for shape in slide.shapes:
            key = f"slide-{i}-{shape.shape_id}"
            box = [round(v / d, 5) for v, d in zip(
                (shape.left, shape.top, shape.width, shape.height),
                (deck.slide_width, deck.slide_height) * 2)] if shape.left is not None and shape.width else [0, 0, 1, 1]
            item = dict(id=key, label=f"第 {i} 页 · {shape.name}", box=box, shape=shape.shape_id, slide=i)
            if shape.shape_type == MSO_SHAPE_TYPE.PICTURE:
                try:
                    thumb = "data:image/png;base64," + b64(png(shape.image.blob, size=(360, 220)))
                except (ValueError, OSError, KeyError):
                    thumb = ""
                item.update(kind="image", text="", thumb=thumb)
            elif shape.has_table:
                rows = [[c.text for c in row.cells] for row in shape.table.rows]
                item.update(table_anchor(key, item["label"], rows) or dict(kind="other", text=""))
            elif shape.has_chart:
                try:
                    chart = shape.chart
                    cats = [c.label for c in chart.plots[0].categories]
                    series = list(chart.series)
                    rows = [["类别", *[s.name for s in series]], *[[c, *vals] for c, *vals in
                            zip(cats, *[s.values for s in series])]]
                    if len(rows) < 2:
                        raise ValueError()
                    item.update(table_anchor(key, item["label"], rows))
                    item.update(kind="chart", mode="line" if "LINE" in str(chart.chart_type) else "column")
                except (ValueError, AttributeError, KeyError, IndexError, TypeError):
                    item.update(kind="other", text="原生图表（仅整页复用）")
            elif shape.has_text_frame and shape.text.strip():
                item.update(kind="paragraph", text=shape.text)
            else:
                item.update(kind="other", text="")
            parts.append(item)
        result.append(dict(id=f"slide-{i}", kind="slide", label=f"第 {i} 页", slide=i,
                           text=next((o["text"] for o in parts if o["kind"] == "paragraph"), ""),
                           objects=parts, ratio=deck.slide_width / deck.slide_height))
    return result


def inventory(ext, data):
    if ext in {"csv", "xlsx"}:
        return [a for a in read_grid(ext, data) if a]
    if ext == "pptx":
        return read_slides(data)
    if ext in {"tif", "tiff"}:
        with Image.open(BytesIO(data), formats=["TIFF"]) as im:
            if im.n_frames > 100:
                raise ValueError("请先提取需要的 TIFF 帧。")
            return [dict(id=f"frame-{i}", kind="image", text="",
                         label=f"第 {i + 1} 帧 · {im.mode} · {im.width} × {im.height}") for i in range(im.n_frames)]
    if ext == "svg":
        safe_svg(data)
    return [dict(id="image", kind="image", label="原图", text="")]


def image_for(ext, data, key, size=None, crop=None):
    if ext == "docx":
        from docx import Document
        check_zip(data)
        doc = Document(BytesIO(data))
        data = doc.part.related_parts[key.removeprefix("picture-")].blob
    elif ext == "pptx":
        from pptx import Presentation
        check_zip(data)
        _, page, sid = key.split("-")
        slide = Presentation(BytesIO(data)).slides[int(page) - 1]
        data = next(sh.image.blob for sh in slide.shapes if sh.shape_id == int(sid))
    elif ext == "pdf":
        import pypdfium2 as pdf
        doc = pdf.PdfDocument(data)
        page = doc[int(key.split("-")[1])-1]
        scale = min(2.5, 2400/max(page.get_size()))
        out = BytesIO()
        page.render(scale=scale).to_pil().save(out, "PNG")
        data = out.getvalue()
    if ext == "svg":
        return safe_svg(data)
    frame = int(key.split("-")[1]) if key.startswith("frame-") else 0
    return png(data, frame, size=size, crop=crop)
