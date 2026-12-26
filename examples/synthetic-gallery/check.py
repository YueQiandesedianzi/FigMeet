"""Verify the reviewed, text-only gallery. Does not access other project folders."""
from hashlib import sha256
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent
# Update only after reviewing the affected text, generated illustrations and exports.
EXPECTED = {
    "index.html": "ab286de7fd6e252f1f64388d06893c8c755dda4b3bb92c20359c44b8ecc2b555",
    "catalog.json": "5a382e9f14478ef504eb89819528bf1685f1b19a232dc95b32a8e6ddd24e93b9",
    "render.py": "4c40d48274cc001f4b8ee3fc1643e4d598956716b6552095f95eed3a9b5cb2c7",
    "README.md": "7fca09f792ecc2638e39686e8911824ce592dd57df1a36927e0114ec710e67ee",
}


def verify(root):
    files = {f.name for f in root.iterdir()}
    if files != set(EXPECTED) | {"check.py"}:
        raise ValueError("目录含有额外文件或缺少文件")
    for key in files:
        path = root / key
        if path.is_symlink() or not path.is_file():
            raise ValueError("样页目录只允许普通文件")
    docs = {k: (root / k).read_text(encoding="utf-8") for k in EXPECTED}
    html = docs["index.html"]
    scan = (html + docs["catalog.json"]).replace("http://www.w3.org/2000/svg", "")
    if re.search(r"(?i)https?://|file:/{2}|(?:data|javascript):(?:image|text|application)/|"
                 r"base64|<[!]?\s*(img|image|iframe|object|link|embed|source|video|audio)\b|"
                 r"(?:fetch|atob|eval|websocket|sendbeacon|xmlhttprequest)\s*\(|"
                 r"[a-z0-9+/_-]{96,}|[\w.+-]+@[\w.-]+\.\w+|(?:[a-z]:\\|/home/|/users/|/mnt/)", scan):
        raise ValueError("页面含有非预期的嵌入资源、外部指向或本地路径")
    if "connect-src 'none'" not in html or "default-src 'none'" not in html:
        raise ValueError("缺少离线限制")
    rows = json.loads(docs["catalog.json"])
    if (len(rows) != 127 or sum(row[2] == 2 for row in rows.values()) != 100 or
            not all(re.fullmatch(r"[A-TW-Z]\d\d", key) for key in rows)):
        raise ValueError("请核对样例数量与编号")
    for name, expected in EXPECTED.items():
        if sha256(docs[name].encode("utf-8")).hexdigest() != expected:
            raise ValueError(name + " 已发生变更，发布前需复核内容")
    print("核验通过。127 张模拟样页，200 张表征单图。")


if __name__ == "__main__":
    try:
        verify(ROOT)
    except (OSError, ValueError, TypeError, KeyError, IndexError) as exc:
        sys.exit(str(exc))
