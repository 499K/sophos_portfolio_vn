#!/usr/bin/env python3
"""Build standalone offline HTML bundle for Sophos Portfolio VN."""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT_DIR / "index.html"
OUTPUT_PATH = ROOT_DIR / "dist" / "Sophos-Portfolio-VN-Offline.html"

PRELOAD_RE = re.compile(
    r'[ \t]*<link\b[^>]*rel=["\']preload["\'][^>]*>[ \t]*\r?\n?',
    re.IGNORECASE,
)
LINK_RE = re.compile(
    r'<link\s+[^>]*rel=["\']stylesheet["\'][^>]*href=["\']([^"\']+)["\'][^>]*>',
    re.IGNORECASE,
)
SCRIPT_SRC_RE = re.compile(
    r'<script(?:\s+[^>]*)?\s+src=["\']([^"\']+)["\'](?:\s+[^>]*)?>\s*</script>',
    re.IGNORECASE,
)
SEED_OVERRIDE_RE = re.compile(
    r'<script\s+id=["\']sp-seed-override["\']\s*>\s*</script>',
    re.IGNORECASE,
)


def is_external_url(url: str) -> bool:
    lowered = url.strip().lower()
    return lowered.startswith(("http://", "https://", "//"))


def read_local_asset(rel_path: str) -> str:
    if is_external_url(rel_path):
        raise ValueError(f"External asset URL is forbidden in offline bundle: {rel_path}")
    asset_path = (ROOT_DIR / rel_path).resolve()
    if not str(asset_path).startswith(str(ROOT_DIR.resolve())):
        raise ValueError(f"Path traversal detected: {rel_path}")
    if not asset_path.is_file():
        raise FileNotFoundError(f"Missing local asset referenced in index.html: {rel_path}")
    return asset_path.read_text(encoding="utf-8")


def escape_inline_script(js_text: str) -> str:
    # Prevent premature </script> termination inside JS strings or comments.
    return re.sub(r'(?<!\\)</script', r'<\\/script', js_text, flags=re.IGNORECASE)


def build_offline_bundle() -> tuple[Path, int, int]:
    if not INDEX_PATH.is_file():
        raise FileNotFoundError(f"Cannot find {INDEX_PATH}")

    html = INDEX_PATH.read_text(encoding="utf-8")
    inlined_css_count = 0
    inlined_js_count = 0

    def replace_css(match: re.Match[str]) -> str:
        nonlocal inlined_css_count
        href = match.group(1)
        css_text = read_local_asset(href)
        inlined_css_count += 1
        return f"<style data-src=\"{href}\">\n/* === {href} === */\n{css_text}\n</style>"

    def replace_js(match: re.Match[str]) -> str:
        nonlocal inlined_js_count
        src = match.group(1)
        js_text = escape_inline_script(read_local_asset(src))
        inlined_js_count += 1
        return f"<script data-src=\"{src}\">\n/* === {src} === */\n{js_text}\n</script>"

    bundled = PRELOAD_RE.sub("", html)
    bundled = LINK_RE.sub(replace_css, bundled)

    if not SEED_OVERRIDE_RE.search(bundled):
        raise RuntimeError('Missing <script id="sp-seed-override"></script> in index.html')

    bundled = SEED_OVERRIDE_RE.sub(
        lambda _m: '<script id="sp-seed-override">window.SP_IS_STANDALONE = true;</script>',
        bundled,
        count=1,
    )
    bundled = SCRIPT_SRC_RE.sub(replace_js, bundled)

    # Strict offline purity verification
    external_refs = re.findall(
        r'(?:<script[^>]+src=["\']https?://|<link[^>]+href=["\']https?://|@import\s+url\(["\']?https?://)',
        bundled,
        flags=re.IGNORECASE,
    )
    if external_refs:
        raise RuntimeError(f"External CDN/URL references found in bundle: {external_refs}")

    remaining_links = re.findall(r'<link\b[^>]*>', bundled, flags=re.IGNORECASE)
    remaining_scripts = SCRIPT_SRC_RE.findall(bundled)
    if remaining_links or remaining_scripts:
        raise RuntimeError(
            f"Un-inlined or unstripped tags remain: links={remaining_links}, js={remaining_scripts}"
        )

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(bundled, encoding="utf-8")
    return OUTPUT_PATH, inlined_css_count, inlined_js_count


def main() -> int:
    try:
        out_path, css_count, js_count = build_offline_bundle()
    except Exception as exc:
        print(f"[build_offline] ERROR: {exc}", file=sys.stderr)
        return 1

    size_kb = out_path.stat().st_size / 1024.0
    print(
        f"[build_offline] OK: {out_path.relative_to(ROOT_DIR)} "
        f"({size_kb:.1f} KB, {css_count} CSS + {js_count} JS inlined, 0 external CDNs)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
