#!/usr/bin/env python3
"""Build standalone offline HTML bundle for Sophos Portfolio VN."""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT_DIR / "index.html"
CHANGELOG_PATH = ROOT_DIR / "CHANGELOG.md"
APP_JS_PATH = ROOT_DIR / "src" / "app.js"
OUTPUT_PATH = ROOT_DIR / "dist" / "Sophos-Portfolio-VN-Offline.html"

PRELOAD_RE = re.compile(
    r'[ \t]*<link\b[^>]*rel=["\']preload["\'][^>]*>[ \t]*\r?\n?',
    re.IGNORECASE,
)
MANIFEST_RE = re.compile(
    r'[ \t]*<link\b[^>]*rel=["\']manifest["\'][^>]*>[ \t]*\r?\n?',
    re.IGNORECASE,
)
CSP_CONNECT_ONLINE_RE = re.compile(
    r"connect-src\s+'self'\s*;\s*worker-src\s+'self'\s*;\s*manifest-src\s+'self'",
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
    root_resolved = ROOT_DIR.resolve()
    asset_path = (root_resolved / rel_path).resolve()
    if not asset_path.is_relative_to(root_resolved) or asset_path == root_resolved:
        raise ValueError(f"Path traversal detected: {rel_path}")
    if not asset_path.is_file():
        raise FileNotFoundError(f"Missing local asset referenced in index.html: {rel_path}")
    return asset_path.read_text(encoding="utf-8")


def escape_inline_script(js_text: str) -> str:
    # HTML5 script-data parsing ignores backslashes and closes on any </script sequence.
    return re.sub(r"</script", r"<\\/script", js_text, flags=re.IGNORECASE)


def run_git(*args: str) -> tuple[int, str]:
    try:
        proc = subprocess.run(
            ["git", *args],
            cwd=str(ROOT_DIR),
            capture_output=True,
            text=True,
            timeout=5,
            check=False,
        )
        return proc.returncode, (proc.stdout or "").strip()
    except (OSError, subprocess.SubprocessError):
        return 1, ""


def detect_build_meta(release: bool = False) -> dict[str, object]:
    """Detect release version, short commit SHA, and dirty/unreleased state."""
    version = ""
    exact_tag = False

    rc_st, st_out = run_git("status", "--porcelain")
    is_dirty = rc_st == 0 and bool(st_out)

    if not release and not is_dirty:
        rc_tag, tag_out = run_git("describe", "--tags", "--exact-match")
        if rc_tag == 0 and re.match(r"^v\d+\.\d+\.\d+", tag_out):
            version = tag_out
            exact_tag = True

    if not version and CHANGELOG_PATH.is_file():
        changelog_txt = CHANGELOG_PATH.read_text(encoding="utf-8")
        m_cl = re.search(r"^##\s+\[(\d+\.\d+\.\d+(?:-[^\]]+)?)\]", changelog_txt, flags=re.MULTILINE)
        if m_cl:
            version = f"v{m_cl.group(1)}"

    if not version and APP_JS_PATH.is_file():
        app_txt = APP_JS_PATH.read_text(encoding="utf-8")
        m_app = re.search(r"DEFAULT_APP_VERSION\s*=\s*['\"]([^'\"]+)['\"]", app_txt)
        if m_app:
            version = m_app.group(1).strip()

    if not version:
        version = "v0.0.0"

    if release:
        return {
            "version": version,
            "env": "offline",
            "commit": "",
            "dirty": False,
        }

    rc_sha, sha_out = run_git("rev-parse", "--short", "HEAD")
    commit = sha_out if rc_sha == 0 else ""

    is_ahead = False
    if not exact_tag and version != "v0.0.0":
        rc_cnt, cnt_out = run_git("rev-list", f"{version}..HEAD", "--count")
        if rc_cnt == 0 and cnt_out.isdigit() and int(cnt_out) > 0:
            is_ahead = True

    return {
        "version": version,
        "env": "offline",
        "commit": commit,
        "dirty": bool(is_dirty or is_ahead),
    }


def build_offline_bundle(release: bool = False) -> tuple[Path, int, int, dict[str, object]]:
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
    bundled = MANIFEST_RE.sub("", bundled)
    bundled = CSP_CONNECT_ONLINE_RE.sub("connect-src 'none'", bundled)
    bundled = LINK_RE.sub(replace_css, bundled)

    if not SEED_OVERRIDE_RE.search(bundled):
        raise RuntimeError('Missing <script id="sp-seed-override"></script> in index.html')

    build_meta = detect_build_meta(release=release)
    seed_js = escape_inline_script(
        "window.SP_IS_STANDALONE = true; "
        f"window.SP_APP_VERSION = {json.dumps(build_meta['version'], ensure_ascii=False)}; "
        f"window.SP_APP_META = {json.dumps(build_meta, ensure_ascii=False)};"
    )
    bundled = SEED_OVERRIDE_RE.sub(
        lambda _m: f'<script id="sp-seed-override">{seed_js}</script>',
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

    open_scripts = len(re.findall(r"<script\b", bundled, flags=re.IGNORECASE))
    close_scripts = len(re.findall(r"</script", bundled, flags=re.IGNORECASE))
    if open_scripts != close_scripts:
        raise RuntimeError(
            f"Inline <script> tag imbalance detected (open={open_scripts}, close={close_scripts})"
        )

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(bundled, encoding="utf-8")
    return OUTPUT_PATH, inlined_css_count, inlined_js_count, build_meta


def main() -> int:
    parser = argparse.ArgumentParser(description="Build standalone offline HTML bundle for Sophos Portfolio VN.")
    parser.add_argument(
        "--release",
        action="store_true",
        help="Build clean release metadata (dirty=false, omit stale commit SHA).",
    )
    args = parser.parse_args()

    try:
        out_path, css_count, js_count, build_meta = build_offline_bundle(release=args.release)
    except Exception as exc:
        print(f"[build_offline] ERROR: {exc}", file=sys.stderr)
        return 1

    size_kb = out_path.stat().st_size / 1024.0
    dirty_suffix = "-dirty" if build_meta.get("dirty") else ""
    commit_info = f" @{build_meta['commit']}" if build_meta.get("commit") else ""
    print(
        f"[build_offline] OK: {out_path.relative_to(ROOT_DIR)} "
        f"({size_kb:.1f} KB, {css_count} CSS + {js_count} JS inlined, 0 external CDNs, "
        f"ver={build_meta['version']}{dirty_suffix}{commit_info})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
