#!/usr/bin/env python3
"""
Development tool, not part of the website (Python 3, no dependencies).

Writes src/sitemap.xml: the static pages and one URL for every sight, event and
article in src/data/. search.html is left out, because it is noindex.
Run it again after every change of the data files: python3 scripts/make-sitemap.py
"""

import json
from pathlib import Path
import sys
from urllib.parse import quote
from xml.sax.saxutils import escape

SRC_DIR = Path(__file__).resolve().parent.parent / "src"
SITE_URL = "https://karlovyvary-guide.example/"

STATIC_PAGES = (
    "", "sights.html", "map.html", "events.html", "news.html",
    "getting-here.html", "info-centre.html", "accessibility.html",
)
DETAIL_PAGES = (
    ("sight.html", "sights.json"),
    ("event.html", "events.json"),
    ("article.html", "news.json"),
)


def load_items(file_name):
    """Return the items of one data file."""
    with open(SRC_DIR / "data" / file_name, encoding="utf-8") as file:
        return json.load(file)["items"]


def url_entry(path, last_modified=None):
    """Return one <url> element; articles also get their date as <lastmod>."""
    lines = ["  <url>", f"    <loc>{escape(SITE_URL + path)}</loc>"]
    if last_modified:
        lines.append(f"    <lastmod>{last_modified}</lastmod>")
    lines.append("  </url>")
    return "\n".join(lines)


def main():
    """Write the sitemap and print the number of URLs."""
    entries = [url_entry(page) for page in STATIC_PAGES]
    for page, file_name in DETAIL_PAGES:
        for item in load_items(file_name):
            entries.append(url_entry(f"{page}?id={quote(item['id'])}", item.get("date")))

    text = "\n".join([
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        *entries,
        "</urlset>",
        "",
    ])
    (SRC_DIR / "sitemap.xml").write_text(text, encoding="utf-8")
    print(f"src/sitemap.xml: {len(entries)} URLs")
    return 0


if __name__ == "__main__":
    sys.exit(main())
