"""Inspect the actual exported package. Only pixels enter a fresh share copy."""
from io import BytesIO
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
from zipfile import ZipFile, BadZipFile

from lxml import etree
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

from studio_materials import check_zip, safe_svg


def office():
    return shutil.which("soffice") or shutil.which("libreoffice")


def preflight(data):
    check_zip(data)
    deck = Presentation(BytesIO(data))
    info = dict(pages=[], notes=0, embedded=0, hidden=0, hiddenSlides=0,
                external=0, fonts=set(), canShare=bool(office()), warnings=[])
    with ZipFile(BytesIO(data)) as z:
        for path in z.namelist():
            if path.endswith(".rels"):
                xml = etree.fromstring(z.read(path), etree.XMLParser(resolve_entities=False, no_network=True))
                info["external"] += sum(r.get("TargetMode") == "External" for r in xml)
            if path.startswith("ppt/embeddings/"):
                info["embedded"] += 1
                if path.lower().endswith(".xlsx"):
                    try:
                        wb = z.read(path)
                        check_zip(wb)
                        with ZipFile(BytesIO(wb)) as sheet:
                            xml = etree.fromstring(sheet.read("xl/workbook.xml"),
                                                   etree.XMLParser(resolve_entities=False, no_network=True))
                            info["hidden"] += len(xml.xpath('//*[@state="hidden" or @state="veryHidden"]'))
                    except (KeyError, BadZipFile, ValueError, etree.XMLSyntaxError):
                        info["warnings"].append("工作簿内容无法核对。")
                        info["canShare"] = False
                else:
                    info["canShare"] = False
                    info["warnings"].append("存在非 Excel 的内嵌附件，请先移除。")
            if path.lower().endswith(".svg"):
                try:
                    safe_svg(z.read(path))
                except (ValueError, etree.XMLSyntaxError):
                    info["canShare"] = False
                    info["warnings"].append("存在无法安全转换的 SVG。")
    if info["external"]:
        info["canShare"] = False
        info["warnings"].append("存在外部链接，请先移除链接或改为内嵌文件。")
    for i, slide in enumerate(deck.slides, 1):
        hidden = slide._element.get("show", "1") in ("0", "false")
        info["hiddenSlides"] += hidden
        notes = slide.has_notes_slide and slide.notes_slide.notes_text_frame
        info["notes"] += bool(notes and notes.text.strip())
        item = dict(number=i, images=0, charts=0, tables=0, hidden=hidden, title="")
        for s in slide.shapes:
            item["images"] += s.shape_type == MSO_SHAPE_TYPE.PICTURE
            item["charts"] += s.has_chart
            item["tables"] += s.has_table
            if s.has_text_frame and s.text.strip() and not item["title"]:
                item["title"] = s.text.strip()[:48]
            if s.left is not None and s.width and (s.left < -10000 or s.top < -10000 or
                 s.left+s.width > deck.slide_width+10000 or s.top+s.height > deck.slide_height+10000):
                info["warnings"].append(f"第 {i} 页有对象超出画布。")
            for name in s._element.xpath(".//a:latin/@typeface | .//a:ea/@typeface"):
                if not name.startswith("+"):
                    info["fonts"].add(name)
        info["pages"].append(item)
    if info["hiddenSlides"]:
        info["canShare"] = False
        info["warnings"].append("请先确认并移除隐藏页后再分享。")
    if not office():
        info["warnings"].append("生成静态副本需要本机安装 LibreOffice 并将 soffice 加入 PATH。")
    info["fonts"] = sorted(info["fonts"])
    return info


def share(data):
    checks = preflight(data)
    if not checks["canShare"] or not 1 <= len(checks["pages"]) <= 80:
        raise ValueError("无法安全生成静态副本，请核对检查结果。")
    import pypdfium2 as pdf
    source = Presentation(BytesIO(data))
    # Remove workbench citation text before rendering. Keep user-authored content visible for review.
    for slide in source.slides:
        for shape in list(slide.shapes):
            if shape.name in ("出处", "出处标题", "参考文献"):
                shape._element.getparent().remove(shape._element)
    clean = Presentation()
    clean.slide_width, clean.slide_height = source.slide_width, source.slide_height
    with tempfile.TemporaryDirectory() as tmp:
        directory = Path(tmp)
        work = directory / "deck.pptx"
        source.save(work)
        try:
            subprocess.run([office(), "-env:UserInstallation="+(directory/"profile").as_uri(),
                            "--headless", "--norestore", "--convert-to", "pdf", "--outdir", tmp, str(work)],
                           check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=42)
        except subprocess.SubprocessError:
            raise ValueError("本地转换失败，请检查 LibreOffice 或分批导出。") from None
        if not (directory/"deck.pdf").is_file():
            raise ValueError("没有生成可验证的分享预览，请先检查原稿。")
        doc = pdf.PdfDocument((directory/"deck.pdf").read_bytes())
        if len(doc) != len(source.slides):
            raise ValueError("转换前后页数不同，请核对隐藏页。")
        for page in doc:
            out = BytesIO()
            page.render(scale=2048/max(page.get_size())).to_pil().save(out, "PNG")
            slide = clean.slides.add_slide(clean.slide_layouts[6])
            slide.shapes.add_picture(BytesIO(out.getvalue()), 0, 0, clean.slide_width, clean.slide_height)
        doc.close()
    out = BytesIO()
    clean.save(out)
    with ZipFile(out) as result:
        if any(name.startswith(("ppt/notesSlides/", "ppt/embeddings/", "ppt/charts/", "ppt/comments/"))
               for name in result.namelist()):
            raise ValueError("静态副本仍有非预期对象，已取消导出。")
    return out.getvalue()
