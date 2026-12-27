"""Local OS services normally provided by the DSH host. All file reads stay in the plugin."""
import math
import sys
from io import BytesIO


def choose_directory():
    import tkinter as tk
    from tkinter.filedialog import askdirectory

    root = tk.Tk()
    root.withdraw()
    try:
        folder = askdirectory(parent=root, title="选择本周材料文件夹", mustexist=True)
        if folder:
            sys.stdout.write(folder)
    finally:
        root.destroy()


def preview_pdf(page, dpi, max_pixels, max_dimension, max_bytes):
    import pypdfium2 as pdfium

    with pdfium.PdfDocument(sys.stdin.buffer.read()) as document:
        if not 1 <= page <= len(document):
            raise ValueError("missing page")
        sheet = document[page - 1]
        w, h = sheet.get_size()
        if not all(math.isfinite(x) and x > 0 for x in (w, h)):
            raise ValueError("invalid page dimensions")
        scale = min(dpi / 72, max_dimension / max(w, h), math.sqrt(max_pixels / (w * h)))
        while math.ceil(w * scale) * math.ceil(h * scale) > max_pixels:
            scale *= 0.99
        png = BytesIO()
        sheet.render(scale=scale).to_pil().save(png, format="PNG")
        if png.tell() > max_bytes:
            raise ValueError("image too large")
        sys.stdout.buffer.write(png.getvalue())


if __name__ == "__main__":
    if sys.argv[1] == "pick":
        choose_directory()
    elif sys.argv[1] == "pdf":
        preview_pdf(*map(int, sys.argv[2:]))
