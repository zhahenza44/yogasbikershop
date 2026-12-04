#!/usr/bin/env python3
"""Check every local image referenced by index.html."""

from __future__ import annotations

import functools
import http.server
import io
import re
import sys
import threading
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
IMG_RE = re.compile(r"<img\b[^>]*>", re.IGNORECASE)
SRC_RE = re.compile(r'\bsrc="([^"]+)"', re.IGNORECASE)
WIDTH_RE = re.compile(r'\bwidth="(\d+)"')
HEIGHT_RE = re.compile(r'\bheight="(\d+)"')


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args: object) -> None:
        pass


def main() -> int:
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{server.server_port}/"

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    failures: list[str] = []
    checked = 0
    remote = 0

    try:
        for tag in IMG_RE.findall(html):
            src_match = SRC_RE.search(tag)
            if not src_match:
                continue
            src = src_match.group(1)
            if urllib.parse.urlparse(src).scheme in {"http", "https"}:
                remote += 1
                continue

            path = urllib.parse.unquote(src).lstrip("/")
            target = (ROOT / path).resolve()
            if ROOT not in target.parents and target != ROOT:
                failures.append(f"{src}: path escapes repo root")
                continue

            try:
                with urllib.request.urlopen(base + urllib.parse.quote(path), timeout=10) as response:
                    status = response.status
                    data = response.read()
            except Exception as exc:
                failures.append(f"{src}: request failed: {exc}")
                continue
            if status != 200:
                failures.append(f"{src}: HTTP {status}")
                continue

            try:
                from PIL import Image
            except ImportError:
                Image = None

            if Image is not None:
                try:
                    with Image.open(io.BytesIO(data)) as image:
                        image.verify()
                    with Image.open(io.BytesIO(data)) as image:
                        size = image.size
                except Exception as exc:
                    failures.append(f"{src}: invalid image: {exc}")
                    continue

                width = WIDTH_RE.search(tag)
                height = HEIGHT_RE.search(tag)
                if width and height:
                    expected = (int(width.group(1)), int(height.group(1)))
                    if expected != size:
                        failures.append(
                            f"{src}: HTML {expected[0]}x{expected[1]} != file {size[0]}x{size[1]}"
                        )

            checked += 1
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)

    print(f"LOCAL_IMAGES={checked} REMOTE_SKIPPED={remote} FAILURES={len(failures)}")
    for failure in failures:
        print(f"FAIL {failure}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
