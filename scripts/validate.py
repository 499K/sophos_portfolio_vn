#!/usr/bin/env python3
"""Comprehensive QA & verification suite for Sophos Portfolio VN."""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import os
import re
import socketserver
import subprocess
import sys
import tempfile
import threading
import urllib.error
import urllib.request
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT_DIR / "index.html"
OFFLINE_PATH = ROOT_DIR / "dist" / "Sophos-Portfolio-VN-Offline.html"
OSASCRIPT_BIN = "/usr/bin/osascript"

EXPECTED_FILES = [
    "index.html",
    "manifest.webmanifest",
    "sw.js",
    "README.md",
    "scripts/build_offline.py",
    "dist/Sophos-Portfolio-VN-Offline.html",
    "src/styles/base.css",
    "src/styles/wheel.css",
    "src/styles/drawer.css",
    "src/styles/fusion.css",
    "src/styles/licensing.css",
    "src/styles/network3d.css",
    "src/styles/epp-compare.css",
    "src/styles/license-guide.css",
    "src/data/taxonomy.js",
    "src/data/products-right.js",
    "src/data/products-left.js",
    "src/data/fusion.js",
    "src/data/models/registry.js",
    "src/data/models/01-network-infra.js",
    "src/data/models/02-sync-ep-edr-fw.js",
    "src/data/models/03-ztna-identity.js",
    "src/data/licensing.js",
    "src/data/epp-compare.js",
    "src/components/icons.js",
    "src/components/wheel.js",
    "src/components/drawer.js",
    "src/components/fusion.js",
    "src/components/diagram/diagram-sprites.js",
    "src/components/diagram/diagram-layout.js",
    "src/components/diagram/diagram-inspector.js",
    "src/components/diagram/diagram-engine.js",
    "src/components/licensing.js",
    "src/components/epp-compare.js",
    "src/components/license-guide.js",
    "src/app.js",
]

LEGACY_REMOVED_FILES = [
    "src/data/network-3d.js",
    "src/data/secops-3d.js",
    "src/components/network3d-models.js",
    "src/components/network3d.js",
    "src/components/studio.js",
    "src/data/comparisons.js",
    "src/components/catalog.js",
    "src/styles/catalog.css",
]

EXPECTED_CSS_ORDER = [
    "src/styles/base.css",
    "src/styles/wheel.css",
    "src/styles/drawer.css",
    "src/styles/fusion.css",
    "src/styles/licensing.css",
    "src/styles/network3d.css",
    "src/styles/epp-compare.css",
    "src/styles/license-guide.css",
]

EXPECTED_JS_ORDER = [
    "src/data/taxonomy.js",
    "src/data/products-right.js",
    "src/data/products-left.js",
    "src/data/fusion.js",
    "src/data/models/registry.js",
    "src/data/models/01-network-infra.js",
    "src/data/models/02-sync-ep-edr-fw.js",
    "src/data/models/03-ztna-identity.js",
    "src/data/licensing.js",
    "src/data/epp-compare.js",
    "src/components/icons.js",
    "src/components/wheel.js",
    "src/components/drawer.js",
    "src/components/fusion.js",
    "src/components/diagram/diagram-sprites.js",
    "src/components/diagram/diagram-layout.js",
    "src/components/diagram/diagram-inspector.js",
    "src/components/diagram/diagram-engine.js",
    "src/components/licensing.js",
    "src/components/epp-compare.js",
    "src/components/license-guide.js",
    "src/app.js",
]

EXPECTED_PRODUCT_IDS = [
    "sophos-endpoint",
    "sophos-firewall",
    "sophos-mdr",
    "sophos-email",
    "sophos-managed-risk",
    "sophos-edr",
    "sophos-ndr",
    "sophos-xdr",
    "sophos-ai-defense",
    "sophos-switch",
    "sophos-mobile",
    "sophos-wireless",
    "sophos-workspace-protection",
    "sophos-itdr",
    "sophos-next-gen-siem",
    "sophos-ciso-advantage",
]

EXPECTED_EXTRA_ICONS = [
    "ztna",
    "server",
    "cloud",
    "browser",
    "phish",
    "dns",
    "advisory",
    "shield",
    "heartbeat",
    "cpu",
    "sparkles",
    "terminal",
    "rollback",
    "plug",
    "lock",
    "radar",
    "clock",
    "chart",
    "globe",
    "wifi",
]

EXPECTED_MOUNT_IDS = [
    "app",
    "sp-drawer-root",
    "sp-toast-root",
    "sp-seed-override",
]

FORBIDDEN_MODE_TOKENS = [
    "sp-mode-banner",
    "Góc nhìn Partner / Sales đang bật",
    "sp-audience-toggle",
    "sp-drawer-audience",
    "sp-partner-teaser-btn",
    "sp-stats-partner-pill",
    "sp-hud-partner-chip",
    "sp-f-featuredRingHighlight",
    "sp-wheel-hud",
    "sp-node-partner-ring",
    "spPulseRing",
    "spArcFlow",
    "sp-btn-cyan",
    "sp-btn-outline-cyan",
    "sp-sync-arcs",
    "drawSyncArcs",
    "sp-sync-arc-line",
    "sp-sync-dot",
    "sp-wheel-core-pills",
    "data-core-ring=",
    "sp-uc-select",
    'data-role="uc-select"',
    'data-role="seg-pills"',
    "data-seg-filter",
    "Bài toán khách hàng:",
    "renderCornerLogoSvg",
    'opacity="0.92"',
    "sp-studio-root",
    "sp-studio-backdrop",
    "sp-open-studio-btn",
    "+ Quản lý Sản phẩm",
    "+ Thêm sản phẩm mới",
    'data-catalog-action="add-new"',
    'data-card-action="edit"',
    'data-drawer-action="edit-product"',
    'data-inspector-action="edit-product"',
    "SP.Studio",
    "sp-advisory-section",
    "sp-advisory-summary",
    "sp-advisory-body",
    "sp-partner-kit-card",
    "sp-partner-kit-pill",
    "sp-partner-callout",
    "is-partner-row",
    "Tư vấn Mở rộng",
    "Câu hỏi khảo sát nhu cầu",
    "Gợi ý kết hợp & mở rộng",
    "Lưu ý khi giới thiệu kiến trúc",
    "ĐỊNH HƯỚNG TƯ VẤN",
    "Lưu ý tư vấn",
    "Gợi ý triển khai",
]

FORBIDDEN_DARK_HEXES = [
    "#020c26",
    "#041540",
    "#071b4e",
    "#0b2463",
    "#00f0ff",
    "#38f6ff",
    "#38bdf8",
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def check_files(failures: list[str]) -> list[str]:
    missing = []
    empty = []
    for rel in EXPECTED_FILES:
        path = ROOT_DIR / rel
        if not path.is_file():
            missing.append(rel)
        elif path.stat().st_size == 0:
            empty.append(rel)
    leftover_legacy = [rel for rel in LEGACY_REMOVED_FILES if (ROOT_DIR / rel).exists()]
    if missing:
        failures.append(f"Missing expected files: {missing}")
    if empty:
        failures.append(f"Empty expected files: {empty}")
    if leftover_legacy:
        failures.append(f"Legacy monolithic files still exist (must be removed): {leftover_legacy}")
    return [
        f"Files: {len(EXPECTED_FILES) - len(missing)}/{len(EXPECTED_FILES)} present and non-empty "
        f"({len(LEGACY_REMOVED_FILES) - len(leftover_legacy)}/{len(LEGACY_REMOVED_FILES)} legacy monoliths removed)"
    ]


def check_html_and_ids(failures: list[str]) -> list[str]:
    index_html = INDEX_PATH.read_text(encoding="utf-8")
    offline_html = OFFLINE_PATH.read_text(encoding="utf-8")

    css_refs = re.findall(
        r'<link\s+[^>]*rel=["\']stylesheet["\'][^>]*href=["\']([^"\']+)["\']',
        index_html,
        flags=re.IGNORECASE,
    )
    js_refs = re.findall(
        r'<script[^>]*\ssrc=["\']([^"\']+)["\']',
        index_html,
        flags=re.IGNORECASE,
    )

    if css_refs != EXPECTED_CSS_ORDER:
        failures.append(f"index.html CSS load order mismatch: got {css_refs}, expected {EXPECTED_CSS_ORDER}")
    if js_refs != EXPECTED_JS_ORDER:
        failures.append(f"index.html JS load order mismatch: got {js_refs}, expected {EXPECTED_JS_ORDER}")

    if not re.search(r'<meta\s+name=["\']theme-color["\']\s+content=["\']#FFFFFF["\']', index_html, flags=re.IGNORECASE):
        failures.append('index.html missing <meta name="theme-color" content="#FFFFFF">')
    for csp_label, csp_doc in [("index.html", index_html), ("dist/Sophos-Portfolio-VN-Offline.html", offline_html)]:
        m_csp = re.search(
            r'<meta\s+http-equiv=["\']Content-Security-Policy["\']\s+content=(["\'])(.*?)\1',
            csp_doc,
            flags=re.IGNORECASE,
        )
        if not m_csp:
            failures.append(f"{csp_label} missing <meta http-equiv='Content-Security-Policy'>")
        else:
            csp_val = m_csp.group(2)
            req_dirs = (
                ("connect-src 'self'", "worker-src 'self'", "manifest-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'")
                if csp_label == "index.html"
                else ("connect-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'")
            )
            for req_dir in req_dirs:
                if req_dir not in csp_val:
                    failures.append(f"{csp_label} CSP missing directive '{req_dir}'")
    if not re.search(r'<link\s+[^>]*rel=["\']manifest["\'][^>]*href=["\']manifest\.webmanifest["\']', index_html, flags=re.IGNORECASE):
        failures.append('index.html missing <link rel="manifest" href="manifest.webmanifest">')
    if not re.search(r'<link\s+[^>]*rel=["\']preload["\'][^>]*href=["\']src/styles/base\.css["\']', index_html, flags=re.IGNORECASE):
        failures.append('index.html missing HTTP/2 preload for src/styles/base.css')
    if not re.search(r'<link\s+[^>]*rel=["\']preload["\'][^>]*href=["\']src/app\.js["\']', index_html, flags=re.IGNORECASE):
        failures.append('index.html missing HTTP/2 preload for src/app.js')
    if re.search(r'<link\b', offline_html, flags=re.IGNORECASE):
        failures.append('dist/Sophos-Portfolio-VN-Offline.html contains unstripped <link> tag(s)')

    for label, doc in [("index.html", index_html), ("dist/Sophos-Portfolio-VN-Offline.html", offline_html)]:
        for dom_id in EXPECTED_MOUNT_IDS:
            if not re.search(rf'id=["\']{re.escape(dom_id)}["\']', doc):
                failures.append(f"{label} missing element id=#{dom_id}")

    app_js = (ROOT_DIR / "src/app.js").read_text(encoding="utf-8")
    drawer_js = (ROOT_DIR / "src/components/drawer.js").read_text(encoding="utf-8")

    if "getElementById('app')" not in app_js or "getElementById('sp-toast-root')" not in app_js:
        failures.append("src/app.js does not reference #app or #sp-toast-root as expected")
    if "getElementById('sp-drawer-root')" not in drawer_js:
        failures.append("src/components/drawer.js does not reference #sp-drawer-root")

    for rel in EXPECTED_JS_ORDER:
        src = (ROOT_DIR / rel).read_text(encoding="utf-8")
        if not src.lstrip().startswith("window.SP = window.SP || {};"):
            failures.append(f"{rel} does not start with 'window.SP = window.SP || {{}};'")
        if re.search(r'^\s*(?:import|export)\s+', src, flags=re.MULTILINE):
            failures.append(f"{rel} contains ES module import/export syntax (breaks file:// classic scripts)")

    # Check zero leftover legacy/dark tokens in UI HTML, CSS, JS, and offline bundle UI blocks
    scan_paths = [INDEX_PATH, OFFLINE_PATH] + [ROOT_DIR / p for p in EXPECTED_CSS_ORDER + EXPECTED_JS_ORDER]
    for path in scan_paths:
        content = path.read_text(encoding="utf-8")
        for token in FORBIDDEN_MODE_TOKENS:
            if token in content:
                failures.append(f"Forbidden removed UI token '{token}' found in {path.relative_to(ROOT_DIR)}")

    # Check zero unverified regulatory references ("Nghị định 13" / "NĐ-CP") and 2026 legacy ban across src/, index.html, dist bundle, and README.md
    reg_pattern = re.compile(r"nghị\s+định\s+13|nđ-?cp", re.IGNORECASE)
    legacy_2026_patterns = [
        ("legacy Intercept X naming", re.compile(r"intercept\s*x", re.IGNORECASE)),
        ("legacy 350+ integration metric", re.compile(r"350\+?\s*(?:nguồn|tích\s+hợp|bộ\s+kết\s+nối|công\s+cụ)", re.IGNORECASE)),
        ("legacy MDR Essentials/Complete tier", re.compile(r"mdr\s+(?:essentials|complete)", re.IGNORECASE)),
        ("legacy Email Security/Advanced tier", re.compile(r"email\s+(?:security|advanced)", re.IGNORECASE)),
        ("legacy Mobile Standard/Advanced tier", re.compile(r"mobile\s+(?:standard|advanced)", re.IGNORECASE)),
    ]
    reg_scan_paths = sorted(p for p in (ROOT_DIR / "src").rglob("*") if p.is_file()) + [
        INDEX_PATH,
        OFFLINE_PATH,
        ROOT_DIR / "README.md",
    ]
    for path in reg_scan_paths:
        content = path.read_text(encoding="utf-8")
        reg_match = reg_pattern.search(content)
        if reg_match:
            failures.append(
                f"Forbidden regulatory reference '{reg_match.group(0)}' found in {path.relative_to(ROOT_DIR)}"
            )
        for leg_label, leg_rx in legacy_2026_patterns:
            leg_match = leg_rx.search(content)
            if leg_match:
                failures.append(
                    f"Forbidden {leg_label} '{leg_match.group(0)}' found in {path.relative_to(ROOT_DIR)}"
                )

    # Full-repo R3 Vietnamese copy regression guards across index.html and all JS modules/models
    r3_patterns = [
        ("R3 redundant hơn before + number", re.compile(r"\bhơn\s+\d[\d.,]*\+", re.IGNORECASE)),
        ("R3 non-standard hòm thư", re.compile(r"hòm\s+thư", re.IGNORECASE)),
        ("R3 casual đường link", re.compile(r"bấm\s+vào\s+đường\s+link|đường\s+link", re.IGNORECASE)),
        ("R3 mistranslated lateral movement", re.compile(r"di\s+chuyển\s+ngang|lưu\s+lượng\s+ngang\s+hàng", re.IGNORECASE)),
        ("R3 mistranslated DGA protocol", re.compile(r"giao\s+thức\s+DGA", re.IGNORECASE)),
        ("R3 redundant trước đây là Sophos Central", re.compile(r"trước\s+đây\s+là\s+Sophos\s+Central", re.IGNORECASE)),
        ("R3 non-standard tệp tin / tập tin", re.compile(r"\bt[ệậ]p\s+tin\b", re.IGNORECASE)),
        ("R3 Pre-Sales calque bản địa AI", re.compile(r"bản\s+địa\s+AI", re.IGNORECASE)),
        ("R3 Pre-Sales calque AI tác tử", re.compile(r"AI\s+tác\s+tử", re.IGNORECASE)),
        ("R3 Pre-Sales calque chuyên gia con người", re.compile(r"chuyên\s+gia\s+con\s+người", re.IGNORECASE)),
        ("R3 Pre-Sales calque mệt mỏi cảnh báo", re.compile(r"mệt\s+mỏi\s+cảnh\s+báo", re.IGNORECASE)),
        ("R3 Pre-Sales calque danh tính phi con người", re.compile(r"danh\s+tính\s+phi\s+con\s+người", re.IGNORECASE)),
        ("R3 Pre-Sales mistranslated parsers", re.compile(r"bộ\s+giải\s+mã\s*\(\s*parsers\s*\)", re.IGNORECASE)),
        ("R3 Pre-Sales mistranslated ứng dụng ẩn danh", re.compile(r"ứng\s+dụng\s+ẩn\s+danh", re.IGNORECASE)),
        ("R3 Pre-Sales calque vi-đường hầm", re.compile(r"vi-đường\s+hầm", re.IGNORECASE)),
        ("R3 Pre-Sales calque kênh cứu hộ", re.compile(r"kênh\s+cứu\s+hộ", re.IGNORECASE)),
        ("R3 internal coaching leak Kịch bản trình bày", re.compile(r"Kịch\s+bản\s+trình\s+bày", re.IGNORECASE)),
        ("R3 internal coaching leak Điểm cần nhấn:", re.compile(r"Điểm\s+cần\s+nhấn:", re.IGNORECASE)),
    ]
    r3_scan_paths = [INDEX_PATH] + [ROOT_DIR / rel for rel in EXPECTED_JS_ORDER]
    for path in r3_scan_paths:
        content = path.read_text(encoding="utf-8")
        for r3_label, r3_rx in r3_patterns:
            r3_match = r3_rx.search(content)
            if r3_match:
                failures.append(
                    f"{r3_label} '{r3_match.group(0)}' found in {path.relative_to(ROOT_DIR)}"
                )

    ui_paths = [INDEX_PATH, ROOT_DIR / "src/data/taxonomy.js"] + [ROOT_DIR / p for p in EXPECTED_CSS_ORDER] + [
        ROOT_DIR / p
        for p in EXPECTED_JS_ORDER
        if not p.startswith("src/data/")
    ]
    for path in ui_paths:
        lowered = path.read_text(encoding="utf-8").lower()
        for hex_code in FORBIDDEN_DARK_HEXES:
            if hex_code in lowered:
                failures.append(f"Dark/neon hex '{hex_code}' found in UI file {path.relative_to(ROOT_DIR)}")

    # Also verify no dark/neon hexes inside offline bundle's <style> or UI <script> blocks
    bundle_ui_blocks = re.findall(r'<style\b[^>]*>(.*?)</style>', offline_html, flags=re.IGNORECASE | re.DOTALL)
    bundle_ui_blocks += [
        m.group(1)
        for m in re.finditer(
            r'<script\b[^>]*data-src=["\']src/(?:components|app\.js)[^"\']*["\'][^>]*>(.*?)</script>',
            offline_html,
            flags=re.IGNORECASE | re.DOTALL,
        )
    ]
    bundle_ui_text = "\n".join(bundle_ui_blocks).lower()
    for hex_code in FORBIDDEN_DARK_HEXES:
        if hex_code in bundle_ui_text:
            failures.append(f"Dark/neon hex '{hex_code}' found in offline bundle UI blocks")

    # Check presentation mode clearance & UX invariants in CSS
    base_css = (ROOT_DIR / "src/styles/base.css").read_text(encoding="utf-8")
    drawer_css = (ROOT_DIR / "src/styles/drawer.css").read_text(encoding="utf-8")
    wheel_css = (ROOT_DIR / "src/styles/wheel.css").read_text(encoding="utf-8")
    fusion_css = (ROOT_DIR / "src/styles/fusion.css").read_text(encoding="utf-8")
    network3d_css = (ROOT_DIR / "src/styles/network3d.css").read_text(encoding="utf-8")

    if "overflow-x: clip;" not in base_css:
        failures.append("src/styles/base.css: html, body must use overflow-x: clip; (not overflow-x: hidden) for sticky")
    if ".sp-btn:disabled" not in base_css:
        failures.append("src/styles/base.css: missing .sp-btn:disabled styling")
    if not re.search(
        r'\.sp-view-container\.is-wheel-view,\s*\.sp-view-container\.is-network3d-view\s*\{[^}]*max-width:\s*100%;',
        base_css,
        flags=re.DOTALL,
    ):
        failures.append("src/styles/base.css: .sp-view-container.is-network3d-view must allow full width (max-width: 100%;)")
    if ".sp-net3d-workspace.is-inspector-collapsed" not in network3d_css:
        failures.append("src/styles/network3d.css: missing .sp-net3d-workspace.is-inspector-collapsed styling")
    if "border-bottom: none;" in wheel_css:
        failures.append("src/styles/wheel.css: found border-bottom: none; (must not clip Inspector Section 05 border)")
    for base_tok in (".sp-pres-bar-inner", ".sp-pres-peek-pill", ".sp-presentation-bar.is-revealed", ".sp-version-tag"):
        if base_tok not in base_css:
            failures.append(f"src/styles/base.css: missing {base_tok} styling")

    # Check 3-way version sync across src/app.js, CHANGELOG.md (latest released tag), and README.md
    changelog_text = (ROOT_DIR / "CHANGELOG.md").read_text(encoding="utf-8")
    readme_text = (ROOT_DIR / "README.md").read_text(encoding="utf-8")
    m_app_ver = re.search(r"DEFAULT_APP_VERSION\s*=\s*['\"]([^'\"]+)['\"]", app_js)
    m_cl_ver = re.search(r"^##\s+\[(\d+\.\d+\.\d+(?:-[^\]]+)?)\]", changelog_text, flags=re.MULTILINE)
    m_rm_ver = re.search(r"\*\*Phiên bản:\*\*\s*`([^`]+)`", readme_text)
    if not m_app_ver or not m_cl_ver or not m_rm_ver:
        failures.append(
            f"Missing version declaration(s): app.js={bool(m_app_ver)}, CHANGELOG.md={bool(m_cl_ver)}, README.md={bool(m_rm_ver)}"
        )
    else:
        app_ver = m_app_ver.group(1).strip()
        cl_ver = f"v{m_cl_ver.group(1).strip()}"
        rm_ver = m_rm_ver.group(1).strip()
        if not (app_ver == cl_ver == rm_ver):
            failures.append(
                f"Version mismatch across repo: src/app.js={app_ver}, CHANGELOG.md={cl_ver}, README.md={rm_ver}"
            )
    if not re.search(r'@media\s*\(\s*max-width:\s*1240px\s*\)\s*\{\s*\.sp-inspector-pane\s*\{', wheel_css):
        failures.append("src/styles/wheel.css: missing @media (max-width: 1240px) .sp-inspector-pane sticky top offset")
    for cls_tok in (
        ".sp-licensing-section",
        ".sp-lic-header-row",
        ".sp-lic-model-badge",
        ".sp-lic-prereq-box",
        ".sp-lic-meta-grid",
        ".sp-prereq-chip",
        ".sp-seg-tag",
        ".sp-tag-segment",
        ".sp-included-links-wrap",
        ".sp-included-chip",
    ):
        if cls_tok not in drawer_css:
            failures.append(f"src/styles/drawer.css: missing {cls_tok} styling")
    for w_tok in (
        ".sp-inspector-lic-pill",
        ".is-included",
        ".is-prereq",
        ".is-partner",
        ".is-ring-highlighted",
        ".is-ring-linked",
        ".sp-wheel-core-pill",
        ".sp-wheel-view-switch",
        ".sp-wheel-workspace.is-presentation-view",
        "--sp-spotlight-w",
        ".sp-hover-popover",
        ".sp-hover-popover.is-visible",
        ".sp-hover-popover.is-layered-pitch",
        ".is-presentation-view .sp-hover-popover",
        ".is-presentation-view .sp-hover-popover.is-layered-pitch",
        ".sp-hover-popover-lic.is-included",
        ".sp-pop-core-chip",
        ".sp-pop-addon-chip",
        ".sp-tier-ladder",
        ".sp-visual-kpi-strip",
        ".sp-visual-tile-grid",
        ".sp-visual-tile",
        ".sp-pop-standout-list",
        ".sp-spot-core-grid",
        ".sp-stage-layer-dock",
        ".sp-stage-kpi-bar",
        ".sp-spotlight-backdrop",
        ".sp-spotlight-modal",
        ".sp-spotlight-accent",
        ".sp-spotlight-progress",
        ".sp-spotlight-headline",
        ".sp-spotlight-lic.is-included",
        ".sp-spotlight-lic.is-prereq",
        ".sp-spotlight-quick-actions",
        ".sp-spotlight-expand-btn",
        ".sp-wheel-autofocus-btn",
        ".sp-focus-stage-backdrop",
        ".sp-focus-stage-shell",
        ".sp-focus-stage-grid",
        ".sp-orbit-stage",
        ".sp-orbit-core",
        ".sp-orbit-kpi-strip",
        ".sp-orbit-ribbon",
        ".sp-focus-lic-features",
        ".sp-lic-bottom-strip",
        ".sp-focus-hw-card.is-current",
        ".sp-focus-step-btn",
        ".sp-node-included-badge",
        ".sp-node-addon-dot",
        ".sp-core-center-aura",
    ):
        if w_tok not in wheel_css:
            failures.append(f"src/styles/wheel.css: missing {w_tok} styling")
    if "backdrop-filter:" not in wheel_css:
        failures.append("src/styles/wheel.css: missing frosted-glass backdrop-filter styling")

    wheel_js = (ROOT_DIR / "src/components/wheel.js").read_text(encoding="utf-8")
    if "product.id === 'sophos-firewall'" in wheel_js or 'product.id === "sophos-firewall"' in wheel_js:
        failures.append("src/components/wheel.js: must be 100% data-driven without sophos-firewall hardcoding")
    lic_guide_js = (ROOT_DIR / "src/components/license-guide.js").read_text(encoding="utf-8")
    epp_compare_js = (ROOT_DIR / "src/data/epp-compare.js").read_text(encoding="utf-8")
    licensing_js = (ROOT_DIR / "src/data/licensing.js").read_text(encoding="utf-8")
    if "1.000U ở XGS 8500" in lic_guide_js or "đến 1.000 User" in lic_guide_js or "5 đến 500 User" not in lic_guide_js:
        failures.append("src/components/license-guide.js: Workspace Protection Xstream Plus max must stay synced at 500 Users")
    if "Wi-Fi AP6 Controller" in lic_guide_js or "quản lý Wi-Fi AP6" in lic_guide_js:
        failures.append("src/components/license-guide.js: Firewall Base License must not claim AP6 Wireless Controller")
    if "Integrated Wireless Controller (AP6 Series)" in epp_compare_js or "Sophos Network Detection and Response (NDR)', 'Phát hiện và ứng phó mối đe dọa trên mạng (NDR)', 'xdr-opt'" in epp_compare_js:
        failures.append("src/data/epp-compare.js: Firewall row 5 (AP6) or NDR standalone ('all-opt') out of sync")
    if "tặng kèm" in licensing_js:
        failures.append("src/data/licensing.js: must use 'bao gồm sẵn' instead of promotional 'tặng kèm'")
    for arc_tok in (".sp-sync-arcs", "sp-sync-arcs", "drawSyncArcs", ".sp-sync-arc-line", "sp-sync-arc-line", ".sp-sync-dot", "sp-sync-dot", "renderCornerLogoSvg", 'opacity="0.92"'):
        for tgt_label, tgt_txt in (
            ("src/components/wheel.js", wheel_js),
            ("src/styles/wheel.css", wheel_css),
            ("dist/Sophos-Portfolio-VN-Offline.html", offline_html),
        ):
            if arc_tok in tgt_txt:
                failures.append(f"Removed sync-arc/corner-logo token '{arc_tok}' found in {tgt_label}")

    if not re.search(
        r'\.sp-inspector-metrics\s*\{[^}]*grid-template-columns:\s*repeat\(\s*2\s*,\s*minmax\(\s*0\s*,\s*1fr\s*\)\s*\)',
        wheel_css,
        flags=re.DOTALL,
    ):
        failures.append("src/styles/wheel.css: .sp-inspector-metrics must use repeat(2, minmax(0, 1fr)) for 2x2 grid")

    m_pres_edge = re.search(
        r'body\.sp-presentation-mode\s+\.sp-wheel-workspace\s*\{[^}]*padding-top:\s*0;',
        wheel_css,
        flags=re.DOTALL,
    )
    m_pres_height = re.search(
        r'body\.sp-presentation-mode\s+\.sp-wheel-pane\s*\{[^}]*height:\s*calc\(\s*100vh\s*-\s*16px\s*\);',
        wheel_css,
        flags=re.DOTALL,
    )
    if not m_pres_edge or not m_pres_height:
        failures.append(
            "src/styles/wheel.css: body.sp-presentation-mode must enforce edge-to-edge padding-top: 0 and height: calc(100vh - 16px) on .sp-wheel-pane"
        )

    if not re.search(
        r'\.sp-view-container\.is-fusion-view\s*\{[^}]*max-width:\s*100%;',
        fusion_css,
        flags=re.DOTALL,
    ):
        failures.append("src/styles/fusion.css: .sp-view-container.is-fusion-view must allow full width (max-width: 100%;)")
    if not re.search(
        r'\.sp-fusion-stage\s*\{[^}]*position:\s*relative;[^}]*overflow-y:\s*auto;',
        fusion_css,
        flags=re.DOTALL,
    ):
        failures.append("src/styles/fusion.css: .sp-fusion-stage must set position: relative; and overflow-y: auto;")
    if not re.search(
        r'body\.sp-presentation-mode\s+\.sp-fusion-pane\s*\{[^}]*height:\s*calc\(\s*100vh\s*-\s*16px\s*\);',
        fusion_css,
        flags=re.DOTALL,
    ):
        failures.append("src/styles/fusion.css: body.sp-presentation-mode .sp-fusion-pane must enforce height: calc(100vh - 16px);")
    for f_tok in (
        ".sp-fusion-workspace.is-presentation-view",
        ".sp-fusion-tier--services",
        ".sp-fusion-tier--controls",
        ".sp-fusion-tier--intel",
        ".sp-fusion-card.is-included",
        ".sp-fusion-card.is-prereq",
        ".sp-fusion-tier-bar",
        ".sp-fusion-tier-bar.is-included",
        ".sp-fusion-foundation-btn",
    ):
        if f_tok not in fusion_css:
            failures.append(f"src/styles/fusion.css: missing {f_tok} styling")

    # Modern 2025/2026 zero-dependency Web Platform UI/UX checks
    for tok in ("color-scheme: light", "scrollbar-gutter: stable", "text-wrap: balance", "tabular-nums", "linear(", "::view-transition-"):
        if tok not in base_css:
            failures.append(f"src/styles/base.css: missing modern CSS token '{tok}'")
    for tok in ("color-mix(in oklch", "100dvh", "@container", "@starting-style", "view-transition-name: sp-fusion-wheel"):
        if tok not in wheel_css:
            failures.append(f"src/styles/wheel.css: missing modern CSS token '{tok}'")
    for tok in ("100dvh", "@container", "view-transition-name: sp-fusion-board"):
        if tok not in fusion_css:
            failures.append(f"src/styles/fusion.css: missing modern CSS token '{tok}'")
    for tok in ("color-mix(in oklch", "animation-timeline: view()", "is-closing"):
        if tok not in drawer_css:
            failures.append(f"src/styles/drawer.css: missing modern CSS token '{tok}'")
    for tok in ("100dvh", "container-type: inline-size"):
        if tok not in network3d_css:
            failures.append(f"src/styles/network3d.css: missing modern CSS token '{tok}'")

    licensing_css = (ROOT_DIR / "src/styles/licensing.css").read_text(encoding="utf-8")
    if "@media print" not in licensing_css:
        failures.append("src/styles/licensing.css: missing @media print rules for BOM PDF export")
    for lic_tok in (
        ".sp-lic-industry-cards",
        ".sp-lic-industry-callout",
        ".sp-lic-bw-slot",
        ".sp-lic-bw-panel",
        ".sp-lic-bw-verdict",
        ".sp-lic-prop-sheet",
        ".sp-lic-prop-tco-box",
        ".sp-lic-prop-appendix",
    ):
        if lic_tok not in licensing_css:
            failures.append(f"src/styles/licensing.css: missing {lic_tok} styling")
    if ".sp-view-container.is-licensing-view" not in (base_css + "\n" + licensing_css):
        failures.append("Missing .sp-view-container.is-licensing-view styling (must be separate from base.css wheel/network3d rule)")

    # PWA manifest & Service Worker checks
    manifest_text = (ROOT_DIR / "manifest.webmanifest").read_text(encoding="utf-8")
    try:
        manifest_obj = json.loads(manifest_text)
        if manifest_obj.get("display") != "standalone":
            failures.append("manifest.webmanifest: display must equal 'standalone'")
        if not isinstance(manifest_obj.get("icons"), list) or len(manifest_obj["icons"]) < 1:
            failures.append("manifest.webmanifest: icons must be a non-empty list")
    except json.JSONDecodeError as exc:
        failures.append(f"manifest.webmanifest invalid JSON: {exc}")

    sw_text = (ROOT_DIR / "sw.js").read_text(encoding="utf-8")
    if "CACHE_VERSION" not in sw_text:
        failures.append("sw.js: missing CACHE_VERSION")
    for req_asset in EXPECTED_CSS_ORDER + EXPECTED_JS_ORDER:
        if f"'./{req_asset}'" not in sw_text:
            failures.append(f"sw.js: CORE_ASSETS missing './{req_asset}'")

    epp_compare_css = (ROOT_DIR / "src/styles/epp-compare.css").read_text(encoding="utf-8")
    for epc_tok in (
        ".sp-view-container.is-epp-compare-view",
        ".sp-epc-subnav",
        ".sp-epc-hero",
        ".sp-epc-tier-card",
        ".sp-epc-tier-grid.is-fw-grid",
        ".sp-epc-table",
        ".sp-epc-pill",
        ".sp-epc-split-head-grid",
        ".sp-epc-stacked-bar",
        ".sp-epc-pair-grid",
    ):
        if epc_tok not in epp_compare_css:
            failures.append(f"src/styles/epp-compare.css: missing {epc_tok} styling")

    lg_css = (ROOT_DIR / "src/styles/license-guide.css").read_text(encoding="utf-8")
    for lg_tok in (
        ".sp-view-container.is-license-guide-view",
        ".sp-lg-workspace",
        ".sp-lg-pillar-grid",
        ".sp-lg-formula-stage",
        ".sp-lg-bundle-table",
        ".sp-lg-sizing-grid",
        ".sp-lg-ha-grid",
        ".sp-lg-spotlight-modal",
        "outline: none",
    ):
        if lg_tok not in lg_css:
            failures.append(f"src/styles/license-guide.css: missing {lg_tok} styling")

    workflow_path = ROOT_DIR / ".github/workflows/deploy-pages.yml"
    if not workflow_path.is_file():
        failures.append("Missing .github/workflows/deploy-pages.yml CI/CD workflow")
    else:
        wf_text = workflow_path.read_text(encoding="utf-8")
        for wf_tok in (
            "actions/deploy-pages@v4",
            "cloudflare/wrangler-action@v3",
            "pages deploy _site_cf",
            "_headers",
            "manifest.webmanifest",
            "sw.js",
            "CLOUDFLARE_API_TOKEN",
            "CLOUDFLARE_ACCOUNT_ID",
        ):
            if wf_tok not in wf_text:
                failures.append(f".github/workflows/deploy-pages.yml: missing '{wf_tok}'")
        in_run_block = False
        run_indent = 0
        for line_no, raw_line in enumerate(wf_text.splitlines(), start=1):
            stripped = raw_line.strip()
            indent = len(raw_line) - len(raw_line.lstrip(" "))
            if in_run_block:
                if stripped and indent <= run_indent:
                    in_run_block = False
                elif "${{" in raw_line:
                    failures.append(
                        f".github/workflows/deploy-pages.yml:{line_no}: unsafe direct expression '${{{{' inside run: block"
                    )
            if not in_run_block and re.match(r"^run:\s*\|", stripped):
                in_run_block = True
                run_indent = indent
            elif not in_run_block and re.match(r"^run:\s+", stripped) and "${{" in raw_line:
                failures.append(
                    f".github/workflows/deploy-pages.yml:{line_no}: unsafe direct expression '${{{{' on single-line run:"
                )

    return [
        f"HTML/IDs: CSS({len(css_refs)}) & JS({len(js_refs)}) order exact; HTTP/2 preloads verified & stripped in bundle; 2x2 metrics grid; 0 dark/legacy-2025/arc/NĐ-13 tokens"
    ]


def check_offline_purity(failures: list[str]) -> list[str]:
    patterns = [
        ("external <script src>", re.compile(r'<script[^>]+src=["\']\s*(?:https?:|//)', re.IGNORECASE)),
        ("external <link href>", re.compile(r'<link[^>]+href=["\']\s*(?:https?:|//)', re.IGNORECASE)),
        ("external @import", re.compile(r'@import\s+(?:url\s*\()?\s*["\']?\s*(?:https?:|//)', re.IGNORECASE)),
        ("external CSS url()", re.compile(r'url\(\s*["\']?\s*(?:https?:|//)', re.IGNORECASE)),
    ]

    targets = [INDEX_PATH, OFFLINE_PATH, ROOT_DIR / "manifest.webmanifest", ROOT_DIR / "sw.js"] + [
        ROOT_DIR / p for p in EXPECTED_CSS_ORDER + EXPECTED_JS_ORDER
    ]
    hits = []
    for path in targets:
        text = path.read_text(encoding="utf-8")
        for label, rx in patterns:
            matches = rx.findall(text)
            if matches:
                hits.append(f"{path.relative_to(ROOT_DIR)} ({label}: {matches[:3]})")

    if hits:
        failures.append(f"Offline purity violation(s): {hits}")

    offline_html = OFFLINE_PATH.read_text(encoding="utf-8")
    if re.search(r'<link\s+[^>]*rel=["\']stylesheet["\'][^>]*href=', offline_html, flags=re.IGNORECASE):
        failures.append("dist/Sophos-Portfolio-VN-Offline.html still contains external/local <link rel='stylesheet' href=...>")
    if re.search(r'<script[^>]*\ssrc=', offline_html, flags=re.IGNORECASE):
        failures.append("dist/Sophos-Portfolio-VN-Offline.html still contains <script src=...>")
    if "window.SP_IS_STANDALONE = true;" not in offline_html:
        failures.append("dist/Sophos-Portfolio-VN-Offline.html missing window.SP_IS_STANDALONE = true;")
    if "window.SP_APP_VERSION =" not in offline_html or "window.SP_APP_META =" not in offline_html:
        failures.append("dist/Sophos-Portfolio-VN-Offline.html missing window.SP_APP_VERSION or window.SP_APP_META injection")

    size_kb = OFFLINE_PATH.stat().st_size / 1024.0

    # Verify build_offline.py path-traversal prefix boundary & HTML5 </script> escaping guards
    import importlib.util
    spec = importlib.util.spec_from_file_location("build_offline_mod", ROOT_DIR / "scripts" / "build_offline.py")
    if spec and spec.loader:
        bo_mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(bo_mod)
        sibling_dir_name = ROOT_DIR.resolve().name + "-evil"
        traversal_blocked = False
        try:
            bo_mod.read_local_asset(f"../{sibling_dir_name}/leak.js")
        except ValueError:
            traversal_blocked = True
        if not traversal_blocked:
            failures.append("build_offline.read_local_asset failed to block sibling-prefix path traversal")
        escaped_probe = bo_mod.escape_inline_script(r'var s = "\\</script><script>alert(1)</script>";')
        if re.search(r"</script", escaped_probe, flags=re.IGNORECASE):
            failures.append("build_offline.escape_inline_script left unescaped </script in output")

    return [f"Offline Purity: 0 external CDNs/URLs across source + bundle ({size_kb:.1f} KB standalone)"]


def build_jxa_runner(
    js_paths: list[Path] | None = None,
    inline_scripts: list[str] | None = None,
    pre_boot_js: str = "",
    custom_checks_js: str | None = None,
) -> str:
    """Create a JXA script with a faithful lightweight DOM mock to validate syntax and runtime."""
    mock_dom_js = r"""
ObjC.import('Foundation');

function readTextFile(path) {
  var err = Ref();
  var str = $.NSString.stringWithContentsOfFileEncodingError(path, $.NSUTF8StringEncoding, err);
  if (!str) {
    throw new Error('Cannot read file: ' + path);
  }
  return ObjC.unwrap(str);
}

var __listeners = {};
var __winListeners = {};
var __storage = {};

function makeClassList(el) {
  return {
    add: function () {
      var parts = (el.className || '').split(/\s+/).filter(Boolean);
      for (var i = 0; i < arguments.length; i++) {
        if (parts.indexOf(arguments[i]) === -1) parts.push(arguments[i]);
      }
      el.className = parts.join(' ');
    },
    remove: function () {
      var parts = (el.className || '').split(/\s+/).filter(Boolean);
      for (var i = 0; i < arguments.length; i++) {
        var idx = parts.indexOf(arguments[i]);
        if (idx !== -1) parts.splice(idx, 1);
      }
      el.className = parts.join(' ');
    },
    contains: function (c) {
      return (el.className || '').split(/\s+/).indexOf(c) !== -1;
    }
  };
}

function parseOpeningTagElements(html, matchFn) {
  var results = [];
  var tagRe = /<([a-zA-Z0-9_-]+)([^>]*?)>/g;
  var tm;
  while ((tm = tagRe.exec(String(html || ''))) !== null) {
    var tag = tm[1];
    var rawAttrs = tm[2] || '';
    var attrs = {};
    var attrRe = /([a-zA-Z0-9_:-]+)=(?:"([^"]*)"|'([^']*)')/g;
    var am;
    while ((am = attrRe.exec(rawAttrs)) !== null) {
      attrs[am[1]] = am[2] != null ? am[2] : (am[3] || '');
    }
    if (matchFn(tag, attrs)) {
      var node = makeEl(tag, attrs.id || '');
      node.attributes = attrs;
      node.className = attrs['class'] || '';
      results.push(node);
    }
  }
  return results;
}

function makeEl(tag, id) {
  var _inner = '';
  var _cachedSub = {};
  var _cachedAll = {};
  var _evListeners = {};
  var el = {
    tagName: String(tag || 'DIV').toUpperCase(),
    id: id || '',
    className: '',
    style: {},
    value: '',
    checked: false,
    hidden: false,
    children: [],
    parentNode: null,
    attributes: {},
    setAttribute: function (k, v) {
      el.attributes[k] = String(v);
      if (k === 'id') el.id = String(v);
      if (k === 'class') el.className = String(v);
    },
    getAttribute: function (k) {
      if (k === 'id') return el.id;
      if (k === 'class') return el.className;
      return Object.prototype.hasOwnProperty.call(el.attributes, k) ? el.attributes[k] : null;
    },
    appendChild: function (child) {
      if (child && child.__isFragment) {
        child.children.forEach(function (c) {
          c.parentNode = el;
          el.children.push(c);
        });
        return child;
      }
      if (child) {
        child.parentNode = el;
        el.children.push(child);
      }
      return child;
    },
    removeChild: function (child) {
      var idx = el.children.indexOf(child);
      if (idx !== -1) el.children.splice(idx, 1);
      return child;
    },
    contains: function () { return true; },
    addEventListener: function (ev, fn) {
      if (!ev || typeof fn !== 'function') return;
      _evListeners[ev] = _evListeners[ev] || [];
      _evListeners[ev].push(fn);
    },
    dispatchEvent: function (evOrType) {
      var ev = (evOrType && typeof evOrType === 'object')
        ? evOrType
        : { type: String(evOrType || '') };
      if (!ev.stopPropagation) ev.stopPropagation = function () {};
      if (!ev.preventDefault) ev.preventDefault = function () {};
      if (ev.pointerType === undefined) ev.pointerType = 'mouse';
      if (!ev.target) ev.target = el;
      var list = _evListeners[ev.type] || [];
      for (var i = 0; i < list.length; i++) {
        list[i].call(el, ev);
      }
      return true;
    },
    focus: function () {},
    scrollIntoView: function () {},
    closest: function () { return null; },
    getBoundingClientRect: function () {
      return { left: 0, top: 0, width: 1280, height: 800, right: 1280, bottom: 800 };
    },
    querySelector: function (sel) {
      var mClass = sel && sel.match(/^\.([a-zA-Z0-9_-]+)$/);
      if (mClass) {
        var cls = mClass[1];
        if (_inner.indexOf(cls) === -1) return null;
        if (!_cachedSub[sel]) {
          var sub = makeEl('div');
          sub.innerHTML = _inner;
          sub.parentNode = el;
          _cachedSub[sel] = sub;
        }
        return _cachedSub[sel];
      }
      var mAttr = sel && sel.match(/^\[([a-zA-Z0-9_-]+)(?:="([^"]*)")?\]$/);
      if (mAttr) {
        var aName = mAttr[1];
        var aVal = mAttr[2];
        var needle = aVal !== undefined ? (aName + '="' + aVal + '"') : (aName + '=');
        if (_inner.indexOf(needle) === -1) return null;
        if (!_cachedSub[sel]) {
          var subA = makeEl('div');
          subA.innerHTML = _inner;
          subA.parentNode = el;
          _cachedSub[sel] = subA;
        }
        return _cachedSub[sel];
      }
      return null;
    },
    querySelectorAll: function (sel) {
      if (!sel || !_inner) return [];
      if (Object.prototype.hasOwnProperty.call(_cachedAll, sel)) {
        return _cachedAll[sel];
      }
      var mClass = sel.match(/^\.([a-zA-Z0-9_-]+)$/);
      if (mClass) {
        var targetCls = mClass[1];
        var matchedByCls = parseOpeningTagElements(_inner, function (_tag, attrs) {
          var parts = String(attrs['class'] || '').split(/\s+/);
          return parts.indexOf(targetCls) !== -1;
        });
        _cachedAll[sel] = matchedByCls;
        return matchedByCls;
      }
      var mAttr = sel.match(/^\[([a-zA-Z0-9_-]+)(?:="([^"]*)")?\]$/);
      if (mAttr) {
        var attrName = mAttr[1];
        var attrVal = mAttr[2];
        var matchedByAttr = parseOpeningTagElements(_inner, function (_tag, attrs) {
          if (!Object.prototype.hasOwnProperty.call(attrs, attrName)) return false;
          return attrVal === undefined ? true : attrs[attrName] === attrVal;
        });
        _cachedAll[sel] = matchedByAttr;
        return matchedByAttr;
      }
      return [];
    }
  };
  el.classList = makeClassList(el);
  Object.defineProperty(el, 'innerHTML', {
    get: function () { return _inner; },
    set: function (val) {
      _inner = String(val == null ? '' : val);
      _cachedSub = {};
      _cachedAll = {};
    }
  });
  Object.defineProperty(el, 'textContent', {
    get: function () { return _inner; },
    set: function (val) {
      _inner = String(val == null ? '' : val);
      _cachedSub = {};
      _cachedAll = {};
    }
  });
  return el;
}

var __domById = {
  'app': makeEl('div', 'app'),
  'sp-drawer-root': makeEl('div', 'sp-drawer-root'),
  'sp-toast-root': makeEl('div', 'sp-toast-root'),
  'sp-seed-override': makeEl('script', 'sp-seed-override'),
  'sp-header': makeEl('header', 'sp-header'),
  'sp-mode-banner': makeEl('div', 'sp-mode-banner'),
  'sp-presentation-bar': makeEl('div', 'sp-presentation-bar'),
  'sp-main': makeEl('main', 'sp-main'),
  'sp-view-container': makeEl('div', 'sp-view-container')
};

var document = {
  readyState: 'complete',
  activeElement: null,
  fullscreenElement: null,
  hidden: false,
  body: makeEl('body', 'body'),
  documentElement: makeEl('html', 'html'),
  getElementById: function (id) {
    if (__domById[id]) return __domById[id];
    if (id === 'sp-toggle-fullscreen-btn' && __domById['sp-header']) {
      return __domById['sp-header'].querySelector('[id="sp-toggle-fullscreen-btn"]');
    }
    if ((id === 'sp-exit-pres-btn' || id === 'sp-pres-peek-btn') && __domById['sp-presentation-bar']) {
      return __domById['sp-presentation-bar'].querySelector('[id="' + id + '"]');
    }
    return null;
  },
  createElement: function (tag) { return makeEl(tag); },
  createElementNS: function (ns, tag) { return makeEl(tag); },
  createDocumentFragment: function () {
    var frag = { __isFragment: true, children: [] };
    frag.appendChild = function (c) { frag.children.push(c); return c; };
    return frag;
  },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  addEventListener: function (ev, fn) {
    __listeners[ev] = __listeners[ev] || [];
    __listeners[ev].push(fn);
  },
  removeEventListener: function (ev, fn) {
    if (!__listeners[ev]) return;
    var idx = __listeners[ev].indexOf(fn);
    if (idx !== -1) __listeners[ev].splice(idx, 1);
  }
};

var window = {
  SP: {},
  innerWidth: 1440,
  innerHeight: 900,
  devicePixelRatio: 1,
  location: {
    hash: '',
    protocol: 'file:',
    hostname: ''
  },
  localStorage: {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(__storage, k) ? __storage[k] : null; },
    setItem: function (k, v) { __storage[k] = String(v); },
    removeItem: function (k) { delete __storage[k]; }
  },
  addEventListener: function (ev, fn) {
    if (!ev || typeof fn !== 'function') return;
    __winListeners[ev] = __winListeners[ev] || [];
    __winListeners[ev].push(fn);
  },
  removeEventListener: function (ev, fn) {
    if (!__winListeners[ev]) return;
    var idx = __winListeners[ev].indexOf(fn);
    if (idx !== -1) __winListeners[ev].splice(idx, 1);
  },
  setTimeout: function () { return 0; },
  clearTimeout: function () {},
  confirm: function () { return true; }
};
var localStorage = window.localStorage;
var requestAnimationFrame = function (cb) { cb(); };
var setTimeout = window.setTimeout;
"""
    eval_lines = []
    if js_paths:
        for p in js_paths:
            escaped = json.dumps(str(p))
            eval_lines.append(f"eval(readTextFile({escaped}));")
    if inline_scripts:
        for idx, code in enumerate(inline_scripts):
            # Unescape defensive <\/script back to </script if present in string literals?
            # Actually valid JS string literal "<\/script" evaluates identically to "</script"!
            eval_lines.append(f"// inline block {idx}\neval({json.dumps(code)});")

    checks_js = r"""
var expectedIds = __EXPECTED_IDS__;
var expectedExtraIcons = __EXPECTED_EXTRA_ICONS__;
var report = {};

var cats = window.SP.CATEGORIES || [];
var ucs = window.SP.USE_CASES || [];
var layers = window.SP.CORE_LAYERS || [];
var segs = window.SP.SEGMENTS || [];
var right = window.SP.PRODUCTS_RIGHT || [];
var left = window.SP.PRODUCTS_LEFT || [];
var licDataMeta = window.SP.LICENSING_DATA || {};
var icons = window.SP.ICONS || {};

var allProducts = right.concat(left);
var sortedProducts = allProducts.slice().sort(function (a, b) {
  return a.wheelOrder - b.wheelOrder;
});

report.counts = {
  categories: cats.length,
  useCases: ucs.length,
  coreLayers: layers.length,
  segments: segs.length,
  productsRight: right.length,
  productsLeft: left.length,
  productsTotal: allProducts.length,
  iconsTotal: Object.keys(icons).length,
  industryPresets: (licDataMeta.INDUSTRY_PRESETS || []).length
};

var errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

function hasVietnamese(str) {
  return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/.test(String(str || ''));
}

assert(right.length === 8, 'PRODUCTS_RIGHT length expected 8, got ' + right.length);
assert(left.length === 8, 'PRODUCTS_LEFT length expected 8, got ' + left.length);
assert(allProducts.length === 16, 'Total seed products expected 16, got ' + allProducts.length);

var actualIds = sortedProducts.map(function (p) { return p.id; });
assert(JSON.stringify(actualIds) === JSON.stringify(expectedIds),
  'Clockwise product ID order mismatch: got ' + JSON.stringify(actualIds));

var actualOrders = sortedProducts.map(function (p) { return p.wheelOrder; });
assert(JSON.stringify(actualOrders) === JSON.stringify([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),
  'wheelOrder mismatch: got ' + JSON.stringify(actualOrders));

var catIds = {};
cats.forEach(function (c) { catIds[c.id] = true; });
var ucIds = {};
ucs.forEach(function (u) { ucIds[u.id] = true; });
var segSet = {};
segs.forEach(function (s) { segSet[s] = true; });
var prodIdSet = {};
allProducts.forEach(function (p) { prodIdSet[p.id] = true; });

assert(['endpoint','network','secops','identity','workspace','governance'].every(function (id) { return !!catIds[id]; }),
  'Missing expected category IDs');
assert(['anti-ransomware','soc-247','shadow-ai','hybrid-work','identity-breach','compliance','vciso-risk'].every(function (id) { return !!ucIds[id]; }),
  'Missing expected use case IDs');
assert(expectedExtraIcons.every(function (k) { return !!icons[k]; }),
  'Missing extra icon keys');

var EXPECTED_REQUIRES_BEFORE = {
  'sophos-managed-risk': ['sophos-mdr'],
  'sophos-ai-defense': ['sophos-edr', 'sophos-xdr', 'sophos-mdr'],
  'sophos-next-gen-siem': ['sophos-xdr', 'sophos-mdr']
};
var seenProductUcTitles = {};

sortedProducts.forEach(function (p) {
  assert(p.showOnWheel === true, p.id + ': showOnWheel must be true');
  assert(!Object.prototype.hasOwnProperty.call(p, 'featuredRingHighlight'),
    p.id + ': legacy featuredRingHighlight field must be removed');
  if (p.id === 'sophos-managed-risk') {
    assert(/tenable/i.test(p.poweredBy || ''), 'sophos-managed-risk must include Powered by tenable');
  }
  if (p.id === 'sophos-xdr') {
    assert(/secureworks/i.test(p.poweredBy || ''), 'sophos-xdr must include Powered by Secureworks');
  }
  assert(!!catIds[p.category], p.id + ': invalid category ' + p.category);
  assert(!!icons[p.iconKey], p.id + ': missing iconKey in ICONS: ' + p.iconKey);
  assert(Array.isArray(p.useCases) && p.useCases.length > 0, p.id + ': empty useCases');
  (p.useCases || []).forEach(function (u) {
    assert(!!ucIds[u], p.id + ': invalid useCase ' + u);
  });
  assert(Array.isArray(p.targetSegments) && p.targetSegments.length > 0, p.id + ': empty targetSegments');
  (p.targetSegments || []).forEach(function (s) {
    assert(!!segSet[s], p.id + ': invalid segment ' + s);
  });
  assert(Array.isArray(p.synchronizedWith) && p.synchronizedWith.length === 0,
    p.id + ': default seed synchronizedWith must be empty array [] (got ' + JSON.stringify(p.synchronizedWith) + ')');
  (p.synchronizedWith || []).forEach(function (sid) {
    assert(!!prodIdSet[sid], p.id + ': invalid synchronizedWith ID ' + sid);
    assert(sid !== p.id, p.id + ': self-reference in synchronizedWith');
  });

  // Completeness & Vietnamese checks
  assert(typeof p.shortSummary === 'string' && p.shortSummary.trim().length > 20 && hasVietnamese(p.shortSummary),
    p.id + ': shortSummary missing or not Vietnamese');
  assert(p.positioning && p.positioning.headline && p.positioning.whereItFits && p.positioning.idealCustomer,
    p.id + ': incomplete positioning');
  assert(hasVietnamese(p.positioning && p.positioning.headline), p.id + ': positioning.headline not Vietnamese');
  assert(Array.isArray(p.strengths) && p.strengths.length >= 3 && p.strengths.every(function (s) { return typeof s === 'string' && s.trim().length > 10 && hasVietnamese(s); }),
    p.id + ': strengths must have >= 3 non-empty Vietnamese strings');
  assert(typeof p.syncStory === 'string' && p.syncStory.trim().length > 20 && hasVietnamese(p.syncStory),
    p.id + ': syncStory missing or not Vietnamese');
  assert(!p.partnerKit, p.id + ': partnerKit must be removed');

  // Structured licensing schema checks
  var lic = p.licensing;
  assert(lic && typeof lic === 'object' && !Array.isArray(lic), p.id + ': missing structured licensing object');
  assert(typeof lic.model === 'string' && lic.model.trim().length > 3, p.id + ': licensing.model invalid');
  assert(Array.isArray(lic.packages) && lic.packages.length >= 1 && lic.packages.every(function (pkg) {
    return typeof pkg === 'string' && pkg.trim().length > 4;
  }), p.id + ': licensing.packages must be non-empty array of strings');
  assert(typeof lic.prerequisites === 'string' && lic.prerequisites.trim().length > 5,
    p.id + ': licensing.prerequisites missing');
  assert(typeof lic.metric === 'string' && lic.metric.trim().length > 4,
    p.id + ': licensing.metric missing');

  if (p.id === 'sophos-managed-risk') {
    assert(/\bMDR\b/i.test(lic.prerequisites), p.id + ': licensing.prerequisites must explicitly name MDR');
  } else if (p.id === 'sophos-ndr') {
    assert(/độc lập|standalone/i.test(lic.model), p.id + ': licensing.model must indicate standalone');
    assert(/không\s+(?:yêu cầu\s+)?bắt buộc/i.test(lic.prerequisites) || /độc lập/i.test(lic.prerequisites),
      p.id + ': licensing.prerequisites must state standalone / no mandatory base product');
  } else if (p.id === 'sophos-ai-defense') {
    assert(/(?:\bEDR\b|\bXDR\b|\bMDR\b)/i.test(lic.prerequisites), p.id + ': licensing.prerequisites must explicitly name EDR, XDR, or MDR');
  } else if (p.id === 'sophos-next-gen-siem') {
    assert(/(?:\bXDR\b|\bMDR\b)/i.test(lic.prerequisites), p.id + ': licensing.prerequisites must explicitly name XDR or MDR');
  }

  // Standalone CISO Advantage & tightened switch useCases checks
  if (p.id === 'sophos-ciso-advantage') {
    assert(/độc lập|standalone/i.test(lic.model) && !/add-?on/i.test(lic.model),
      'sophos-ciso-advantage must use Standalone licensing model');
  }
  if (p.id === 'sophos-switch') {
    assert((p.useCases || []).indexOf('anti-ransomware') === -1,
      'sophos-switch must not include anti-ransomware tag');
  }

  // requiresBefore integrity & exact 3 add-ons check
  assert(Array.isArray(p.requiresBefore), p.id + ': requiresBefore must be an array');
  p.requiresBefore.forEach(function (rid) {
    assert(!!prodIdSet[rid], p.id + ': invalid requiresBefore ID ' + rid);
    assert(rid !== p.id, p.id + ': self-reference in requiresBefore');
  });
  var expReq = EXPECTED_REQUIRES_BEFORE[p.id] || [];
  var gotReqSorted = p.requiresBefore.slice().sort();
  var expReqSorted = expReq.slice().sort();
  assert(JSON.stringify(gotReqSorted) === JSON.stringify(expReqSorted),
    p.id + ': requiresBefore mismatch: got ' + JSON.stringify(p.requiresBefore) + ', expected ' + JSON.stringify(expReq));

  // includesProducts integrity (green tier inheritance) & consultPitch consultation schema
  var EXPECTED_INCLUDES = {
    'sophos-edr': ['sophos-endpoint'],
    'sophos-xdr': ['sophos-endpoint', 'sophos-edr'],
    'sophos-mdr': ['sophos-endpoint', 'sophos-edr', 'sophos-xdr']
  };
  assert(Array.isArray(p.includesProducts), p.id + ': includesProducts must be an array');
  p.includesProducts.forEach(function (iid) {
    assert(!!prodIdSet[iid], p.id + ': invalid includesProducts ID ' + iid);
    assert(iid !== p.id, p.id + ': self-reference in includesProducts');
  });
  var expInc = EXPECTED_INCLUDES[p.id] || [];
  assert(JSON.stringify(p.includesProducts.slice().sort()) === JSON.stringify(expInc.slice().sort()),
    p.id + ': includesProducts mismatch: got ' + JSON.stringify(p.includesProducts) + ', expected ' + JSON.stringify(expInc));

  assert(p.consultPitch && typeof p.consultPitch === 'object', p.id + ': missing consultPitch');
  assert(typeof p.consultPitch.problemSolved === 'string' && p.consultPitch.problemSolved.trim().length > 18 && hasVietnamese(p.consultPitch.problemSolved),
    p.id + ': consultPitch.problemSolved invalid');
  assert(typeof p.consultPitch.bestFor === 'string' && p.consultPitch.bestFor.trim().length > 15 && hasVietnamese(p.consultPitch.bestFor),
    p.id + ': consultPitch.bestFor invalid');
  assert(typeof p.consultPitch.pricingSummary === 'string' && p.consultPitch.pricingSummary.trim().length > 15 && hasVietnamese(p.consultPitch.pricingSummary),
    p.id + ': consultPitch.pricingSummary invalid');
  assert(Array.isArray(p.consultPitch.keyHighlights) && p.consultPitch.keyHighlights.length === 3 &&
         p.consultPitch.keyHighlights.every(function (kh) { return typeof kh === 'string' && kh.trim().length > 15 && hasVietnamese(kh); }),
    p.id + ': consultPitch.keyHighlights must have 3 concise Vietnamese bullets');

  // Per-product unique operational productUseCases checks
  assert(Array.isArray(p.productUseCases) && p.productUseCases.length >= 3,
    p.id + ': productUseCases must have >= 3 entries');
  p.productUseCases.forEach(function (ucItem) {
    assert(ucItem && typeof ucItem === 'object', p.id + ': invalid productUseCases entry');
    assert(typeof ucItem.title === 'string' && ucItem.title.trim().length > 8 && hasVietnamese(ucItem.title),
      p.id + ': productUseCases.title missing or not Vietnamese');
    assert(typeof ucItem.scenario === 'string' && ucItem.scenario.trim().length > 15 && hasVietnamese(ucItem.scenario),
      p.id + ': productUseCases.scenario missing or not Vietnamese');
    var titleKey = ucItem.title.trim().toLowerCase();
    assert(!seenProductUcTitles[titleKey],
      p.id + ': duplicate productUseCases.title "' + ucItem.title + '" (already in ' + seenProductUcTitles[titleKey] + ')');
    seenProductUcTitles[titleKey] = p.id;
  });
});

assert(layers.length === 4, 'CORE_LAYERS expected 4 layers');
layers.forEach(function (l, idx) {
  assert(l.ringIndex === idx + 1, 'CORE_LAYERS ringIndex mismatch for ' + l.id);
  assert(Array.isArray(l.relatedProductIds) && l.relatedProductIds.length > 0, l.id + ': empty relatedProductIds');
  (l.relatedProductIds || []).forEach(function (pid) {
    assert(!!prodIdSet[pid], l.id + ': invalid relatedProductId ' + pid);
  });
  assert(l.viTitle && l.shortSummary && l.description, l.id + ': incomplete layer fields');
  assert(!l.partnerPitch, l.id + ': partnerPitch must be removed');
  assert(Array.isArray(l.keyMetrics) && l.keyMetrics.length >= 2, l.id + ': keyMetrics < 2');
  assert(Array.isArray(l.customerBenefits) && l.customerBenefits.length >= 2, l.id + ': customerBenefits < 2');
});

// 2026 verified naming & metrics positive assertions
var layer0Text = [layers[0].shortSummary || '', layers[0].description || '', (layers[0].keyMetrics || []).join(' ')].join(' ');
assert(layers[0].id === 'unified-context-lake' && layer0Text.indexOf('500+') !== -1,
  'layers[0] (unified-context-lake) must include 500+ in summary/description/keyMetrics');
var prodJsonById = {};
sortedProducts.forEach(function (p) { prodJsonById[p.id] = JSON.stringify(p); });
[
  ['sophos-endpoint', 'Sophos Endpoint 100'],
  ['sophos-firewall', 'Xstream Protection Plus'],
  ['sophos-mdr', '500+'],
  ['sophos-mdr', 'Sophos MDR Plus'],
  ['sophos-email', 'Sophos Email Plus'],
  ['sophos-email', 'DMARC Manager'],
  ['sophos-xdr', '500+'],
  ['sophos-mobile', 'Sophos Mobile Threat Defense'],
  ['sophos-mobile', 'Sophos Mobile Device Management'],
  ['sophos-itdr', '160+'],
  ['sophos-next-gen-siem', '13 tháng']
].forEach(function (pair) {
  var pid = pair[0];
  var expectedSub = pair[1];
  assert(prodJsonById[pid] && prodJsonById[pid].indexOf(expectedSub) !== -1,
    pid + ': missing 2026 verified string "' + expectedSub + '"');
});

// Retired catalog.js & comparisons.js modules must stay completely removed
assert(!window.SP.COMPARISONS && !window.SP.Catalog,
  'Retired window.SP.COMPARISONS and window.SP.Catalog must not exist');

// Logo geometry assertions (2025/2026 Sophos Shield + Extended Wordmark)
var logoSvg = window.SP.renderSophosLogo(20);
var miniSvg = window.SP.renderMiniShield(14);
assert(logoSvg.indexOf('viewBox="0 0 336 36"') !== -1, 'renderSophosLogo must use viewBox="0 0 336 36"');
assert(miniSvg.indexOf('viewBox="0 0 46 36"') !== -1, 'renderMiniShield must use viewBox="0 0 46 36"');
assert(window.SP._LOGO_GEOM && window.SP._LOGO_GEOM.wordmarkStartX === 52, '_LOGO_GEOM.wordmarkStartX must === 52');

// Runtime component render checks (Executive Light Mode + Split-Screen, N=16 & N=17)
var wheelContainer16 = makeEl('div');
window.SP.Wheel.render(wheelContainer16, {
  products: sortedProducts,
  coreLayers: layers,
  categories: cats,
  useCases: ucs
}, {});
var html16 = wheelContainer16.innerHTML;
var nodes16 = (html16.match(/class="sp-node-group[\s"]/g) || []).length;
var rings16 = (html16.match(/class="sp-core-ring[\s"]/g) || []).length;
var halos16 = (html16.match(/class="sp-node-active-halo"/g) || []).length;
var idleCircles16 = html16.match(/<circle class="sp-node-circle"[^>]*>/g) || [];
assert(html16.indexOf('viewBox="120 26 1000 748"') !== -1, 'Wheel SVG must use tightened viewBox="120 26 1000 748"');
assert(html16.indexOf('sp-wheel-workspace') !== -1 && html16.indexOf('sp-wheel-pane') !== -1 && html16.indexOf('sp-inspector-pane') !== -1,
  'Wheel missing Split-Screen workspace/pane/inspector structure');
assert(html16.indexOf('sp-wheel-statusbar') !== -1, 'Wheel missing .sp-wheel-statusbar');
assert(html16.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1 &&
       html16.indexOf('625.000+') !== -1 &&
       html16.indexOf('500+') !== -1 &&
       html16.indexOf('89 giây') !== -1 &&
       html16.indexOf('16 giải pháp') !== -1,
  'Wheel initial overview missing 2026 Sophos Fusion metrics (625.000+, 500+, 89 giây, 16 giải pháp)');
assert(nodes16 === 16, 'Wheel N=16 rendered node count expected 16, got ' + nodes16);
assert(rings16 === 4, 'Wheel N=16 rendered core rings expected 4, got ' + rings16);
assert(halos16 === 16, 'Wheel N=16 expected 16 .sp-node-active-halo elements, got ' + halos16);
assert(idleCircles16.length === 16 && idleCircles16.every(function (c) {
  return c.indexOf('fill="#FFFFFF"') !== -1 && c.indexOf('stroke="#CBD5E1"') !== -1;
}), 'Idle .sp-node-circle must use crisp #FFFFFF fill and #CBD5E1 stroke');
assert(html16.indexOf('Tất cả (16)') !== -1, 'Wheel N=16 topbar count missing');
assert(html16.indexOf('Nhóm:') !== -1, 'Wheel topbar missing Nhóm: category row');
assert([1, 2, 3, 4].every(function (k) { return html16.indexOf('data-overview-core="' + k + '"') !== -1; }),
  'Wheel Right Inspector missing [data-overview-core="1..4"] buttons');
assert(html16.indexOf('M 512,402 A 108,108 0 0,1 728,402') !== -1, 'Wheel rText2=108 upright arc path missing');
assert(html16.indexOf('M 447,402 A 173,173 0 0,1 793,402') !== -1, 'Wheel rText3=173 upright arc path missing');
assert(html16.indexOf('M 382,402 A 238,238 0 0,1 858,402') !== -1, 'Wheel rText4=238 upright arc path missing');
assert((html16.match(/class="sp-node-name"[^>]*text-anchor="start"/g) || []).length >= 16, 'Wheel N=16 node names must use text-anchor="start"');
assert((html16.match(/class="sp-node-addon-dot"/g) || []).length === 3,
  'Wheel N=16 must render exactly 3 amber .sp-node-addon-dot indicators for strict Add-ons');

function assertWheelLabelsWithinBounds(svgHtml, labelTag, enforceRadialSymmetry) {
  var brandRe = /class="sp-node-brand" transform="translate\(([0-9.-]+),([0-9.-]+)\)/g;
  var bm;
  var brandCount = 0;
  while ((bm = brandRe.exec(svgHtml)) !== null) {
    brandCount++;
    var bx = parseFloat(bm[1]);
    var by = parseFloat(bm[2]);
    assert(bx >= 10 && bx <= 1160, labelTag + ' brand translate X out of bounds: ' + bx);
    assert(by >= 5 && by <= 785, labelTag + ' brand translate Y out of bounds: ' + by);
  }
  assert(brandCount > 0, labelTag + ' no brand lockups found');
  var nameRe = /class="sp-node-name" x="([0-9.-]+)" y="([0-9.-]+)"/g;
  var nm;
  while ((nm = nameRe.exec(svgHtml)) !== null) {
    var nx = parseFloat(nm[1]);
    var ny = parseFloat(nm[2]);
    assert(nx >= 10 && nx <= 1180, labelTag + ' name X out of bounds: ' + nx);
    assert(ny >= 10 && ny <= 795, labelTag + ' name Y out of bounds: ' + ny);
  }

  var chunks = svgHtml.split('<g class="sp-node-group').slice(1);
  assert(chunks.length === brandCount, labelTag + ' node chunk vs brand lockup count mismatch');
  var boxesById = {};
  var boxList = [];
  chunks.forEach(function (chunk) {
    var pidM = chunk.match(/data-product-id="([^"]+)"/);
    assert(!!pidM, labelTag + ' node chunk missing data-product-id');
    var pid = pidM[1];
    var lblParts = chunk.split('<g class="sp-node-label-group">');
    assert(lblParts.length >= 2, labelTag + ' missing .sp-node-label-group for ' + pid);
    var lblSlice = lblParts[1];
    var bMatch = lblSlice.match(/class="sp-node-brand" transform="translate\(([0-9.-]+),([0-9.-]+)\) scale\(([0-9.-]+)\)"/);
    assert(!!bMatch, labelTag + ' missing brand transform/scale for ' + pid);
    var lx = parseFloat(bMatch[1]);
    var ly = parseFloat(bMatch[2]);
    var bScale = parseFloat(bMatch[3]);
    var fontScale = (bScale * 36) / 13.5;
    var minX = lx;
    var minY = ly;
    var maxX = lx + 336 * bScale;
    var maxY = ly + 36 * bScale;

    var lineRe = /<text class="sp-node-name" x="([0-9.-]+)" y="([0-9.-]+)"[^>]*>([^<]*)<\/text>/g;
    var lm;
    while ((lm = lineRe.exec(lblSlice)) !== null) {
      var tx = parseFloat(lm[1]);
      var ty = parseFloat(lm[2]);
      var txt = lm[3].replace(/&amp;/g, '&');
      minX = Math.min(minX, tx);
      maxX = Math.max(maxX, tx + txt.length * 8.5 * fontScale);
      maxY = Math.max(maxY, ty + 3);
    }

    var powMatch = lblSlice.match(/<text class="sp-node-powered" x="([0-9.-]+)" y="([0-9.-]+)"[^>]*>([\s\S]*?)<\/text>/);
    if (powMatch) {
      var px = parseFloat(powMatch[1]);
      var py = parseFloat(powMatch[2]);
      var pPlain = powMatch[3].replace(/<[^>]+>/g, '');
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px + pPlain.length * 5.8 * fontScale);
      maxY = Math.max(maxY, py + 3);
    }

    var nearX = Math.max(minX, Math.min(620, maxX));
    var nearY = Math.max(minY, Math.min(402, maxY));
    var clearR4 = Math.sqrt((nearX - 620) * (nearX - 620) + (nearY - 402) * (nearY - 402)) - 282;
    var minRequiredClear = enforceRadialSymmetry ? 32 : 16;
    assert(clearR4 >= minRequiredClear,
      labelTag + ' ' + pid + ' label box clears R4=282 by only ' + clearR4.toFixed(2) + 'px (expected >= ' + minRequiredClear + 'px)');
    assert(minX >= 120 && maxX <= 1120 && minY >= 26 && maxY <= 774,
      labelTag + ' ' + pid + ' label box overflows viewBox="120 26 1000 748": [' +
      minX.toFixed(1) + ',' + minY.toFixed(1) + '..' + maxX.toFixed(1) + ',' + maxY.toFixed(1) + ']');
    boxesById[pid] = { id: pid, minX: minX, maxX: maxX, minY: minY, maxY: maxY, clearR4: clearR4 };
    boxList.push(boxesById[pid]);
  });

  // Non-overlap check between label bounding boxes
  for (var i = 0; i < boxList.length; i++) {
    for (var j = i + 1; j < boxList.length; j++) {
      var a = boxList[i];
      var b = boxList[j];
      var overlapX = a.minX < b.maxX && b.minX < a.maxX;
      var overlapY = a.minY < b.maxY && b.minY < a.maxY;
      assert(!(overlapX && overlapY),
        labelTag + ' overlapping label boxes: ' + a.id + ' vs ' + b.id);
    }
  }

  if (enforceRadialSymmetry) {
    assert(boxesById['sophos-firewall'] && boxesById['sophos-ciso-advantage'],
      labelTag + ' missing top diagonal pair for symmetry check');
    var topDiff = Math.abs(boxesById['sophos-firewall'].minY - boxesById['sophos-ciso-advantage'].minY);
    assert(topDiff <= 2,
      labelTag + ' top diagonal Y symmetry mismatch (firewall vs ciso): ' + topDiff.toFixed(2) + 'px');

    assert(boxesById['sophos-xdr'] && boxesById['sophos-switch'],
      labelTag + ' missing bottom diagonal pair for symmetry check');
    var botDiff = Math.abs(boxesById['sophos-xdr'].minY - boxesById['sophos-switch'].minY);
    assert(botDiff <= 2,
      labelTag + ' bottom diagonal Y symmetry mismatch (xdr vs switch): ' + botDiff.toFixed(2) + 'px');
  }
}
assertWheelLabelsWithinBounds(html16, 'N=16', true);

// Pinned product & core layer Inspector states
var wheelPinnedProd = makeEl('div');
window.SP.Wheel.render(wheelPinnedProd, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedId: 'sophos-endpoint'
}, {});
assert(wheelPinnedProd.innerHTML.indexOf('Đã ghim') !== -1 && wheelPinnedProd.innerHTML.indexOf('× Bỏ ghim') !== -1,
  'Wheel pinned product state missing pin/unpin controls');
assert(wheelPinnedProd.innerHTML.indexOf('sp-inspector-lic-pill') !== -1,
  'Wheel pinned product inspector missing .sp-inspector-lic-pill badge');
assert(wheelPinnedProd.innerHTML.indexOf('Định vị &amp; Tổng quan') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('sp-drawer-headline-box') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('Điểm mạnh cốt lõi') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('Synchronized Security™') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('Tình huống ứng dụng thực tế') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('sp-licensing-section') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('Cấp phép (Licensing)') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('sp-lic-meta-grid') !== -1 &&
       wheelPinnedProd.innerHTML.indexOf('sp-advisory-section') === -1 &&
       wheelPinnedProd.innerHTML.indexOf('<span class="sp-sec-index">06</span>') === -1,
  'Wheel pinned product inspector must render detailed Sections 01-04, compact Licensing 05, and omit Section 06 advisory');

var wheelPinnedLayer = makeEl('div');
window.SP.Wheel.render(wheelPinnedLayer, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedLayerId: 'agentic-autonomy'
}, {});
assert(wheelPinnedLayer.innerHTML.indexOf('Đã ghim') !== -1 &&
       wheelPinnedLayer.innerHTML.indexOf('Giá trị cho khách hàng') !== -1 &&
       wheelPinnedLayer.innerHTML.indexOf('<span class="sp-sec-index">04</span> Sản phẩm tiêu biểu') !== -1 &&
       wheelPinnedLayer.innerHTML.indexOf('Lưu ý khi giới thiệu kiến trúc') === -1,
  'Wheel pinned core layer state must render core sections 01-04 without advisory pitch card');

// Runtime DOM highlight verification: Core Rings 1-4 hover, Pinned Ring 4/Ring 2 persistence, and Add-on .is-prereq / .is-partner
function getWheelElements(container) {
  var ws = container.querySelector('.sp-wheel-workspace');
  assert(!!ws, 'Wheel missing .sp-wheel-workspace element');
  return {
    ws: ws,
    nodes: ws.querySelectorAll('.sp-node-group'),
    rings: ws.querySelectorAll('.sp-core-ring'),
    statusEl: ws.querySelector('.sp-wheel-statusbar')
  };
}

var w16Refs = getWheelElements(wheelContainer16);
assert(w16Refs.nodes.length === 16 && w16Refs.rings.length === 4,
  'Wheel DOM querySelectorAll expected 16 nodes & 4 rings');
[1, 2, 3, 4].forEach(function (ringNum) {
  var targetRing = w16Refs.rings.filter(function (r) {
    return Number(r.getAttribute('data-ring-index')) === ringNum;
  })[0];
  assert(!!targetRing, 'Missing Core Ring ' + ringNum);
  targetRing.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
  assert(targetRing.classList.contains('is-hovered'), 'Ring ' + ringNum + ' hover missing .is-hovered');
  var linkedRings = w16Refs.rings.filter(function (r) { return r.classList.contains('is-ring-linked'); });
  assert(linkedRings.length === 4 - ringNum,
    'Ring ' + ringNum + ' hover expected ' + (4 - ringNum) + ' .is-ring-linked outer rings, got ' + linkedRings.length);
  w16Refs.rings.forEach(function (r) {
    var rn = Number(r.getAttribute('data-ring-index'));
    if (rn > ringNum) {
      assert(r.classList.contains('is-ring-linked'), 'Outer Ring ' + rn + ' must gain .is-ring-linked when Ring ' + ringNum + ' hovered');
    }
  });
  var highlightedNodes = w16Refs.nodes.filter(function (n) { return n.classList.contains('is-ring-highlighted'); });
  assert(highlightedNodes.length === 16,
    'Ring ' + ringNum + ' hover expected all 16 nodes .is-ring-highlighted, got ' + highlightedNodes.length);
  assert(w16Refs.statusEl && w16Refs.statusEl.innerHTML.indexOf('Triết lý Sophos Fusion') !== -1,
    'Ring ' + ringNum + ' hover missing Sophos Fusion statusbar legend');
  targetRing.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
  assert(w16Refs.nodes.filter(function (n) { return n.classList.contains('is-ring-highlighted'); }).length === 0,
    'Ring ' + ringNum + ' pointerleave must clear .is-ring-highlighted');
});

// Pinned Ring 4 (Control Points) & Pinned Ring 2 persistence test
var wheelPinnedRing4 = makeEl('div');
window.SP.Wheel.render(wheelPinnedRing4, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedLayerId: 'control-points'
}, {});
var r4Refs = getWheelElements(wheelPinnedRing4);
assert(r4Refs.rings.some(function (r) { return Number(r.getAttribute('data-ring-index')) === 4 && r.classList.contains('is-selected'); }),
  'Pinned Control Points (Ring 4) missing .is-selected');
assert(r4Refs.nodes.filter(function (n) { return n.classList.contains('is-ring-highlighted'); }).length === 16,
  'Pinned Control Points (Ring 4) must keep all 16 nodes .is-ring-highlighted');

var wheelPinnedRing2 = makeEl('div');
window.SP.Wheel.render(wheelPinnedRing2, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedLayerId: 'synchronized-security'
}, {});
var r2Refs = getWheelElements(wheelPinnedRing2);
assert(r2Refs.rings.filter(function (r) { return r.classList.contains('is-ring-linked'); }).length === 2,
  'Pinned Ring 2 must keep Rings 3 & 4 .is-ring-linked');
assert(r2Refs.nodes.filter(function (n) { return n.classList.contains('is-ring-highlighted'); }).length === 16,
  'Pinned Ring 2 must keep all 16 nodes .is-ring-highlighted');
var switchNode = r2Refs.nodes.filter(function (n) { return n.getAttribute('data-product-id') === 'sophos-switch'; })[0];
switchNode.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
switchNode.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
assert(r2Refs.nodes.filter(function (n) { return n.classList.contains('is-ring-highlighted'); }).length === 16 &&
       r2Refs.rings.filter(function (r) { return r.classList.contains('is-ring-linked'); }).length === 2,
  'Pinned Ring 2 highlights must restore cleanly after node hover/leave');

// Standalone product pin & hover: must NOT dim other 15 nodes and must omit "Liên quan"
var epRefs = getWheelElements(wheelPinnedProd);
assert(epRefs.nodes.filter(function (n) { return n.classList.contains('is-selected'); }).length === 1 &&
       epRefs.nodes.filter(function (n) { return n.classList.contains('is-prereq'); }).length === 0 &&
       epRefs.nodes.filter(function (n) { return n.classList.contains('is-partner'); }).length === 0 &&
       epRefs.nodes.filter(function (n) { return n.classList.contains('is-dimmed'); }).length === 0,
  'Pinned standalone product (sophos-endpoint) must NOT dim other nodes or set prereq/partner');
assert(epRefs.statusEl && epRefs.statusEl.innerHTML.indexOf('Liên quan') === -1 &&
       epRefs.statusEl.innerHTML.indexOf('Cần có trước') === -1,
  'Standalone wheel statusbar must omit Liên quan & Cần có trước');

var fwNode = w16Refs.nodes.filter(function (n) { return n.getAttribute('data-product-id') === 'sophos-firewall'; })[0];
fwNode.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
assert(fwNode.classList.contains('is-hovered') &&
       w16Refs.nodes.filter(function (n) { return n.classList.contains('is-dimmed'); }).length === 0,
  'Hovering standalone sophos-firewall must NOT dim other nodes');
fwNode.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });

// Standalone Sophos NDR Wheel selection: 0 .is-prereq, 0 .is-dimmed, omits "Cần có trước"
var wheelPinnedNdr = makeEl('div');
window.SP.Wheel.render(wheelPinnedNdr, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedId: 'sophos-ndr'
}, {});
var ndrRefs = getWheelElements(wheelPinnedNdr);
assert(ndrRefs.nodes.filter(function (n) { return n.classList.contains('is-selected'); }).length === 1 &&
       ndrRefs.nodes.filter(function (n) { return n.classList.contains('is-prereq'); }).length === 0 &&
       ndrRefs.nodes.filter(function (n) { return n.classList.contains('is-partner'); }).length === 0 &&
       ndrRefs.nodes.filter(function (n) { return n.classList.contains('is-dimmed'); }).length === 0,
  'Pinned standalone sophos-ndr must render 0 .is-prereq, 0 .is-partner, and 0 .is-dimmed');
assert(ndrRefs.statusEl && ndrRefs.statusEl.innerHTML.indexOf('Cần có trước') === -1 &&
       ndrRefs.statusEl.innerHTML.indexOf('Liên quan') === -1,
  'Pinned standalone sophos-ndr wheel statusbar must omit Cần có trước and Liên quan');

// Pinned & Hovered Add-on (.is-prereq amber, 0 .is-partner on default seed) persistence test
var wheelPinnedSiem = makeEl('div');
window.SP.Wheel.render(wheelPinnedSiem, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedId: 'sophos-next-gen-siem'
}, {});
var siemRefs = getWheelElements(wheelPinnedSiem);
var siemPrereqIds = siemRefs.nodes.filter(function (n) { return n.classList.contains('is-prereq'); })
  .map(function (n) { return n.getAttribute('data-product-id'); }).sort();
var siemPartnerIds = siemRefs.nodes.filter(function (n) { return n.classList.contains('is-partner'); })
  .map(function (n) { return n.getAttribute('data-product-id'); }).sort();
var siemDimmedCount = siemRefs.nodes.filter(function (n) { return n.classList.contains('is-dimmed'); }).length;
assert(JSON.stringify(siemPrereqIds) === JSON.stringify(['sophos-mdr', 'sophos-xdr']),
  'Pinned sophos-next-gen-siem .is-prereq mismatch: ' + JSON.stringify(siemPrereqIds));
assert(siemPartnerIds.length === 0 && siemDimmedCount === 13,
  'Pinned sophos-next-gen-siem expected 0 .is-partner & 13 .is-dimmed on default seed, got partner=' + siemPartnerIds.length + ' dimmed=' + siemDimmedCount);
assert(siemRefs.statusEl && siemRefs.statusEl.innerHTML.indexOf('Cần có trước') !== -1 &&
       siemRefs.statusEl.innerHTML.indexOf('Liên quan') === -1,
  'Add-on wheel statusbar must show Cần có trước and omit Liên quan when synchronizedWith=[]');
var mrNode = siemRefs.nodes.filter(function (n) { return n.getAttribute('data-product-id') === 'sophos-managed-risk'; })[0];
mrNode.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
var mrPrereqIds = siemRefs.nodes.filter(function (n) { return n.classList.contains('is-prereq'); })
  .map(function (n) { return n.getAttribute('data-product-id'); });
assert(mrNode.classList.contains('is-hovered') && JSON.stringify(mrPrereqIds) === JSON.stringify(['sophos-mdr']) &&
       siemRefs.nodes.filter(function (n) { return n.classList.contains('is-partner'); }).length === 0,
  'Hovering sophos-managed-risk must temporarily highlight only sophos-mdr as .is-prereq and 0 .is-partner');
mrNode.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
var restoredSiemPrereqs = siemRefs.nodes.filter(function (n) { return n.classList.contains('is-prereq'); })
  .map(function (n) { return n.getAttribute('data-product-id'); }).sort();
assert(JSON.stringify(restoredSiemPrereqs) === JSON.stringify(['sophos-mdr', 'sophos-xdr']),
  'Pointerleave must restore pinned sophos-next-gen-siem .is-prereq highlights');

// User-configured synchronizedWith still lights .is-partner and statusbar "Liên quan"
var epCustom = JSON.parse(JSON.stringify(sortedProducts[0]));
epCustom.synchronizedWith = ['sophos-firewall', 'sophos-mdr'];
var customProducts = [epCustom].concat(sortedProducts.slice(1));
var wheelCustomSync = makeEl('div');
window.SP.Wheel.render(wheelCustomSync, {
  products: customProducts, coreLayers: layers, categories: cats, useCases: ucs,
  selectedId: 'sophos-endpoint'
}, {});
var customRefs = getWheelElements(wheelCustomSync);
var customPartnerIds = customRefs.nodes.filter(function (n) { return n.classList.contains('is-partner'); })
  .map(function (n) { return n.getAttribute('data-product-id'); }).sort();
assert(JSON.stringify(customPartnerIds) === JSON.stringify(['sophos-firewall', 'sophos-mdr']) &&
       customRefs.nodes.filter(function (n) { return n.classList.contains('is-dimmed'); }).length === 13,
  'User-configured synchronizedWith must light .is-partner nodes cleanly and dim remaining 13');
assert(customRefs.statusEl && customRefs.statusEl.innerHTML.indexOf('Liên quan') !== -1,
  'User-configured synchronizedWith must display Liên quan in wheel statusbar');

// Green tier inclusion (.is-included) checks for Sophos EDR, XDR, and MDR on Tab 1 Wheel
[
  { id: 'sophos-edr', expectedIncluded: ['sophos-endpoint'], expectedDimmed: 14 },
  { id: 'sophos-xdr', expectedIncluded: ['sophos-edr', 'sophos-endpoint'], expectedDimmed: 13 },
  { id: 'sophos-mdr', expectedIncluded: ['sophos-edr', 'sophos-endpoint', 'sophos-xdr'], expectedDimmed: 12 }
].forEach(function (tc) {
  var wheelInc = makeEl('div');
  window.SP.Wheel.render(wheelInc, {
    products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs,
    selectedId: tc.id
  }, {});
  var incRefs = getWheelElements(wheelInc);
  var gotIncIds = incRefs.nodes.filter(function (n) { return n.classList.contains('is-included'); })
    .map(function (n) { return n.getAttribute('data-product-id'); }).sort();
  var gotDim = incRefs.nodes.filter(function (n) { return n.classList.contains('is-dimmed'); }).length;
  assert(JSON.stringify(gotIncIds) === JSON.stringify(tc.expectedIncluded) && gotDim === tc.expectedDimmed,
    'Pinned ' + tc.id + ' green .is-included mismatch: got ' + JSON.stringify(gotIncIds) + ' dimmed=' + gotDim);
  assert(incRefs.statusEl && incRefs.statusEl.innerHTML.indexOf('Đã bao gồm:') !== -1 &&
         incRefs.statusEl.innerHTML.indexOf('sp-status-dot--included') !== -1,
    'Pinned ' + tc.id + ' statusbar must display green Đã bao gồm legend');
  assert(wheelInc.innerHTML.indexOf('sp-included-links-wrap') !== -1 &&
         (wheelInc.innerHTML.match(/class="sp-included-chip"/g) || []).length === tc.expectedIncluded.length,
    'Pinned ' + tc.id + ' Inspector/Drawer must render ' + tc.expectedIncluded.length + ' green .sp-included-chip buttons');
});

// Dynamic N=17 wheel math & rendering sanity check
var prod17 = JSON.parse(JSON.stringify(sortedProducts[0]));
prod17.id = 'sophos-ztna-17';
prod17.wheelOrder = 16;
prod17.showOnWheel = true;
prod17.name = 'ZTNA TEST';
prod17.fullName = 'Sophos ZTNA Test';
prod17.iconKey = 'ztna';
var products17 = sortedProducts.concat([prod17]);

var wheelContainer17 = makeEl('div');
window.SP.Wheel.render(wheelContainer17, {
  products: products17,
  coreLayers: layers,
  categories: cats,
  useCases: ucs
}, {});
var html17 = wheelContainer17.innerHTML;
var nodes17 = (html17.match(/class="sp-node-group[\s"]/g) || []).length;
assert(nodes17 === 17, 'Wheel N=17 rendered node count expected 17, got ' + nodes17);
assert((html17.match(/class="sp-node-active-halo"/g) || []).length === 17, 'Wheel N=17 expected 17 active halos');
assert(html17.indexOf('Tất cả (17)') !== -1, 'Wheel N=17 topbar count missing');
assertWheelLabelsWithinBounds(html17, 'N=17', false);

// Verify 360/17 geometry on rendered <circle class="sp-node-circle" cx="..." cy="...">
var circleRegex = /<circle class="sp-node-circle" cx="([0-9.]+)" cy="([0-9.]+)"/g;
var coords17 = [];
var m;
while ((m = circleRegex.exec(html17)) !== null) {
  coords17.push({ x: parseFloat(m[1]), y: parseFloat(m[2]) });
}
assert(coords17.length === 17, 'Expected 17 node circle coordinates, got ' + coords17.length);
var angles17 = coords17.map(function (pt) {
  var dx = pt.x - 620;
  var dy = pt.y - 402;
  var r = Math.sqrt(dx * dx + dy * dy);
  assert(Math.abs(r - 282) < 0.1, 'Node radius expected 282, got ' + r);
  return Math.atan2(dy, dx) * 180 / Math.PI;
});
var expectedStep17 = 360 / 17;
for (var ai = 0; ai < angles17.length; ai++) {
  var nextAng = angles17[(ai + 1) % angles17.length];
  var diff = nextAng - angles17[ai];
  if (diff < 0) diff += 360;
  assert(Math.abs(diff - expectedStep17) < 0.05,
    'N=17 angular step mismatch at idx ' + ai + ': got ' + diff.toFixed(4) + ', expected ' + expectedStep17.toFixed(4));
}

// Drawer unconditional unified full-info checks (Product + Core Layer)
var forbiddenDom = __FORBIDDEN_TOKENS__;
var forbiddenHexesDom = __FORBIDDEN_HEXES__;
function assertNoForbidden(markup, label) {
  var lower = String(markup || '').toLowerCase();
  forbiddenDom.forEach(function (tok) {
    assert(markup.indexOf(tok) === -1, label + ' must not contain "' + tok + '"');
  });
  forbiddenHexesDom.forEach(function (hx) {
    assert(lower.indexOf(hx) === -1, label + ' must not leak dark/neon hex "' + hx + '"');
  });
}

assertNoForbidden(html16, 'Wheel N=16');
assertNoForbidden(html17, 'Wheel N=17');
assertNoForbidden(wheelPinnedProd.innerHTML, 'Wheel pinned product');
assertNoForbidden(wheelPinnedLayer.innerHTML, 'Wheel pinned layer');
assert(typeof window.SP.Drawer.buildProductSectionsHtml === 'function' && typeof window.SP.Drawer.buildCoreLayerSectionsHtml === 'function',
  'Drawer must export buildProductSectionsHtml and buildCoreLayerSectionsHtml');

window.SP.Drawer.openProduct(sortedProducts[0], {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs
}, {});
var drawerProdHtml = __domById['sp-drawer-root'].innerHTML;
var sec05Idx = drawerProdHtml.indexOf('sp-licensing-section');
assert(sec05Idx !== -1, 'Drawer product must render Section 05 (.sp-licensing-section)');
var sec05Slice = drawerProdHtml.slice(sec05Idx);
assert(drawerProdHtml.indexOf('<span class="sp-sec-index">01</span> Định vị &amp; Tổng quan') !== -1 &&
       drawerProdHtml.indexOf('sp-drawer-headline-box') !== -1 &&
       drawerProdHtml.indexOf('<span class="sp-sec-index">02</span> Điểm mạnh cốt lõi') !== -1 &&
       drawerProdHtml.indexOf('<span class="sp-sec-index">03</span> Synchronized Security™') !== -1 &&
       drawerProdHtml.indexOf('<span class="sp-sec-index">04</span> Tình huống ứng dụng thực tế') !== -1,
  'Drawer product missing detailed Sections 01-04');
assert(sec05Slice.indexOf('Cấp phép (Licensing)') !== -1 &&
       sec05Slice.indexOf('sp-lic-header-row') !== -1 &&
       sec05Slice.indexOf('sp-lic-meta-grid') !== -1 &&
       sec05Slice.indexOf('sp-lic-model-badge') !== -1 &&
       sec05Slice.indexOf('sp-lic-pkg-list') !== -1 &&
       sec05Slice.indexOf('sp-lic-prereq-box') !== -1 &&
       sec05Slice.indexOf('sp-lic-metric-box') !== -1,
  'Drawer Section 05 missing compact structured licensing UI elements');
assert(drawerProdHtml.indexOf('sp-advisory-section') === -1 &&
       drawerProdHtml.indexOf('<span class="sp-sec-index">06</span>') === -1 &&
       drawerProdHtml.indexOf('Tư vấn Mở rộng') === -1 &&
       drawerProdHtml.indexOf('Gợi ý kết hợp &amp; mở rộng') === -1 &&
       drawerProdHtml.indexOf('Câu hỏi khảo sát nhu cầu') === -1,
  'Drawer product must NOT render removed Section 06 advisory/coaching block');
assertNoForbidden(drawerProdHtml, 'Drawer product');
window.SP.Drawer.close();

// Verify Drawer strict prerequisite box & chips ONLY appear on the exact 3 add-on products,
// and Section 03 hides empty "Sản phẩm phối hợp liên quan" placeholder when synchronizedWith=[]
sortedProducts.forEach(function (prod) {
  var secHtml = window.SP.Drawer.buildProductSectionsHtml(prod, {
    products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs
  });
  var hasStrictBox = secHtml.indexOf('sp-lic-prereq-box is-strict') !== -1;
  var hasPrereqChips = secHtml.indexOf('sp-prereq-chip') !== -1;
  var isExpectedAddon = !!EXPECTED_REQUIRES_BEFORE[prod.id];
  assert(hasStrictBox === isExpectedAddon,
    prod.id + ': Drawer .sp-lic-prereq-box.is-strict=' + hasStrictBox + ', expected=' + isExpectedAddon);
  assert(hasPrereqChips === isExpectedAddon,
    prod.id + ': Drawer .sp-prereq-chip=' + hasPrereqChips + ', expected=' + isExpectedAddon);
  assert(secHtml.indexOf('sp-sync-links-wrap') === -1 && secHtml.indexOf('Chưa có sản phẩm liên kết') === -1,
    prod.id + ': Drawer Section 03 must omit empty sp-sync-links-wrap placeholder when synchronizedWith=[]');
  assert(secHtml.indexOf(escHtmlForCheck(prod.productUseCases[0].title)) !== -1,
    prod.id + ': Drawer Section 04 missing per-product productUseCases[0].title');
});

var ndrProd = sortedProducts.filter(function (p) { return p.id === 'sophos-ndr'; })[0];
assert(!!ndrProd, 'Missing sophos-ndr seed product');
var ndrDrawerHtml = window.SP.Drawer.buildProductSectionsHtml(ndrProd, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs
});
assert(ndrDrawerHtml.indexOf('sp-lic-model-badge is-standalone') !== -1 &&
       ndrDrawerHtml.indexOf('sp-lic-prereq-box is-strict') === -1 &&
       ndrDrawerHtml.indexOf('sp-prereq-chip') === -1,
  'Drawer standalone sophos-ndr must render .sp-lic-model-badge.is-standalone with 0 .is-strict and 0 .sp-prereq-chip');

var customSecHtml = window.SP.Drawer.buildProductSectionsHtml(epCustom, {
  products: customProducts, coreLayers: layers, categories: cats, useCases: ucs
});
assert(customSecHtml.indexOf('sp-sync-links-wrap') !== -1 && (customSecHtml.match(/class="sp-sync-chip"/g) || []).length === 2,
  'Drawer Section 03 must render 2 .sp-sync-chip buttons when user configures synchronizedWith');

var siemProd = sortedProducts.filter(function (p) { return p.id === 'sophos-next-gen-siem'; })[0];
var siemSecHtml = window.SP.Drawer.buildProductSectionsHtml(siemProd, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs
});
assert(siemSecHtml.indexOf('Cần có trước (điều kiện bắt buộc triển khai Add-on):') !== -1 &&
       (siemSecHtml.match(/class="sp-prereq-chip"/g) || []).length === 2,
  'Drawer Section 03 for sophos-next-gen-siem must render 2 .sp-prereq-chip buttons');

var managedRiskProd = sortedProducts.filter(function (p) { return p.id === 'sophos-managed-risk'; })[0];
assert(!!managedRiskProd, 'Missing sophos-managed-risk seed product');
var addonDrawerHtml = window.SP.Drawer.buildProductSectionsHtml(managedRiskProd, {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs
});
assert(addonDrawerHtml.indexOf('sp-lic-model-badge is-addon') !== -1 &&
       addonDrawerHtml.indexOf('sp-lic-prereq-box is-strict') !== -1 &&
       (addonDrawerHtml.match(/class="sp-prereq-chip"/g) || []).length === 1,
  'Drawer strict add-on (sophos-managed-risk) must render .sp-lic-model-badge.is-addon, .sp-lic-prereq-box.is-strict, and 1 .sp-prereq-chip');

function escHtmlForCheck(val) {
  return String(val == null ? '' : val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

window.SP.Drawer.openCoreLayer(layers[2], {
  products: sortedProducts, coreLayers: layers, categories: cats, useCases: ucs
}, {});
var drawerLayerHtml = __domById['sp-drawer-root'].innerHTML;
assert(drawerLayerHtml.indexOf('625.000+') !== -1 && drawerLayerHtml.indexOf('89') !== -1, 'Drawer core layer #3 missing key metrics');
assert(drawerLayerHtml.indexOf('Giá trị cho khách hàng') !== -1 &&
       drawerLayerHtml.indexOf('<span class="sp-sec-index">04</span> Sản phẩm tiêu biểu trong lớp lõi') !== -1 &&
       drawerLayerHtml.indexOf('Lưu ý khi giới thiệu kiến trúc') === -1 &&
       drawerLayerHtml.indexOf('sp-partner-kit-card') === -1,
  'Drawer core layer must render core sections 01-04 without advisory pitch card');
assertNoForbidden(drawerLayerHtml, 'Drawer core layer');
window.SP.Drawer.close();

// R1 Negative Assertions: Product Management / Studio & retired Catalog/Comparisons completely removed
assert(!window.SP.Studio && !window.SP.Catalog && !window.SP.COMPARISONS,
  'window.SP.Studio, window.SP.Catalog and window.SP.COMPARISONS must not exist');
assert(!window.SP.App.openStudio, 'window.SP.App.openStudio must not exist after R1 removal');
assert(wheelPinnedProd.innerHTML.indexOf('edit-product') === -1 &&
       wheelPinnedProd.innerHTML.indexOf('Chỉnh sửa') === -1,
  'Wheel pinned inspector must NOT render Chỉnh sửa / edit-product button');
assert(drawerProdHtml.indexOf('edit-product') === -1 &&
       drawerProdHtml.indexOf('Chỉnh sửa') === -1,
  'Drawer product view must NOT render Chỉnh sửa / edit-product button');

// App public API, Split-Screen Wiring & Header/Presentation bar smoke
assert(window.SP.App && window.SP.App.getState().products.length === 16, 'App.getState().products length != 16');
assert(!Object.prototype.hasOwnProperty.call(window.SP.App.getState(), 'audienceMode'), 'App state must not contain audienceMode');
assert(!Object.prototype.hasOwnProperty.call(window.SP.App.getState(), 'activeUseCase') &&
       !Object.prototype.hasOwnProperty.call(window.SP.App.getState(), 'activeSegment') &&
       !Object.prototype.hasOwnProperty.call(window.SP.App.getState(), 'searchQuery') &&
       !Object.prototype.hasOwnProperty.call(window.SP.App.getState(), 'compareIds'),
  'App state must not contain retired Catalog/Comparisons filter fields');
assert(typeof window.SP.escapeHtml === 'function' &&
       typeof window.SP.getCategoryColor === 'function' &&
       typeof window.SP.resolveFallbackState === 'function' &&
       typeof window.SP.isRealBrowser === 'function',
  'Shared SP helper functions must be exposed by icons.js');
var headerHtml = (__domById['sp-header'] && __domById['sp-header'].innerHTML) || '';
assert(headerHtml.indexOf('viewBox="0 0 336 36"') !== -1, 'Header .sp-brand-logo must render updated Sophos 336x36 logo');
assert(headerHtml.indexOf('sp-toggle-fullscreen-btn') !== -1 && headerHtml.indexOf('sp-btn-icon') !== -1,
  'Header fullscreen button missing sp-btn-icon for <=780px viewports');
assert(headerHtml.indexOf('data-tab="wheel"') !== -1 &&
       headerHtml.indexOf('<span>Fusion</span>') !== -1 &&
       headerHtml.indexOf('data-tab="fusion"') !== -1 &&
       headerHtml.indexOf('<span>Hệ sinh thái</span>') !== -1 &&
       headerHtml.indexOf('Sơ đồ Hệ sinh thái') === -1 &&
       headerHtml.indexOf('data-tab="licensing"') !== -1 &&
       headerHtml.indexOf('Licensing') !== -1 &&
       headerHtml.indexOf('data-tab="epp-compare"') !== -1 &&
       headerHtml.indexOf('So sánh') !== -1 &&
       headerHtml.indexOf('Tư vấn &amp; So sánh') === -1 &&
       headerHtml.indexOf('Tư vấn & So sánh') === -1 &&
       headerHtml.indexOf('data-tab="network3d"') !== -1 &&
       headerHtml.indexOf('Mô hình Triển khai') !== -1 &&
       headerHtml.indexOf('data-tab="bom"') !== -1 &&
       (headerHtml.indexOf('Tư vấn &amp; BOM') !== -1 || headerHtml.indexOf('Tư vấn & BOM') !== -1) &&
       headerHtml.indexOf('sp-tab-kbd">1<') !== -1 &&
       headerHtml.indexOf('sp-tab-kbd">2<') !== -1 &&
       headerHtml.indexOf('sp-tab-kbd">3<') !== -1 &&
       headerHtml.indexOf('sp-tab-kbd">4<') !== -1 &&
       headerHtml.indexOf('sp-tab-kbd">5<') !== -1 &&
       headerHtml.indexOf('sp-tab-kbd">6<') !== -1 &&
       headerHtml.indexOf('sp-tab-kbd">7<') === -1 &&
       headerHtml.indexOf('data-tab="wheel"') < headerHtml.indexOf('data-tab="fusion"') &&
       headerHtml.indexOf('data-tab="fusion"') < headerHtml.indexOf('data-tab="licensing"') &&
       headerHtml.indexOf('data-tab="licensing"') < headerHtml.indexOf('data-tab="epp-compare"') &&
       headerHtml.indexOf('data-tab="epp-compare"') < headerHtml.indexOf('data-tab="network3d"') &&
       headerHtml.indexOf('data-tab="network3d"') < headerHtml.indexOf('data-tab="bom"') &&
       headerHtml.indexOf('data-tab="catalog"') === -1 &&
       headerHtml.indexOf('data-tab="comparisons"') === -1 &&
       headerHtml.indexOf('Danh mục &amp; Tư vấn') === -1 &&
       headerHtml.indexOf('So sánh Giải pháp') === -1 &&
       headerHtml.indexOf('Mô hình Triển khai 3D') === -1 &&
       headerHtml.indexOf('Mô hình 3D') === -1,
  'Header must render exact 6 tabs (wheel=1 Fusion, fusion=2 Hệ sinh thái, licensing=3, epp-compare=4, network3d=5, bom=6) without catalog/comparisons or 3D');
assertNoForbidden(headerHtml, 'Header');
var presBarHtml = (__domById['sp-presentation-bar'] && __domById['sp-presentation-bar'].innerHTML) || '';
assert(presBarHtml.indexOf('sp-pres-bar-inner') !== -1 &&
       presBarHtml.indexOf('sp-pres-peek-btn') !== -1 &&
       presBarHtml.indexOf('data-pres-tab="wheel">Fusion<') !== -1 &&
       presBarHtml.indexOf('data-pres-tab="fusion">Hệ sinh thái<') !== -1 &&
       presBarHtml.indexOf('data-pres-tab="licensing"') !== -1 &&
       presBarHtml.indexOf('data-pres-tab="epp-compare"') !== -1 &&
       presBarHtml.indexOf('data-pres-tab="network3d"') !== -1 &&
       presBarHtml.indexOf('data-pres-tab="bom"') !== -1 &&
       presBarHtml.indexOf('Sơ đồ Hệ sinh thái') === -1 &&
       presBarHtml.indexOf('Licensing') !== -1 &&
       presBarHtml.indexOf('So sánh') !== -1 &&
       presBarHtml.indexOf('Mô hình Triển khai') !== -1 &&
       (presBarHtml.indexOf('Tư vấn &amp; BOM') !== -1 || presBarHtml.indexOf('Tư vấn & BOM') !== -1) &&
       presBarHtml.indexOf('data-pres-tab="wheel"') < presBarHtml.indexOf('data-pres-tab="fusion"') &&
       presBarHtml.indexOf('data-pres-tab="fusion"') < presBarHtml.indexOf('data-pres-tab="licensing"') &&
       presBarHtml.indexOf('data-pres-tab="licensing"') < presBarHtml.indexOf('data-pres-tab="epp-compare"') &&
       presBarHtml.indexOf('data-pres-tab="epp-compare"') < presBarHtml.indexOf('data-pres-tab="network3d"') &&
       presBarHtml.indexOf('data-pres-tab="network3d"') < presBarHtml.indexOf('data-pres-tab="bom"') &&
       presBarHtml.indexOf('data-pres-tab="catalog"') === -1 &&
       presBarHtml.indexOf('data-pres-tab="comparisons"') === -1 &&
       presBarHtml.indexOf('Danh mục') === -1 &&
       presBarHtml.indexOf('So sánh Giải pháp') === -1 &&
       presBarHtml.indexOf('Mô hình Triển khai 3D') === -1 &&
       presBarHtml.indexOf('Mô hình 3D') === -1,
  'Presentation bar must render exact 6 tabs (wheel=Fusion, fusion=Hệ sinh thái, licensing, epp-compare, network3d, bom) without catalog/comparisons or 3D');
assertNoForbidden(presBarHtml, 'Presentation bar');

// Split-Screen Wiring: Default Wheel tab (Tab 1 Fusion) opens inline Inspector (no Drawer); Retired tabs ignored; Tab 2 (Hệ sinh thái) opens Drawer cleanly
assert(window.SP.App.getState().activeTab === 'wheel' &&
       __domById['sp-view-container'].className.indexOf('is-wheel-view') !== -1,
  'App must boot on Tab 1 (wheel / Fusion) with .is-wheel-view by default');
window.SP.App.setActiveTab('wheel');
assert(window.SP.App.getState().wheelViewMode === 'detail' &&
       typeof window.SP.App.setWheelViewMode === 'function',
  'App.getState().wheelViewMode must default to detail and expose setWheelViewMode');
var detailStartHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(detailStartHtml.indexOf('sp-wheel-view-switch') !== -1 &&
       detailStartHtml.indexOf('data-wheel-view="detail" aria-pressed="true"') !== -1 &&
       detailStartHtml.indexOf('sp-inspector-pane') !== -1 &&
       detailStartHtml.indexOf('sp-spotlight-modal') === -1,
  'Default wheel detail view missing segmented switch / inspector or unexpectedly rendered spotlight modal');
window.SP.App.openProduct('sophos-endpoint');
assert(!window.SP.Drawer.isOpen(), 'Wheel openProduct must NOT open slide-over Drawer');
var wheelViewHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(wheelViewHtml.indexOf('Đã ghim') !== -1 && wheelViewHtml.indexOf('Sophos Endpoint') !== -1,
  'App.openProduct on wheel tab did not pin Inspector');
window.SP.App.clearSelection();
wheelViewHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(wheelViewHtml.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1, 'App.clearSelection did not return Inspector to Overview');

window.SP.App.setActiveTab('catalog');
assert(window.SP.App.getState().activeTab === 'wheel', 'Retired tab catalog must be ignored by setActiveTab');
window.SP.App.setActiveTab('comparisons');
assert(window.SP.App.getState().activeTab === 'wheel', 'Retired tab comparisons must be ignored by setActiveTab');

window.SP.App.setActiveTab('fusion');
assert(window.SP.App.getState().activeTab === 'fusion' &&
       __domById['sp-view-container'].className.indexOf('is-fusion-view') !== -1,
  'App.setActiveTab(fusion) must activate Tab 2 and apply .is-fusion-view');
window.SP.App.openProduct('sophos-endpoint');
assert(window.SP.Drawer.isOpen() &&
       window.SP.App.getState().selectedId === null,
  'App.openProduct on fusion tab must open Drawer without mutating Tab 1 selectedId');
window.SP.Drawer.close();
assert(window.SP.App.getState().activeTab === 'fusion', 'Closing Drawer must preserve active fusion tab');

// 3D Network Security topology & interactive view checks
var net3d = window.SP.NETWORK_3D || {};
assert(Array.isArray(net3d.layers) && net3d.layers.length === 6, 'NETWORK_3D.layers expected 6');
var remoteLayer = (net3d.layers || []).filter(function (l) { return l.id === 'remote'; })[0];
assert(remoteLayer && remoteLayer.productId === 'sophos-workspace-protection',
  'NETWORK_3D.layers missing remote layer with productId=sophos-workspace-protection');
assert(Array.isArray(net3d.zones) && net3d.zones.length === 12, 'NETWORK_3D.zones expected 12');
var dmzZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-dmz'; })[0];
assert(!!dmzZone, 'NETWORK_3D.zones missing zone-dmz');
var sdwanZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-sdwan'; })[0];
assert(!!sdwanZone, 'NETWORK_3D.zones missing zone-sdwan');
var hybridZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-hybrid'; })[0];
assert(!!hybridZone, 'NETWORK_3D.zones missing zone-hybrid');
var dcZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-dc'; })[0];
var dcFwZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-dc-fw'; })[0];
var coreZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-core'; })[0];
assert(!!dcZone && !!dcFwZone && !!coreZone, 'NETWORK_3D.zones missing zone-dc, zone-dc-fw, or zone-core');
[dcZone, dcFwZone, coreZone].forEach(function (zA, zi) {
  [dcZone, dcFwZone, coreZone].forEach(function (zB, zj) {
    if (zj <= zi) return;
    var rA = zA.svgRect || [];
    var rB = zB.svgRect || [];
    var ovX = rA[0] < rB[0] + rB[2] && rB[0] < rA[0] + rA[2];
    var ovY = rA[1] < rB[1] + rB[3] && rB[1] < rA[1] + rA[3];
    assert(!(ovX && ovY), 'NETWORK_3D Row 3 zone overlap: ' + zA.id + ' vs ' + zB.id);
  });
});
var ndrZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-ndr'; })[0];
assert(!!ndrZone, 'NETWORK_3D.zones missing zone-ndr');
var iotZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-iot'; })[0];
assert(!!iotZone, 'NETWORK_3D.zones missing zone-iot');
assert(Array.isArray(net3d.nodes) && net3d.nodes.length === 17, 'NETWORK_3D.nodes expected 17');
var isfwNode = (net3d.nodes || []).filter(function (n) { return n.id === 'internal-firewall'; })[0];
assert(isfwNode && isfwNode.zoneId === 'zone-dc-fw' && isfwNode.productId === 'sophos-firewall' &&
       isfwNode.modelType === 'internal-firewall',
  'NETWORK_3D internal-firewall must have zoneId=zone-dc-fw, productId=sophos-firewall, modelType=internal-firewall');
var ndrNode = (net3d.nodes || []).filter(function (n) { return n.id === 'ndr'; })[0];
assert(ndrNode && ndrNode.zoneId === 'zone-ndr' && ndrNode.productId === 'sophos-ndr',
  'NETWORK_3D ndr must have zoneId=zone-ndr and productId=sophos-ndr');
var sdwanNode = (net3d.nodes || []).filter(function (n) { return n.id === 'sdwan-branches'; })[0];
var vpnNode = (net3d.nodes || []).filter(function (n) { return n.id === 'remote-vpn'; })[0];
var ztnaNode = (net3d.nodes || []).filter(function (n) { return n.id === 'ztna-access'; })[0];
assert(sdwanNode && sdwanNode.zoneId === 'zone-sdwan' && sdwanNode.productId === 'sophos-firewall',
  'NETWORK_3D sdwan-branches must have zoneId=zone-sdwan and productId=sophos-firewall');
assert(vpnNode && vpnNode.zoneId === 'zone-hybrid' && vpnNode.productId === 'sophos-firewall',
  'NETWORK_3D remote-vpn must have zoneId=zone-hybrid and productId=sophos-firewall');
assert(ztnaNode && ztnaNode.zoneId === 'zone-hybrid' && ztnaNode.productId === 'sophos-workspace-protection',
  'NETWORK_3D ztna-access must have zoneId=zone-hybrid and productId=sophos-workspace-protection');
var dmzWebNode = (net3d.nodes || []).filter(function (n) { return n.id === 'dmz-web-server'; })[0];
var dmzEmailNode = (net3d.nodes || []).filter(function (n) { return n.id === 'dmz-email-server'; })[0];
assert(dmzWebNode && dmzWebNode.zoneId === 'zone-dmz' && dmzWebNode.productId === 'sophos-firewall',
  'NETWORK_3D dmz-web-server must have zoneId=zone-dmz and productId=sophos-firewall');
assert(dmzEmailNode && dmzEmailNode.zoneId === 'zone-dmz' && dmzEmailNode.productId === 'sophos-firewall',
  'NETWORK_3D dmz-email-server must have zoneId=zone-dmz and productId=sophos-firewall');
var iotNode = (net3d.nodes || []).filter(function (n) { return n.id === 'iot-ot-devices'; })[0];
var legacyNode = (net3d.nodes || []).filter(function (n) { return n.id === 'legacy-systems'; })[0];
assert(iotNode && iotNode.zoneId === 'zone-iot' && iotNode.productId === 'sophos-ndr',
  'NETWORK_3D iot-ot-devices must have zoneId=zone-iot and productId=sophos-ndr');
assert(legacyNode && legacyNode.zoneId === 'zone-iot' && legacyNode.productId === 'sophos-ndr',
  'NETWORK_3D legacy-systems must have zoneId=zone-iot and productId=sophos-ndr');
assert(Array.isArray(net3d.connections) && net3d.connections.length === 16, 'NETWORK_3D.connections expected 16');
var coreIsfwConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-core-isfw'; })[0];
var isfwServerConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-isfw-server'; })[0];
assert(coreIsfwConn && coreIsfwConn.kind === 'inline' && coreIsfwConn.from === 'core-switch' && coreIsfwConn.to === 'internal-firewall',
  'NETWORK_3D conn-core-isfw must be kind=inline from core-switch to internal-firewall');
assert(isfwServerConn && isfwServerConn.kind === 'inline' && isfwServerConn.from === 'internal-firewall' && isfwServerConn.to === 'server-zone',
  'NETWORK_3D conn-isfw-server must be kind=inline from internal-firewall to server-zone');
var sdwanConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-sdwan-wan'; })[0];
var vpnConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-vpn-fw'; })[0];
var ztnaConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-ztna-fw'; })[0];
assert(sdwanConn && sdwanConn.kind === 'sdwan' && sdwanConn.from === 'sdwan-branches' && sdwanConn.to === 'internet-cloud',
  'NETWORK_3D conn-sdwan-wan must be kind=sdwan from sdwan-branches to internet-cloud');
assert(vpnConn && vpnConn.kind === 'vpn' && vpnConn.from === 'remote-vpn' && vpnConn.to === 'firewall',
  'NETWORK_3D conn-vpn-fw must be kind=vpn from remote-vpn to firewall');
assert(ztnaConn && ztnaConn.kind === 'ztna' && ztnaConn.from === 'ztna-access' && ztnaConn.to === 'firewall',
  'NETWORK_3D conn-ztna-fw must be kind=ztna from ztna-access to firewall');
var spanConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-core-ndr'; })[0];
assert(spanConn && spanConn.kind === 'span-mirror' && spanConn.from === 'core-switch' && spanConn.to === 'ndr',
  'NETWORK_3D conn-core-ndr must be span-mirror from core-switch to ndr');
var fwWebConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-fw-web'; })[0];
var fwEmailConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-fw-email'; })[0];
assert(fwWebConn && fwWebConn.kind === 'dmz' && fwWebConn.from === 'firewall' && fwWebConn.to === 'dmz-web-server',
  'NETWORK_3D conn-fw-web must be kind=dmz from firewall to dmz-web-server');
assert(fwEmailConn && fwEmailConn.kind === 'dmz' && fwEmailConn.from === 'firewall' && fwEmailConn.to === 'dmz-email-server',
  'NETWORK_3D conn-fw-email must be kind=dmz from firewall to dmz-email-server');
var coreIotConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-core-iot'; })[0];
var coreLegacyConn = (net3d.connections || []).filter(function (c) { return c.id === 'conn-core-legacy'; })[0];
assert(coreIotConn && coreIotConn.kind === 'iot' && coreIotConn.from === 'core-switch' && coreIotConn.to === 'iot-ot-devices',
  'NETWORK_3D conn-core-iot must be kind=iot from core-switch to iot-ot-devices');
assert(coreLegacyConn && coreLegacyConn.kind === 'iot' && coreLegacyConn.from === 'core-switch' && coreLegacyConn.to === 'legacy-systems',
  'NETWORK_3D conn-core-legacy must be kind=iot from core-switch to legacy-systems');
assert(Array.isArray(net3d.flows) && net3d.flows.length === 11, 'NETWORK_3D.flows expected 11');
var coreServerFlow = (net3d.flows || []).filter(function (f) { return f.id === 'flow-core-server'; })[0];
assert(coreServerFlow && JSON.stringify(coreServerFlow.connectionIds) === JSON.stringify(['conn-core-isfw', 'conn-isfw-server']),
  'NETWORK_3D flow-core-server.connectionIds must equal ["conn-core-isfw", "conn-isfw-server"]');
assert(net3d.flows.some(function (f) { return f.kind === 'normal'; }) &&
       net3d.flows.some(function (f) { return f.kind === 'mirrored'; }),
  'NETWORK_3D.flows must include both normal and mirrored kinds');
assert(net3d.flows.some(function (f) { return f.id === 'flow-sdwan-hq'; }) &&
       net3d.flows.some(function (f) { return f.id === 'flow-vpn-lan'; }) &&
       net3d.flows.some(function (f) { return f.id === 'flow-ztna-app'; }) &&
       net3d.flows.some(function (f) { return f.id === 'flow-dmz-web'; }) &&
       net3d.flows.some(function (f) { return f.id === 'flow-dmz-email'; }) &&
       net3d.flows.some(function (f) { return f.id === 'flow-core-iot'; }) &&
       net3d.flows.some(function (f) { return f.id === 'flow-core-legacy'; }),
  'NETWORK_3D.flows must include flow-sdwan-hq, flow-vpn-lan, flow-ztna-app, flow-dmz-web, flow-dmz-email, flow-core-iot, and flow-core-legacy');
assert(Array.isArray(net3d.cameraPresets) && net3d.cameraPresets.length === 7, 'NETWORK_3D.cameraPresets expected 7');
assert(Array.isArray(net3d.futureExpansionLayers) && net3d.futureExpansionLayers.length >= 6,
  'NETWORK_3D.futureExpansionLayers expected >= 6');

assert(net3d.meta && net3d.meta.tabTitle === 'Mô hình Triển khai' &&
       typeof net3d.meta.title === 'string' &&
       net3d.meta.title.indexOf('Mô hình Triển khai 3D') === -1 &&
       net3d.meta.title.indexOf('Mô hình 3D') === -1,
  'NETWORK_3D.meta must use "Mô hình Triển khai" and must not contain "3D"');
assert(Array.isArray(net3d.inspectorWidgets) &&
       net3d.inspectorWidgets.some(function (w) {
         return w && w.type === 'comparison-matrix' && Array.isArray(w.rows) && w.rows.length === 4;
       }),
  'NETWORK_3D.inspectorWidgets must include 4-row comparison-matrix');
assert((net3d.zones || []).every(function (z) { return !!(z && z.badge); }),
  'NETWORK_3D all 12 zones must define modern pill header badge');
var officeZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-office'; })[0];
var wirelessZone = (net3d.zones || []).filter(function (z) { return z.id === 'zone-wireless'; })[0];
assert(officeZone && wirelessZone && iotZone &&
       officeZone.headerPos === 'bottom' && wirelessZone.headerPos === 'bottom' && iotZone.headerPos === 'bottom' &&
       officeZone.svgRect[1] === 746 && wirelessZone.svgRect[1] === 746 && iotZone.svgRect[1] === 746 &&
       officeZone.svgRect[2] === 484 && wirelessZone.svgRect[2] === 484 && iotZone.svgRect[2] === 484 &&
       officeZone.svgRect[3] === 230 && wirelessZone.svgRect[3] === 230 && iotZone.svgRect[3] === 230,
  'NETWORK_3D Row 4 zones (zone-office, zone-wireless, zone-iot) must match symmetric 484x230 bottom-header geometry');
var wanNode = (net3d.nodes || []).filter(function (n) { return n.id === 'internet-cloud'; })[0];
var fwNode = (net3d.nodes || []).filter(function (n) { return n.id === 'firewall'; })[0];
var coreNode = (net3d.nodes || []).filter(function (n) { return n.id === 'core-switch'; })[0];
assert(wanNode && fwNode && coreNode &&
       wanNode.svgPos[0] === 790 && fwNode.svgPos[0] === 790 && coreNode.svgPos[0] === 790,
  'NETWORK_3D central spine (internet-cloud, firewall, core-switch) must align strictly at x=790');
assert(sdwanConn && sdwanConn.bidirectional === true,
  'NETWORK_3D conn-sdwan-wan must set bidirectional=true');

// Model 2 (Multi-Site Architecture: Sophos Fusion · Endpoint/EDR · Firewall · SD-WAN) & Modular Registry checks
assert(!!window.SP.ModelRegistry && typeof window.SP.ModelRegistry.getAll === 'function' &&
       typeof window.SP.ModelRegistry.register === 'function' &&
       typeof window.SP.ModelRegistry.unregister === 'function' &&
       typeof window.SP.ModelRegistry.getGroups === 'function',
  'SP.ModelRegistry API missing');
assert(!!window.SP.DiagramSprites && !!window.SP.DiagramSprites.MODEL_RENDERERS &&
       typeof window.SP.DiagramSprites.getHardwareBounds === 'function' &&
       typeof window.SP.DiagramSprites.getPlaqueBounds === 'function' &&
       typeof window.SP.DiagramSprites.getZoneHeaderSafeRects === 'function',
  'SP.DiagramSprites API or bounds helpers missing');
assert(!!window.SP.DiagramLayout && typeof window.SP.DiagramLayout.resolveTopology === 'function' &&
       typeof window.SP.DiagramLayout.parseViewBox === 'function' &&
       typeof window.SP.DiagramLayout.getPortPoint === 'function',
  'SP.DiagramLayout API missing');
assert(!!window.SP.DiagramInspector && typeof window.SP.DiagramInspector.render === 'function',
  'SP.DiagramInspector API missing');
assert(!!window.SP.DiagramEngine && window.SP.Network3D === window.SP.DiagramEngine,
  'SP.DiagramEngine / SP.Network3D alias mismatch');

var depModels = window.SP.DEPLOYMENT_MODELS || [];
assert(Array.isArray(depModels) && depModels.length === 3,
  'SP.DEPLOYMENT_MODELS expected 3 entries, got ' + (depModels && depModels.length));
assert(depModels[0] && depModels[0].id === 'network' &&
       (depModels[0].legacyGlobalKey === 'NETWORK_3D' || depModels[0].topologyKey === 'NETWORK_3D') &&
       depModels[0].topology === window.SP.NETWORK_3D &&
       typeof depModels[0].label === 'string' &&
       depModels[0].label.indexOf('Mô hình Triển khai 3D') === -1 &&
       depModels[0].label.indexOf('Mô hình 3D') === -1,
  'SP.DEPLOYMENT_MODELS[0] must be network -> NETWORK_3D without "3D"');
assert(depModels[1] && depModels[1].id === 'secops-fusion' &&
       (depModels[1].legacyGlobalKey === 'SECOPS_3D' || depModels[1].topologyKey === 'SECOPS_3D') &&
       depModels[1].topology === window.SP.SECOPS_3D &&
       depModels[1].label === 'Endpoint/EDR · Firewall · SD-WAN' &&
       depModels[1].label.indexOf('Mô hình Triển khai 3D') === -1 &&
       depModels[1].label.indexOf('Mô hình 3D') === -1,
  'SP.DEPLOYMENT_MODELS[1] must be secops-fusion -> SECOPS_3D with label "Endpoint/EDR · Firewall · SD-WAN"');
assert(depModels[2] && depModels[2].id === 'ztna-identity' &&
       (depModels[2].legacyGlobalKey === 'ZTNA_3D' || depModels[2].topologyKey === 'ZTNA_3D') &&
       depModels[2].topology === window.SP.ZTNA_3D &&
       depModels[2].label === 'ZTNA · Entra ID & Active Directory' &&
       depModels[2].label.indexOf('Mô hình Triển khai 3D') === -1 &&
       depModels[2].label.indexOf('Mô hình 3D') === -1,
  'SP.DEPLOYMENT_MODELS[2] must be ztna-identity -> ZTNA_3D with label "ZTNA · Entra ID & Active Directory"');

var ztna3d = window.SP.ZTNA_3D || {};
assert(ztna3d.meta && ztna3d.meta.id === 'ztna-identity' && ztna3d.meta.stageViewBox === '0 0 1580 980' &&
       typeof ztna3d.meta.title === 'string' &&
       ztna3d.meta.title.indexOf('Sophos ZTNA') !== -1 &&
       ztna3d.meta.title.indexOf('Entra ID') !== -1 &&
       ztna3d.meta.title.indexOf('Active Directory') !== -1,
  'ZTNA_3D.meta must specify id=ztna-identity, stageViewBox="0 0 1580 980", and ZTNA/Entra ID/AD title');
assert(JSON.stringify(ztna3d).toLowerCase().indexOf('itdr') === -1,
  'ZTNA_3D Model 3 must NOT reference Sophos ITDR');
assert(Array.isArray(ztna3d.zones) && ztna3d.zones.length === 5 &&
       Array.isArray(ztna3d.nodes) && ztna3d.nodes.length === 9 &&
       Array.isArray(ztna3d.connections) && ztna3d.connections.length === 11 &&
       Array.isArray(ztna3d.flows) && ztna3d.flows.length === 11 &&
       Array.isArray(ztna3d.storySteps) && ztna3d.storySteps.length === 6 &&
       Array.isArray(ztna3d.cameraPresets) && ztna3d.cameraPresets.length === 5 &&
       Array.isArray(ztna3d.inspectorWidgets) && ztna3d.inspectorWidgets.length === 1 &&
       ztna3d.simulator && Array.isArray(ztna3d.simulator.states) && ztna3d.simulator.states.length === 3,
  'ZTNA_3D counts mismatch (expected 5 zones, 9 nodes, 11 conns, 11 flows, 6 steps, 5 presets, 1 matrix, 3 sim states)');

var secops3d = window.SP.SECOPS_3D || {};
assert(secops3d.meta && secops3d.meta.id === 'secops-fusion' && secops3d.meta.stageViewBox === '0 0 1580 980' &&
       typeof secops3d.meta.title === 'string' &&
       secops3d.meta.title.indexOf('Synchronized Security') !== -1 &&
       secops3d.meta.title.indexOf('Branch') !== -1 &&
       secops3d.meta.title.indexOf('VPN') !== -1 &&
       secops3d.meta.title.indexOf('HO') !== -1 &&
       secops3d.meta.title.indexOf('Sophos Fusion') !== -1 &&
       secops3d.meta.title.indexOf('Mô hình Triển khai 3D') === -1 &&
       secops3d.meta.title.indexOf('Mô hình 3D') === -1,
  'SECOPS_3D.meta must specify id=secops-fusion, stageViewBox="0 0 1580 980", and Synchronized Security Branch/VPN/HO title without "3D"');
var usMatrix = secops3d.meta.userServerMatrix;
assert(usMatrix && Array.isArray(usMatrix.rows) && usMatrix.rows.length === 4,
  'SECOPS_3D.meta.userServerMatrix.rows must have 4 rows (Branch No-Server, VPN/Remote, HO Users, HO Server Zone)');
usMatrix.rows.forEach(function (r, rIdx) {
  var crit = r && (r.pillar || r.criteria);
  assert(typeof crit === 'string' && crit.trim().length > 5 &&
         typeof r.user === 'string' && r.user.trim().length > 10 && hasVietnamese(r.user) &&
         typeof r.server === 'string' && r.server.trim().length > 10 && hasVietnamese(r.server),
    'SECOPS_3D.meta.userServerMatrix.rows[' + rIdx + '] missing pillar or Vietnamese user/server copy');
});
assert(usMatrix.rows.some(function (r) { return (r.pillar || '').indexOf('Không có Server') !== -1; }) &&
       usMatrix.rows.some(function (r) { return (r.pillar || '').indexOf('VPN') !== -1; }),
  'SECOPS_3D.meta.userServerMatrix must include Branch Office (Không có Server) and VPN / Remote Users rows');
assert(Array.isArray(secops3d.inspectorWidgets) &&
       secops3d.inspectorWidgets.some(function (w) {
         return w && w.type === 'comparison-matrix' && Array.isArray(w.rows) && w.rows.length === 4;
       }),
  'SECOPS_3D.inspectorWidgets must include 4-row comparison-matrix');
var hbScenarios = secops3d.meta.heartbeatScenarios;
assert(hbScenarios && typeof hbScenarios === 'object', 'SECOPS_3D.meta.heartbeatScenarios missing');
['green', 'yellow', 'red', 'red-vpn', 'red-ho'].forEach(function (hbKey) {
  var sc = hbScenarios[hbKey];
  assert(sc && sc.id === hbKey &&
         typeof sc.badge === 'string' && sc.badge.trim().length > 3 &&
         typeof sc.title === 'string' && hasVietnamese(sc.title) &&
         typeof sc.statusSummary === 'string' && hasVietnamese(sc.statusSummary) &&
         typeof sc.pillText === 'string' && sc.pillText.trim().length > 5 &&
         typeof sc.hoServerPillText === 'string' && sc.hoServerPillText.trim().length > 5 &&
         Array.isArray(sc.actions) && sc.actions.length >= 4,
    'SECOPS_3D.meta.heartbeatScenarios.' + hbKey + ' incomplete');
});
assert(secops3d.simulator && secops3d.simulator.id === 'heartbeat' &&
       secops3d.simulator.defaultState === 'green' &&
       Array.isArray(secops3d.simulator.states) && secops3d.simulator.states.length === 5,
  'SECOPS_3D.simulator must define 5-state heartbeat simulator with defaultState=green');
var secopsRedSim = secops3d.simulator.states.filter(function (s) { return s.id === 'red'; })[0];
var secopsRedVpnSim = secops3d.simulator.states.filter(function (s) { return s.id === 'red-vpn'; })[0];
var secopsRedHoSim = secops3d.simulator.states.filter(function (s) { return s.id === 'red-ho'; })[0];
assert(secopsRedSim &&
       secopsRedSim.nodeStates && secopsRedSim.nodeStates['branch-users'] === 'compromised' &&
       secopsRedSim.nodeStates['branch-peers'] === 'protected' &&
       secopsRedSim.connStates && secopsRedSim.connStates['conn-branch-l2'] === 'blocked' &&
       secopsRedSim.connStates['conn-sdwan-tunnel'] === 'blocked' &&
       secopsRedSim.connStates['conn-fusion-branch-ep'] === 'rescue' &&
       secopsRedSim.zoneStates && secopsRedSim.zoneStates['zone-branch'] === 'quarantined' &&
       secopsRedSim.zoneStates['zone-ho'] === 'protected',
  'SECOPS_3D red simulator state must mark branch-users=compromised, branch-peers=protected, conn-branch-l2=blocked, conn-sdwan-tunnel=blocked, conn-fusion-branch-ep=rescue, zone-branch=quarantined, zone-ho=protected');
assert(secopsRedVpnSim &&
       secopsRedVpnSim.nodeStates && secopsRedVpnSim.nodeStates['remote-users'] === 'compromised' &&
       secopsRedVpnSim.nodeStates['ho-firewall'] === 'protected' &&
       secopsRedVpnSim.nodeStates['ho-servers'] === 'protected' &&
       secopsRedVpnSim.connStates && secopsRedVpnSim.connStates['conn-remote-ho'] === 'blocked' &&
       secopsRedVpnSim.connStates['conn-fusion-remote'] === 'rescue' &&
       secopsRedVpnSim.zoneStates && secopsRedVpnSim.zoneStates['zone-remote'] === 'quarantined' &&
       secopsRedVpnSim.zoneStates['zone-ho'] === 'protected',
  'SECOPS_3D red-vpn simulator state must mark remote-users=compromised, ho-firewall/ho-servers=protected, conn-remote-ho=blocked, conn-fusion-remote=rescue, zone-remote=quarantined, zone-ho=protected');
assert(secopsRedHoSim &&
       secopsRedHoSim.nodeStates && secopsRedHoSim.nodeStates['ho-users'] === 'compromised' &&
       secopsRedHoSim.connStates && secopsRedHoSim.connStates['conn-ho-lateral-guard'] === 'blocked' &&
       secopsRedHoSim.connStates['conn-fusion-ho'] === 'rescue' &&
       secopsRedHoSim.zoneStates && secopsRedHoSim.zoneStates['zone-ho'] === 'protected',
  'SECOPS_3D red-ho simulator state must mark ho-users=compromised, conn-ho-lateral-guard=blocked, conn-fusion-ho=rescue, zone-ho=protected');

var EXPECTED_SECOPS_LAYERS = ['fusion', 'firewall', 'endpoint', 'servers', 'remote'];
assert(Array.isArray(secops3d.layers) && secops3d.layers.length === 5, 'SECOPS_3D.layers expected 5');
var secopsLayerSet = {};
(secops3d.layers || []).forEach(function (l) {
  assert(l && l.id, 'SECOPS_3D layer missing id');
  if (l.id === 'fusion') {
    assert(l.productId === null, 'SECOPS_3D layer fusion must have productId === null');
  } else {
    assert(!!prodIdSet[l.productId], 'SECOPS_3D layer invalid productId: ' + l.id);
  }
  secopsLayerSet[l.id] = true;
});
EXPECTED_SECOPS_LAYERS.forEach(function (lid) {
  assert(!!secopsLayerSet[lid], 'SECOPS_3D.layers missing layer id ' + lid);
});

var EXPECTED_SECOPS_PRESETS = ['overview', 'sophos-fusion', 'branch-sdwan', 'head-office', 'remote-wan'];
assert(Array.isArray(secops3d.cameraPresets) && secops3d.cameraPresets.length === 5,
  'SECOPS_3D.cameraPresets expected 5');
var secopsPresetSet = {};
(secops3d.cameraPresets || []).forEach(function (p) {
  assert(p && p.id && Array.isArray(p.viewBox) && p.viewBox.length === 4,
    'SECOPS_3D preset invalid viewBox: ' + (p && p.id));
  var px = p.viewBox[0], py = p.viewBox[1], pw = p.viewBox[2], ph = p.viewBox[3];
  assert(px >= 0 && py >= 0 && pw > 0 && ph > 0 && px + pw <= 1580 && py + ph <= 980,
    'SECOPS_3D preset out of 1580x980 stage bounds: ' + p.id);
  secopsPresetSet[p.id] = true;
});
EXPECTED_SECOPS_PRESETS.forEach(function (pid) {
  assert(!!secopsPresetSet[pid], 'SECOPS_3D.cameraPresets missing ' + pid);
});

var EXPECTED_SECOPS_ZONES = ['zone-fusion', 'zone-branch', 'zone-ho', 'zone-wan', 'zone-remote'];
assert(Array.isArray(secops3d.zones) && secops3d.zones.length === 5, 'SECOPS_3D.zones expected 5');
var secopsZoneMap = {};
(secops3d.zones || []).forEach(function (z) {
  assert(z && z.id && Array.isArray(z.svgRect) && z.svgRect.length >= 4, 'SECOPS_3D zone invalid svgRect: ' + (z && z.id));
  var zx = z.svgRect[0], zy = z.svgRect[1], zw = z.svgRect[2], zh = z.svgRect[3];
  assert(zx >= 0 && zy >= 0 && zw > 0 && zh > 0 && zx + zw <= 1580 && zy + zh <= 980,
    'SECOPS_3D zone out of 1580x980 stage bounds: ' + z.id);
  secopsZoneMap[z.id] = z;
});
EXPECTED_SECOPS_ZONES.forEach(function (zid) {
  assert(!!secopsZoneMap[zid], 'SECOPS_3D.zones missing ' + zid);
});
assert(secopsZoneMap['zone-branch'].headerPos === 'bottom' &&
       secopsZoneMap['zone-ho'].headerPos === 'bottom' &&
       secopsZoneMap['zone-wan'].headerPos === 'bottom' &&
       secopsZoneMap['zone-remote'].headerPos === 'bottom' &&
       secopsZoneMap['zone-branch'].rightBadge === 'KHÔNG CÓ SERVER',
  'SECOPS_3D bottom-row zones must use headerPos="bottom" and zone-branch rightBadge="KHÔNG CÓ SERVER"');
for (var szi = 0; szi < secops3d.zones.length; szi++) {
  var za = secops3d.zones[szi].svgRect;
  for (var szj = szi + 1; szj < secops3d.zones.length; szj++) {
    var zb = secops3d.zones[szj].svgRect;
    var zOverlapX = za[0] < zb[0] + zb[2] && zb[0] < za[0] + za[2];
    var zOverlapY = za[1] < zb[1] + zb[3] && zb[1] < za[1] + za[3];
    assert(!(zOverlapX && zOverlapY),
      'SECOPS_3D zone intersection detected: ' + secops3d.zones[szi].id + ' vs ' + secops3d.zones[szj].id);
  }
}

var EXPECTED_SECOPS_NODES = [
  'sophos-fusion', 'branch-firewall', 'branch-users', 'branch-peers', 'ho-firewall',
  'ho-users', 'ho-servers', 'wan-threats', 'remote-users'
];
assert(Array.isArray(secops3d.nodes) && secops3d.nodes.length === 9, 'SECOPS_3D.nodes expected 9');
var secopsNodeMapData = {};
var secopsNodeBoxes = [];
(secops3d.nodes || []).forEach(function (n) {
  var nLayer = n && (n.layerId || n.layer);
  assert(n && n.id && secopsZoneMap[n.zoneId] && (nLayer === 'wan' || secopsLayerSet[nLayer]),
    'SECOPS_3D node invalid zone/layer: ' + (n && n.id));
  if (n.id === 'sophos-fusion') {
    assert(n.productId === null && Array.isArray(n.recommendedProducts) && n.recommendedProducts.length === 3 &&
           n.recommendedProducts.every(function (pid) { return !!prodIdSet[pid]; }),
      'SECOPS_3D sophos-fusion must have productId=null and 3 valid recommendedProducts');
  } else {
    assert(!!prodIdSet[n.productId], 'SECOPS_3D node invalid productId: ' + n.id);
  }
  var pos = Array.isArray(n.svgPos) ? n.svgPos : [n.x, n.y];
  assert(typeof pos[0] === 'number' && typeof pos[1] === 'number', 'SECOPS_3D node missing svgPos: ' + n.id);
  var zr = secopsZoneMap[n.zoneId].svgRect;
  assert(pos[0] > zr[0] + 50 && pos[0] < zr[0] + zr[2] - 50 &&
         pos[1] > zr[1] + 55 && pos[1] < zr[1] + zr[3] - 50,
    'SECOPS_3D node ' + n.id + ' center/footprint outside zone ' + n.zoneId);
  secopsNodeMapData[n.id] = n;
  // Conservative hardware + plaque bounding box (hw +/-70px X, -50..+38 Y; plaque +/-95px X, +38..+72 Y)
  secopsNodeBoxes.push({ id: n.id, minX: pos[0] - 95, maxX: pos[0] + 95, minY: pos[1] - 50, maxY: pos[1] + 72 });
});
EXPECTED_SECOPS_NODES.forEach(function (nid) {
  assert(!!secopsNodeMapData[nid], 'SECOPS_3D.nodes missing ' + nid);
});
for (var sni = 0; sni < secopsNodeBoxes.length; sni++) {
  var nba = secopsNodeBoxes[sni];
  for (var snj = sni + 1; snj < secopsNodeBoxes.length; snj++) {
    var nbb = secopsNodeBoxes[snj];
    var nOvX = nba.minX < nbb.maxX && nbb.minX < nba.maxX;
    var nOvY = nba.minY < nbb.maxY && nbb.minY < nba.maxY;
    assert(!(nOvX && nOvY), 'SECOPS_3D node footprint overlap: ' + nba.id + ' vs ' + nbb.id);
  }
}

assert(Array.isArray(secops3d.connections) && secops3d.connections.length === 13,
  'SECOPS_3D.connections expected 13');
var secopsConnMapData = {};
(secops3d.connections || []).forEach(function (c) {
  assert(c && c.id && secopsNodeMapData[c.from] && secopsNodeMapData[c.to],
    'SECOPS_3D connection invalid from/to: ' + (c && c.id));
  var pts = Array.isArray(c.svgPoints) ? c.svgPoints : c.waypoints;
  assert(Array.isArray(pts) && pts.length >= 2, 'SECOPS_3D connection missing svgPoints: ' + c.id);
  pts.forEach(function (pt) {
    assert(Array.isArray(pt) && pt.length >= 2 && pt[0] >= 0 && pt[0] <= 1580 && pt[1] >= 0 && pt[1] <= 980,
      'SECOPS_3D connection waypoint out of 1580x980 stage bounds: ' + c.id);
  });
  secopsConnMapData[c.id] = c;
});
assert(!!secopsConnMapData['conn-branch-hb'] &&
       secopsConnMapData['conn-branch-hb'].kind === 'heartbeat' &&
       secopsConnMapData['conn-branch-hb'].bidirectional === true &&
       Number(secopsConnMapData['conn-branch-hb'].minBadgeWidth) >= 224,
  'SECOPS_3D conn-branch-hb must have kind=heartbeat, bidirectional=true, minBadgeWidth >= 224');
assert(!!secopsConnMapData['conn-branch-peers-hb'] &&
       secopsConnMapData['conn-branch-peers-hb'].kind === 'heartbeat' &&
       secopsConnMapData['conn-branch-peers-hb'].bidirectional === true,
  'SECOPS_3D conn-branch-peers-hb must have kind=heartbeat, bidirectional=true');
assert(!!secopsConnMapData['conn-branch-l2'] &&
       secopsConnMapData['conn-branch-l2'].kind === 'guard' &&
       secopsConnMapData['conn-branch-l2'].bidirectional === true &&
       Array.isArray(secopsConnMapData['conn-branch-l2'].blockPos) &&
       secopsConnMapData['conn-branch-l2'].blockPos.length === 2,
  'SECOPS_3D conn-branch-l2 must have kind=guard, bidirectional=true, blockPos[2]');
assert(!!secopsConnMapData['conn-sdwan-tunnel'] &&
       secopsConnMapData['conn-sdwan-tunnel'].kind === 'sdwan' &&
       secopsConnMapData['conn-sdwan-tunnel'].bidirectional === true &&
       Array.isArray(secopsConnMapData['conn-sdwan-tunnel'].blockPos) &&
       secopsConnMapData['conn-sdwan-tunnel'].blockPos.length === 2 &&
       Number(secopsConnMapData['conn-sdwan-tunnel'].minBadgeWidth) >= 248,
  'SECOPS_3D conn-sdwan-tunnel must have kind=sdwan, bidirectional=true, blockPos[2], minBadgeWidth >= 248');
assert(!!secopsConnMapData['conn-remote-ho'] &&
       secopsConnMapData['conn-remote-ho'].kind === 'vpn' &&
       secopsConnMapData['conn-remote-ho'].bidirectional === true &&
       Array.isArray(secopsConnMapData['conn-remote-ho'].blockPos) &&
       secopsConnMapData['conn-remote-ho'].blockPos.length === 2 &&
       Number(secopsConnMapData['conn-remote-ho'].minBadgeWidth) >= 214,
  'SECOPS_3D conn-remote-ho must have kind=vpn, bidirectional=true, blockPos[2], minBadgeWidth >= 214');
assert(!!secopsConnMapData['conn-ho-user-hb'] &&
       secopsConnMapData['conn-ho-user-hb'].kind === 'heartbeat' &&
       secopsConnMapData['conn-ho-user-hb'].bidirectional === true,
  'SECOPS_3D missing conn-ho-user-hb with kind=heartbeat & bidirectional=true');
assert(!!secopsConnMapData['conn-ho-server-hb'] &&
       secopsConnMapData['conn-ho-server-hb'].kind === 'heartbeat' &&
       secopsConnMapData['conn-ho-server-hb'].bidirectional === true,
  'SECOPS_3D missing conn-ho-server-hb with kind=heartbeat & bidirectional=true');
assert(!!secopsConnMapData['conn-ho-lateral-guard'] &&
       secopsConnMapData['conn-ho-lateral-guard'].kind === 'guard' &&
       secopsConnMapData['conn-ho-lateral-guard'].bidirectional === true &&
       Array.isArray(secopsConnMapData['conn-ho-lateral-guard'].blockPos) &&
       secopsConnMapData['conn-ho-lateral-guard'].blockPos.length === 2,
  'SECOPS_3D missing conn-ho-lateral-guard with kind=guard, bidirectional=true, blockPos[2]');

function secopsOrient(p, q, r) {
  var val = (q[1] - p[1]) * (r[0] - q[0]) - (q[0] - p[0]) * (r[1] - q[1]);
  if (Math.abs(val) < 1e-9) return 0;
  return val > 0 ? 1 : 2;
}
function secopsOnSeg(p, q, r) {
  return q[0] <= Math.max(p[0], r[0]) && q[0] >= Math.min(p[0], r[0]) &&
         q[1] <= Math.max(p[1], r[1]) && q[1] >= Math.min(p[1], r[1]);
}
function secopsSegsIntersect(p1, q1, p2, q2) {
  var o1 = secopsOrient(p1, q1, p2);
  var o2 = secopsOrient(p1, q1, q2);
  var o3 = secopsOrient(p2, q2, p1);
  var o4 = secopsOrient(p2, q2, q1);
  if (o1 !== o2 && o3 !== o4) return true;
  if (o1 === 0 && secopsOnSeg(p1, p2, q1)) return true;
  if (o2 === 0 && secopsOnSeg(p1, q2, q1)) return true;
  if (o3 === 0 && secopsOnSeg(p2, p1, q2)) return true;
  if (o4 === 0 && secopsOnSeg(p2, q1, q2)) return true;
  return false;
}
for (var sci = 0; sci < secops3d.connections.length; sci++) {
  var cA = secops3d.connections[sci];
  var ptsA = cA.svgPoints || cA.waypoints;
  for (var scj = sci + 1; scj < secops3d.connections.length; scj++) {
    var cB = secops3d.connections[scj];
    var ptsB = cB.svgPoints || cB.waypoints;
    for (var ka = 0; ka < ptsA.length - 1; ka++) {
      for (var kb = 0; kb < ptsB.length - 1; kb++) {
        assert(!secopsSegsIntersect(ptsA[ka], ptsA[ka + 1], ptsB[kb], ptsB[kb + 1]),
          'SECOPS_3D connection intersection detected: ' + cA.id + ' vs ' + cB.id);
      }
    }
  }
}

assert(Array.isArray(secops3d.flows) && secops3d.flows.length === 16, 'SECOPS_3D.flows expected 16');
var secopsFlowMapData = {};
(secops3d.flows || []).forEach(function (fl) {
  assert(fl && fl.id && Array.isArray(fl.connectionIds) && fl.connectionIds.length >= 1,
    'SECOPS_3D flow invalid: ' + (fl && fl.id));
  fl.connectionIds.forEach(function (cid) {
    assert(!!secopsConnMapData[cid], 'SECOPS_3D flow ' + fl.id + ' references missing connection ' + cid);
  });
  secopsFlowMapData[fl.id] = fl;
});
assert(secopsFlowMapData['flow-branch-sdwan'] &&
       JSON.stringify(secopsFlowMapData['flow-branch-sdwan'].connectionIds) ===
         JSON.stringify(['conn-branch-hb', 'conn-sdwan-tunnel', 'conn-ho-server-hb']),
  'SECOPS_3D flow-branch-sdwan must traverse conn-branch-hb -> conn-sdwan-tunnel -> conn-ho-server-hb');
assert(secopsFlowMapData['flow-branch-hb-warn'] &&
       JSON.stringify(secopsFlowMapData['flow-branch-hb-warn'].onlyInSimStates) === JSON.stringify(['yellow']) &&
       secopsFlowMapData['flow-branch-hb-alert'] &&
       JSON.stringify(secopsFlowMapData['flow-branch-hb-alert'].onlyInSimStates) === JSON.stringify(['red']) &&
       secopsFlowMapData['flow-ho-user-hb-alert'] &&
       JSON.stringify(secopsFlowMapData['flow-ho-user-hb-alert'].onlyInSimStates) === JSON.stringify(['red-ho']),
  'SECOPS_3D simulator alert flows missing onlyInSimStates');

var EXPECTED_SECOPS_STEPS = ['all', 'fusion', 'branch-sdwan', 'ho-zone', 'remote-wan'];
assert(Array.isArray(secops3d.storySteps) && secops3d.storySteps.length === 5, 'SECOPS_3D.storySteps expected 5');
var secopsStepMapData = {};
(secops3d.storySteps || []).forEach(function (st, stIdx) {
  assert(st && st.id === EXPECTED_SECOPS_STEPS[stIdx],
    'SECOPS_3D storySteps[' + stIdx + '] expected ' + EXPECTED_SECOPS_STEPS[stIdx] + ', got ' + (st && st.id));
  assert(!Object.prototype.hasOwnProperty.call(st, 'storyNarrative') && !st.storyNarrative,
    'SECOPS_3D storyStep ' + st.id + ' must NOT include storyNarrative (pure flow filter)');
  assert(typeof st.label === 'string' && st.label.trim().length > 0 &&
         typeof st.viTitle === 'string' && hasVietnamese(st.viTitle),
    'SECOPS_3D storyStep ' + st.id + ' missing label/viTitle');
  if (st.id === 'all') {
    assert(st.nodeIds === null && st.zoneIds === null && st.connIds === null && st.flowIds === null,
      'SECOPS_3D step "all" must use null nodeIds/zoneIds/connIds/flowIds');
  } else {
    assert(Array.isArray(st.nodeIds) && st.nodeIds.length >= 3 &&
           Array.isArray(st.zoneIds) && st.zoneIds.length >= 1 &&
           Array.isArray(st.connIds) && st.connIds.length >= 3 &&
           Array.isArray(st.flowIds) && st.flowIds.length >= 3,
      'SECOPS_3D flow filter ' + st.id + ' missing nodeIds/zoneIds/connIds/flowIds arrays');
    st.nodeIds.forEach(function (id) { assert(!!secopsNodeMapData[id], st.id + ' invalid nodeId ' + id); });
    st.zoneIds.forEach(function (id) { assert(!!secopsZoneMap[id], st.id + ' invalid zoneId ' + id); });
    st.connIds.forEach(function (id) { assert(!!secopsConnMapData[id], st.id + ' invalid connId ' + id); });
    st.flowIds.forEach(function (id) { assert(!!secopsFlowMapData[id], st.id + ' invalid flowId ' + id); });
  }
  secopsStepMapData[st.id] = st;
});

assert(secopsStepMapData['remote-wan'] &&
       secopsStepMapData['remote-wan'].nodeIds.indexOf('ho-servers') !== -1 &&
       secopsStepMapData['remote-wan'].connIds.indexOf('conn-ho-server-hb') !== -1,
  'SECOPS_3D remote-wan flow filter must include ho-servers and conn-ho-server-hb');

window.SP.App.setActiveTab('network3d');
assert(window.SP.Network3D && typeof window.SP.Network3D.getActiveModelId === 'function' &&
       window.SP.Network3D.getActiveModelId() === 'network',
  'Network3D initial getActiveModelId() must equal "network"');
var net3dViewEl = __domById['sp-view-container'];
assert(net3dViewEl && net3dViewEl.className.indexOf('is-network3d-view') !== -1,
  'App.setActiveTab(network3d) must set .is-network3d-view on #sp-view-container');
var net3dHtml = (net3dViewEl && net3dViewEl.innerHTML) || '';
assert(net3dHtml.indexOf('sp-net3d-workspace') !== -1, 'Network3D render missing .sp-net3d-workspace');
assert(net3dHtml.indexOf('sp-net3d-svg') !== -1, 'Network3D render missing .sp-net3d-svg');
assert(net3dHtml.indexOf('zone-dmz') !== -1 &&
       net3dHtml.indexOf('dmz-web-server') !== -1 &&
       net3dHtml.indexOf('dmz-email-server') !== -1 &&
       net3dHtml.indexOf('Web Server') !== -1 &&
       net3dHtml.indexOf('Email Server') !== -1,
  'Network3D render missing DMZ zone or Web Server / Email Server markers');
assert(net3dHtml.indexOf('zone-sdwan') !== -1 &&
       net3dHtml.indexOf('zone-hybrid') !== -1 &&
       net3dHtml.indexOf('sdwan-branches') !== -1 &&
       net3dHtml.indexOf('remote-vpn') !== -1 &&
       net3dHtml.indexOf('ztna-access') !== -1 &&
       net3dHtml.indexOf('SD-WAN Branches') !== -1 &&
       net3dHtml.indexOf('Remote VPN') !== -1 &&
       net3dHtml.indexOf('Sophos ZTNA') !== -1,
  'Network3D render missing SD-WAN / Hybrid zones or SD-WAN Branches / Remote VPN / Sophos ZTNA markers');
assert(net3dHtml.indexOf('zone-ndr') !== -1 &&
       net3dHtml.indexOf('zone-iot') !== -1 &&
       net3dHtml.indexOf('iot-ot-devices') !== -1 &&
       net3dHtml.indexOf('legacy-systems') !== -1 &&
       (net3dHtml.indexOf('IoT &amp; OT Devices') !== -1 || net3dHtml.indexOf('IoT & OT') !== -1) &&
       net3dHtml.indexOf('Legacy Systems') !== -1,
  'Network3D render missing NDR / IoT/OT zones or IoT & OT Devices / Legacy Systems markers');
assert(net3dViewEl.querySelectorAll('[data-cam-preset]').length === 7,
  'Network3D render expected 7 [data-cam-preset] buttons');
assert(net3dViewEl.querySelectorAll('[data-story-step]').length === 6,
  'Network3D render expected 6 [data-story-step] buttons');
assert(net3dHtml.indexOf('data-net3d-action="replay-flows"') !== -1,
  'Network3D render missing data-net3d-action="replay-flows"');
assert(net3dHtml.indexOf('data-net3d-action="toggle-play"') !== -1,
  'Network3D render missing data-net3d-action="toggle-play"');
assert(net3dHtml.indexOf('data-net3d-action="reset-view"') !== -1,
  'Network3D render missing data-net3d-action="reset-view"');
assert(net3dViewEl.querySelectorAll('[data-layer-toggle]').length === 6,
  'Network3D render expected 6 [data-layer-toggle] controls');
assert(net3dViewEl.querySelectorAll('[data-visual-toggle]').length === 2,
  'Network3D render expected 2 [data-visual-toggle] controls');
var net3dSvgEl = net3dViewEl.querySelector('.sp-net3d-svg');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D initial Overview viewBox mismatch: got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')));
var net3dZoneEls = net3dViewEl.querySelectorAll('.sp-iso-zone');
var zoneNdrEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-ndr';
})[0];
var zoneIotEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-iot';
})[0];
var zoneHybridEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-hybrid';
})[0];
var zoneDmzEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-dmz';
})[0];
var zoneDcEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-dc';
})[0];
var zoneDcFwEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-dc-fw';
})[0];
var zoneCoreEl = net3dZoneEls.filter(function (z) {
  return z.getAttribute('data-zone-id') === 'zone-core';
})[0];
assert(!!zoneNdrEl && !!zoneIotEl && !!zoneHybridEl && !!zoneDmzEl && !!zoneDcEl && !!zoneDcFwEl && !!zoneCoreEl,
  'Network3D render missing [data-zone-id] elements (zone-ndr, zone-iot, zone-hybrid, zone-dmz, zone-dc, zone-dc-fw, zone-core)');
var net3dNodeEls = net3dViewEl.querySelectorAll('.sp-iso-node');
var net3dNodeMap = {};
net3dNodeEls.forEach(function (n) { net3dNodeMap[n.getAttribute('data-node-id')] = n; });
assert(net3dZoneEls.length === 12 && net3dNodeEls.length === 17 &&
       net3dViewEl.querySelectorAll('.sp-iso-conn').length === 16 &&
       !!net3dNodeMap['internal-firewall'],
  'Network3D Model 1 DOM expected 12 zones, 17 nodes (with internal-firewall), and 16 connections');
var net3dInspector = net3dViewEl.querySelector('.sp-net3d-inspector');
var net3dOverviewHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dOverviewHtml.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1 &&
       net3dOverviewHtml.indexOf('sp-net3d-overview-bullets') !== -1 &&
       net3dOverviewHtml.indexOf('3 Điểm Cốt Lõi Khi Trình Bày') !== -1 &&
       net3dOverviewHtml.indexOf('Tóm tắt 4 Tầng Bảo vệ Hạ tầng Mạng') !== -1 &&
       net3dOverviewHtml.indexOf('Biên mạng &amp; DMZ') !== -1,
  'Network3D Overview inspector missing expected Sophos Fusion overview content, bullet summary, or rendered 4-tier matrix');
assert(net3dHtml.indexOf('Mô hình Triển khai 3D') === -1 &&
       net3dHtml.indexOf('Mô hình 3D') === -1 &&
       net3dOverviewHtml.indexOf('Mô hình Triển khai 3D') === -1 &&
       net3dOverviewHtml.indexOf('Mô hình 3D') === -1,
  'Network3D Model 1 rendered HTML/titles must not contain "Mô hình Triển khai 3D" or "Mô hình 3D"');
assertNoForbidden(net3dHtml + net3dOverviewHtml, 'Network3D overview');

window.SP.Network3D.selectNode('internal-firewall');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(internal-firewall) on Overview must keep viewBox at 0.00 0.00 1580.00 1005.00');
var net3dIsfwHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(/(?:Đông–Tây|East[–-]West|DC Segmentation|ISFW)/i.test(net3dIsfwHtml) &&
       net3dIsfwHtml.indexOf('data-open-product="sophos-firewall"') !== -1,
  'Network3D selectNode(internal-firewall) missing East-West / DC Segmentation copy or data-open-product="sophos-firewall"');
assert(zoneDcFwEl.classList.contains('is-protected') &&
       zoneDcEl.classList.contains('is-protected') &&
       zoneCoreEl.classList.contains('is-protected'),
  'Network3D selectNode(internal-firewall) must mark zone-dc-fw, zone-dc, and zone-core with .is-protected');
assertNoForbidden(net3dIsfwHtml, 'Network3D selected internal-firewall');
window.SP.Network3D.clearSelection();
assert(!zoneDcFwEl.classList.contains('is-protected') &&
       !zoneDcEl.classList.contains('is-protected') &&
       !zoneCoreEl.classList.contains('is-protected'),
  'Network3D clearSelection() after internal-firewall did not clear .is-protected on Row 3 zones');

window.SP.Network3D.setStoryStep('step-dc');
assert(net3dNodeMap['core-switch'] && net3dNodeMap['core-switch'].classList.contains('is-connected') &&
       net3dNodeMap['internal-firewall'] && net3dNodeMap['internal-firewall'].classList.contains('is-connected') &&
       net3dNodeMap['server-zone'] && net3dNodeMap['server-zone'].classList.contains('is-connected') &&
       zoneDcFwEl.classList.contains('is-protected') &&
       zoneDcEl.classList.contains('is-protected') &&
       zoneCoreEl.classList.contains('is-protected'),
  'Network3D setStoryStep(step-dc) must highlight core-switch, internal-firewall, server-zone and Row 3 zones');
window.SP.Network3D.setStoryStep('all');

window.SP.Network3D.selectNode('dmz-web-server');
var net3dWebHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert((net3dWebHtml.indexOf('WAF') !== -1 || net3dWebHtml.indexOf('Webserver Protection') !== -1) &&
       net3dWebHtml.indexOf('data-open-product="sophos-firewall"') !== -1,
  'Network3D selectNode(dmz-web-server) missing WAF/Webserver Protection or data-open-product="sophos-firewall"');
assertNoForbidden(net3dWebHtml, 'Network3D selected dmz-web-server');

window.SP.Network3D.selectNode('dmz-email-server');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(dmz-email-server) on Overview must keep viewBox unchanged at 0.00 0.00 1580.00 1005.00 (got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')) + ')');
var net3dEmailHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dEmailHtml.indexOf('Email Protection') !== -1 &&
       net3dEmailHtml.indexOf('data-open-product="sophos-firewall"') !== -1,
  'Network3D selectNode(dmz-email-server) missing Email Protection or data-open-product="sophos-firewall"');
assertNoForbidden(net3dEmailHtml, 'Network3D selected dmz-email-server');

window.SP.Network3D.selectNode('iot-ot-devices');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(iot-ot-devices) on Overview must keep viewBox unchanged at 0.00 0.00 1580.00 1005.00 (got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')) + ')');
var net3dIotHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dIotHtml.indexOf('Sophos NDR') !== -1 &&
       net3dIotHtml.indexOf('SPAN') !== -1 &&
       /(?:agentless|không\s+(?:cài|cần)\s+agent)/i.test(net3dIotHtml) &&
       net3dIotHtml.indexOf('data-open-product="sophos-ndr"') !== -1,
  'Network3D selectNode(iot-ot-devices) missing Sophos NDR / SPAN agentless details or data-open-product="sophos-ndr"');
assert(zoneIotEl && zoneIotEl.className.indexOf('is-monitored') !== -1 &&
       zoneNdrEl && zoneNdrEl.className.indexOf('is-monitored') !== -1,
  'Network3D selectNode(iot-ot-devices) must mark zone-iot and zone-ndr with .is-monitored');
assertNoForbidden(net3dIotHtml, 'Network3D selected iot-ot-devices');

window.SP.Network3D.selectNode('legacy-systems');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(legacy-systems) on Overview must keep viewBox unchanged at 0.00 0.00 1580.00 1005.00 (got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')) + ')');
var net3dLegacyHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dLegacyHtml.indexOf('Sophos NDR') !== -1 &&
       net3dLegacyHtml.indexOf('SPAN') !== -1 &&
       /(?:agentless|no\s+agent|không\s+(?:cài|cần)\s+agent)/i.test(net3dLegacyHtml) &&
       net3dLegacyHtml.indexOf('data-open-product="sophos-ndr"') !== -1,
  'Network3D selectNode(legacy-systems) missing Sophos NDR / SPAN copy or data-open-product="sophos-ndr"');
assert(zoneIotEl && zoneIotEl.className.indexOf('is-monitored') !== -1 &&
       zoneNdrEl && zoneNdrEl.className.indexOf('is-monitored') !== -1,
  'Network3D selectNode(legacy-systems) must mark zone-iot and zone-ndr with .is-monitored');
assertNoForbidden(net3dLegacyHtml, 'Network3D selected legacy-systems');

window.SP.Network3D.clearSelection();
assert(((net3dInspector && net3dInspector.innerHTML) || '').indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1 &&
       zoneIotEl.className.indexOf('is-monitored') === -1 &&
       zoneNdrEl.className.indexOf('is-monitored') === -1,
  'Network3D clearSelection() did not restore Overview inspector or clear zone-iot/zone-ndr .is-monitored');

window.SP.Network3D.selectNode('sdwan-branches');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(sdwan-branches) on Overview must keep viewBox unchanged at 0.00 0.00 1580.00 1005.00 (got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')) + ')');
var net3dSdwanHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dSdwanHtml.indexOf('SD-WAN') !== -1 &&
       net3dSdwanHtml.indexOf('data-open-product="sophos-firewall"') !== -1,
  'Network3D selectNode(sdwan-branches) missing SD-WAN or data-open-product="sophos-firewall"');
assertNoForbidden(net3dSdwanHtml, 'Network3D selected sdwan-branches');

window.SP.Network3D.selectNode('remote-vpn');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(remote-vpn) on Overview must keep viewBox unchanged at 0.00 0.00 1580.00 1005.00 (got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')) + ')');
var net3dVpnHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dVpnHtml.indexOf('VPN') !== -1 &&
       net3dVpnHtml.indexOf('data-open-product="sophos-firewall"') !== -1,
  'Network3D selectNode(remote-vpn) missing VPN or data-open-product="sophos-firewall"');
assertNoForbidden(net3dVpnHtml, 'Network3D selected remote-vpn');

window.SP.Network3D.selectNode('ztna-access');
assert(net3dSvgEl && net3dSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Network3D selectNode(ztna-access) on Overview must keep viewBox unchanged at 0.00 0.00 1580.00 1005.00 (got ' + (net3dSvgEl && net3dSvgEl.getAttribute('viewBox')) + ')');
var net3dZtnaHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dZtnaHtml.indexOf('Workspace Protection') !== -1 &&
       net3dZtnaHtml.indexOf('ZTNA') !== -1 &&
       net3dZtnaHtml.indexOf('data-open-product="sophos-workspace-protection"') !== -1,
  'Network3D selectNode(ztna-access) missing Workspace Protection / ZTNA or data-open-product="sophos-workspace-protection"');
assert(zoneHybridEl && zoneHybridEl.className.indexOf('is-ztna') !== -1 &&
       zoneDmzEl && zoneDmzEl.className.indexOf('is-ztna') !== -1 &&
       zoneDcEl && zoneDcEl.className.indexOf('is-ztna') !== -1,
  'Network3D selectNode(ztna-access) must mark zone-hybrid, zone-dmz, and zone-dc with .is-ztna');
assertNoForbidden(net3dZtnaHtml, 'Network3D selected ztna-access');

window.SP.Network3D.clearSelection();
assert(((net3dInspector && net3dInspector.innerHTML) || '').indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1 &&
       zoneHybridEl.className.indexOf('is-ztna') === -1 &&
       zoneDmzEl.className.indexOf('is-ztna') === -1 &&
       zoneDcEl.className.indexOf('is-ztna') === -1,
  'Network3D clearSelection() did not restore Overview inspector or clear zone-hybrid/zone-dmz/zone-dc .is-ztna');

window.SP.Network3D.selectNode('ndr');
var net3dNdrHtml = (net3dInspector && net3dInspector.innerHTML) || '';
assert(net3dNdrHtml.indexOf('Sophos NDR') !== -1 && net3dNdrHtml.indexOf('SPAN') !== -1,
  'Network3D selectNode(ndr) missing Sophos NDR or SPAN details');
assert(net3dNdrHtml.indexOf('Yêu cầu gói nền tảng') === -1 &&
       net3dNdrHtml.toLowerCase().indexOf('độc lập') !== -1,
  'Network3D selectNode(ndr) must reflect standalone deployment (no "Yêu cầu gói nền tảng", includes "độc lập")');
assert(net3dNdrHtml.indexOf('Thành phần kết nối') !== -1 && net3dNdrHtml.indexOf('Core Switch') !== -1,
  'Network3D selectNode(ndr) missing connected components (Core Switch)');
assert(net3dNdrHtml.indexOf('data-open-product="sophos-ndr"') !== -1,
  'Network3D selectNode(ndr) missing data-open-product="sophos-ndr"');
assertNoForbidden(net3dNdrHtml, 'Network3D selected ndr');

window.SP.App.openProduct('sophos-ndr');
assert(window.SP.Drawer.isOpen(), 'App.openProduct on network3d tab must open Drawer');
window.SP.Drawer.close();
assert(!window.SP.Drawer.isOpen() &&
       ((net3dInspector && net3dInspector.innerHTML) || '').indexOf('Sophos NDR') !== -1,
  'Closing product Drawer on network3d must preserve active 3D selection');

// Model 2 (Multi-Site Deployment Architecture: secops-fusion) interactive JXA suite
window.SP.Network3D.setModel('secops-fusion');
assert(window.SP.Network3D.getActiveModelId() === 'secops-fusion',
  'Network3D.setModel(secops-fusion) must switch getActiveModelId() to "secops-fusion"');

var secopsModelBtns = net3dViewEl.querySelectorAll('.sp-net3d-model-btn');
assert(secopsModelBtns.length === 3,
  'SecOps model switcher expected 3 .sp-net3d-model-btn buttons, got ' + secopsModelBtns.length);
var secopsModelAttrBtns = net3dViewEl.querySelectorAll('[data-net3d-model="secops-fusion"]');
assert(secopsModelAttrBtns.length === 1 &&
       secopsModelAttrBtns[0].classList.contains('is-active') &&
       secopsModelAttrBtns[0].getAttribute('aria-pressed') === 'true',
  'SecOps switcher missing active [data-net3d-model="secops-fusion"] button');
var secopsLiveModelBtns = net3dViewEl.querySelectorAll('[data-net3d-model]');
var secopsLiveBtnMap = {};
secopsLiveModelBtns.forEach(function (b) { secopsLiveBtnMap[b.getAttribute('data-net3d-model')] = b; });
assert(secopsLiveBtnMap['secops-fusion'] && secopsLiveBtnMap['secops-fusion'].classList.contains('is-active') &&
       secopsLiveBtnMap.network && !secopsLiveBtnMap.network.classList.contains('is-active'),
  'SecOps live [data-net3d-model] active class state mismatch');

var secopsWsEl = net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0];
assert(!!secopsWsEl && secopsWsEl.classList.contains('is-hb-green') &&
       secopsWsEl.classList.contains('is-sim-green') &&
       window.SP.Network3D.getHeartbeatState() === 'green',
  'SecOps initial workspace must start in green Heartbeat state (.is-hb-green & .is-sim-green)');

var secopsSvgEl = net3dViewEl.querySelector('.sp-net3d-svg');
assert(secopsSvgEl && secopsSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 980.00',
  'SecOps Overview viewBox mismatch: got ' + (secopsSvgEl && secopsSvgEl.getAttribute('viewBox')));
assert(net3dViewEl.querySelectorAll('[data-cam-preset]').length === 5,
  'SecOps render expected 5 [data-cam-preset] buttons');
assert(net3dViewEl.querySelectorAll('[data-story-step]').length === 5,
  'SecOps render expected 5 [data-story-step] flow filter buttons');
assert(net3dViewEl.querySelectorAll('[data-layer-toggle]').length === 5,
  'SecOps render expected 5 [data-layer-toggle] buttons');
assert(net3dViewEl.querySelectorAll('[data-heartbeat-sim]').length >= 5,
  'SecOps render expected >= 5 [data-heartbeat-sim] controls');

var secopsZoneEls = net3dViewEl.querySelectorAll('.sp-iso-zone');
var secopsZoneElMap = {};
secopsZoneEls.forEach(function (z) { secopsZoneElMap[z.getAttribute('data-zone-id')] = z; });
assert(secopsZoneEls.length === 5, 'SecOps render expected 5 .sp-iso-zone elements, got ' + secopsZoneEls.length);
EXPECTED_SECOPS_ZONES.forEach(function (zid) {
  assert(!!secopsZoneElMap[zid], 'SecOps render missing .sp-iso-zone for ' + zid);
});

var secopsNodeEls = net3dViewEl.querySelectorAll('.sp-iso-node');
var secopsNodeElMap = {};
secopsNodeEls.forEach(function (n) { secopsNodeElMap[n.getAttribute('data-node-id')] = n; });
assert(secopsNodeEls.length === 9, 'SecOps render expected 9 .sp-iso-node elements, got ' + secopsNodeEls.length);
EXPECTED_SECOPS_NODES.forEach(function (nid) {
  assert(!!secopsNodeElMap[nid], 'SecOps render missing .sp-iso-node for ' + nid);
});

var secopsConnEls = net3dViewEl.querySelectorAll('.sp-iso-conn');
var secopsConnElMap = {};
secopsConnEls.forEach(function (c) { secopsConnElMap[c.getAttribute('data-conn-id')] = c; });
assert(secopsConnEls.length === 13, 'SecOps render expected 13 .sp-iso-conn elements, got ' + secopsConnEls.length);
assert(!!secopsConnElMap['conn-branch-hb'] &&
       !!secopsConnElMap['conn-branch-peers-hb'] &&
       !!secopsConnElMap['conn-branch-l2'] &&
       !!secopsConnElMap['conn-sdwan-tunnel'] &&
       !!secopsConnElMap['conn-remote-ho'] &&
       !!secopsConnElMap['conn-ho-user-hb'] &&
       !!secopsConnElMap['conn-ho-server-hb'] &&
       !!secopsConnElMap['conn-ho-lateral-guard'],
  'SecOps render missing Multi-Site core connections (branch-hb, peers-hb, branch-l2, sdwan-tunnel, remote-ho, HO heartbeats/guard)');

// Verify rendered badge widths and bidirectional arrows / block marks
var secopsBadgeEls = net3dViewEl.querySelectorAll('.sp-iso-conn-badge');
var secopsBadgeBgs = net3dViewEl.querySelectorAll('.sp-iso-conn-badge-bg');
var secopsBadgeTexts = net3dViewEl.querySelectorAll('.sp-iso-conn-badge-text');
var branchHbBadgeIdx = -1;
var branchL2BadgeIdx = -1;
var sdwanBadgeIdx = -1;
var remoteHoBadgeIdx = -1;
var hoServerHbBadgeIdx = -1;
var hoLateralBadgeIdx = -1;
secopsBadgeEls.forEach(function (b, idx) {
  var cid = b.getAttribute('data-badge-conn-id');
  if (cid === 'conn-branch-hb') branchHbBadgeIdx = idx;
  if (cid === 'conn-branch-l2') branchL2BadgeIdx = idx;
  if (cid === 'conn-sdwan-tunnel') sdwanBadgeIdx = idx;
  if (cid === 'conn-remote-ho') remoteHoBadgeIdx = idx;
  if (cid === 'conn-ho-server-hb') hoServerHbBadgeIdx = idx;
  if (cid === 'conn-ho-lateral-guard') hoLateralBadgeIdx = idx;
});
var branchHbAttrEl = net3dViewEl.querySelectorAll('[data-badge-conn-id="conn-branch-hb"]')[0];
var sdwanAttrEl = net3dViewEl.querySelectorAll('[data-badge-conn-id="conn-sdwan-tunnel"]')[0];
var remoteHoAttrEl = net3dViewEl.querySelectorAll('[data-badge-conn-id="conn-remote-ho"]')[0];
var hoServerHbAttrEl = net3dViewEl.querySelectorAll('[data-badge-conn-id="conn-ho-server-hb"]')[0];
assert(branchHbBadgeIdx !== -1 && branchL2BadgeIdx !== -1 && sdwanBadgeIdx !== -1 &&
       remoteHoBadgeIdx !== -1 && hoServerHbBadgeIdx !== -1 && hoLateralBadgeIdx !== -1 &&
       !!secopsBadgeTexts[branchHbBadgeIdx] && !!secopsBadgeTexts[branchL2BadgeIdx] &&
       !!secopsBadgeTexts[sdwanBadgeIdx] && !!secopsBadgeTexts[remoteHoBadgeIdx] &&
       !!secopsBadgeTexts[hoServerHbBadgeIdx] && !!secopsBadgeTexts[hoLateralBadgeIdx] &&
       !!secopsBadgeBgs[branchHbBadgeIdx] && !!secopsBadgeBgs[sdwanBadgeIdx] && !!secopsBadgeBgs[remoteHoBadgeIdx] &&
       !!branchHbAttrEl && !!sdwanAttrEl && !!remoteHoAttrEl && !!hoServerHbAttrEl,
  'SecOps missing SVG badge elements for Branch, SD-WAN, Remote VPN, or HO connections');
assert(Number(secopsBadgeBgs[branchHbBadgeIdx].getAttribute('width')) >= 224,
  'SecOps conn-branch-hb rendered badge width expected >= 224px, got ' + secopsBadgeBgs[branchHbBadgeIdx].getAttribute('width'));
assert(Number(secopsBadgeBgs[sdwanBadgeIdx].getAttribute('width')) >= 248,
  'SecOps conn-sdwan-tunnel rendered badge width expected >= 248px, got ' + secopsBadgeBgs[sdwanBadgeIdx].getAttribute('width'));
assert(Number(secopsBadgeBgs[remoteHoBadgeIdx].getAttribute('width')) >= 214,
  'SecOps conn-remote-ho rendered badge width expected >= 214px, got ' + secopsBadgeBgs[remoteHoBadgeIdx].getAttribute('width'));
['conn-branch-l2', 'conn-sdwan-tunnel', 'conn-remote-ho', 'conn-ho-lateral-guard'].forEach(function (bidConn) {
  var cChunk = (net3dViewEl.innerHTML.split('data-conn-id="' + bidConn + '"')[1] || '').split('data-conn-id="')[0];
  assert(cChunk.indexOf('sp-iso-conn-arrow') !== -1 && cChunk.indexOf('sp-iso-conn-arrow--start') !== -1 &&
         cChunk.indexOf('sp-iso-conn-block-mark') !== -1,
    'SecOps ' + bidConn + ' must render bidirectional arrows and .sp-iso-conn-block-mark');
});

var secopsInspector = net3dViewEl.querySelector('.sp-net3d-inspector');
var initHbCards = secopsInspector ? secopsInspector.querySelectorAll('.sp-net3d-hb-card') : [];
var initMatrixCards = secopsInspector ? secopsInspector.querySelectorAll('.sp-net3d-matrix-card') : [];
assert(!!secopsInspector &&
       net3dViewEl.querySelectorAll('.sp-net3d-story-card').length === 0 &&
       secopsInspector.querySelectorAll('.sp-net3d-story-card').length === 0 &&
       initHbCards.length === 1 && initHbCards[0].classList.contains('is-hb-green') &&
       initMatrixCards.length === 1 &&
       secopsInspector.querySelectorAll('[data-heartbeat-sim]').length === 5 &&
       net3dViewEl.innerHTML.indexOf('Sophos Fusion') !== -1 &&
       net3dViewEl.innerHTML.indexOf('Endpoint/EDR · Firewall · SD-WAN') !== -1 &&
       secopsInspector.innerHTML.indexOf('sp-net3d-overview-bullets') !== -1 &&
       secopsInspector.innerHTML.indexOf('Sophos Fusion') !== -1 &&
       secopsInspector.innerHTML.indexOf('Branch Office (Không có Server)') !== -1 &&
       hasVietnamese(secopsInspector.innerHTML),
  'SecOps initial inspector must render 0 .sp-net3d-story-card, .sp-net3d-hb-card.is-hb-green, .sp-net3d-matrix-card, 5 toggles, and Branch Office (Không có Server)');
assert(net3dViewEl.innerHTML.indexOf('Mô hình Triển khai 3D') === -1 &&
       net3dViewEl.innerHTML.indexOf('Mô hình 3D') === -1 &&
       secopsInspector.innerHTML.indexOf('Mô hình Triển khai 3D') === -1 &&
       secopsInspector.innerHTML.indexOf('Mô hình 3D') === -1,
  'SecOps Model 2 rendered HTML/titles must not contain "Mô hình Triển khai 3D" or "Mô hình 3D"');
assertNoForbidden(net3dViewEl.innerHTML + secopsInspector.innerHTML, 'SecOps initial view');

// Heartbeat 5-state simulator checks (green -> yellow -> red -> red-vpn -> red-ho -> green)
assert(net3dViewEl.innerHTML.indexOf('Heartbeat™ TLS 8347 (Xanh)') !== -1 &&
       net3dViewEl.innerHTML.indexOf('Xstream SD-WAN · Branch ↔ HO') !== -1 &&
       net3dViewEl.innerHTML.indexOf('VPN + Security Heartbeat™') !== -1,
  'SecOps initial green SVG badge labels mismatch');

window.SP.Network3D.setHeartbeatState('yellow');
var yellowHbCards = secopsInspector.querySelectorAll('.sp-net3d-hb-card');
assert(window.SP.Network3D.getHeartbeatState() === 'yellow' &&
       secopsWsEl.classList.contains('is-hb-yellow') &&
       secopsWsEl.classList.contains('is-sim-amber') &&
       !secopsWsEl.classList.contains('is-hb-green') &&
       !secopsWsEl.classList.contains('is-hb-red') &&
       secopsNodeElMap['branch-users'].classList.contains('is-warning') &&
       !secopsNodeElMap['branch-users'].classList.contains('is-compromised') &&
       branchHbAttrEl.getAttribute('data-hb-state') === 'yellow' &&
       secopsBadgeTexts[branchHbBadgeIdx].textContent.indexOf('VÀNG') !== -1 &&
       sdwanAttrEl.getAttribute('data-hb-state') === 'yellow' &&
       secopsBadgeTexts[sdwanBadgeIdx].textContent.indexOf('Siết Kiểm soát') !== -1 &&
       secopsConnElMap['conn-branch-hb'].classList.contains('is-conn-warning') &&
       yellowHbCards.length === 1 &&
       yellowHbCards[0].classList.contains('is-hb-yellow') &&
       yellowHbCards[0].classList.contains('is-sim-amber') &&
       secopsInspector.querySelectorAll('.sp-net3d-matrix-card').length === 1 &&
       secopsInspector.innerHTML.indexOf('VÀNG') !== -1,
  'SecOps setHeartbeatState(yellow) failed workspace/node/badge/inspector assertions');

window.SP.Network3D.setHeartbeatState('red');
var redHbCards = secopsInspector.querySelectorAll('.sp-net3d-hb-card');
assert(window.SP.Network3D.getHeartbeatState() === 'red' &&
       secopsWsEl.classList.contains('is-hb-red') &&
       secopsWsEl.classList.contains('is-sim-red') &&
       !secopsWsEl.classList.contains('is-hb-yellow') &&
       !secopsWsEl.classList.contains('is-hb-green') &&
       secopsNodeElMap['branch-users'].classList.contains('is-compromised') &&
       !secopsNodeElMap['branch-users'].classList.contains('is-warning') &&
       secopsNodeElMap['branch-peers'].classList.contains('is-protected') &&
       secopsNodeElMap['branch-firewall'].classList.contains('is-protected') &&
       secopsNodeElMap['ho-firewall'].classList.contains('is-protected') &&
       secopsNodeElMap['ho-users'].classList.contains('is-protected') &&
       secopsNodeElMap['ho-servers'].classList.contains('is-protected') &&
       secopsZoneElMap['zone-branch'].classList.contains('is-quarantined') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsConnElMap['conn-branch-hb'].classList.contains('is-conn-alert') &&
       secopsConnElMap['conn-branch-l2'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-sdwan-tunnel'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-fusion-branch-ep'].classList.contains('is-conn-rescue') &&
       secopsConnElMap['conn-ho-lateral-guard'].classList.contains('is-dimmed') &&
       !secopsConnElMap['conn-ho-lateral-guard'].classList.contains('is-conn-blocked') &&
       branchHbAttrEl.getAttribute('data-hb-state') === 'red' &&
       secopsBadgeTexts[branchHbBadgeIdx].textContent.indexOf('ĐỎ') !== -1 &&
       secopsBadgeTexts[branchL2BadgeIdx].textContent.indexOf('Tự cô lập L2') !== -1 &&
       sdwanAttrEl.getAttribute('data-hb-state') === 'red' &&
       secopsBadgeTexts[sdwanBadgeIdx].textContent.indexOf('Khóa WAN') !== -1 &&
       hoServerHbAttrEl.getAttribute('data-hb-state') === 'red' &&
       secopsBadgeTexts[hoServerHbBadgeIdx].textContent.indexOf('An Toàn') !== -1 &&
       redHbCards.length === 1 &&
       redHbCards[0].classList.contains('is-hb-red') &&
       redHbCards[0].classList.contains('is-sim-red') &&
       secopsInspector.querySelectorAll('.sp-net3d-matrix-card').length === 1 &&
       secopsInspector.innerHTML.indexOf('ĐỎ') !== -1,
  'SecOps setHeartbeatState(red) failed Branch L2 isolation / SD-WAN block / quarantine assertions');

window.SP.Network3D.setHeartbeatState('red-vpn');
var redVpnHbCards = secopsInspector.querySelectorAll('.sp-net3d-hb-card');
assert(window.SP.Network3D.getHeartbeatState() === 'red-vpn' &&
       secopsWsEl.classList.contains('is-sim-red') &&
       secopsWsEl.classList.contains('is-hb-red-vpn') &&
       secopsNodeElMap['remote-users'].classList.contains('is-compromised') &&
       secopsNodeElMap['ho-firewall'].classList.contains('is-protected') &&
       secopsNodeElMap['ho-servers'].classList.contains('is-protected') &&
       secopsZoneElMap['zone-remote'].classList.contains('is-quarantined') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsConnElMap['conn-remote-ho'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-fusion-remote'].classList.contains('is-conn-rescue') &&
       secopsConnElMap['conn-ho-server-hb'].classList.contains('is-conn-protected') &&
       remoteHoAttrEl.getAttribute('data-hb-state') === 'red-vpn' &&
       secopsBadgeTexts[remoteHoBadgeIdx].textContent.indexOf('Chặn VPN') !== -1 &&
       secopsBadgeTexts[hoServerHbBadgeIdx].textContent.indexOf('An Toàn') !== -1 &&
       redVpnHbCards.length === 1 &&
       redVpnHbCards[0].classList.contains('is-sim-red') &&
       redVpnHbCards[0].classList.contains('is-hb-red-vpn') &&
       secopsInspector.innerHTML.indexOf('Chặn VPN') !== -1 &&
       secopsInspector.innerHTML.indexOf('HTTPS 443') !== -1,
  'SecOps setHeartbeatState(red-vpn) failed Remote VPN block / Fusion Cloud rescue assertions');

window.SP.Network3D.setHeartbeatState('red-ho');
var redHoHbCards = secopsInspector.querySelectorAll('.sp-net3d-hb-card');
assert(window.SP.Network3D.getHeartbeatState() === 'red-ho' &&
       secopsWsEl.classList.contains('is-sim-red') &&
       secopsWsEl.classList.contains('is-hb-red-ho') &&
       secopsNodeElMap['ho-users'].classList.contains('is-compromised') &&
       secopsNodeElMap['ho-firewall'].classList.contains('is-protected') &&
       secopsNodeElMap['ho-servers'].classList.contains('is-protected') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsConnElMap['conn-ho-user-hb'].classList.contains('is-conn-alert') &&
       secopsConnElMap['conn-ho-lateral-guard'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-fusion-ho'].classList.contains('is-conn-rescue') &&
       secopsConnElMap['conn-ho-server-hb'].classList.contains('is-conn-protected') &&
       secopsBadgeTexts[hoLateralBadgeIdx].textContent.indexOf('Chặn L2 + ISFW') !== -1 &&
       redHoHbCards.length === 1 &&
       redHoHbCards[0].classList.contains('is-sim-red') &&
       redHoHbCards[0].classList.contains('is-hb-red-ho'),
  'SecOps setHeartbeatState(red-ho) failed HO LAN lateral movement & ISFW protection assertions');

window.SP.Network3D.setHeartbeatState('green');
var restoredHbCards = secopsInspector.querySelectorAll('.sp-net3d-hb-card');
assert(window.SP.Network3D.getHeartbeatState() === 'green' &&
       secopsWsEl.classList.contains('is-hb-green') &&
       secopsWsEl.classList.contains('is-sim-green') &&
       !secopsWsEl.classList.contains('is-hb-yellow') &&
       !secopsWsEl.classList.contains('is-hb-red') &&
       !secopsWsEl.classList.contains('is-hb-red-vpn') &&
       !secopsWsEl.classList.contains('is-hb-red-ho') &&
       !secopsNodeElMap['branch-users'].classList.contains('is-compromised') &&
       !secopsNodeElMap['branch-users'].classList.contains('is-warning') &&
       !secopsNodeElMap['remote-users'].classList.contains('is-compromised') &&
       !secopsNodeElMap['ho-users'].classList.contains('is-compromised') &&
       !secopsZoneElMap['zone-branch'].classList.contains('is-quarantined') &&
       !secopsZoneElMap['zone-remote'].classList.contains('is-quarantined') &&
       !secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       !secopsConnElMap['conn-branch-hb'].classList.contains('is-conn-alert') &&
       !secopsConnElMap['conn-branch-l2'].classList.contains('is-conn-blocked') &&
       !secopsConnElMap['conn-sdwan-tunnel'].classList.contains('is-conn-blocked') &&
       !secopsConnElMap['conn-remote-ho'].classList.contains('is-conn-blocked') &&
       !secopsConnElMap['conn-ho-lateral-guard'].classList.contains('is-conn-blocked') &&
       branchHbAttrEl.getAttribute('data-hb-state') === 'green' &&
       secopsBadgeTexts[branchHbBadgeIdx].textContent.indexOf('Xanh') !== -1 &&
       Number(secopsBadgeBgs[branchHbBadgeIdx].getAttribute('width')) >= 224 &&
       sdwanAttrEl.getAttribute('data-hb-state') === 'green' &&
       secopsBadgeTexts[sdwanBadgeIdx].textContent.indexOf('Branch') !== -1 &&
       Number(secopsBadgeBgs[sdwanBadgeIdx].getAttribute('width')) >= 248 &&
       remoteHoAttrEl.getAttribute('data-hb-state') === 'green' &&
       Number(secopsBadgeBgs[remoteHoBadgeIdx].getAttribute('width')) >= 214 &&
       restoredHbCards.length === 1 &&
       restoredHbCards[0].classList.contains('is-hb-green'),
  'SecOps setHeartbeatState(green) failed clean restoration & minBadgeWidth preservation assertions');

// Flow filter check ('branch-sdwan'): highlights Branch -> L2 -> SD-WAN -> HO Server path without .sp-net3d-story-card
var secopsStoryBtns = net3dViewEl.querySelectorAll('[data-story-step]');
var secopsStoryBtnMap = {};
secopsStoryBtns.forEach(function (b) { secopsStoryBtnMap[b.getAttribute('data-story-step')] = b; });
assert(!!secopsStoryBtnMap['branch-sdwan'], 'SecOps missing [data-story-step="branch-sdwan"] button');
secopsStoryBtnMap['branch-sdwan'].dispatchEvent({ type: 'click' });
assert(secopsStoryBtnMap['branch-sdwan'].classList.contains('is-active') &&
       secopsStoryBtnMap['branch-sdwan'].getAttribute('aria-pressed') === 'true' &&
       secopsInspector.querySelectorAll('.sp-net3d-story-card').length === 0 &&
       secopsInspector.querySelectorAll('.sp-net3d-hb-card').length === 1 &&
       secopsInspector.querySelectorAll('.sp-net3d-matrix-card').length === 1,
  'SecOps branch-sdwan filter must activate button and keep Overview inspector without .sp-net3d-story-card');
['branch-users', 'branch-peers', 'branch-firewall', 'ho-firewall', 'ho-servers'].forEach(function (bid) {
  assert(secopsNodeElMap[bid].classList.contains('is-connected') &&
         !secopsNodeElMap[bid].classList.contains('is-dimmed'),
    'SecOps branch-sdwan must highlight Branch -> SD-WAN -> HO Server node ' + bid);
});
['conn-branch-hb', 'conn-branch-peers-hb', 'conn-branch-l2', 'conn-sdwan-tunnel', 'conn-ho-server-hb'].forEach(function (cid) {
  assert(secopsConnElMap[cid].classList.contains('is-selected') &&
         !secopsConnElMap[cid].classList.contains('is-dimmed'),
    'SecOps branch-sdwan must highlight connection ' + cid);
});
assert(secopsZoneElMap['zone-branch'].classList.contains('is-protected') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsNodeElMap['sophos-fusion'].classList.contains('is-dimmed') &&
       secopsNodeElMap['wan-threats'].classList.contains('is-dimmed') &&
       secopsNodeElMap['remote-users'].classList.contains('is-dimmed'),
  'SecOps branch-sdwan must highlight zone-branch/zone-ho and dim non-matching nodes');

// Flow-Filter-while-Red synchronization checks: set simulator state BEFORE clicking Flow Filter so activeStoryStep stays active
var secopsPacketMap = {};
net3dViewEl.querySelectorAll('.sp-iso-packet').forEach(function (p) {
  secopsPacketMap[p.getAttribute('data-packet-id')] = p;
});
window.SP.Network3D.setHeartbeatState('red');
secopsStoryBtnMap['branch-sdwan'].dispatchEvent({ type: 'click' });
assert(secopsStoryBtnMap['branch-sdwan'].classList.contains('is-active') &&
       secopsZoneElMap['zone-branch'].classList.contains('is-quarantined') &&
       !secopsZoneElMap['zone-branch'].classList.contains('is-protected') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsConnElMap['conn-sdwan-tunnel'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-branch-l2'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-branch-hb'].classList.contains('is-conn-alert') &&
       secopsPacketMap['flow-branch-sdwan__0'] && secopsPacketMap['flow-branch-sdwan__0'].classList.contains('is-hidden') &&
       secopsPacketMap['flow-branch-l2__0'] && secopsPacketMap['flow-branch-l2__0'].classList.contains('is-hidden') &&
       secopsPacketMap['flow-branch-hb-alert__0'] && !secopsPacketMap['flow-branch-hb-alert__0'].classList.contains('is-hidden'),
  'SecOps branch-sdwan Flow Filter during red state must stay active, preserve zone-branch is-quarantined & .is-conn-blocked barriers, and block SD-WAN/L2 packets while keeping alert flow active');

secopsStoryBtnMap['fusion'].dispatchEvent({ type: 'click' });
assert(secopsStoryBtnMap['fusion'].classList.contains('is-active') &&
       secopsZoneElMap['zone-branch'].classList.contains('is-quarantined') &&
       !secopsZoneElMap['zone-branch'].classList.contains('is-protected'),
  'SecOps fusion Flow Filter during red state must preserve zone-branch is-quarantined');

secopsStoryBtnMap['ho-zone'].dispatchEvent({ type: 'click' });
assert(secopsStoryBtnMap['ho-zone'].classList.contains('is-active') &&
       secopsPacketMap['flow-ho-lateral-guard__0'] && !secopsPacketMap['flow-ho-lateral-guard__0'].classList.contains('is-hidden'),
  'SecOps ho-zone Flow Filter during red (Branch only) must keep flow-ho-lateral-guard active');

window.SP.Network3D.setHeartbeatState('red-vpn');
secopsStoryBtnMap['remote-wan'].dispatchEvent({ type: 'click' });
assert(secopsStoryBtnMap['remote-wan'].classList.contains('is-active') &&
       secopsZoneElMap['zone-remote'].classList.contains('is-quarantined') &&
       !secopsZoneElMap['zone-remote'].classList.contains('is-protected') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsConnElMap['conn-remote-ho'].classList.contains('is-conn-blocked') &&
       secopsConnElMap['conn-fusion-remote'].classList.contains('is-conn-rescue') &&
       secopsPacketMap['flow-remote-ho__0'] && secopsPacketMap['flow-remote-ho__0'].classList.contains('is-hidden') &&
       secopsPacketMap['flow-fusion-remote__0'] && !secopsPacketMap['flow-fusion-remote__0'].classList.contains('is-hidden'),
  'SecOps remote-wan Flow Filter during red-vpn state must stay active, preserve zone-remote is-quarantined & .is-conn-blocked VPN barrier, and block VPN packets while keeping Fusion rescue active');

secopsStoryBtnMap['fusion'].dispatchEvent({ type: 'click' });
assert(secopsStoryBtnMap['fusion'].classList.contains('is-active') &&
       secopsZoneElMap['zone-remote'].classList.contains('is-quarantined') &&
       !secopsZoneElMap['zone-remote'].classList.contains('is-protected'),
  'SecOps fusion Flow Filter during red-vpn state must preserve zone-remote is-quarantined');

window.SP.Network3D.setHeartbeatState('green');
window.SP.Network3D.setStoryStep('all');

// Click sophos-fusion node: renders 3 Drawer CTA buttons (sophos-endpoint, sophos-edr, sophos-firewall) & opens Drawer cleanly
secopsNodeElMap['sophos-fusion'].dispatchEvent({ type: 'click' });
assert(secopsNodeElMap['sophos-fusion'].classList.contains('is-selected') &&
       secopsInspector.querySelectorAll('.sp-net3d-node-title').length === 1 &&
       secopsInspector.innerHTML.indexOf('Sophos Fusion') !== -1 &&
       secopsInspector.querySelectorAll('.sp-net3d-story-card').length === 0 &&
       secopsInspector.querySelectorAll('.sp-net3d-footer-multi').length === 1,
  'SecOps clicking sophos-fusion must open Sophos Fusion inspector with .sp-net3d-footer-multi and 0 .sp-net3d-story-card');
assertNoForbidden(secopsInspector.innerHTML, 'SecOps selected sophos-fusion');

var fusionCtas = secopsInspector.querySelectorAll('[data-open-product]');
assert(fusionCtas.length === 3,
  'SecOps sophos-fusion expected 3 [data-open-product] CTA buttons, got ' + fusionCtas.length);
var fusionCtaMap = {};
fusionCtas.forEach(function (b) { fusionCtaMap[b.getAttribute('data-open-product')] = b; });
[
  ['sophos-endpoint', 'Sophos Endpoint'],
  ['sophos-edr', 'Sophos EDR'],
  ['sophos-firewall', 'Sophos Firewall']
].forEach(function (pair) {
  var pid = pair[0];
  var expectedProdName = pair[1];
  assert(!!fusionCtaMap[pid], 'SecOps sophos-fusion missing [data-open-product="' + pid + '"] CTA button');
  fusionCtaMap[pid].dispatchEvent({ type: 'click' });
  var drawerHtml = (__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '';
  assert(window.SP.Drawer.isOpen() && drawerHtml.indexOf(expectedProdName) !== -1,
    'Clicking sophos-fusion CTA ' + pid + ' must open Drawer for ' + expectedProdName);
  window.SP.Drawer.close();
  assert(!window.SP.Drawer.isOpen() &&
         secopsInspector.querySelectorAll('.sp-net3d-node-title').length === 1 &&
         secopsInspector.innerHTML.indexOf('Sophos Fusion') !== -1,
    'Closing Drawer after ' + pid + ' must preserve sophos-fusion inspector selection');
});

// Click ho-servers and branch-firewall nodes and verify Drawer handoff
secopsNodeElMap['ho-servers'].dispatchEvent({ type: 'click' });
assert(secopsNodeElMap['ho-servers'].classList.contains('is-selected') &&
       secopsZoneElMap['zone-ho'].classList.contains('is-protected') &&
       secopsInspector.innerHTML.indexOf('HO Server Zone') !== -1 &&
       secopsInspector.innerHTML.indexOf('Server Lockdown') !== -1 &&
       secopsInspector.innerHTML.indexOf('data-open-product="sophos-endpoint"') !== -1,
  'SecOps clicking ho-servers failed selection/Server Lockdown/CTA assertions');
assertNoForbidden(secopsInspector.innerHTML, 'SecOps selected ho-servers');
var hoSrvCtas = secopsInspector.querySelectorAll('[data-open-product]').filter(function (b) {
  return b.getAttribute('data-open-product') === 'sophos-endpoint';
});
assert(hoSrvCtas.length === 1, 'SecOps ho-servers missing sophos-endpoint CTA button');
hoSrvCtas[0].dispatchEvent({ type: 'click' });
assert(window.SP.Drawer.isOpen() &&
       ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos Endpoint') !== -1,
  'Clicking ho-servers CTA did not open Sophos Endpoint Drawer');
window.SP.Drawer.close();

secopsNodeElMap['branch-firewall'].dispatchEvent({ type: 'click' });
assert(secopsNodeElMap['branch-firewall'].classList.contains('is-selected') &&
       secopsConnElMap['conn-branch-hb'].classList.contains('is-selected') &&
       secopsConnElMap['conn-sdwan-tunnel'].classList.contains('is-selected') &&
       secopsInspector.innerHTML.indexOf('Branch Firewall') !== -1 &&
       secopsInspector.innerHTML.indexOf('SD-WAN') !== -1 &&
       secopsInspector.innerHTML.indexOf('data-open-product="sophos-firewall"') !== -1,
  'SecOps clicking branch-firewall failed selection/SD-WAN/CTA assertions');
assertNoForbidden(secopsInspector.innerHTML, 'SecOps selected branch-firewall');
var branchFwCtas = secopsInspector.querySelectorAll('[data-open-product]').filter(function (b) {
  return b.getAttribute('data-open-product') === 'sophos-firewall';
});
assert(branchFwCtas.length === 1, 'SecOps branch-firewall missing sophos-firewall CTA button');
branchFwCtas[0].dispatchEvent({ type: 'click' });
assert(window.SP.Drawer.isOpen() &&
       ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos Firewall') !== -1,
  'Clicking branch-firewall CTA did not open Sophos Firewall Drawer');
window.SP.Drawer.close();

// Round-trip restoration back to Model 1 ('network')
window.SP.Network3D.setModel('network');
assert(window.SP.Network3D.getActiveModelId() === 'network',
  'Network3D.setModel(network) must restore getActiveModelId() === "network"');
var restoredWsEl = net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0];
assert(!!restoredWsEl &&
       !restoredWsEl.classList.contains('is-hb-yellow') &&
       !restoredWsEl.classList.contains('is-hb-red'),
  'Round-trip setModel(network) workspace must not retain Model 2 heartbeat classes');
var restoredSvgEl = net3dViewEl.querySelector('.sp-net3d-svg');
assert(restoredSvgEl && restoredSvgEl.getAttribute('viewBox') === '0.00 0.00 1580.00 1005.00',
  'Round-trip setModel(network) viewBox mismatch: got ' + (restoredSvgEl && restoredSvgEl.getAttribute('viewBox')));
assert(net3dViewEl.querySelectorAll('.sp-iso-zone').length === 12 &&
       net3dViewEl.querySelectorAll('.sp-iso-node').length === 17 &&
       net3dViewEl.querySelectorAll('.sp-iso-conn').length === 16 &&
       net3dViewEl.innerHTML.indexOf('internal-firewall') !== -1,
  'Round-trip setModel(network) must restore 12 zones, 17 nodes (including internal-firewall), 16 connections');
var restoredModelBtns = net3dViewEl.querySelectorAll('[data-net3d-model]');
var restoredNetBtn = restoredModelBtns.filter(function (b) { return b.getAttribute('data-net3d-model') === 'network'; })[0];
var restoredSecBtn = restoredModelBtns.filter(function (b) { return b.getAttribute('data-net3d-model') === 'secops-fusion'; })[0];
assert(restoredNetBtn && restoredNetBtn.classList.contains('is-active') &&
       restoredSecBtn && !restoredSecBtn.classList.contains('is-active'),
  'Round-trip setModel(network) switcher active button state mismatch');
var restoredInspector = net3dViewEl.querySelector('.sp-net3d-inspector');
assert(restoredInspector && restoredInspector.innerHTML.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1,
  'Round-trip setModel(network) did not restore Network Overview inspector');

// Full-width diagram toggle (.is-inspector-collapsed) check
var wideActionBtns = net3dViewEl.querySelectorAll('[data-net3d-action]');
var wideToggleBtn = wideActionBtns.filter(function (b) { return b.getAttribute('data-net3d-action') === 'toggle-inspector'; })[0];
assert(!!wideToggleBtn &&
       !restoredWsEl.classList.contains('is-inspector-collapsed') &&
       window.SP.DiagramEngine.isInspectorCollapsed() === false,
  'Initial diagram workspace must render toggle-inspector button in expanded state');
wideToggleBtn.dispatchEvent({ type: 'click' });
assert(restoredWsEl.classList.contains('is-inspector-collapsed') &&
       window.SP.DiagramEngine.isInspectorCollapsed() === true &&
       wideToggleBtn.getAttribute('aria-pressed') === 'true',
  'Clicking [data-net3d-action="toggle-inspector"] did not collapse inspector');
wideToggleBtn.dispatchEvent({ type: 'click' });
assert(!restoredWsEl.classList.contains('is-inspector-collapsed') &&
       window.SP.DiagramEngine.isInspectorCollapsed() === false &&
       wideToggleBtn.getAttribute('aria-pressed') === 'false',
  'Clicking [data-net3d-action="toggle-inspector"] a second time did not restore inspector');
var inspCollapseBtn = restoredInspector.querySelectorAll('[data-net3d-action]').filter(function (b) {
  return b.getAttribute('data-net3d-action') === 'toggle-inspector';
})[0];
assert(!!inspCollapseBtn, 'Overview inspector header missing [data-net3d-action="toggle-inspector"] collapse button');
inspCollapseBtn.dispatchEvent({ type: 'click' });
assert(restoredWsEl.classList.contains('is-inspector-collapsed') &&
       window.SP.DiagramEngine.isInspectorCollapsed() === true &&
       wideToggleBtn.getAttribute('aria-pressed') === 'true',
  'Clicking overview inspector collapse button did not collapse inspector');
wideToggleBtn.dispatchEvent({ type: 'click' });
assert(!restoredWsEl.classList.contains('is-inspector-collapsed') &&
       window.SP.DiagramEngine.isInspectorCollapsed() === false,
  'Restoring inspector from topbar after header collapse failed');

// Selected node talking-points bullet check
window.SP.Network3D.selectNode('firewall');
var fwInspHtml = (restoredInspector && restoredInspector.innerHTML) || '';
assert(fwInspHtml.indexOf('sp-net3d-talking-points') !== -1 &&
       fwInspHtml.indexOf('Tóm tắt trình bày') !== -1 &&
       fwInspHtml.indexOf('Điểm nổi bật') !== -1,
  'Selected node inspector missing bullet-first talking points or highlights section');
window.SP.Network3D.clearSelection();

// ---------------------------------------------------------------------------
// Universal Multi-Model Linter (iterates over SP.ModelRegistry.getAll())
// ---------------------------------------------------------------------------
var uSprites = window.SP.DiagramSprites;
var uLayout = window.SP.DiagramLayout;
var uEngine = window.SP.DiagramEngine;
var uRegistry = window.SP.ModelRegistry;

function uBoxOverlap(a, b) {
  return a.minX < b.maxX && b.minX < a.maxX && a.minY < b.maxY && b.minY < a.maxY;
}

function uSegHitsRect(p1, p2, rect) {
  var tl = [rect.minX, rect.minY];
  var tr = [rect.maxX, rect.minY];
  var br = [rect.maxX, rect.maxY];
  var bl = [rect.minX, rect.maxY];
  if (p1[0] >= rect.minX && p1[0] <= rect.maxX && p1[1] >= rect.minY && p1[1] <= rect.maxY) return true;
  if (p2[0] >= rect.minX && p2[0] <= rect.maxX && p2[1] >= rect.minY && p2[1] <= rect.maxY) return true;
  return secopsSegsIntersect(p1, p2, tl, tr) ||
         secopsSegsIntersect(p1, p2, tr, br) ||
         secopsSegsIntersect(p1, p2, br, bl) ||
         secopsSegsIntersect(p1, p2, bl, tl);
}

function lintTopologyGeometry(modelId, rawTopo, opts) {
  var o = opts || {};
  var topo = uLayout.resolveTopology(rawTopo);
  assert(!!topo && typeof topo === 'object', 'Universal Linter [' + modelId + ']: resolved topology missing');
  if (o.expectParity) {
    assert(JSON.stringify(rawTopo) === JSON.stringify(topo),
      'Universal Linter [' + modelId + ']: DiagramLayout.resolveTopology parity mismatch on pre-laid-out topology');
  }

  var vb = uLayout.parseViewBox(topo.meta && topo.meta.stageViewBox, uSprites.STAGE_VIEWBOX);
  assert(vb.w > 0 && vb.h > 0, 'Universal Linter [' + modelId + ']: invalid stageViewBox');

  var zones = Array.isArray(topo.zones) ? topo.zones : [];
  var nodes = Array.isArray(topo.nodes) ? topo.nodes : [];
  var conns = Array.isArray(topo.connections) ? topo.connections : [];
  var layersList = Array.isArray(topo.layers) ? topo.layers : [];
  var presets = Array.isArray(topo.cameraPresets) ? topo.cameraPresets : [];

  var zoneMap = {};
  zones.forEach(function (z) {
    assert(z && z.id && Array.isArray(z.svgRect) && z.svgRect.length >= 4,
      'Universal Linter [' + modelId + ']: zone missing svgRect: ' + (z && z.id));
    var r = z.svgRect;
    assert(r[0] >= vb.x && r[1] >= vb.y && r[0] + r[2] <= vb.x + vb.w && r[1] + r[3] <= vb.y + vb.h,
      'Universal Linter [' + modelId + ']: zone ' + z.id + ' out of stageViewBox bounds');
    zoneMap[z.id] = z;
  });

  for (var zi = 0; zi < zones.length; zi++) {
    for (var zj = zi + 1; zj < zones.length; zj++) {
      var za = zones[zi].svgRect;
      var zb = zones[zj].svgRect;
      var zOvX = za[0] < zb[0] + zb[2] && zb[0] < za[0] + za[2];
      var zOvY = za[1] < zb[1] + zb[3] && zb[1] < za[1] + za[3];
      assert(!(zOvX && zOvY),
        'Universal Linter [' + modelId + ']: zone-zone overlap ' + zones[zi].id + ' vs ' + zones[zj].id);
    }
  }

  layersList.forEach(function (lyr) {
    assert(lyr && lyr.id, 'Universal Linter [' + modelId + ']: layer missing id');
    if (lyr.productId != null) {
      assert(!!prodIdSet[lyr.productId],
        'Universal Linter [' + modelId + ']: layer ' + lyr.id + ' invalid productId ' + lyr.productId);
    }
  });

  presets.forEach(function (pr) {
    if (!pr || pr.viewBox == null) return;
    var pvb = uLayout.parseViewBox(pr.viewBox, vb);
    assert(pvb.x >= vb.x && pvb.y >= vb.y && pvb.x + pvb.w <= vb.x + vb.w && pvb.y + pvb.h <= vb.y + vb.h,
      'Universal Linter [' + modelId + ']: cameraPreset ' + pr.id + ' out of stageViewBox bounds');
  });

  var nodeMap = {};
  var nodeShapes = [];
  nodes.forEach(function (n) {
    assert(n && n.id, 'Universal Linter [' + modelId + ']: node missing id');
    nodeMap[n.id] = n;
    var spriteKey = n.modelType || n.type;
    assert(!!(spriteKey && uSprites.MODEL_RENDERERS[spriteKey]),
      'Universal Linter [' + modelId + ']: node ' + n.id + ' invalid MODEL_RENDERERS sprite key "' + spriteKey + '"');
    if (n.zoneId) {
      assert(!!zoneMap[n.zoneId],
        'Universal Linter [' + modelId + ']: node ' + n.id + ' references missing zone ' + n.zoneId);
    }
    if (n.productId != null) {
      assert(!!prodIdSet[n.productId],
        'Universal Linter [' + modelId + ']: node ' + n.id + ' invalid productId ' + n.productId);
    }
    if (Array.isArray(n.recommendedProducts)) {
      n.recommendedProducts.forEach(function (rp) {
        var rpid = typeof rp === 'string' ? rp : (rp && (rp.productId || rp.id));
        assert(!!prodIdSet[rpid],
          'Universal Linter [' + modelId + ']: node ' + n.id + ' invalid recommendedProduct ' + rpid);
      });
    }

    var pos = uSprites.resolveSvgPos(n);
    var hw = uSprites.getHardwareBounds(spriteKey);
    var pq = uSprites.getPlaqueBounds(n);
    var hwBox = { minX: pos[0] + hw.minX, maxX: pos[0] + hw.maxX, minY: pos[1] + hw.minY, maxY: pos[1] + hw.maxY };
    var hwCoreBox = {
      minX: pos[0] + Math.max(hw.minX, -44),
      maxX: pos[0] + Math.min(hw.maxX, 44),
      minY: pos[1] + hw.minY,
      maxY: pos[1] + hw.maxY
    };
    var pqBox = { minX: pos[0] + pq.minX, maxX: pos[0] + pq.maxX, minY: pos[1] + pq.minY, maxY: pos[1] + pq.maxY };

    assert(hwBox.minX >= vb.x && hwBox.maxX <= vb.x + vb.w && hwBox.minY >= vb.y && hwBox.maxY <= vb.y + vb.h &&
           pqBox.minX >= vb.x && pqBox.maxX <= vb.x + vb.w && pqBox.minY >= vb.y && pqBox.maxY <= vb.y + vb.h,
      'Universal Linter [' + modelId + ']: node ' + n.id + ' footprint out of stageViewBox bounds');

    nodeShapes.push({ id: n.id, hw: hwBox, hwCore: hwCoreBox, pq: pqBox });
  });

  for (var ni = 0; ni < nodeShapes.length; ni++) {
    for (var nj = ni + 1; nj < nodeShapes.length; nj++) {
      var na = nodeShapes[ni];
      var nb = nodeShapes[nj];
      var overlap = uBoxOverlap(na.hw, nb.hw) ||
                    uBoxOverlap(na.hw, nb.pq) ||
                    uBoxOverlap(na.pq, nb.hw) ||
                    uBoxOverlap(na.pq, nb.pq);
      assert(!overlap,
        'Universal Linter [' + modelId + ']: node-node footprint overlap ' + na.id + ' vs ' + nb.id);
    }
  }

  conns.forEach(function (c) {
    assert(c && c.id && nodeMap[c.from] && nodeMap[c.to],
      'Universal Linter [' + modelId + ']: connection ' + (c && c.id) + ' invalid from/to');
    var pts = Array.isArray(c.svgPoints) ? c.svgPoints : c.points;
    assert(Array.isArray(pts) && pts.length >= 2,
      'Universal Linter [' + modelId + ']: connection ' + c.id + ' missing svgPoints');
    pts.forEach(function (pt) {
      assert(Array.isArray(pt) && pt.length >= 2 &&
             pt[0] >= vb.x && pt[0] <= vb.x + vb.w && pt[1] >= vb.y && pt[1] <= vb.y + vb.h,
        'Universal Linter [' + modelId + ']: connection ' + c.id + ' point out of stageViewBox bounds');
    });
  });

  for (var ci = 0; ci < conns.length; ci++) {
    var ptsA = conns[ci].svgPoints || conns[ci].points || [];
    for (var cj = ci + 1; cj < conns.length; cj++) {
      var ptsB = conns[cj].svgPoints || conns[cj].points || [];
      for (var ka = 0; ka < ptsA.length - 1; ka++) {
        for (var kb = 0; kb < ptsB.length - 1; kb++) {
          assert(!secopsSegsIntersect(ptsA[ka], ptsA[ka + 1], ptsB[kb], ptsB[kb + 1]),
            'Universal Linter [' + modelId + ']: 2D connection crossing ' + conns[ci].id + ' vs ' + conns[cj].id);
        }
      }
    }
  }

  zones.forEach(function (z) {
    var hdr = uSprites.getZoneHeaderSafeRects(z);
    var badges = Array.isArray(hdr.badges) ? hdr.badges : [];
    var tags = Array.isArray(hdr.tags) ? hdr.tags : [];
    var allHdr = badges.concat(tags);

    badges.forEach(function (hr) {
      nodeShapes.forEach(function (nb) {
        assert(!uBoxOverlap(hr, nb.hw) && !uBoxOverlap(hr, nb.pq),
          'Universal Linter [' + modelId + ']: zone ' + z.id + ' badge overlaps node ' + nb.id);
      });
    });

    tags.forEach(function (hr) {
      nodeShapes.forEach(function (nb) {
        var hitHw = o.strictFullHwHeader ? uBoxOverlap(hr, nb.hw) : uBoxOverlap(hr, nb.hwCore);
        assert(!hitHw && !uBoxOverlap(hr, nb.pq),
          'Universal Linter [' + modelId + ']: zone ' + z.id + ' tag overlaps node ' + nb.id);
      });
    });

    allHdr.forEach(function (hr) {
      conns.forEach(function (c) {
        var pts = c.svgPoints || c.points || [];
        for (var k = 0; k < pts.length - 1; k++) {
          assert(!uSegHitsRect(pts[k], pts[k + 1], hr),
            'Universal Linter [' + modelId + ']: zone ' + z.id + ' header ' + hr.kind + ' crosses connection ' + c.id);
        }
      });
    });
  });

  function computeBadgeBox(c, textOverride, isOverride) {
    var pillText = textOverride != null ? String(textOverride) : (c.tag || c.midpointLabel);
    if (!pillText) return null;
    var pInfo = uLayout.buildFilletedSvgPath(c.svgPoints || [], 14);
    var tPos = Array.isArray(c.tagPos) && c.tagPos.length >= 2
      ? c.tagPos
      : [pInfo.midpoint.x, pInfo.midpoint.y - 26];
    var isSpan = (c.kind || c.type) === 'span-mirror';
    var bw;
    if (isOverride) {
      var minW = (c.minBadgeWidth && Number(c.minBadgeWidth)) || (c.id === 'conn-heartbeat' ? 280 : 140);
      bw = Math.max(minW, Math.min(320, Math.ceil(pillText.length * 5.65 + 34)));
    } else {
      bw = isSpan
        ? Math.max(132, Math.min(204, Math.ceil(pillText.length * 5.65 + 32)))
        : Math.max(120, Math.min(296, Math.ceil(pillText.length * 5.5 + 32)));
      if (c.id === 'conn-heartbeat') bw = Math.max(bw, 280);
      if (c.minBadgeWidth) bw = Math.max(bw, Number(c.minBadgeWidth) || 0);
    }
    if (bw % 2 !== 0) bw += 1;
    return {
      id: c.id,
      minX: tPos[0] - bw / 2,
      maxX: tPos[0] + bw / 2 + 2.5,
      minY: tPos[1] - 13,
      maxY: tPos[1] + 14.5
    };
  }

  function checkBadgeListGeometry(badgeRects, stateTag) {
    badgeRects.forEach(function (bRect) {
      nodeShapes.forEach(function (nb) {
        assert(!uBoxOverlap(bRect, nb.hw) && !uBoxOverlap(bRect, nb.pq),
          'Universal Linter [' + modelId + stateTag + ']: connection badge ' + bRect.id + ' overlaps node ' + nb.id);
      });
      zones.forEach(function (z) {
        var hdr = uSprites.getZoneHeaderSafeRects(z);
        (hdr.badges || []).concat(hdr.tags || []).forEach(function (hr) {
          assert(!uBoxOverlap(bRect, hr),
            'Universal Linter [' + modelId + stateTag + ']: connection badge ' + bRect.id + ' overlaps zone ' + z.id + ' header');
        });
      });
    });
    for (var bi = 0; bi < badgeRects.length; bi++) {
      for (var bj = bi + 1; bj < badgeRects.length; bj++) {
        assert(!uBoxOverlap(badgeRects[bi], badgeRects[bj]),
          'Universal Linter [' + modelId + stateTag + ']: connection badge overlap ' + badgeRects[bi].id + ' vs ' + badgeRects[bj].id);
      }
    }
  }

  var defaultBadgeRects = [];
  conns.forEach(function (c) {
    var bRect = computeBadgeBox(c, null, false);
    if (bRect) defaultBadgeRects.push(bRect);
  });
  checkBadgeListGeometry(defaultBadgeRects, '');

  if (topo.simulator && Array.isArray(topo.simulator.states)) {
    topo.simulator.states.forEach(function (simSt) {
      var overrides = (simSt && simSt.badgeOverrides) || {};
      var stateRects = [];
      conns.forEach(function (c) {
        var ov = Object.prototype.hasOwnProperty.call(overrides, c.id) ? overrides[c.id] : null;
        var bRect = ov && ov.text != null
          ? computeBadgeBox(c, ov.text, true)
          : computeBadgeBox(c, null, false);
        if (bRect) stateRects.push(bRect);
      });
      checkBadgeListGeometry(stateRects, '@' + (simSt && simSt.id ? simSt.id : 'sim'));
    });
  }

  return topo;
}

var registeredModels = uRegistry.getAll();
assert(Array.isArray(registeredModels) && registeredModels.length >= 2,
  'Universal Linter: ModelRegistry.getAll() expected >= 2 models');
report.counts.models = registeredModels.length;

registeredModels.forEach(function (m) {
  assert(m && m.id && m.label && m.topology && uRegistry.getById(m.id) === m,
    'Universal Linter: invalid registry entry for ' + (m && m.id));
  var resolvedTopo = lintTopologyGeometry(m.id, m.topology, { expectParity: true });

  // Dynamic runtime check for every registered model
  uEngine.setModel(m.id);
  assert(uEngine.getActiveModelId() === m.id,
    'Universal Linter: DiagramEngine.setModel(' + m.id + ') failed');

  var mVb = uLayout.parseViewBox(resolvedTopo.meta && resolvedTopo.meta.stageViewBox, uSprites.STAGE_VIEWBOX);
  var expectedVbStr = mVb.x.toFixed(2) + ' ' + mVb.y.toFixed(2) + ' ' + mVb.w.toFixed(2) + ' ' + mVb.h.toFixed(2);
  var mSvgEl = net3dViewEl.querySelector('.sp-net3d-svg');
  assert(mSvgEl && mSvgEl.getAttribute('viewBox') === expectedVbStr,
    'Universal Linter [' + m.id + ']: SVG viewBox mismatch, got ' + (mSvgEl && mSvgEl.getAttribute('viewBox')));
  assert(net3dViewEl.querySelectorAll('.sp-iso-zone').length === resolvedTopo.zones.length &&
         net3dViewEl.querySelectorAll('.sp-iso-node').length === resolvedTopo.nodes.length &&
         net3dViewEl.querySelectorAll('.sp-iso-conn').length === resolvedTopo.connections.length,
    'Universal Linter [' + m.id + ']: DOM zone/node/conn counts mismatch');

  var mInsp = net3dViewEl.querySelector('.sp-net3d-inspector');
  assertNoForbidden(net3dViewEl.innerHTML + ((mInsp && mInsp.innerHTML) || ''), 'Universal model ' + m.id);

  // Story steps / flow filter buttons
  var mSteps = Array.isArray(resolvedTopo.storySteps) ? resolvedTopo.storySteps : [];
  var mStepBtns = net3dViewEl.querySelectorAll('[data-story-step]');
  assert(mStepBtns.length === mSteps.length,
    'Universal Linter [' + m.id + ']: expected ' + mSteps.length + ' [data-story-step] buttons, got ' + mStepBtns.length);
  var mStepBtnMap = {};
  mStepBtns.forEach(function (b) { mStepBtnMap[b.getAttribute('data-story-step')] = b; });
  mSteps.forEach(function (st) {
    assert(!!mStepBtnMap[st.id], 'Universal Linter [' + m.id + ']: missing story button ' + st.id);
    if (st.id !== 'all') {
      mStepBtnMap[st.id].dispatchEvent({ type: 'click' });
      assert(mStepBtnMap[st.id].classList.contains('is-active') &&
             mStepBtnMap[st.id].getAttribute('aria-pressed') === 'true',
        'Universal Linter [' + m.id + ']: clicking story step ' + st.id + ' did not activate button');
      if (Array.isArray(st.nodeIds) && st.nodeIds.length) {
        var curNodes = net3dViewEl.querySelectorAll('.sp-iso-node');
        var curNodeMap = {};
        curNodes.forEach(function (ne) { curNodeMap[ne.getAttribute('data-node-id')] = ne; });
        st.nodeIds.forEach(function (nid) {
          assert(curNodeMap[nid] && curNodeMap[nid].classList.contains('is-connected'),
            'Universal Linter [' + m.id + ']: story step ' + st.id + ' did not highlight node ' + nid);
        });
      }
    }
  });
  if (mStepBtnMap['all']) {
    mStepBtnMap['all'].dispatchEvent({ type: 'click' });
    assert(mStepBtnMap['all'].classList.contains('is-active'),
      'Universal Linter [' + m.id + ']: failed restoring "all" flow filter');
  }

  // Declarative simulator cycling (buttons + API)
  var simSpec = resolvedTopo.simulator || null;
  if (simSpec && Array.isArray(simSpec.states) && simSpec.states.length) {
    var mSimBtns = net3dViewEl.querySelectorAll('[data-sim-state]');
    assert(mSimBtns.length >= simSpec.states.length,
      'Universal Linter [' + m.id + ']: missing [data-sim-state] topbar controls');
    var mSimBtnMap = {};
    mSimBtns.forEach(function (b) { mSimBtnMap[b.getAttribute('data-sim-state')] = b; });
    var mWsEl = net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0];
    simSpec.states.forEach(function (sObj) {
      assert(!!mSimBtnMap[sObj.id], 'Universal Linter [' + m.id + ']: missing simulator button ' + sObj.id);
      mSimBtnMap[sObj.id].dispatchEvent({ type: 'click' });
      assert(uEngine.getSimulatorState() === sObj.id,
        'Universal Linter [' + m.id + ']: clicking sim button ' + sObj.id + ' did not switch state');
      assert(mWsEl && mWsEl.classList.contains('is-sim-' + (sObj.tone || 'green')),
        'Universal Linter [' + m.id + ']: workspace missing .is-sim-' + (sObj.tone || 'green'));
      assert(mInsp && mInsp.innerHTML.indexOf('sp-net3d-hb-card') !== -1,
        'Universal Linter [' + m.id + ']: inspector missing .sp-net3d-hb-card');
    });
    uEngine.setSimulatorState(simSpec.defaultState || simSpec.states[0].id);
    assert(uEngine.getSimulatorState() === (simSpec.defaultState || simSpec.states[0].id),
      'Universal Linter [' + m.id + ']: API setSimulatorState reset failed');
  }

  // Node selection & Drawer CTA verification
  var mNodeEls = net3dViewEl.querySelectorAll('.sp-iso-node');
  var mNodeElMap = {};
  mNodeEls.forEach(function (ne) { mNodeElMap[ne.getAttribute('data-node-id')] = ne; });
  var ctaSamples = [];
  var singleNode = resolvedTopo.nodes.filter(function (n) { return !!n.productId; })[0];
  var multiNode = resolvedTopo.nodes.filter(function (n) {
    return !n.productId && Array.isArray(n.recommendedProducts) && n.recommendedProducts.length > 0;
  })[0];
  if (singleNode) ctaSamples.push(singleNode);
  if (multiNode) ctaSamples.push(multiNode);
  ctaSamples.forEach(function (sampleNode) {
    var el = mNodeElMap[sampleNode.id];
    assert(!!el, 'Universal Linter [' + m.id + ']: missing DOM node ' + sampleNode.id);
    el.dispatchEvent({ type: 'click' });
    assert(el.classList.contains('is-selected') &&
           mInsp && mInsp.innerHTML.indexOf('sp-net3d-node-title') !== -1,
      'Universal Linter [' + m.id + ']: selecting node ' + sampleNode.id + ' failed');
    var expectedPids = sampleNode.productId
      ? [sampleNode.productId]
      : sampleNode.recommendedProducts.map(function (rp) { return typeof rp === 'string' ? rp : rp.productId; });
    var ctas = mInsp.querySelectorAll('[data-open-product]');
    assert(ctas.length === expectedPids.length,
      'Universal Linter [' + m.id + ']: node ' + sampleNode.id + ' expected ' + expectedPids.length + ' CTAs, got ' + ctas.length);
    ctas[0].dispatchEvent({ type: 'click' });
    assert(window.SP.Drawer.isOpen(),
      'Universal Linter [' + m.id + ']: clicking CTA on ' + sampleNode.id + ' did not open Drawer');
    window.SP.Drawer.close();
    assert(!window.SP.Drawer.isOpen(), 'Universal Linter [' + m.id + ']: Drawer failed to close');
    uEngine.clearSelection();
  });
});

// Grouped Scenario Menu, Prev/Next Model Arrows & applyRouteParams Deep-Link Checks
uEngine.setModel('network');
var navActionBtns = net3dViewEl.querySelectorAll('[data-net3d-action]');
var toggleMenuBtn = navActionBtns.filter(function (b) { return b.getAttribute('data-net3d-action') === 'toggle-scenario-menu'; })[0];
var nextModelBtn = navActionBtns.filter(function (b) { return b.getAttribute('data-net3d-action') === 'next-model'; })[0];
var scenarioMenuEl = net3dViewEl.querySelectorAll('.sp-net3d-scenario-menu')[0];
var scenarioTriggerEl = net3dViewEl.querySelectorAll('.sp-net3d-scenario-trigger')[0];
assert(!!toggleMenuBtn && !!nextModelBtn && !!scenarioMenuEl && !!scenarioTriggerEl,
  'Scenario switcher missing toggle-scenario-menu, next-model, .sp-net3d-scenario-menu, or .sp-net3d-scenario-trigger');
assert(net3dViewEl.querySelectorAll('.sp-net3d-scenario-group').length === uRegistry.getGroups().length &&
       net3dViewEl.querySelectorAll('[data-scenario-pick]').length === uRegistry.getAll().length,
  'Grouped scenario menu group/item counts mismatch');

toggleMenuBtn.dispatchEvent({ type: 'click' });
assert(scenarioMenuEl.classList.contains('is-open') &&
       scenarioTriggerEl.getAttribute('aria-expanded') === 'true',
  'Clicking toggle-scenario-menu must open .sp-net3d-scenario-menu and set aria-expanded="true"');

var scenarioPickBtns = net3dViewEl.querySelectorAll('[data-scenario-pick]');
var pickSecopsBtn = scenarioPickBtns.filter(function (b) { return b.getAttribute('data-scenario-pick') === 'secops-fusion'; })[0];
assert(!!pickSecopsBtn, 'Scenario menu missing [data-scenario-pick="secops-fusion"]');
pickSecopsBtn.dispatchEvent({ type: 'click' });
assert(uEngine.getActiveModelId() === 'secops-fusion',
  'Clicking [data-scenario-pick="secops-fusion"] did not switch active model to secops-fusion');

var nextBtnsAfterPick = net3dViewEl.querySelectorAll('[data-net3d-action]');
var nextBtnAfterPick = nextBtnsAfterPick.filter(function (b) { return b.getAttribute('data-net3d-action') === 'next-model'; })[0];
assert(!!nextBtnAfterPick, 'Missing next-model button after switching to secops-fusion');
nextBtnAfterPick.dispatchEvent({ type: 'click' });
assert(uEngine.getActiveModelId() === 'ztna-identity',
  'Clicking next-model from secops-fusion did not advance to ztna-identity');
var nextBtnsAfterZtna = net3dViewEl.querySelectorAll('[data-net3d-action]');
var nextBtnAfterZtna = nextBtnsAfterZtna.filter(function (b) { return b.getAttribute('data-net3d-action') === 'next-model'; })[0];
nextBtnAfterZtna.dispatchEvent({ type: 'click' });
assert(uEngine.getActiveModelId() === 'network',
  'Clicking next-model from ztna-identity did not cycle back to network');

// Model 3 (ztna-identity) deep-link, 3-state simulator & External User flow assertions
uEngine.applyRouteParams({ tab: 'network3d', model: 'ztna-identity', sim: 'ad-onprem' });
var ztnaInsp = net3dViewEl.querySelector('.sp-net3d-inspector');
assert(uEngine.getActiveModelId() === 'ztna-identity' &&
       uEngine.getSimulatorState() === 'ad-onprem' &&
       net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0].classList.contains('is-sim-blue') &&
       net3dViewEl.querySelectorAll('.sp-iso-zone').length === 5 &&
       net3dViewEl.querySelectorAll('.sp-iso-node').length === 9 &&
       net3dViewEl.querySelectorAll('.sp-iso-conn').length === 11 &&
       ztnaInsp && ztnaInsp.innerHTML.indexOf('Microsoft Entra ID') !== -1 &&
       ztnaInsp.innerHTML.indexOf('Active Directory tại chỗ') !== -1 &&
       ztnaInsp.innerHTML.toLowerCase().indexOf('itdr') === -1,
  'Model 3 ztna-identity ad-onprem deep-link or inspector assertions failed');
uEngine.setSimulatorState('health-red');
assert(uEngine.getSimulatorState() === 'health-red' &&
       net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0].classList.contains('is-sim-red') &&
       ztnaInsp.innerHTML.indexOf('Thu hồi Đường hầm ZTNA Tức thì') !== -1,
  'Model 3 health-red simulator state failed');

uEngine.applyRouteParams({ tab: 'network3d', model: 'secops-fusion', sim: 'red' });
assert(uEngine.getActiveModelId() === 'secops-fusion' &&
       uEngine.getSimulatorState() === 'red' &&
       net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0].classList.contains('is-hb-red') &&
       uEngine.getRouteParams().model === 'secops-fusion' &&
       uEngine.getRouteParams().sim === 'red',
  'applyRouteParams({ tab: "network3d", model: "secops-fusion", sim: "red" }) failed');
var parsedRoute = window.SP.App.parseLocationHash('#tab=network3d&model=secops-fusion&sim=red');
assert(parsedRoute.tab === 'network3d' && parsedRoute.model === 'secops-fusion' && parsedRoute.sim === 'red',
  'App.parseLocationHash failed parsing #tab=network3d&model=secops-fusion&sim=red');
assert(window.SP.App.parseLocationHash('#tab=fusion').tab === 'fusion' &&
       window.SP.App.parseLocationHash('#tab=wheel').tab === 'wheel' &&
       window.SP.App.parseLocationHash('#tab=licensing').tab === 'licensing' &&
       window.SP.App.parseLocationHash('#tab=bom').tab === 'bom' &&
       window.SP.App.parseLocationHash('#tab=catalog').tab === 'catalog',
  'App.parseLocationHash failed parsing #tab=fusion / #tab=wheel / #tab=licensing / #tab=bom / #tab=catalog');

// ---------------------------------------------------------------------------
// Grid + Auto-Fit Zone + Auto-Port Router Unit Tests (synthetic 'test-autolayout')
// ---------------------------------------------------------------------------
// 1. Direct Z-bend & shared-port symmetric auto-slotting unit checks
var routerUnitRaw = {
  meta: { stageViewBox: '0 0 1580 980' },
  grid: { cols: 4, rows: 3, marginX: 90, marginY: 80 },
  zones: [],
  nodes: [
    { id: 'u-a', zoneId: null, modelType: 'sophos-fusion', grid: { row: 0, col: 0 } },
    { id: 'u-b', zoneId: null, modelType: 'secops-xdr', grid: { row: 1, col: 1 } },
    { id: 'u-c', zoneId: null, modelType: 'secops-mdr', grid: { row: 1, col: 2 } }
  ],
  connections: [
    { id: 'uc-zbend', from: 'u-a', to: 'u-b', fromPort: 'bottom', toPort: 'top' },
    { id: 'uc-share-1', from: 'u-b', to: 'u-c', fromPort: 'right', toPort: 'left' },
    { id: 'uc-share-2', from: 'u-b', to: 'u-c', fromPort: 'right', toPort: 'left' }
  ]
};
var routerUnitResolved = uLayout.resolveTopology(routerUnitRaw);
var zBendPts = routerUnitResolved.connections[0].svgPoints;
var sh1Pts = routerUnitResolved.connections[1].svgPoints;
var sh2Pts = routerUnitResolved.connections[2].svgPoints;
assert(zBendPts.length === 4 && zBendPts[1][1] === zBendPts[2][1],
  'Auto-Port Router must emit 4-pt Z-bend for offset bottom->top ports');
assert(Math.abs(sh1Pts[0][1] - sh2Pts[0][1]) >= 20,
  'Auto-Port Router must assign distinct non-overlapping port slots on shared right port');

// 2. Register synthetic 4th model 'test-autolayout' (0 hardcoded svgPos/svgRect/svgPoints)
var testAutoModel = {
  id: 'test-autolayout',
  order: 4,
  group: 'secops-future',
  groupLabel: 'Kiến trúc Mở rộng XDR / MDR',
  badge: 'Mô hình 4',
  label: 'Test Auto-Layout XDR',
  shortLabel: 'AutoLayout XDR',
  description: 'Mô hình kiểm thử Grid + Auto-Fit Zone + Auto-Port Router',
  topology: {
    meta: {
      id: 'test-autolayout',
      title: 'Mô hình Kiểm thử Auto-Layout',
      eyebrow: 'SOPHOS FUSION · TEST AUTO-LAYOUT',
      stageViewBox: '0 0 1580 980',
      badge: 'AUTO-LAYOUT TEST',
      solutionsHud: 'Fusion · Firewall · XDR · MDR',
      quickSteps: [
        'Định vị thiết bị tự động bằng Grid (row/col) không cần tọa độ svgPos.',
        'Khung vùng autoFit tự động ôm sát node và nhãn tiêu đề không chồng lấn.',
        'Định tuyến Auto-Port nối thẳng/góc vuông giữ khoảng cách >= 14px quanh thiết bị.'
      ]
    },
    grid: { cols: 4, rows: 3, marginX: 90, marginY: 80 },
    layers: [
      { id: 'fusion', label: 'Fusion', color: '#4F46E5', defaultVisible: true, productId: null },
      { id: 'xdr', label: 'XDR', color: '#7C3AED', defaultVisible: true, productId: 'sophos-xdr' },
      { id: 'fw', label: 'Firewall', color: '#005BC8', defaultVisible: true, productId: 'sophos-firewall' }
    ],
    simulator: {
      id: 'incident',
      label: 'Mô phỏng Sự cố:',
      defaultState: 'normal',
      states: [
        {
          id: 'normal',
          tone: 'green',
          buttonLabel: 'Bình thường',
          cardBadge: 'HEALTHY',
          title: 'Trạng thái Ổn định',
          statusSummary: 'Hệ thống XDR & MDR giám sát bình thường.',
          actions: [{ component: 'Sophos XDR', text: 'Thu thập telemetry đa nguồn trên Unified Context Lake.' }]
        },
        {
          id: 'alert',
          tone: 'red',
          buttonLabel: 'Phát hiện Tấn công',
          cardBadge: 'ALERT',
          title: 'Cảnh báo Tương quan XDR',
          statusSummary: 'Phát hiện tấn công chuỗi ngang và kích hoạt phản ứng đồng bộ.',
          actions: [{ component: 'Sophos Firewall', text: 'Tự động cô lập phiên độc hại qua Active Threat Response.' }],
          nodeStates: { 'auto-fw': 'protected', 'auto-xdr': 'warning' },
          highlightNodeIds: ['auto-fusion', 'auto-xdr', 'auto-fw'],
          highlightConnIds: ['ac-fusion-xdr', 'ac-xdr-fw']
        }
      ]
    },
    inspectorWidgets: [
      {
        type: 'kpi-grid',
        title: 'Chỉ số Mở rộng XDR',
        items: [
          { value: '500+', label: 'Nguồn Tích hợp', tone: 'purple' },
          { value: '~89 giây', label: 'AI Agent Xử lý', tone: 'blue' }
        ]
      }
    ],
    zones: [
      {
        id: 'az-cloud',
        label: 'UNIFIED CLOUD',
        badge: 'CONTROL PLANE',
        borderColor: '#4F46E5',
        accentBg: '#EEF2FF',
        autoFit: { padX: 48, padYTop: 72, padYBottom: 32, rx: 24 }
      },
      {
        id: 'az-core',
        label: 'XDR ENGINE POD',
        tagLabel: 'XDR & MDR POD',
        borderColor: '#7C3AED',
        accentBg: '#F5F3FF',
        autoFit: { padX: 118, padYTop: 52, padYBottom: 32, rx: 24 }
      },
      {
        id: 'az-edge',
        label: 'PERIMETER & ASSETS',
        badge: 'ENFORCEMENT',
        headerPos: 'bottom',
        borderColor: '#005BC8',
        accentBg: '#EFF6FF',
        autoFit: { padX: 48, padYTop: 52, padYBottom: 70, rx: 24 }
      }
    ],
    nodes: [
      {
        id: 'auto-fusion',
        zoneId: 'az-cloud',
        layerId: 'fusion',
        modelType: 'sophos-fusion',
        iconKey: 'shield',
        productId: null,
        recommendedProducts: ['sophos-xdr', 'sophos-firewall'],
        grid: { row: 0, col: 1, colSpan: 2 },
        name: 'Sophos Fusion',
        plaqueTitle: 'Sophos Fusion',
        plaqueSub: 'Unified Console'
      },
      {
        id: 'auto-xdr',
        zoneId: 'az-core',
        layerId: 'xdr',
        modelType: 'secops-xdr',
        iconKey: 'xdr',
        productId: 'sophos-xdr',
        grid: { row: 1, col: 0 },
        name: 'Sophos XDR',
        plaqueTitle: 'Sophos XDR',
        plaqueSub: 'Context Lake'
      },
      {
        id: 'auto-mdr',
        zoneId: 'az-core',
        layerId: 'xdr',
        modelType: 'secops-mdr',
        iconKey: 'mdr',
        productId: 'sophos-mdr',
        grid: { row: 1, col: 3 },
        name: 'Sophos MDR',
        plaqueTitle: 'Sophos MDR',
        plaqueSub: '24/7 SOC'
      },
      {
        id: 'auto-fw',
        zoneId: 'az-edge',
        layerId: 'fw',
        modelType: 'firewall',
        iconKey: 'firewall',
        productId: 'sophos-firewall',
        grid: { row: 2, col: 0 },
        name: 'Sophos Firewall',
        plaqueTitle: 'Sophos Firewall',
        plaqueSub: 'Inline XGS'
      },
      {
        id: 'auto-srv',
        zoneId: 'az-edge',
        layerId: 'fw',
        modelType: 'server-rack',
        iconKey: 'server',
        productId: 'sophos-endpoint',
        grid: { row: 2, col: 3 },
        name: 'Core Servers',
        plaqueTitle: 'Core Servers',
        plaqueSub: 'Protected Assets'
      }
    ],
    connections: [
      {
        id: 'ac-fusion-xdr',
        from: 'auto-fusion',
        to: 'auto-xdr',
        kind: 'telemetry',
        fromPort: 'left',
        toPort: 'top'
      },
      {
        id: 'ac-fusion-mdr',
        from: 'auto-fusion',
        to: 'auto-mdr',
        kind: 'telemetry',
        fromPort: 'right',
        toPort: 'top'
      },
      {
        id: 'ac-xdr-mdr',
        from: 'auto-xdr',
        to: 'auto-mdr',
        kind: 'heartbeat',
        fromPort: 'right',
        toPort: 'left',
        portOffset: 0,
        tag: 'Unified XDR Telemetry'
      },
      {
        id: 'ac-xdr-fw',
        from: 'auto-xdr',
        to: 'auto-fw',
        kind: 'response'
      },
      {
        id: 'ac-mdr-srv',
        from: 'auto-mdr',
        to: 'auto-srv',
        kind: 'telemetry',
        fromPort: 'bottom',
        toPort: 'top',
        portOffset: 12
      },
      {
        id: 'ac-fw-srv',
        from: 'auto-fw',
        to: 'auto-srv',
        kind: 'inline'
      }
    ]
  }
};

uRegistry.register(testAutoModel);
assert(uRegistry.getAll().length === 4, 'Registering test-autolayout expected 4 models in registry');

var autoResolved = lintTopologyGeometry('test-autolayout', testAutoModel.topology, {
  expectParity: false,
  strictFullHwHeader: true
});
assert(!testAutoModel.topology.nodes[0].svgPos &&
       !testAutoModel.topology.zones[0].svgRect &&
       !testAutoModel.topology.connections[0].svgPoints,
  'DiagramLayout.resolveTopology must NOT mutate raw auto-layout topology');

var mdrToSrv = autoResolved.connections.filter(function (c) { return c.id === 'ac-mdr-srv'; })[0];
var mdrNode = autoResolved.nodes.filter(function (n) { return n.id === 'auto-mdr'; })[0];
assert(mdrToSrv && Math.abs(mdrToSrv.svgPoints[0][0] - (mdrNode.svgPos[0] + 12)) < 0.05,
  'Auto-Port Router portOffset=12 did not offset X by 12px');
var xdrToMdr = autoResolved.connections.filter(function (c) { return c.id === 'ac-xdr-mdr'; })[0];
assert(xdrToMdr && Array.isArray(xdrToMdr.tagPos) && xdrToMdr.tagPos.length === 2,
  'Auto-Port Router did not auto-place tagPos on ac-xdr-mdr');

uEngine.setModel('test-autolayout');
assert(uEngine.getActiveModelId() === 'test-autolayout' &&
       net3dViewEl.querySelectorAll('.sp-iso-zone').length === 3 &&
       net3dViewEl.querySelectorAll('.sp-iso-node').length === 5 &&
       net3dViewEl.querySelectorAll('.sp-iso-conn').length === 6,
  'DiagramEngine.setModel(test-autolayout) failed mounting plug-and-play 3rd model');
var autoInsp = net3dViewEl.querySelector('.sp-net3d-inspector');
assert(autoInsp && autoInsp.querySelectorAll('.sp-net3d-kpi-tile').length === 2,
  'test-autolayout Inspector missing 2 .sp-net3d-kpi-tile widgets');

var autoSimBtns = net3dViewEl.querySelectorAll('[data-sim-state]');
var autoAlertBtn = autoSimBtns.filter(function (b) { return b.getAttribute('data-sim-state') === 'alert'; })[0];
assert(!!autoAlertBtn, 'test-autolayout missing [data-sim-state] alert button');
autoAlertBtn.dispatchEvent({ type: 'click' });
var autoWsEl = net3dViewEl.querySelectorAll('.sp-net3d-workspace')[0];
var autoNodesDom = net3dViewEl.querySelectorAll('.sp-iso-node');
var autoXdrEl = autoNodesDom.filter(function (n) { return n.getAttribute('data-node-id') === 'auto-xdr'; })[0];
var autoFwEl = autoNodesDom.filter(function (n) { return n.getAttribute('data-node-id') === 'auto-fw'; })[0];
var autoFusionEl = autoNodesDom.filter(function (n) { return n.getAttribute('data-node-id') === 'auto-fusion'; })[0];
assert(uEngine.getSimulatorState() === 'alert' &&
       autoWsEl && autoWsEl.classList.contains('is-sim-red') &&
       autoXdrEl && autoXdrEl.classList.contains('is-warning') &&
       autoFwEl && autoFwEl.classList.contains('is-protected'),
  'test-autolayout declarative simulator alert state failed');

autoFusionEl.dispatchEvent({ type: 'click' });
var autoCtas = autoInsp.querySelectorAll('[data-open-product]');
assert(autoCtas.length === 2, 'test-autolayout auto-fusion expected 2 Drawer CTAs, got ' + autoCtas.length);
autoCtas[0].dispatchEvent({ type: 'click' });
assert(window.SP.Drawer.isOpen() &&
       ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos XDR') !== -1,
  'test-autolayout clicking Sophos XDR CTA did not open Drawer');
window.SP.Drawer.close();

assert(uRegistry.unregister('test-autolayout') === true &&
       uRegistry.getAll().length === 3 &&
       uRegistry.getById('test-autolayout') === null,
  'ModelRegistry.unregister(test-autolayout) failed clean removal');
uEngine.setModel('network');
assert(uEngine.getActiveModelId() === 'network' &&
       net3dViewEl.querySelectorAll('.sp-iso-zone').length === 12 &&
       net3dViewEl.querySelectorAll('.sp-iso-node').length === 17,
  'Restoring DiagramEngine.setModel(network) after test-autolayout failed');

window.SP.App.setActiveTab('wheel');
assert(window.SP.App.getState().activeTab === 'wheel' &&
       __domById['sp-view-container'].className.indexOf('is-wheel-view') !== -1,
  'App.setActiveTab(wheel) after network3d did not cleanly restore wheel view');

// Board 1: 2-Mode Segmented Toggle (Chi tiết | Thuyết trình) & Kiểu A Centered Spotlight Modal
window.SP.App.openProduct('sophos-endpoint');
assert((__domById['sp-view-container'].innerHTML || '').indexOf('Đã ghim') !== -1,
  'Pre-condition failed: sophos-endpoint did not pin in detail mode');
window.SP.App.setWheelViewMode('presentation');
assert(window.SP.App.getState().wheelViewMode === 'presentation',
  'App.setWheelViewMode(presentation) failed to update wheelViewMode');
var presIdleHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(presIdleHtml.indexOf('sp-wheel-workspace is-presentation-view') !== -1 &&
       presIdleHtml.indexOf('data-wheel-view="presentation" aria-pressed="true"') !== -1 &&
       presIdleHtml.indexOf('sp-inspector-pane') === -1 &&
       presIdleHtml.indexOf('sp-spotlight-modal') === -1,
  'Presentation mode idle view must have .is-presentation-view, 0 .sp-inspector-pane, and 0 .sp-spotlight-modal');
assertNoForbidden(presIdleHtml, 'Wheel presentation idle');

// Hovering a node or core ring in presentation mode highlights SVG & opens transparent frosted-glass popover without Spotlight Modal
var presWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var presPopover = presWs.querySelector('.sp-hover-popover');
assert(!!presPopover && !presPopover.classList.contains('is-visible'),
  'Missing hidden .sp-hover-popover in idle presentation mode');
var presMdrNode = presWs.querySelectorAll('.sp-node-group').filter(function (n) {
  return n.getAttribute('data-product-id') === 'sophos-mdr';
})[0];
assert(!!presMdrNode, 'Missing sophos-mdr node in presentation mode');
presMdrNode.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
assert(presMdrNode.classList.contains('is-hovered') &&
       (__domById['sp-view-container'].innerHTML || '').indexOf('sp-spotlight-modal') === -1 &&
       presPopover.classList.contains('is-visible') &&
       presPopover.classList.contains('is-layered-pitch') &&
       presPopover.innerHTML.indexOf('Sophos MDR') !== -1 &&
       presPopover.innerHTML.indexOf('sp-tier-ladder has-included') !== -1 &&
       presPopover.innerHTML.indexOf('sp-visual-kpi-strip') !== -1 &&
       presPopover.innerHTML.indexOf('24/7/365') !== -1 &&
       (presPopover.innerHTML.match(/class="sp-visual-tile"/g) || []).length === 4 &&
       presPopover.innerHTML.indexOf('Độc lập — không cần gói nền tảng') === -1 &&
       !!presPopover.style.left && !!presPopover.style.top,
  'Hovering sophos-mdr in presentation mode must show Visual Bento popover with green Tier Ladder, KPI strip, 4 icon tiles and no boilerplate');
var presMdrIncIds = presWs.querySelectorAll('.sp-node-group').filter(function (n) { return n.classList.contains('is-included'); })
  .map(function (n) { return n.getAttribute('data-product-id'); }).sort();
assert(JSON.stringify(presMdrIncIds) === JSON.stringify(['sophos-edr', 'sophos-endpoint', 'sophos-xdr']),
  'Hovering sophos-mdr in presentation mode must highlight Endpoint, EDR, XDR in green (.is-included)');
assertNoForbidden(presPopover.innerHTML, 'Hover popover sophos-mdr');
presMdrNode.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
assert(!presPopover.classList.contains('is-visible'),
  'Pointerleave must hide .sp-hover-popover after hovering node');

var presRing1 = presWs.querySelectorAll('.sp-core-ring').filter(function (r) {
  return Number(r.getAttribute('data-ring-index')) === 1;
})[0];
assert(!!presRing1, 'Missing Core Ring 1 in presentation mode');
presRing1.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
assert(presRing1.classList.contains('is-hovered') &&
       presPopover.classList.contains('is-visible') &&
       presPopover.innerHTML.indexOf('Unified Context Lake') !== -1,
  'Hovering Core Ring 1 in presentation mode must show transparent hover popover for Unified Context Lake');
presRing1.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
assert(!presPopover.classList.contains('is-visible'),
  'Pointerleave on Core Ring 1 must hide .sp-hover-popover');

// Floating Stage Quick Layer Dock & KPI Bar in Presentation mode
var stageLayerBtns = presWs.querySelectorAll('[data-stage-layer]');
var stageKpiBar = presWs.querySelector('.sp-stage-kpi-bar');
assert(stageLayerBtns.length === 4 &&
       stageKpiBar && stageKpiBar.innerHTML.indexOf('625.000+') !== -1 && stageKpiBar.innerHTML.indexOf('500+') !== -1,
  'Presentation mode must render 4 [data-stage-layer] quick dock buttons and .sp-stage-kpi-bar');
var stageLayer2Btn = stageLayerBtns.filter(function (b) { return b.getAttribute('data-stage-layer') === '2'; })[0];
stageLayer2Btn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
var presRing2 = presWs.querySelectorAll('.sp-core-ring').filter(function (r) {
  return Number(r.getAttribute('data-ring-index')) === 2;
})[0];
assert(presRing2 && presRing2.classList.contains('is-hovered') &&
       presPopover.classList.contains('is-visible') &&
       presPopover.innerHTML.indexOf('Synchronized Security') !== -1,
  'Hovering Stage Dock [data-stage-layer="2"] must light Ring 2 and show Synchronized Security popover');
stageLayer2Btn.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
assert(!presPopover.classList.contains('is-visible'),
  'Pointerleave on Stage Dock button must hide .sp-hover-popover');
stageLayer2Btn.dispatchEvent({ type: 'click' });
assert((__domById['sp-view-container'].innerHTML || '').indexOf('sp-spotlight-progress') !== -1,
  'Clicking Stage Dock [data-stage-layer="2"] must open Spotlight with .sp-spotlight-progress bar');
__domById['sp-view-container'].querySelector('.sp-wheel-workspace')
  .querySelector('[data-spotlight-action="close"]').dispatchEvent({ type: 'click' });

// Product Spotlight Modal: Visual Bento Standalone (sophos-mdr) vs Strict Add-on (sophos-managed-risk)
window.SP.App.openProduct('sophos-mdr');
var spotMdrHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(spotMdrHtml.indexOf('sp-spotlight-backdrop') !== -1 &&
       spotMdrHtml.indexOf('sp-spotlight-modal') !== -1 &&
       spotMdrHtml.indexOf('sp-tier-ladder has-included') !== -1 &&
       spotMdrHtml.indexOf('data-spotlight-jump="sophos-xdr"') !== -1 &&
       spotMdrHtml.indexOf('sp-visual-kpi-strip') !== -1 &&
       (spotMdrHtml.match(/class="sp-visual-tile"/g) || []).length === 4 &&
       spotMdrHtml.indexOf('sp-spotlight-lic is-standalone') !== -1 &&
       spotMdrHtml.indexOf('sp-spotlight-lic is-prereq') === -1 &&
       spotMdrHtml.indexOf('sp-spotlight-quick-actions') !== -1 &&
       spotMdrHtml.indexOf('data-quick-subview="mdr-vs-soc"') !== -1 &&
       spotMdrHtml.indexOf('Độc lập — không cần gói nền tảng') === -1 &&
       spotMdrHtml.indexOf('data-spotlight-action="prev"') !== -1 &&
       spotMdrHtml.indexOf('data-spotlight-action="next"') !== -1 &&
       spotMdrHtml.indexOf('data-spotlight-action="full-detail"') !== -1,
  'Visual Bento sophos-mdr Spotlight modal missing Tier Ladder, KPI strip, 4 icon tiles, quick actions, or controls');
assertNoForbidden(spotMdrHtml, 'Spotlight sophos-mdr');

// Cross-tab quick action navigation from Tab 1 Spotlight -> Tab 3 Licensing (secops tier 3 = MDR) & back
var mdrSpotWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var mdrQuickLicBtn = mdrSpotWs && mdrSpotWs.querySelectorAll('[data-quick-tab]').filter(function (b) {
  return b.getAttribute('data-quick-tab') === 'licensing';
})[0];
assert(!!mdrQuickLicBtn, 'Spotlight sophos-mdr missing [data-quick-tab="licensing"] quick action');
mdrQuickLicBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'licensing' &&
       window.SP.LicenseGuide.getState().activePillar === 'secops' &&
       window.SP.LicenseGuide.getState().secTierIdx === 3,
  'Clicking Spotlight [data-quick-tab="licensing"] on sophos-mdr must switch to Tab 3 secops tier 3 (MDR)');
window.SP.LicenseGuide.setFocus('firewall', 3);
window.SP.App.setActiveTab('wheel');

// Exhaustive Visual Bento verification across ALL 16/16 Tab 1 products (4-6 tiles, valid icon keys, 0 forbidden tokens)
var allVbProducts = window.SP.App.getState().products || [];
expectedIds.forEach(function (vbId) {
  var vbProd = allVbProducts.filter(function (p) { return p && p.id === vbId; })[0];
  assert(vbProd && vbProd.consultPitch && vbProd.consultPitch.layout === 'visual-bento' &&
         Array.isArray(vbProd.consultPitch.standoutTiles) && vbProd.consultPitch.standoutTiles.length >= 4,
    vbId + ': consultPitch must use visual-bento layout with >= 4 standoutTiles');
  vbProd.consultPitch.standoutTiles.forEach(function (tile) {
    assert(tile && tile.icon && window.SP.ICONS[tile.icon],
      vbId + ': unknown standoutTile icon key: ' + (tile && tile.icon));
  });
  window.SP.App.openProduct(vbId);
  var vbHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
  var tileCount = (vbHtml.match(/class="sp-visual-tile"/g) || []).length;
  assert(vbHtml.indexOf('sp-spotlight-modal is-visual-bento') !== -1 &&
         tileCount >= 4 && tileCount <= 6 &&
         vbHtml.indexOf('sp-spotlight-quick-actions') !== -1,
    'Visual Bento Spotlight failed for ' + vbId + ' (tileCount=' + tileCount + ')');
  if (vbId === 'sophos-edr') {
    assert(vbHtml.indexOf('Sophos AI Core') !== -1 && vbHtml.indexOf('AI Assistant') === -1,
      'Sophos EDR Spotlight must feature Sophos AI Core and never AI Assistant');
  }
  if (vbId === 'sophos-xdr') {
    assert(vbHtml.indexOf('Sophos AI Assistant') !== -1,
      'Sophos XDR Spotlight must feature Sophos AI Assistant');
  }
  if (vbId === 'sophos-itdr' || vbId === 'sophos-next-gen-siem' || vbId === 'sophos-mdr') {
    assert(vbHtml.indexOf('sp-visual-kpi-strip') !== -1,
      vbId + ': Visual Bento Spotlight must render .sp-visual-kpi-strip');
  }
  assertNoForbidden(vbHtml, 'Visual Bento Spotlight ' + vbId);
});

// Sophos Firewall Visual Bento Hover Popover, Spotlight (with WAF & Email Protection) & Compare (firewall-matrix) handoff
window.SP.App.clearSelection();
var presFwWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var presFwPopover = presFwWs.querySelector('.sp-hover-popover');
var presFwNode = presFwWs.querySelectorAll('.sp-node-group').filter(function (n) {
  return n.getAttribute('data-product-id') === 'sophos-firewall';
})[0];
assert(!!presFwNode, 'Missing sophos-firewall node in presentation mode');
presFwNode.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
assert(presFwPopover.classList.contains('is-visible') &&
       presFwPopover.classList.contains('is-layered-pitch') &&
       presFwPopover.innerHTML.indexOf('Network Protection') !== -1 &&
       presFwPopover.innerHTML.indexOf('Web &amp; App Control') !== -1 &&
       presFwPopover.innerHTML.indexOf('Next-Gen IPS') !== -1 &&
       presFwPopover.innerHTML.indexOf('Zero-Day Sandbox') !== -1 &&
       presFwPopover.innerHTML.indexOf('+ WAF') !== -1 &&
       presFwPopover.innerHTML.indexOf('+ Email Protection') !== -1 &&
       (presFwPopover.innerHTML.match(/class="sp-visual-tile"/g) || []).length === 4 &&
       presFwPopover.innerHTML.indexOf('NDR Essentials') !== -1 &&
       presFwPopover.innerHTML.indexOf('SD-WAN') !== -1 &&
       presFwPopover.innerHTML.indexOf('Secure by Design') !== -1,
  'Sophos Firewall Visual Bento Hover Popover must render Core + WAF/Email chips and 4 visual icon tiles');
presFwNode.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });

window.SP.App.openProduct('sophos-firewall');
var spotFwHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(spotFwHtml.indexOf('sp-visual-tile-grid') !== -1 &&
       (spotFwHtml.match(/class="sp-visual-tile"/g) || []).length === 6 &&
       spotFwHtml.indexOf('+ WAF') !== -1 &&
       spotFwHtml.indexOf('+ Email Protection') !== -1 &&
       spotFwHtml.indexOf('NDR Essentials') !== -1 &&
       spotFwHtml.indexOf('Secure by Design') !== -1 &&
       spotFwHtml.indexOf('data-quick-subview="firewall-matrix"') !== -1,
  'Sophos Firewall Visual Bento Spotlight must render Core + WAF/Email chips, 6 visual tiles, and firewall-matrix Compare button');
var fwSpotWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var fwCompareBtn = fwSpotWs && fwSpotWs.querySelectorAll('[data-quick-tab]').filter(function (b) {
  return b.getAttribute('data-quick-tab') === 'compare';
})[0];
assert(!!fwCompareBtn, 'Sophos Firewall Spotlight missing [data-quick-tab="compare"] button');
fwCompareBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'epp-compare' &&
       (__domById['sp-view-container'].innerHTML || '').indexOf('data-epc-subview="firewall-matrix" aria-selected="true"') !== -1,
  'Clicking So sánh Firewall (Tab 4) from Spotlight must open Tab 4 in firewall-matrix subView');
if (window.SP.EppCompare && typeof window.SP.EppCompare.setSubView === 'function') {
  window.SP.EppCompare.setSubView('matrix');
}
window.SP.App.setActiveTab('wheel');

// Full 16/16 Executive Fullscreen Focus Presentation Stage verification: schema, radial 4/6 pillars, 3 scenes, ←/→ stepping, F/Esc & Auto-Focus
var wheelAllFocusProds = (window.SP.App.getState().products || []).filter(function (p) {
  return p && p.showOnWheel !== false;
}).sort(function (a, b) {
  return (Number(a.wheelOrder) || 0) - (Number(b.wheelOrder) || 0);
});
assert(wheelAllFocusProds.length === 16, 'Expected 16 wheel products before Focus Stage rollout validation');

wheelAllFocusProds.forEach(function (wp) {
  var pitchObj = wp.consultPitch || {};
  var fsObj = pitchObj.focusStage;
  var tileCount = (pitchObj.standoutTiles || []).length;
  var validIcons = (window.SP && window.SP.ICONS) ? window.SP.ICONS : {};
  assert(fsObj && typeof fsObj === 'object' &&
         (tileCount === 4 || tileCount === 6) &&
         (fsObj.kpis || []).length === 4 &&
         (fsObj.tileDetails || []).length === tileCount &&
         (fsObj.tileScenarios || []).length === tileCount &&
         (fsObj.syncSteps || []).length === 3 &&
         (!fsObj.syncIcons || fsObj.syncIcons.every(function (ik) { return Object.prototype.hasOwnProperty.call(validIcons, ik); })) &&
         (fsObj.hardwareBands || []).length >= 3 &&
         (fsObj.licenseTiers || []).length >= 2 &&
         (fsObj.licenseTiers || []).every(function (lt) { return lt && (lt.highlights || []).length >= 4 && lt.fitFor; }) &&
         fsObj.addons && fsObj.addons.title &&
         fsObj.haRule && fsObj.haRule.title,
    'focusStage schema invalid for ' + wp.id + ': expected 4 KPIs, ' + tileCount + ' details/scenarios, 3 syncSteps, >=3 arch/hw bands, >=2 full licenseTiers, addons & haRule');

  window.SP.App.openProduct(wp.id);
  var spotPreHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
  assert(spotPreHtml.indexOf('data-spotlight-action="expand-focus"') !== -1 &&
         spotPreHtml.indexOf('data-wheel-autofocus-toggle="1"') !== -1 &&
         spotPreHtml.indexOf('Mở toàn màn hình khi chọn') !== -1 &&
         spotPreHtml.toLowerCase().indexOf('tự bung') === -1,
    wp.id + ' Spotlight must render expand-focus button and polite auto-focus toggle');

  var pExpWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
  var pExpBtn = pExpWs && pExpWs.querySelector('[data-spotlight-action="expand-focus"]');
  assert(!!pExpBtn, 'Missing [data-spotlight-action="expand-focus"] on ' + wp.id);
  pExpBtn.dispatchEvent({ type: 'click' });
  var pFocusHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
  assert(window.SP.App.getState().wheelFocusStageId === wp.id &&
         pFocusHtml.indexOf('sp-focus-stage-backdrop') !== -1 &&
         pFocusHtml.indexOf('sp-spotlight-modal') === -1 &&
         pFocusHtml.indexOf('data-orbit-count="' + tileCount + '"') !== -1 &&
         (pFocusHtml.match(/class="sp-focus-bento-card"/g) || []).length === tileCount &&
         (pFocusHtml.match(/class="sp-focus-kpi-card"/g) || []).length === 4 &&
         pFocusHtml.indexOf('data-focus-pane="overview"') !== -1 &&
         pFocusHtml.indexOf('data-focus-pane="sync"') !== -1 &&
         pFocusHtml.indexOf('data-focus-pane="licensing"') !== -1 &&
         pFocusHtml.indexOf('sp-focus-lic-features') !== -1 &&
         pFocusHtml.indexOf('sp-lic-bottom-strip') !== -1 &&
         pFocusHtml.indexOf('data-focus-action="prev-prod"') !== -1 &&
         pFocusHtml.indexOf('data-focus-action="next-prod"') !== -1 &&
         pFocusHtml.indexOf('Quay lại Sophos Fusion') !== -1 &&
         pFocusHtml.indexOf('Xem tổng quan ' + tileCount + ' trụ cột') !== -1 &&
         pFocusHtml.indexOf('Chế độ tập trung') === -1 &&
         pFocusHtml.toLowerCase().indexOf('tự bung') === -1 &&
         pFocusHtml.indexOf('Về vòng tròn') === -1 &&
         pFocusHtml.indexOf('Thước tiến hóa') === -1 &&
         pFocusHtml.indexOf('vệ tinh') === -1,
    'Focus Stage runtime verification failed for ' + wp.id);
  var fsRawText = JSON.stringify(fsObj);
  var provenanceBans = [
    'tặng kèm', 'Tặng kèm', 'Miễn phí 100%', 'nâng cấp 1 chạm', 'SLA/SLT',
    'Graph API', 'Tận dụng Agent MDR', 'Tự xóa Container', 'Prompt DLP',
    '0 VPN', 'không suy giảm thông lượng', 'Wireless Controller AP6', 'Wi-Fi AP6 Controller'
  ];
  provenanceBans.forEach(function (banTok) {
    assert(pFocusHtml.indexOf(banTok) === -1 && fsRawText.indexOf(banTok) === -1,
      wp.id + ' focusStage/HTML must not contain ungrounded or misleading token: ' + banTok);
  });
  if (wp.id === 'sophos-workspace-protection') {
    assert(JSON.stringify(fsObj.kpis || []).indexOf('500 User') === -1 &&
           JSON.stringify(fsObj.kpis || []).indexOf('Firewall') === -1,
      'Workspace Protection Scene 1 KPIs must focus on Workspace standalone/ecosystem rather than Firewall XGS promo');
  }
  assertNoForbidden(pFocusHtml, 'Focus Stage ' + wp.id);
});

// Verify ArrowRight / ArrowLeft and footer stepper buttons cycle cleanly between wheel Focus Stages
window.SP.App.openProduct('sophos-endpoint');
__domById['sp-view-container'].querySelector('.sp-wheel-workspace').querySelector('[data-spotlight-action="expand-focus"]').dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().wheelFocusStageId === 'sophos-endpoint', 'Endpoint Focus Stage failed to open');
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: 'ArrowRight', preventDefault: function () {} }); });
assert(window.SP.App.getState().wheelFocusStageId === 'sophos-firewall',
  'Pressing ArrowRight in Endpoint Focus Stage must step directly to Firewall Focus Stage');
var nextStepBtn = __domById['sp-view-container'].querySelector('.sp-wheel-workspace').querySelector('[data-focus-action="next-prod"]');
var prevStepBtn = __domById['sp-view-container'].querySelector('.sp-wheel-workspace').querySelector('[data-focus-action="prev-prod"]');
assert(!!nextStepBtn && !!prevStepBtn, 'Missing prev/next product stepper buttons inside Focus Stage footer');
prevStepBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().wheelFocusStageId === 'sophos-endpoint',
  'Clicking [data-focus-action="prev-prod"] must return to sophos-endpoint');

window.SP.App.openProduct('sophos-firewall');
var spotFwBeforeFocus = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
var fwExpWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var fwExpBtn = fwExpWs && fwExpWs.querySelector('[data-spotlight-action="expand-focus"]');
assert(!!fwExpBtn, 'Missing [data-spotlight-action="expand-focus"] on Firewall Spotlight');
fwExpBtn.dispatchEvent({ type: 'click' });
var focusHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(focusHtml.indexOf('Tới 190 Gbps') !== -1 &&
       focusHtml.indexOf('2 Thiết bị Phần cứng') !== -1,
  'Sophos Firewall Focus Stage must retain full XGS throughput & HA copy');

// Interactive satellite focus + reset inside Scene 1 Radial Orbit Stage
var focusWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var orbitStageNode = focusWs && focusWs.querySelector('[data-orbit-stage]');
var orbitSat4Btn = focusWs && focusWs.querySelectorAll('[data-orbit-idx]').filter(function (b) {
  return b.getAttribute('data-orbit-idx') === '4';
})[0];
var orbitResetBtn = focusWs && focusWs.querySelectorAll('[data-orbit-reset]')[0];
assert(!!orbitStageNode && !!orbitSat4Btn && !!orbitResetBtn,
  'Missing Radial Orbit container, satellite idx=4, or reset button');
orbitSat4Btn.dispatchEvent({ type: 'click' });
assert(orbitStageNode.getAttribute('data-orbit-active') === '4' &&
       orbitStageNode.classList.contains('has-orbit-focus'),
  'Clicking satellite idx=4 must set data-orbit-active="4" and add .has-orbit-focus');
orbitResetBtn.dispatchEvent({ type: 'click' });
assert(orbitStageNode.getAttribute('data-orbit-active') === '' &&
       !orbitStageNode.classList.contains('has-orbit-focus'),
  'Clicking [data-orbit-reset="1"] must clear data-orbit-active and remove .has-orbit-focus');

// Scene switch inside Focus Stage via click and keyboard 1 / 2 / 3 (without triggering global tab change)
var focusStageNode = focusWs && focusWs.querySelector('[data-focus-stage]');
var syncTabBtn = focusWs && focusWs.querySelectorAll('[data-focus-pane-tab]').filter(function (b) {
  return b.getAttribute('data-focus-pane-tab') === 'sync';
})[0];
assert(!!focusStageNode && !!syncTabBtn, 'Missing Focus Stage container or sync scene tab button');
syncTabBtn.dispatchEvent({ type: 'click' });
assert(focusStageNode.getAttribute('data-focus-tab') === 'sync',
  'Clicking Sync scene tab must update data-focus-tab to sync');
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: '3', target: { tagName: 'BODY' }, preventDefault: function () {} }); });
assert(window.SP.App.getState().activeTab === 'wheel' &&
       window.SP.App.getState().wheelFocusStageId === 'sophos-firewall' &&
       focusStageNode.getAttribute('data-focus-tab') === 'licensing',
  'Pressing key 3 inside Focus Stage must switch to Scene 3 without leaving Tab 1');
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: '1', target: { tagName: 'BODY' }, preventDefault: function () {} }); });
assert(window.SP.App.getState().activeTab === 'wheel' &&
       focusStageNode.getAttribute('data-focus-tab') === 'overview',
  'Pressing key 1 inside Focus Stage must switch back to Scene 1 overview');
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: '2', target: { tagName: 'BODY' }, preventDefault: function () {} }); });
assert(window.SP.App.getState().activeTab === 'wheel' &&
       focusStageNode.getAttribute('data-focus-tab') === 'sync',
  'Pressing key 2 inside Focus Stage must switch to Scene 2 sync without changing main tabs');

// close-all clears both Focus Stage and product selection
var closeAllFocusBtn = focusWs && focusWs.querySelectorAll('[data-focus-action="close-all"]')[0];
assert(!!closeAllFocusBtn, 'Missing [data-focus-action="close-all"] button');
closeAllFocusBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().wheelFocusStageId === null &&
       window.SP.App.getState().selectedId === null,
  'Clicking [data-focus-action="close-all"] must clear both wheelFocusStageId and selectedId');
window.SP.App.openFocusStage('sophos-firewall');

// Escape closes Focus Stage first and preserves Spotlight
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: 'Escape', preventDefault: function () {} }); });
assert(window.SP.App.getState().wheelFocusStageId === null &&
       window.SP.App.getState().selectedId === 'sophos-firewall' &&
       (__domById['sp-view-container'].innerHTML || '').indexOf('sp-spotlight-modal') !== -1,
  'Pressing Escape in Focus Stage must collapse back to Spotlight without clearing Firewall selection');

// Pressing F re-opens Focus Stage, and ArrowRight steps even when launched from detail mode
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: 'f', target: { tagName: 'BODY' }, preventDefault: function () {} }); });
assert(window.SP.App.getState().wheelFocusStageId === 'sophos-firewall',
  'Pressing F while Firewall Spotlight is open must open Focus Stage');
window.SP.App.setWheelViewMode('detail');
window.SP.App.openFocusStage('sophos-endpoint');
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: 'ArrowRight', target: { tagName: 'BODY' }, preventDefault: function () {} }); });
assert(window.SP.App.getState().wheelFocusStageId === 'sophos-firewall',
  'Pressing ArrowRight in Focus Stage launched from detail mode must step to Firewall');
window.SP.App.setWheelViewMode('presentation');
window.SP.App.openFocusStage('sophos-firewall');
var focusCmpWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var focusCmpBtn = focusCmpWs && focusCmpWs.querySelectorAll('[data-quick-tab]').filter(function (b) {
  return b.getAttribute('data-quick-tab') === 'compare';
})[0];
assert(!!focusCmpBtn, 'Focus Stage footer missing Compare quick button');
focusCmpBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'epp-compare' &&
       window.SP.App.getState().wheelFocusStageId === null,
  'Quick link from Focus Stage must switch tab and clear wheelFocusStageId');
if (window.SP.EppCompare && typeof window.SP.EppCompare.setSubView === 'function') {
  window.SP.EppCompare.setSubView('matrix');
}
window.SP.App.setActiveTab('wheel');
window.SP.App.clearSelection();

// Auto-Focus toggle in presentation mode & collapsed Spotlight respects ←/→ stay-collapsed
window.SP.App.setWheelAutoFocus(true);
var autoFocusWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
var autoFwNode = autoFocusWs && autoFocusWs.querySelectorAll('.sp-node-group').filter(function (n) {
  return n.getAttribute('data-product-id') === 'sophos-firewall';
})[0];
assert(!!autoFwNode, 'Missing Firewall node for auto-focus check');
autoFwNode.dispatchEvent({ type: 'click', stopPropagation: function () {} });
assert(window.SP.App.getState().wheelFocusStageId === 'sophos-firewall',
  'With wheelAutoFocus enabled in presentation mode, clicking Firewall must open Focus Stage directly');
window.SP.App.closeFocusStage(false);
(__listeners['keydown'] || []).forEach(function (fn) { fn({ key: 'ArrowRight', target: { tagName: 'BODY' }, preventDefault: function () {} }); });
assert(window.SP.App.getState().wheelFocusStageId === null &&
       window.SP.App.getState().selectedId === 'sophos-mdr',
  'After collapsing Focus Stage to Spotlight, pressing ArrowRight must keep Spotlight instead of forcing fullscreen');
window.SP.App.setWheelAutoFocus(false);
window.SP.App.clearSelection();

window.SP.App.openProduct('sophos-managed-risk');
var spotRiskHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(spotRiskHtml.indexOf('sp-spotlight-backdrop') !== -1 &&
       spotRiskHtml.indexOf('sp-spotlight-modal is-visual-bento') !== -1 &&
       (spotRiskHtml.match(/class="sp-visual-tile"/g) || []).length === 4 &&
       spotRiskHtml.indexOf('sp-spotlight-lic is-prereq') !== -1 &&
       spotRiskHtml.indexOf('data-spotlight-jump="sophos-mdr"') !== -1 &&
       spotRiskHtml.indexOf('data-spotlight-action="prev"') !== -1 &&
       spotRiskHtml.indexOf('data-spotlight-action="next"') !== -1 &&
       spotRiskHtml.indexOf('data-spotlight-action="full-detail"') !== -1,
  'Add-on sophos-managed-risk Visual Bento Spotlight modal missing 4 tiles, Amber .is-prereq strip or jump chip');
assertNoForbidden(spotRiskHtml, 'Spotlight sophos-managed-risk');

// Spotlight Next / Prev cycling
var riskSpotWs = __domById['sp-view-container'].querySelector('.sp-wheel-workspace');
riskSpotWs.querySelector('[data-spotlight-action="next"]').dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().selectedId === 'sophos-edr' &&
       (__domById['sp-view-container'].innerHTML || '').indexOf('Sophos EDR') !== -1,
  'Spotlight Next from sophos-managed-risk did not cycle to sophos-edr');
__domById['sp-view-container'].querySelector('.sp-wheel-workspace')
  .querySelector('[data-spotlight-action="prev"]').dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().selectedId === 'sophos-managed-risk',
  'Spotlight Prev from sophos-edr did not cycle back to sophos-managed-risk');

// Core Layer Spotlight Modal (unified-context-lake)
window.SP.App.openCoreLayer('unified-context-lake');
var spotLayerHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(spotLayerHtml.indexOf('sp-spotlight-modal') !== -1 &&
       spotLayerHtml.indexOf('sp-spotlight-metrics') !== -1 &&
       (spotLayerHtml.match(/class="sp-spotlight-metric-chip"/g) || []).length === 4 &&
       spotLayerHtml.indexOf('data-spotlight-action="prev"') !== -1 &&
       spotLayerHtml.indexOf('data-spotlight-action="next"') !== -1 &&
       spotLayerHtml.indexOf('data-spotlight-action="full-detail"') !== -1,
  'Core Layer unified-context-lake Spotlight modal missing 4 metric chips or navigation controls');
assertNoForbidden(spotLayerHtml, 'Spotlight unified-context-lake');

// Full-detail handoff from Spotlight Modal: clears modal underneath and opens Drawer cleanly
window.SP.App.openProduct('sophos-managed-risk');
__domById['sp-view-container'].querySelector('.sp-wheel-workspace')
  .querySelector('[data-spotlight-action="full-detail"]').dispatchEvent({ type: 'click' });
assert((__domById['sp-view-container'].innerHTML || '').indexOf('sp-spotlight-modal') === -1 &&
       window.SP.Drawer.isOpen() === true &&
       ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos Managed Risk') !== -1,
  'Spotlight full-detail handoff must clear Spotlight modal underneath and open Drawer');
window.SP.Drawer.close();
assert(window.SP.Drawer.isOpen() === false &&
       (__domById['sp-view-container'].innerHTML || '').indexOf('sp-spotlight-modal') === -1,
  'Closing Drawer after Spotlight full-detail handoff must NOT reopen Spotlight modal');

// Header Fullscreen toggle must remain 100% independent of Board 1 wheelViewMode
var fsBtnEl = document.getElementById('sp-toggle-fullscreen-btn');
assert(!!fsBtnEl, 'Header #sp-toggle-fullscreen-btn missing for independence check');
fsBtnEl.dispatchEvent({ type: 'click' });
assert(document.body.classList.contains('sp-presentation-mode') &&
       window.SP.App.getState().wheelViewMode === 'presentation',
  'Turning ON Header Fullscreen must NOT flip wheelViewMode');
window.SP.App.setWheelViewMode('detail');
var restoredDetailHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(window.SP.App.getState().wheelViewMode === 'detail' &&
       document.body.classList.contains('sp-presentation-mode') &&
       restoredDetailHtml.indexOf('sp-inspector-pane') !== -1 &&
       restoredDetailHtml.indexOf('sp-wheel-workspace is-presentation-view') === -1,
  'App.setWheelViewMode(detail) must restore Split-Screen .sp-inspector-pane without altering Header Fullscreen');
document.getElementById('sp-toggle-fullscreen-btn').dispatchEvent({ type: 'click' });
assert(!document.body.classList.contains('sp-presentation-mode') &&
       window.SP.App.getState().wheelViewMode === 'detail',
  'Turning OFF Header Fullscreen must preserve wheelViewMode=detail');

// =========================================================================
// Tab (2): Sophos Fusion Data, Dual-Mode Interactive UI & Keyboard Shortcuts
// =========================================================================
var fusionData = window.SP.FUSION_DATA;
assert(fusionData && fusionData.title === 'SOPHOS FUSION' &&
       fusionData.subtitle === 'Managed by Customers | Managed by Partners | Managed by Sophos',
  'SP.FUSION_DATA missing exact title or subtitle');
assert(Array.isArray(fusionData.managementModels) && fusionData.managementModels.length === 3 &&
       Array.isArray(fusionData.tiers) && fusionData.tiers.length === 4 &&
       fusionData.foundation && fusionData.foundation.id === 'foundation-ai-native',
  'SP.FUSION_DATA expected 3 managementModels, 4 tiers, and foundation-ai-native');
var expectedModelNames = ['Managed by Customers', 'Managed by Partners', 'Managed by Sophos'];
assert(JSON.stringify(fusionData.managementModels.map(function (m) { return m.enName; })) === JSON.stringify(expectedModelNames),
  'SP.FUSION_DATA managementModels exact enName list mismatch');
var expectedTierNames = ['SERVICES', 'THREAT PREVENTION AND CONTROLS', 'THREAT INTELLIGENCE', 'UNIFIED CONTEXT LAKE'];
assert(JSON.stringify(fusionData.tiers.map(function (t) { return t.enName; })) === JSON.stringify(expectedTierNames),
  'SP.FUSION_DATA tiers exact enName list mismatch');
var actualGroupNames = [];
var actualItemNames = [];
fusionData.tiers.forEach(function (t) {
  (t.groups || []).forEach(function (g) {
    actualGroupNames.push(g.enName);
    (g.items || []).forEach(function (it) {
      actualItemNames.push(it.enName);
    });
  });
});
var expectedGroupNames = [
  'MANAGED SERVICES', 'ADVISORY SERVICES',
  'CONTROLS', 'INTEGRATIONS', 'SECURITY OPERATIONS',
  'SOPHOS X-OPS', 'AI, AUTOMATION & ENGINEERING'
];
var expectedItemNames = [
  'MDR', 'Incident Response', 'Vulnerability Management', 'Professional Services',
  'Penetration Testing', 'Security Assessments', 'Red Team Exercises', 'Incident Readiness',
  'Endpoint', 'Firewall', 'Identity', 'Email', 'Access', 'Cloud',
  '500+ Third Party Integrations',
  'EDR', 'XDR', 'SIEM', 'ITDR', 'NDR', 'SOAR',
  'Adversary Tracking', 'Threat Research', 'Breach Forensics', 'Malware Analysis', 'Industry Collaboration',
  'Adaptive Attack Protection', 'Critical Attack Warning', 'Security Analytics', 'Detection Logic', 'Threat Protection'
];
assert(JSON.stringify(actualGroupNames) === JSON.stringify(expectedGroupNames),
  'SP.FUSION_DATA groups exact enName list mismatch');
assert(JSON.stringify(actualItemNames) === JSON.stringify(expectedItemNames),
  'SP.FUSION_DATA items exact enName list mismatch');
assert(fusionData.foundation.enName === 'AI-NATIVE DEFENSE SYSTEM',
  'SP.FUSION_DATA foundation exact enName mismatch');

var totalFusionGroups = fusionData.tiers.reduce(function (acc, t) {
  return acc + (Array.isArray(t.groups) ? t.groups.length : 0);
}, 0);
assert(totalFusionGroups === 7 &&
       Array.isArray(fusionData.itemSlideIds) && fusionData.itemSlideIds.length === 31 &&
       Array.isArray(fusionData.slideIds) && fusionData.slideIds.length === 46 &&
       fusionData.nodesById && Object.keys(fusionData.nodesById).length === 46 &&
       fusionData.nodeById === fusionData.nodesById,
  'SP.FUSION_DATA expected 7 groups, 31 items, and 46 indexed nodes');

var prodIdSet = {};
sortedProducts.forEach(function (p) { prodIdSet[p.id] = true; });
Object.keys(fusionData.nodesById).forEach(function (nid) {
  var fn = fusionData.nodesById[nid];
  assert(fn && fn.enName && fn.viTitle && fn.shortSummary && Array.isArray(fn.highlights) && fn.highlights.length >= 3,
    'Fusion node ' + nid + ' missing required Vietnamese content fields');
  assert(window.SP.ICONS[fn.iconKey], 'Fusion node ' + nid + ' references unknown iconKey: ' + fn.iconKey);
  (fn.relatedProductIds || []).forEach(function (rpid) {
    assert(!!prodIdSet[rpid], 'Fusion node ' + nid + ' references unknown productId: ' + rpid);
  });
  (fn.relatedFusionIds || []).forEach(function (rfid) {
    assert(!!fusionData.nodesById[rfid] && rfid !== fn.id,
      'Fusion node ' + nid + ' invalid relatedFusionId: ' + rfid);
  });
  (fn.childIds || []).forEach(function (cid) {
    assert(!!fusionData.nodesById[cid] && cid !== fn.id,
      'Fusion node ' + nid + ' invalid childId: ' + cid);
  });
});
assertNoForbidden(JSON.stringify(fusionData), 'SP.FUSION_DATA');

// Drawer.openFusionNode + buildFusionSectionsHtml + jump-fusion / jump-product transitions
assert(typeof window.SP.Drawer.openFusionNode === 'function' &&
       typeof window.SP.Drawer.buildFusionSectionsHtml === 'function',
  'SP.Drawer must export openFusionNode and buildFusionSectionsHtml');
window.SP.App.setActiveTab('fusion');
window.SP.App.setFusionViewMode('presentation');
window.SP.App.openFusionNode('secops-soar');
// When openFusionNode is called via App in presentation mode it opens Spotlight; open full-detail Drawer via Spotlight button
var soarSpotWs = __domById['sp-view-container'].querySelector('.sp-fusion-workspace');
soarSpotWs.querySelector('[data-spotlight-action="full-detail"]').dispatchEvent({ type: 'click' });
var fusionDrawerRoot = __domById['sp-drawer-root'];
var fusionDrawerHtml = (fusionDrawerRoot && fusionDrawerRoot.innerHTML) || '';
assert(window.SP.Drawer.isOpen() &&
       fusionDrawerHtml.indexOf('SOAR') !== -1 &&
       fusionDrawerHtml.indexOf('<span class="sp-sec-index">01</span>') !== -1 &&
       fusionDrawerHtml.indexOf('<span class="sp-sec-index">04</span>') !== -1 &&
       fusionDrawerHtml.indexOf('data-drawer-action="jump-product"') !== -1 &&
       fusionDrawerHtml.indexOf('data-drawer-action="jump-fusion"') !== -1,
  'Drawer openFusionNode(secops-soar) missing sections 01-04 or jump chips');
assertNoForbidden(fusionDrawerHtml, 'Drawer Fusion secops-soar');

var drawerBackdropEl = fusionDrawerRoot.querySelector('.sp-drawer-backdrop');
var jumpFusionBtn = fusionDrawerRoot.querySelectorAll('[data-drawer-action="jump-fusion"]')[0];
var jumpedFusionId = jumpFusionBtn && jumpFusionBtn.getAttribute('data-fusion-id');
assert(!!drawerBackdropEl && !!jumpFusionBtn && !!jumpedFusionId, 'Missing Drawer jump-fusion chip');
drawerBackdropEl.dispatchEvent({ type: 'click', target: jumpFusionBtn });
var drawerPanelEl = fusionDrawerRoot.querySelector('.sp-drawer');
var afterJumpFusionHtml = (drawerPanelEl && drawerPanelEl.innerHTML) || fusionDrawerRoot.innerHTML || '';
var jumpedFusionNode = fusionData.nodesById[jumpedFusionId];
assert(window.SP.Drawer.isOpen() && jumpedFusionNode &&
       afterJumpFusionHtml.indexOf(jumpedFusionNode.enName.replace(/&/g, '&amp;')) !== -1,
  'Clicking jump-fusion in Drawer must transition Drawer to ' + jumpedFusionId);

var jumpProdBtn = (drawerPanelEl ? drawerPanelEl.querySelectorAll('[data-drawer-action="jump-product"]') : fusionDrawerRoot.querySelectorAll('[data-drawer-action="jump-product"]'))[0];
var jumpedProdId = jumpProdBtn && jumpProdBtn.getAttribute('data-product-id');
assert(!!jumpProdBtn && !!jumpedProdId, 'Missing Drawer jump-product chip');
drawerBackdropEl.dispatchEvent({ type: 'click', target: jumpProdBtn });
var afterJumpProdHtml = (drawerPanelEl && drawerPanelEl.innerHTML) || fusionDrawerRoot.innerHTML || '';
var jumpedProdObj = sortedProducts.filter(function (p) { return p.id === jumpedProdId; })[0];
assert(window.SP.Drawer.isOpen() && jumpedProdObj &&
       afterJumpProdHtml.indexOf(jumpedProdObj.name) !== -1,
  'Clicking jump-product in Drawer must transition Drawer to ' + jumpedProdId);
window.SP.Drawer.close();

// Tab (2) Chi tiết Mode: Render, Statusbar Parity, All 46 Targets, Scrolled Popover, Filter
window.SP.App.setActiveTab('fusion');
window.SP.App.setFusionViewMode('detail');
var fusionContainer = __domById['sp-view-container'];
var fusionWs = fusionContainer.querySelector('.sp-fusion-workspace');
assert(!!fusionWs && fusionContainer.className.indexOf('is-fusion-view') !== -1,
  'Tab 2 Fusion workspace missing .is-fusion-view');
assert(fusionWs.querySelectorAll('[data-fusion-id]').length === 46 &&
       fusionWs.querySelectorAll('.sp-fusion-card').length === 31 &&
       fusionWs.querySelectorAll('.sp-fusion-card--tall').length === 1,
  'Tab 2 Fusion must render 46 interactive nodes, 31 cards, and 1 double-height integration card');
var fusionDetailHtml = fusionContainer.innerHTML || '';
assert(fusionDetailHtml.indexOf('4 tầng · 31 thành phần') !== -1,
  'Tab 2 statusbar & Inspector overview must consistently display "4 tầng · 31 thành phần"');
['SOPHOS FUSION', 'Managed by Customers', 'Managed by Partners', 'Managed by Sophos',
 'SERVICES', 'MANAGED SERVICES', 'ADVISORY SERVICES', 'THREAT PREVENTION AND CONTROLS',
 'CONTROLS', 'INTEGRATIONS', '500+ Third Party Integrations', 'SECURITY OPERATIONS',
 'THREAT INTELLIGENCE', 'SOPHOS X-OPS', 'AI, AUTOMATION &amp; ENGINEERING',
 'UNIFIED CONTEXT LAKE', 'AI-NATIVE DEFENSE SYSTEM'].forEach(function (tok) {
  assert(fusionDetailHtml.indexOf(tok) !== -1, 'Tab 2 Fusion diagram missing label: ' + tok);
});
assertNoForbidden(fusionDetailHtml, 'Tab 2 Fusion detail');

var fusionInspector = fusionWs.querySelector('.sp-inspector-pane');
assert(!!fusionInspector && fusionInspector.innerHTML.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1,
  'Tab 2 Fusion detail idle Inspector must show KIẾN TRÚC SOPHOS FUSION overview');

// Verify Overview quick-jump buttons [data-overview-fusion]
var overviewModelBtn = fusionInspector.querySelectorAll('[data-overview-fusion]').filter(function (b) {
  return b.getAttribute('data-overview-fusion') === 'model-customers';
})[0];
assert(!!overviewModelBtn, 'Missing [data-overview-fusion="model-customers"] button in Overview Inspector');
overviewModelBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionSelectedId === 'model-customers',
  'Clicking [data-overview-fusion="model-customers"] must select model-customers');
window.SP.App.clearFusionSelection();

// Exhaustive Chi tiết Mode check across ALL 46 [data-fusion-id] targets (hover preview + pin)
fusionData.slideIds.forEach(function (fid) {
  window.SP.App.clearFusionSelection();
  var fn = fusionData.nodesById[fid];
  var expectedHtmlName = fn.enName.replace(/&/g, '&amp;');
  var wsNow = fusionContainer.querySelector('.sp-fusion-workspace');
  var inspNow = wsNow.querySelector('.sp-inspector-pane');
  var btnNow = wsNow.querySelectorAll('[data-fusion-id]').filter(function (b) {
    return b.getAttribute('data-fusion-id') === fid;
  })[0];
  assert(!!btnNow, 'Missing [data-fusion-id="' + fid + '"] button in Chi tiết mode');
  btnNow.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
  assert(btnNow.classList.contains('is-hovered') &&
         inspNow.innerHTML.indexOf('Xem trước khi rê chuột') !== -1 &&
         inspNow.innerHTML.indexOf(expectedHtmlName) !== -1,
    'Chi tiết hover preview failed for ' + fid);
  btnNow.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
  assert(!btnNow.classList.contains('is-hovered'),
    'Chi tiết pointerleave failed to clear .is-hovered for ' + fid);
  btnNow.dispatchEvent({ type: 'click' });
  assert(window.SP.App.getState().fusionSelectedId === fid,
    'Chi tiết click failed to select ' + fid);
  var wsPinned = fusionContainer.querySelector('.sp-fusion-workspace');
  var inspPinned = wsPinned.querySelector('.sp-inspector-pane');
  var selBtn = wsPinned.querySelectorAll('[data-fusion-id]').filter(function (b) {
    return b.getAttribute('data-fusion-id') === fid;
  })[0];
  assert(selBtn && selBtn.classList.contains('is-selected') &&
         inspPinned.innerHTML.indexOf('Đã ghim') !== -1 &&
         inspPinned.innerHTML.indexOf(expectedHtmlName) !== -1,
    'Chi tiết pinned Inspector/button state failed for ' + fid);
});
window.SP.App.clearFusionSelection();

// Back-overview button test after hover preview
fusionWs = fusionContainer.querySelector('.sp-fusion-workspace');
fusionInspector = fusionWs.querySelector('.sp-inspector-pane');
var mdrFusionBtn = fusionWs.querySelectorAll('[data-fusion-id]').filter(function (b) {
  return b.getAttribute('data-fusion-id') === 'srv-mdr';
})[0];
assert(!!mdrFusionBtn, 'Missing srv-mdr button in Tab 2 Fusion diagram');
mdrFusionBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
var backOverviewBtn = fusionInspector.querySelector('[data-inspector-action="back-overview"]');
assert(!!backOverviewBtn, 'Missing back-overview button in Fusion Inspector preview');
backOverviewBtn.dispatchEvent({ type: 'click' });
assert(fusionInspector.innerHTML.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1,
  'Clicking back-overview in Fusion Inspector must restore Overview');

mdrFusionBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
var pinPrevFusionBtn = fusionInspector.querySelector('[data-inspector-action="pin-preview"]');
assert(!!pinPrevFusionBtn, 'Missing pin-preview button in Fusion Inspector preview');
pinPrevFusionBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionSelectedId === 'srv-mdr',
  'Clicking pin-preview in Fusion Inspector must pin srv-mdr');

fusionWs = fusionContainer.querySelector('.sp-fusion-workspace');
fusionInspector = fusionWs.querySelector('.sp-inspector-pane');
var fusionPopover = fusionWs.querySelector('.sp-hover-popover');
assert(fusionInspector.innerHTML.indexOf('Đã ghim') !== -1 && fusionInspector.innerHTML.indexOf('Sophos MDR') !== -1,
  'Pinned Fusion Inspector must show Đã ghim for srv-mdr');

var fwFusionBtn = fusionWs.querySelectorAll('[data-fusion-id]').filter(function (b) {
  return b.getAttribute('data-fusion-id') === 'ctrl-firewall';
})[0];
fwFusionBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
assert(fusionPopover && fusionPopover.classList.contains('is-visible') &&
       fusionPopover.innerHTML.indexOf('Firewall') !== -1 &&
       fusionInspector.innerHTML.indexOf('Sophos MDR') !== -1,
  'Cross-hovering ctrl-firewall while srv-mdr is pinned must show .sp-hover-popover without overwriting Inspector');
fwFusionBtn.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
assert(!fusionPopover.classList.contains('is-visible'),
  'Pointerleave must hide cross-hover .sp-hover-popover on Tab 2');

// Scrolled positionHoverPopover check (stageEl.scrollTop = 200)
var fusionStageCached = fusionWs.querySelector('.sp-fusion-stage');
assert(!!fusionStageCached, 'Missing .sp-fusion-stage for scrolled popover test');
fusionStageCached.scrollTop = 200;
fusionStageCached.scrollLeft = 0;
fusionStageCached.getBoundingClientRect = function () {
  return { left: 0, top: 0, width: 1120, height: 640, right: 1120, bottom: 640 };
};
fwFusionBtn.getBoundingClientRect = function () {
  return { left: 100, top: 80, width: 140, height: 48, right: 240, bottom: 128 };
};
fwFusionBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
assert(fusionPopover.classList.contains('is-visible') &&
       parseInt(fusionPopover.style.top, 10) >= 216,
  'Scrolled stageEl (scrollTop=200) must offset .sp-hover-popover top >= 216px, got ' + fusionPopover.style.top);
fwFusionBtn.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });

fusionInspector.querySelector('[data-inspector-action="unpin"]').dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionSelectedId === null &&
       fusionContainer.querySelector('.sp-inspector-pane').innerHTML.indexOf('KIẾN TRÚC SOPHOS FUSION') !== -1,
  'Unpinning Tab 2 Fusion must restore Overview');

// Management model filter pill test
var filterCustBtn = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-fusion-filter]').filter(function (b) {
  return b.getAttribute('data-fusion-filter') === 'model-customers';
})[0];
filterCustBtn.dispatchEvent({ type: 'click' });
var filteredCards = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('.sp-fusion-card');
var mdrFilteredCard = filteredCards.filter(function (c) { return c.getAttribute('data-fusion-id') === 'srv-mdr'; })[0];
var epFilteredCard = filteredCards.filter(function (c) { return c.getAttribute('data-fusion-id') === 'ctrl-endpoint'; })[0];
assert(window.SP.App.getState().fusionFilterModel === 'model-customers' &&
       mdrFilteredCard && mdrFilteredCard.classList.contains('is-dimmed') &&
       epFilteredCard && !epFilteredCard.classList.contains('is-dimmed'),
  'Filtering by model-customers must dim Managed/Advisory service cards while keeping Controls undimmed');
fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-fusion-filter]').filter(function (b) {
  return b.getAttribute('data-fusion-filter') === '';
})[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionFilterModel === null, 'Clicking Tất cả filter must clear fusionFilterModel');

// Tab (2) Thuyết trình Mode: Statusbar, All 46 Targets, Spotlight Prev/Next per Kind, Product Chip & Drawer Handoff
window.SP.App.setFusionViewMode('presentation');
var fusionPresWs = fusionContainer.querySelector('.sp-fusion-workspace');
var fusionPresWsEl = fusionContainer.querySelectorAll('.sp-fusion-workspace')[0];
var fusionPresHtml = fusionContainer.innerHTML || '';
assert(window.SP.App.getState().fusionViewMode === 'presentation' &&
       fusionPresHtml.indexOf('sp-fusion-workspace is-presentation-view') !== -1 &&
       fusionPresHtml.indexOf('4 tầng · 31 thành phần') !== -1 &&
       fusionPresWsEl && fusionPresWsEl.classList.contains('is-presentation-view') &&
       fusionPresHtml.indexOf('sp-inspector-pane') === -1 &&
       fusionPresHtml.indexOf('sp-spotlight-modal') === -1,
  'Tab 2 presentation idle must omit .sp-inspector-pane/.sp-spotlight-modal and keep unified statusbar');

// Exhaustive Thuyết trình Mode check across ALL 46 [data-fusion-id] targets (popover + Spotlight)
fusionData.slideIds.forEach(function (fid) {
  window.SP.App.clearFusionSelection();
  var fn = fusionData.nodesById[fid];
  var expectedHtmlName = fn.enName.replace(/&/g, '&amp;');
  var presWsNow = fusionContainer.querySelector('.sp-fusion-workspace');
  var presPopNow = presWsNow.querySelector('.sp-hover-popover');
  var presBtnNow = presWsNow.querySelectorAll('[data-fusion-id]').filter(function (b) {
    return b.getAttribute('data-fusion-id') === fid;
  })[0];
  assert(!!presBtnNow, 'Missing [data-fusion-id="' + fid + '"] button in Thuyết trình mode');
  presBtnNow.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
  assert(presPopNow && presPopNow.classList.contains('is-visible') &&
         presPopNow.innerHTML.indexOf(expectedHtmlName) !== -1,
    'Thuyết trình hover popover failed for ' + fid);
  presBtnNow.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
  assert(!presPopNow.classList.contains('is-visible'),
    'Thuyết trình pointerleave failed to hide popover for ' + fid);
  presBtnNow.dispatchEvent({ type: 'click' });
  var afterSpotHtml = fusionContainer.innerHTML || '';
  assert(window.SP.App.getState().fusionSelectedId === fid &&
         afterSpotHtml.indexOf('sp-spotlight-modal') !== -1 &&
         afterSpotHtml.indexOf(expectedHtmlName) !== -1,
    'Thuyết trình click failed to open Spotlight modal for ' + fid);
  if (fn.kind === 'item' || fid === 'tier-unified-context-lake' || fid === 'foundation-ai-native') {
    var fTileCount = (afterSpotHtml.match(/class="sp-visual-tile"/g) || []).length;
    assert(afterSpotHtml.indexOf('sp-spotlight-modal is-visual-bento') !== -1 &&
           fTileCount >= 4 && fTileCount <= 6,
      'Tab 2 Visual Bento Spotlight missing 4-6 tiles for ' + fid + ' (got ' + fTileCount + ')');
    assertNoForbidden(afterSpotHtml, 'Tab 2 Visual Bento Spotlight ' + fid);
  }
});
window.SP.App.clearFusionSelection();

var xdrPresBtn = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-fusion-id]').filter(function (b) {
  return b.getAttribute('data-fusion-id') === 'secops-xdr';
})[0];
xdrPresBtn.dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionSelectedId === 'secops-xdr' &&
       (fusionContainer.innerHTML || '').indexOf('sp-spotlight-modal is-visual-bento') !== -1 &&
       (fusionContainer.innerHTML || '').indexOf('17 / 31') !== -1 &&
       (fusionContainer.innerHTML || '').indexOf('sp-tier-ladder has-included') !== -1 &&
       (fusionContainer.innerHTML || '').indexOf('data-spotlight-fusion="ctrl-endpoint"') !== -1 &&
       (fusionContainer.innerHTML || '').indexOf('data-spotlight-fusion="secops-edr"') !== -1 &&
       (fusionContainer.innerHTML || '').indexOf('sp-spotlight-quick-actions') !== -1,
  'Clicking secops-xdr in Tab 2 presentation mode must open Visual Bento consultation Spotlight modal at 17 / 31 with green tier ladder & quick actions');
var xdrFusionIncIds = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-fusion-id]')
  .filter(function (b) { return b.classList.contains('is-included'); })
  .map(function (b) { return b.getAttribute('data-fusion-id'); }).sort();
assert(JSON.stringify(xdrFusionIncIds) === JSON.stringify(['ctrl-endpoint', 'int-third-party', 'secops-edr', 'secops-soar', 'tier-unified-context-lake']),
  'Selecting secops-xdr on Tab 2 must highlight Endpoint, EDR, SOAR, 500+ Integrations, Unified Context Lake as .is-included, got ' + JSON.stringify(xdrFusionIncIds));
var siemFusionBtn = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-fusion-id]')
  .filter(function (b) { return b.getAttribute('data-fusion-id') === 'secops-siem'; })[0];
siemFusionBtn.dispatchEvent({ type: 'pointerenter', pointerType: 'mouse' });
var siemFusionReqIds = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-fusion-id]')
  .filter(function (b) { return b.classList.contains('is-prereq'); })
  .map(function (b) { return b.getAttribute('data-fusion-id'); }).sort();
assert(JSON.stringify(siemFusionReqIds) === JSON.stringify(['secops-xdr', 'srv-mdr']),
  'Hovering secops-siem on Tab 2 must highlight secops-xdr and srv-mdr as amber .is-prereq, got ' + JSON.stringify(siemFusionReqIds));
siemFusionBtn.dispatchEvent({ type: 'pointerleave', pointerType: 'mouse' });
assertNoForbidden(fusionContainer.innerHTML || '', 'Tab 2 Spotlight secops-xdr');

// Spotlight [data-spotlight-product] chip handoff on secops-xdr
var spotProdChip = fusionContainer.querySelector('.sp-fusion-workspace').querySelectorAll('[data-spotlight-product]').filter(function (b) {
  return b.getAttribute('data-spotlight-product') === 'sophos-xdr';
})[0];
assert(!!spotProdChip, 'Missing [data-spotlight-product="sophos-xdr"] chip in secops-xdr Spotlight');
spotProdChip.dispatchEvent({ type: 'click' });
assert(window.SP.Drawer.isOpen() &&
       ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos XDR') !== -1,
  'Clicking [data-spotlight-product="sophos-xdr"] must open Sophos XDR Drawer');
window.SP.Drawer.close();

fusionContainer.querySelector('.sp-fusion-workspace').querySelector('[data-spotlight-action="prev"]').dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionSelectedId === 'secops-edr',
  'Spotlight Prev from secops-xdr did not cycle to secops-edr');
fusionContainer.querySelector('.sp-fusion-workspace').querySelector('[data-spotlight-action="next"]').dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().fusionSelectedId === 'secops-xdr',
  'Spotlight Next from secops-edr did not cycle back to secops-xdr');

fusionContainer.querySelector('.sp-fusion-workspace').querySelector('[data-spotlight-action="full-detail"]').dispatchEvent({ type: 'click' });
assert((fusionContainer.innerHTML || '').indexOf('sp-spotlight-modal') === -1 &&
       window.SP.Drawer.isOpen() &&
       ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('XDR') !== -1,
  'Tab 2 Spotlight full-detail must close Spotlight and open Drawer for secops-xdr');
window.SP.Drawer.close();
assert(!window.SP.Drawer.isOpen() && (fusionContainer.innerHTML || '').indexOf('sp-spotlight-modal') === -1,
  'Closing Drawer after Tab 2 Spotlight handoff must NOT reopen Spotlight modal');

// ---------------------------------------------------------------------------
// M4 Full Gate Module Check (enforce all Licensing modules & 4-tab shell)
// ---------------------------------------------------------------------------
assert(!!window.SP.LICENSING_DATA && !!window.SP.Licensing,
  'M4 Gate: Missing SP.LICENSING_DATA or SP.Licensing');
assert(((__domById['sp-header'] && __domById['sp-header'].innerHTML) || '').indexOf('data-tab="licensing"') !== -1,
  'M4 Gate: Header missing 4-tab licensing button');

// ---------------------------------------------------------------------------
// Block A (M1): Licensing Data, Engine, Multi-Site, BOM, CSV & M1 DOM
// ---------------------------------------------------------------------------
(function () {
  var licData = window.SP.LICENSING_DATA;
  var licMod = window.SP.Licensing;
  assert(!!licData && !!licMod, 'M1 Gate: Missing SP.LICENSING_DATA or SP.Licensing');
  if (!licData || !licMod) return;

  function cloneState(overrides) {
    var base = licMod.getDefaultState();
    for (var k in overrides) {
      if (Object.prototype.hasOwnProperty.call(overrides, k)) base[k] = overrides[k];
    }
    return base;
  }

  function findByAttr(root, attrName, attrVal) {
    if (attrName === 'data-lic-input' && attrVal) {
      return root.querySelectorAll('[' + attrName + '="' + attrVal + '"]');
    }
    var all = root.querySelectorAll('[' + attrName + ']');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute(attrName) === attrVal) out.push(all[i]);
    }
    return out;
  }

  // A1. Schema, Presets Additive Invariant & 16-Product Alignment
  var termIds = (licData.TERMS || []).map(function (t) { return t.id; });
  assert(JSON.stringify(termIds) === JSON.stringify(['1y', '2y', '3y']),
    'LICENSING_DATA.TERMS must be 1y, 2y, 3y (no msp-flex): ' + JSON.stringify(termIds));
  var bomSecIds = (licData.BOM_SECTIONS || []).map(function (s) { return s.id; });
  assert(JSON.stringify(bomSecIds) === JSON.stringify(['firewall', 'endpoint', 'workspace', 'infra']),
    'LICENSING_DATA.BOM_SECTIONS must put firewall first: ' + JSON.stringify(bomSecIds));

  var presets = licData.PRESETS || [];
  var presetMap = {};
  for (var pi = 0; pi < presets.length; pi++) {
    var pr = presets[pi];
    presetMap[pr.id] = pr;
    var pCalc = licMod.calculate(pr.state);
    assert(pCalc.totalUsers >= 1 && Math.floor(pCalc.totalUsers) === pCalc.totalUsers && pCalc.servers >= 0,
      'Preset ' + pr.id + ' must produce positive integer users and non-negative servers');
    if (pCalc.multiSite) {
      var brSum = 0;
      for (var pbi = 0; pbi < pCalc.firewall.branches.length; pbi++) {
        brSum += pCalc.firewall.branches[pbi].users;
      }
      assert(pCalc.totalUsers === pCalc.hoUsers + brSum,
        'Multi-Site preset ' + pr.id + ' must satisfy totalUsers === hoUsers + sum(branches)');
    }
  }
  assert(!!presetMap.smb && !!presetMap.midmarket && !!presetMap.enterprise,
    'LICENSING_DATA.PRESETS must include smb, midmarket, enterprise');
  assert(presetMap.smb.state.multiSite === false &&
         presetMap.midmarket.state.multiSite === true &&
         presetMap.enterprise.state.multiSite === true &&
         presetMap.smb.state.users < presetMap.midmarket.state.users &&
         presetMap.midmarket.state.users < presetMap.enterprise.state.users,
    'PRESETS must satisfy smb (single) < midmarket (multi) < enterprise (multi)');
  ['smb', 'midmarket', 'enterprise'].forEach(function (pid) {
    var ps = presetMap[pid].state;
    assert(ps.selectedIds.length === 2 &&
           ps.selectedIds.indexOf('sophos-endpoint') !== -1 &&
           ps.selectedIds.indexOf('sophos-firewall') !== -1 &&
           ps.infra && ps.infra.switchQty === 0 && ps.infra.apQty === 0,
      'Preset ' + pid + ' must ONLY select sophos-endpoint + sophos-firewall (no extra add-ons)');
  });

  var xgsList = licData.XGS_TIERS || [];
  assert(xgsList.length === 19,
    'LICENSING_DATA.XGS_TIERS must contain 19 XGS tiers (XGS 88..8500 incl. xx80)');
  for (var xi = 0; xi < xgsList.length; xi++) {
    assert(!/w$/i.test(String(xgsList[xi].model || '')) && String(xgsList[xi].model || '').indexOf('/') === -1,
      'XGS_TIERS[' + xi + '] must not include wireless suffix w: ' + xgsList[xi].model);
    var xp = xgsList[xi].perf;
    assert(xp && xp.fwMbps > 0 && xp.threatMbps > 0 && xp.tlsMbps > 0 && xp.vpnMbps > 0 && xp.arch,
      'XGS_TIERS[' + xi + '] (' + xgsList[xi].model + ') missing official perf throughput specs');
  }
  // Regression guard for official updated Sophos XGS datasheet benchmarks (SFOS v21/v22)
  var xgsPerfChecks = {
    'XGS 138': { threatMbps: 5400, tlsMbps: 1900 },
    'XGS 2100': { threatMbps: 5600, tlsMbps: 2000 },
    'XGS 2300': { threatMbps: 5900, tlsMbps: 2100 },
    'XGS 3100': { threatMbps: 8300, tlsMbps: 3200, vpnMbps: 25000 },
    'XGS 3300': { threatMbps: 12000, tlsMbps: 3700 },
    'XGS 4300': { threatMbps: 28000, tlsMbps: 9000 },
    'XGS 4500': { threatMbps: 34750, tlsMbps: 10600 },
    'XGS 5580': { threatMbps: 58000, tlsMbps: 16000, vpnMbps: 105000 },
    'XGS 5500': { fwMbps: 110000, threatMbps: 52000, tlsMbps: 13500, vpnMbps: 100000 },
    'XGS 6500': { threatMbps: 60000, tlsMbps: 18100, vpnMbps: 110000 },
    'XGS 7500': { vpnMbps: 117000 },
    'XGS 8500': { vpnMbps: 141000 }
  };
  Object.keys(xgsPerfChecks).forEach(function (xm) {
    var rec = (licData.XGS_TIERS_BY_MODEL || {})[xm];
    var exp = xgsPerfChecks[xm];
    Object.keys(exp).forEach(function (k) {
      assert(rec && rec.perf && rec.perf[k] === exp[k],
        xm + ' perf.' + k + ' mismatch: expected ' + exp[k] + ', got ' + (rec && rec.perf && rec.perf[k]));
    });
  });
  // Bandwidth Sizing Validator math checks across SMB (60U -> XGS 118) & Enterprise (10G WAN -> XGS 4580+)
  assert(typeof licMod.evaluateBandwidth === 'function', 'SP.Licensing.evaluateBandwidth missing');
  var bw60Calc = licMod.calculate(cloneState({ users: 60, hoUsers: 60, hoModelOverride: 'XGS 118', fwPackage: 'xstream' }));
  var bw60Eval = licMod.evaluateBandwidth(bw60Calc, { mode: 'per-user', mbpsPerUser: 5, concurrencyPct: 60, headroomPct: 30, tlsInspect: true, tlsTouched: true });
  assert(bw60Eval && bw60Eval.peakMbps === 234 && bw60Eval.tlsDemandMbps === 187 &&
         bw60Eval.status === 'ok' && bw60Eval.tlsPct <= 35 && bw60Eval.suggestedModel === 'XGS 118',
    'Bandwidth validator failed 60U -> XGS 118 check: got ' + JSON.stringify(bw60Eval && { peak: bw60Eval.peakMbps, tls: bw60Eval.tlsDemandMbps, st: bw60Eval.status, pct: bw60Eval.tlsPct, sug: bw60Eval.suggestedModel }));
  var bw10gEval = licMod.evaluateBandwidth(bw60Calc, { mode: 'wan', wanMbps: 10000, interVlanMbps: 0, tlsInspect: true, tlsTouched: true });
  assert(bw10gEval && bw10gEval.peakMbps === 10000 && bw10gEval.status === 'over' && bw10gEval.suggestedModel !== 'XGS 118',
    'Bandwidth validator failed 10G WAN overload check on XGS 118');
  var licProdIds = (licData.PRODUCTS || []).map(function (p) { return p.id; });
  for (var ei = 0; ei < expectedIds.length; ei++) {
    assert(licProdIds.indexOf(expectedIds[ei]) !== -1,
      'SP.LICENSING_DATA.PRODUCTS missing EXPECTED_PRODUCT_IDS entry: ' + expectedIds[ei]);
  }
  var rawLicDataJson = JSON.stringify(licData);
  assert(rawLicDataJson.indexOf('Endpoint 100') === -1 &&
         rawLicDataJson.indexOf('MSP Flex') === -1 &&
         rawLicDataJson.indexOf('msp-flex') === -1,
    'SP.LICENSING_DATA must NOT reference Endpoint 100 or MSP Flex');
  assertNoForbidden(rawLicDataJson, 'SP.LICENSING_DATA');

  // A2. Default State (100U/10S, Endpoint + Firewall Xstream, no Endpoint 100)
  var defState = licMod.getDefaultState();
  assert(defState.users === 100 && defState.servers === 10 && defState.term === '1y' &&
         defState.multiSite === false &&
         defState.selectedIds.indexOf('sophos-endpoint') !== -1 &&
         defState.selectedIds.indexOf('sophos-firewall') !== -1 &&
         defState.fwPackage === 'xstream',
    'Default Licensing state must be 100U/10S, 1y, single-site, endpoint + firewall xstream');

  var defCalc = licMod.calculate(defState);
  assert(defCalc.totalUsers === 100 && defCalc.servers === 10 &&
         defCalc.endpoint100Eligible === undefined &&
         defCalc.mosLabel === '12 MOS' &&
         defCalc.firewall.enabled === true &&
         defCalc.firewall.totalHw === 1 && defCalc.firewall.totalLic === 1 &&
         defCalc.firewall.totalEnhancedPlus === 0 &&
         defCalc.firewall.ho.model === 'XGS 2100' &&
         defCalc.missingPrereqs.length === 0,
    'Default calculate() failed 100U/10S / XGS 2100 / 1 thiết bị 1 License checks');

  // A3. Input Sanitization, TERMS (12/24/36 MOS), Legacy msp-flex Fallback & Sub-Options
  var negCalc = licMod.calculate(cloneState({ users: -5, servers: -3 }));
  assert(negCalc.totalUsers === 1 && negCalc.servers === 0,
    'Negative users and servers must clamp to 1 and 0');
  var nanCalc = licMod.calculate(cloneState({ users: NaN, servers: NaN }));
  assert(nanCalc.totalUsers >= 1 && !isNaN(nanCalc.totalUsers) &&
         nanCalc.servers >= 0 && !isNaN(nanCalc.servers),
    'NaN users and servers must sanitize cleanly to non-negative finite integers without NaN');
  var decCalc = licMod.calculate(cloneState({ users: 42.7, servers: 12.9 }));
  assert(decCalc.totalUsers === 42 && decCalc.servers === 12,
    'Decimal users/servers (42.7 / 12.9) must sanitize to integer 42 / 12');
  var maxCalc = licMod.calculate(cloneState({ users: 1e20, servers: 1e20 }));
  assert(maxCalc.totalUsers === 1000000 && maxCalc.servers === 1000000,
    'Extreme users/servers (1e20) must clamp to 1000000');

  var expectedTermLabels = { '1y': '1 năm', '2y': '2 năm', '3y': '3 năm' };
  var expectedMosLabels = { '1y': '12 MOS', '2y': '24 MOS', '3y': '36 MOS' };
  for (var tmi = 0; tmi < licData.TERMS.length; tmi++) {
    var tObj = licData.TERMS[tmi];
    var tCalc = licMod.calculate(cloneState({ term: tObj.id }));
    var tBom = licMod.buildBom(tCalc);
    assert(tCalc.termLabel === expectedTermLabels[tObj.id] &&
           tCalc.mosLabel === expectedMosLabels[tObj.id] &&
           tBom.termLabel === expectedTermLabels[tObj.id] &&
           tBom.mosLabel === expectedMosLabels[tObj.id],
      'TERMS cycling failed for ' + tObj.id + ': got ' + tCalc.termLabel + ' / ' + tCalc.mosLabel);
  }
  var legacyMspCalc = licMod.calculate(cloneState({ term: 'msp-flex' }));
  assert(legacyMspCalc.term === '1y' && legacyMspCalc.mosLabel === '12 MOS',
    'Removed msp-flex term from saved state must fall back safely to 1y (12 MOS)');
  var badTermCalc = licMod.calculate(cloneState({ term: '5y-invalid', activeSubView: 'bogus' }));
  var topoLegacyCalc = licMod.calculate(cloneState({ activeSubView: 'topology' }));
  assert(badTermCalc.term === '1y' && badTermCalc.termLabel === '1 năm' && badTermCalc.input.activeSubView === 'calc' &&
         topoLegacyCalc.input.activeSubView === 'calc',
    'Unknown or removed activeSubView must fall back safely to 1y and calc');

  // Sub-options (mdr-plus, email-plus, mobileTier, siemRetention 13m..10y + invalid fallback)
  var mdrPlusCalc = licMod.calculate(cloneState({
    selectedIds: ['sophos-mdr'],
    subOptions: { mdrTier: 'mdr-plus', emailTier: 'email-plus', mobileTier: 'mtd', siemRetention: '10y' }
  }));
  assert(mdrPlusCalc.itemsById['sophos-mdr'].activePackageLabel === 'Sophos MDR Plus',
    'mdrTier mdr-plus must resolve to Sophos MDR Plus');
  var grp3Calc = licMod.calculate(cloneState({
    users: 120, servers: 15,
    selectedIds: ['sophos-email', 'sophos-mobile', 'sophos-workspace-protection', 'sophos-itdr', 'sophos-ciso-advantage'],
    subOptions: { mdrTier: 'mdr', emailTier: 'email-plus', mobileTier: 'mtd', siemRetention: '13m' }
  }));
  assert(grp3Calc.itemsById['sophos-email'].userQty === 120 && grp3Calc.itemsById['sophos-email'].serverQty === 0 &&
         grp3Calc.itemsById['sophos-email'].activePackageLabel === 'Sophos Email Plus' &&
         grp3Calc.itemsById['sophos-mobile'].activePackageLabel.indexOf('MTD') !== -1,
    'Group 3 Email Plus / Mobile MTD must compute user-only qty 120 and exact labels');
  assert(licMod.calculate(cloneState({
    selectedIds: ['sophos-mobile'],
    subOptions: { mobileTier: 'mdm' }
  })).itemsById['sophos-mobile'].activePackageLabel.indexOf('MDM') !== -1,
    'mobileTier mdm must resolve MDM label');
  assert(licMod.calculate(cloneState({
    selectedIds: ['sophos-mobile'],
    subOptions: { mobileTier: 'full' }
  })).itemsById['sophos-mobile'].activePackageLabel.indexOf('MDM/UEM + MTD') !== -1,
    'mobileTier full must resolve full Mobile label');
  var siemRets = ['13m', '3y', '5y', '7y', '10y'];
  for (var sri = 0; sri < siemRets.length; sri++) {
    var srCalc = licMod.calculate(cloneState({
      selectedIds: ['sophos-mdr', 'sophos-next-gen-siem'],
      subOptions: { siemRetention: siemRets[sri] }
    }));
    var srBom = licMod.buildBom(srCalc);
    var srRow = srBom.sectionsById.endpoint.rows.filter(function (r) { return r.productId === 'sophos-next-gen-siem'; })[0];
    assert(srCalc.itemsById['sophos-next-gen-siem'].activePackageLabel.indexOf('SIEM') !== -1 &&
           srCalc.missingPrereqs.length === 0 &&
           srRow && srRow.description.indexOf('Next-Gen SIEM:') !== -1 &&
           srRow.description.indexOf('Cloud-native SIEM & AI Log Lake') === -1,
      'siemRetention ' + siemRets[sri] + ' failed or SIEM BOM description mismatch');
  }
  var badSubCalc = licMod.calculate(cloneState({
    subOptions: { mdrTier: 'bad', emailTier: 'bad', mobileTier: 'bad', siemRetention: 'bad', ndrSensor: 'bad', ndrHwQty: 0, ndrIdsIps: true }
  }));
  assert(badSubCalc.input.subOptions.mdrTier === 'mdr' &&
         badSubCalc.input.subOptions.emailTier === 'email' &&
         badSubCalc.input.subOptions.mobileTier === 'full' &&
         badSubCalc.input.subOptions.siemRetention === '13m' &&
         badSubCalc.input.subOptions.ndrSensor === 'vm' &&
         badSubCalc.input.subOptions.ndrHwQty === 1 &&
         badSubCalc.input.subOptions.ndrIdsIps === false,
    'Invalid subOptions must fall back to defaults (mdr, email, full, 13m, vm, qty=1, idsIps=false)');

  // Sophos NDR 5500 (Copper/Fiber) Hardware + Enhanced Support + optional IDS/IPS License
  var ndrVmCalc = licMod.calculate(cloneState({
    selectedIds: ['sophos-ndr'],
    subOptions: { ndrSensor: 'vm', ndrHwQty: 2, ndrIdsIps: true }
  }));
  var ndrVmBom = licMod.buildBom(ndrVmCalc);
  assert(ndrVmCalc.input.subOptions.ndrIdsIps === false &&
         ndrVmBom.sectionsById.endpoint.rows.length === 1 &&
         ndrVmBom.sectionsById.endpoint.rows[0].quoteLine === '110 x Sophos NDR - User & Server - 12 MOS',
    'NDR Sensor VM must emit 1 software line and ignore physical IDS/IPS add-on');

  var ndrCopperCalc = licMod.calculate(cloneState({
    term: '2y',
    selectedIds: ['sophos-ndr'],
    subOptions: { ndrSensor: 'ndr-5500-copper', ndrHwQty: 2, ndrIdsIps: true }
  }));
  var ndrCopperBom = licMod.buildBom(ndrCopperCalc);
  var ndrCopperRows = ndrCopperBom.sectionsById.endpoint.rows;
  assert(ndrCopperRows.length === 4 &&
         ndrCopperRows[0].quoteLine === '110 x Sophos NDR - User & Server - 24 MOS' &&
         ndrCopperRows[1].quoteLine === '2 x Sophos NDR 5500 Appliance (Copper) - EU/UK power cord' &&
         ndrCopperRows[2].quoteLine === '2 x Sophos NDR 5500 Enhanced Support - 24 MOS' &&
         ndrCopperRows[3].quoteLine === '2 x Sophos NDR 5500 IDS/IPS - 24 MOS',
    'NDR 5500 Copper + IDS/IPS (qty=2, 24 MOS) must emit exact 4 BOM rows');

  var ndrFiberCalc = licMod.calculate(cloneState({
    term: '3y',
    selectedIds: ['sophos-ndr'],
    subOptions: { ndrSensor: 'ndr-5500-fiber', ndrHwQty: 1, ndrIdsIps: false }
  }));
  var ndrFiberBom = licMod.buildBom(ndrFiberCalc);
  var ndrFiberRows = ndrFiberBom.sectionsById.endpoint.rows;
  assert(ndrFiberRows.length === 3 &&
         ndrFiberRows[1].quoteLine === '1 x Sophos NDR 5500 Appliance (Fiber) - EU/UK power cord' &&
         ndrFiberRows[2].quoteLine === '1 x Sophos NDR 5500 Enhanced Support - 36 MOS',
    'NDR 5500 Fiber without IDS/IPS (36 MOS) must emit exact 3 BOM rows');

  // Empty selection, servers: 0 BOM, Firewall-only section, Multi-Site 0 branches, Infra clamping
  var emptySelCalc = licMod.calculate(cloneState({ selectedIds: [], infra: { switchQty: 0, apQty: 0 } }));
  var emptySelBom = licMod.buildBom(emptySelCalc);
  assert(emptySelCalc.selectedItems.length === 0 && !emptySelCalc.firewall.enabled &&
         emptySelBom.sections.length === 0 && emptySelBom.totalLines === 0,
    'Empty selectedIds must emit 0 selectedItems and 0 BOM sections/lines');

  // Endpoint tier mutual exclusion: endpoint < edr < xdr < mdr
  var epDedupCalc = licMod.calculate(cloneState({
    selectedIds: ['sophos-endpoint', 'sophos-edr', 'sophos-xdr', 'sophos-mdr', 'sophos-firewall']
  }));
  assert(epDedupCalc.input.selectedIds.length === 2 &&
         epDedupCalc.input.selectedIds.indexOf('sophos-mdr') !== -1 &&
         epDedupCalc.input.selectedIds.indexOf('sophos-firewall') !== -1 &&
         epDedupCalc.activeEndpointTierId === 'sophos-mdr',
    'normalizeState must deduplicate lower Endpoint tiers when higher tier is present');

  var zeroSrvCalc = licMod.calculate(cloneState({ servers: 0, selectedIds: ['sophos-mdr', 'sophos-ndr'] }));
  var zeroSrvBom = licMod.buildBom(zeroSrvCalc);
  var zeroSrvJson = JSON.stringify(zeroSrvBom);
  assert(zeroSrvBom.sections.length === 1 &&
         zeroSrvBom.sections[0].id === 'endpoint' &&
         zeroSrvBom.sections[0].rows.length === 2 &&
         zeroSrvJson.indexOf('NaN') === -1 && zeroSrvJson.indexOf('undefined') === -1,
    'servers: 0 BOM must emit 2 User lines cleanly without Server lines or NaN/undefined');

  var fwOnlyCalc = licMod.calculate(cloneState({
    users: 100, term: '3y', fwPackage: 'standard', hoHa: 'ha-ap', selectedIds: ['sophos-firewall']
  }));
  var fwOnlyBom = licMod.buildBom(fwOnlyCalc);
  assert(fwOnlyBom.sections.length === 1 && fwOnlyBom.sections[0].id === 'firewall' &&
         fwOnlyBom.sections[0].rows.length === 3 &&
         fwOnlyBom.sections[0].rows[0].quoteLine === '2 x XGS 2100 Security Appliance - EU/UK power cord' &&
         fwOnlyBom.sections[0].rows[1].quoteLine === '1 x XGS 2100 Standard Protection - 36 MOS' &&
         fwOnlyBom.sections[0].rows[2].quoteLine === '1 x XGS 2100 Enhanced to Enhanced Plus Support Upgrade - 36 MOS',
    'Firewall-only Standard + HA Active-Passive (100U, 3y) must emit exact 3 Sophos XGS 2100 quote lines');

  var zeroBranchMulti = licMod.calculate(cloneState({
    multiSite: true, hoUsers: 120, branches: [], selectedIds: ['sophos-endpoint']
  }));
  assert(zeroBranchMulti.totalUsers === 120 && zeroBranchMulti.firewall.sites.length === 1 &&
         zeroBranchMulti.firewall.enabled === false && zeroBranchMulti.firewall.totalHw === 0,
    'Multi-Site with 0 branches & FW deselected must keep totalUsers=hoUsers, sites=1, totalHw=0');

  var deselInfraCalc = licMod.calculate(cloneState({
    selectedIds: ['sophos-endpoint'],
    infra: { switchQty: 0, apQty: 0 }
  }));
  var deselBom = licMod.buildBom(deselInfraCalc);
  assert(!deselBom.sectionsById.infra && deselBom.sectionsById.endpoint.rows.length >= 1,
    'Deselected Switch/AP6 at qty 0 must omit infra BOM section');

  var selZeroInfraCalc = licMod.calculate(cloneState({
    selectedIds: ['sophos-switch', 'sophos-wireless'],
    infra: { switchQty: 0, apQty: -2 }
  }));
  assert(!isNaN(selZeroInfraCalc.itemsById['sophos-switch'].deviceQty) &&
         selZeroInfraCalc.itemsById['sophos-switch'].deviceQty >= 1 &&
         !isNaN(selZeroInfraCalc.itemsById['sophos-wireless'].deviceQty) &&
         selZeroInfraCalc.itemsById['sophos-wireless'].deviceQty >= 1,
    'Selected Switch/AP6 with 0 or negative qty must clamp cleanly to finite integer >= 1');

  // A4. Standardized Sophos BOM Formats (Firewall First), spvn.app 3-Table Sizing, Manual Model Override & Clean Labels
  var userSpecCalc = licMod.calculate(cloneState({
    users: 100, servers: 10, term: '3y', fwPackage: 'standard', hoHa: 'ha-ap',
    selectedIds: ['sophos-endpoint', 'sophos-firewall']
  }));
  var userSpecBom = licMod.buildBom(userSpecCalc);
  assert(userSpecBom.partA === undefined && userSpecBom.partB === undefined &&
         userSpecBom.sections.length === 2 &&
         userSpecBom.sections[0].id === 'firewall' &&
         userSpecBom.sections[1].id === 'endpoint' &&
         userSpecBom.sections[0].rows[0].quoteLine === '2 x XGS 2100 Security Appliance - EU/UK power cord' &&
         userSpecBom.sections[0].rows[1].quoteLine === '1 x XGS 2100 Standard Protection - 36 MOS' &&
         userSpecBom.sections[0].rows[2].quoteLine === '1 x XGS 2100 Enhanced to Enhanced Plus Support Upgrade - 36 MOS' &&
         userSpecBom.sections[1].rows[0].quoteLine === '100 x Sophos Endpoint - User - 36 MOS' &&
         userSpecBom.sections[1].rows[1].quoteLine === '10 x Sophos Endpoint - Server - 36 MOS',
    'Standardized BOM (100U/10S, 3y, Standard HA A-P) must place Firewall XGS first and Endpoint second');

  var xstreamApBom = licMod.buildBom(licMod.calculate(cloneState({
    users: 100, term: '3y', fwPackage: 'xstream', hoHa: 'ha-ap', selectedIds: ['sophos-firewall']
  })));
  assert(xstreamApBom.sections[0].rows.length === 3 &&
         xstreamApBom.sections[0].rows[1].quoteLine === '1 x XGS 2100 Xstream Protection - 36 MOS' &&
         xstreamApBom.sections[0].rows[2].quoteLine === '1 x XGS 2100 Enhanced to Enhanced Plus Support Upgrade - 36 MOS',
    'Xstream + HA A-P (100U -> XGS 2100) must include Enhanced to Enhanced Plus Support Upgrade line');

  var xpApCalc = licMod.calculate(cloneState({
    users: 100, term: '3y', fwPackage: 'xstream-plus', hoHa: 'ha-ap', selectedIds: ['sophos-firewall']
  }));
  var xpApBom = licMod.buildBom(xpApCalc);
  assert(xpApCalc.firewall.totalEnhancedPlus === 0 &&
         xpApBom.sections[0].rows.length === 2 &&
         xpApBom.sections[0].rows[0].quoteLine === '2 x XGS 2100 Security Appliance - EU/UK power cord' &&
         xpApBom.sections[0].rows[1].quoteLine === '1 x XGS 2100 Xstream Protection Plus - 36 MOS' &&
         JSON.stringify(xpApBom).indexOf('Enhanced to Enhanced Plus Support Upgrade') === -1,
    'Xstream Protection Plus + HA A-P already includes Enhanced Plus and must NOT emit extra Upgrade line');

  var edrBom = licMod.buildBom(licMod.calculate(cloneState({
    users: 50, servers: 5, term: '1y', selectedIds: ['sophos-edr']
  })));
  assert(edrBom.sections[0].rows[0].quoteLine === '50 x Sophos EDR - User - 12 MOS' &&
         edrBom.sections[0].rows[1].quoteLine === '5 x Sophos EDR - Server - 12 MOS',
    'Sophos EDR BOM must follow "Sophos EDR - User/Server - 12 MOS" format');

  // Verify spvn.app 3-table formula & 5000U HO clean label
  assert(licMod.calculate(cloneState({ users: 35, fwPackage: 'xstream' })).firewall.ho.model === 'XGS 138',
    '35U + xstream must size to XGS 138 per spvn.app');
  assert(licMod.calculate(cloneState({ users: 50, fwPackage: 'xstream' })).firewall.ho.model === 'XGS 138',
    '50U + xstream must size to XGS 138');
  assert(licMod.calculate(cloneState({ users: 50, fwPackage: 'xstream', fwAddons: { emailProtection: true, webServerProtection: false } })).firewall.ho.model === 'XGS 2100',
    '50U + xstream + Mail/WAF must size to XGS 2100 (>40U in xwaf table)');
  assert(licMod.calculate(cloneState({ users: 1, fwPackage: 'xstream', fwAddons: { emailProtection: true, webServerProtection: false } })).firewall.ho.model === 'XGS 108',
    '1U + Mail/WAF must start at XGS 108 (skip XGS 88)');
  assert(licMod.calculate(cloneState({ users: 250, fwPackage: 'standard' })).firewall.ho.model === 'XGS 2300',
    '250U + standard must size to XGS 2300');
  assert(licMod.calculate(cloneState({ users: 250, fwPackage: 'xstream' })).firewall.ho.model === 'XGS 3100',
    '250U + xstream must size to XGS 3100');
  var calc5000Ha = licMod.calculate(cloneState({ users: 5000, hoHa: 'ha-ap', fwPackage: 'xstream' }));
  var bom5000Ha = licMod.buildBom(calc5000Ha);
  assert(calc5000Ha.firewall.ho.model === 'XGS 6500' &&
         bom5000Ha.sectionsById.firewall.rows[0].sitesMeta === 'HO · 5.000 Users · HA Active-Passive',
    '5000U + xstream + HA A-P must size to XGS 6500 with clean meta "HO · 5.000 Users · HA Active-Passive"');
  var fwMaxScale = licMod.calculate(cloneState({ users: 15000, hoHa: 'ha-aa', fwPackage: 'xstream' }));
  assert(fwMaxScale.firewall.ho.model === 'XGS 8500' &&
         fwMaxScale.firewall.totalHw === 2 && fwMaxScale.firewall.totalLic === 2 &&
         fwMaxScale.firewall.totalEnhancedPlus === 0,
    '15000U + xstream + ha-aa must size to XGS 8500 with 2 thiết bị / 2 License');
  var fwHaAp = licMod.calculate(cloneState({ users: 100, hoHa: 'ha-ap', fwPackage: 'standard' }));
  assert(fwHaAp.firewall.totalHw === 2 && fwHaAp.firewall.totalLic === 1 && fwHaAp.firewall.totalEnhancedPlus === 1,
    'Standard + HA Active-Passive must produce 2 HW / 1 License / 1 Enh+');

  // Manual XGS model override + undersized warning + invalid fallback
  var manUpCalc = licMod.calculate(cloneState({ users: 100, hoModelOverride: 'XGS 3300' }));
  assert(manUpCalc.firewall.ho.model === 'XGS 3300' &&
         manUpCalc.firewall.ho.recommendedModel === 'XGS 2100' &&
         manUpCalc.firewall.ho.isManualModel === true &&
         manUpCalc.firewall.ho.isUndersized === false,
    'Manual override XGS 3300 at 100U must keep recommendedModel XGS 2100 and output XGS 3300');
  var manDownCalc = licMod.calculate(cloneState({ users: 500, hoModelOverride: 'XGS 128' }));
  assert(manDownCalc.firewall.ho.model === 'XGS 128' &&
         manDownCalc.firewall.ho.recommendedModel === 'XGS 4300' &&
         manDownCalc.firewall.ho.isUndersized === true,
    'Manual override XGS 128 at 500U must flag isUndersized while keeping XGS 128');
  assert(licMod.calculate(cloneState({ users: 100, hoModelOverride: 'XGS 9999' })).firewall.ho.model === 'XGS 2100',
    'Invalid hoModelOverride must fall back cleanly to automatic sizing');

  var fwPkgList = licData.FIREWALL_PACKAGES || [];
  assert(fwPkgList.length === 3, 'Expected 3 FIREWALL_PACKAGES (standard, xstream, xstream-plus)');
  for (var fpi = 0; fpi < fwPkgList.length; fpi++) {
    var pkgCfg = fwPkgList[fpi];
    var pkgCalc = licMod.calculate(cloneState({ fwPackage: pkgCfg.id, hoHa: 'single' }));
    var pkgBom = licMod.buildBom(pkgCalc);
    assert(pkgCalc.firewall.pkg === pkgCfg.id && pkgCalc.firewall.pkgLabel === pkgCfg.label,
      'fwPackage mismatch for ' + pkgCfg.id);
    var fwRows = pkgBom.sectionsById.firewall.rows;
    assert(fwRows.length === 2 && fwRows[1].skuName.indexOf(pkgCfg.label) !== -1,
      'BOM Firewall section must reflect package ' + pkgCfg.label);
  }

  // Verify monotonicity across all 3 XGS_SIZING_TABLES (standard, xstream, xwaf)
  var sizingTbls = licData.XGS_SIZING_TABLES || {};
  ['standard', 'xstream', 'xwaf'].forEach(function (tblKey) {
    var tbl = sizingTbls[tblKey] || [];
    assert(tbl.length >= 14, 'Missing XGS_SIZING_TABLES entries for ' + tblKey);
    var prevIdx = -1;
    for (var sti = 0; sti < tbl.length; sti++) {
      var probeU = (sti === 0) ? 1 : (tbl[sti - 1].max + 1);
      var probeState = cloneState({
        users: probeU,
        fwPackage: tblKey === 'standard' ? 'standard' : 'xstream',
        fwAddons: { emailProtection: tblKey === 'xwaf', webServerProtection: false }
      });
      var probeCalc = licMod.calculate(probeState);
      assert(probeCalc.firewall.ho.model === tbl[sti].model,
        'spvn.app table[' + tblKey + '] failed at users=' + probeU + ': expected ' + tbl[sti].model + ', got ' + probeCalc.firewall.ho.model);
      assert(probeCalc.firewall.ho.tierIndex >= prevIdx, 'Monotonicity violated for ' + tblKey);
      prevIdx = probeCalc.firewall.ho.tierIndex;
    }
  });

  // A5. Additive Multi-Site Users + hwByModel Aggregation
  var grpCalc = licMod.calculate(cloneState({
    multiSite: true,
    term: '3y',
    hoUsers: 100,
    hoHa: 'ha-ap',
    fwPackage: 'xstream',
    branches: [{ id: 'b1', name: 'CN1', users: 100, ha: 'single' }],
    selectedIds: ['sophos-endpoint', 'sophos-firewall']
  }));
  assert(grpCalc.totalUsers === 200 &&
         grpCalc.firewall.hwByModel.length === 1 &&
         grpCalc.firewall.hwByModel[0].model === 'XGS 2100' &&
         grpCalc.firewall.hwByModel[0].hwQty === 3 &&
         grpCalc.firewall.hwByModel[0].licQty === 2 &&
         grpCalc.firewall.hwByModel[0].enhancedPlusQty === 1,
    'Identical 100U HO (ha-ap) + CN1 (single) sites must aggregate into 1 XGS 2100 group (3 thiết bị / 2 License / 1 Enh+)');
  var grpBom = licMod.buildBom(grpCalc);
  var grpFwRows = grpBom.sectionsById.firewall.rows;
  assert(grpFwRows.length === 3 &&
         grpFwRows[0].qty === 3 &&
         grpFwRows[1].qty === 2 &&
         grpFwRows[2].qty === 1,
    'BOM Firewall section must group matching XGS 2100 models cleanly (3, 2, 1)');

  var t302Branches = [];
  for (var tbi = 1; tbi <= 6; tbi++) {
    t302Branches.push({
      id: 't3-b' + tbi,
      name: 'Chi nhánh ' + tbi,
      users: 100,
      ha: tbi <= 3 ? 'ha-aa' : 'single'
    });
  }
  var t302Calc = licMod.calculate(cloneState({
    multiSite: true,
    hoUsers: 250,
    hoHa: 'single',
    branches: t302Branches,
    selectedIds: ['sophos-xdr', 'sophos-firewall', 'sophos-switch', 'sophos-wireless'],
    infra: { switchQty: 6, apQty: 12 }
  }));
  assert(t302Calc.totalUsers === 850 &&
         t302Calc.firewall.totalHw === 10 &&
         t302Calc.firewall.totalLic === 10 &&
         t302Calc.firewall.totalEnhancedPlus === 0 &&
         t302Calc.firewall.hwByModel.length === 2,
    'T3-02 Multi-Site (HO 250U single + 3 ha-aa + 3 single at 100U) must yield 850U, 10 devices across 2 XGS models');
  var t302Bom = licMod.buildBom(t302Calc);
  var t302FwHw = t302Bom.sectionsById.firewall.rows.filter(function (r) { return r.kind === 'hardware'; });
  assert(t302Bom.sections.length === 3 &&
         t302FwHw.length === 2 && t302FwHw[0].qty === 9 && t302FwHw[1].qty === 1 &&
         t302Bom.sectionsById.infra.rows.length === 4,
    'T3-02 BOM must separate firewall (XGS 2100 x9 + XGS 3100 x1), endpoint, and infra (Switch x6 + AP6 x12)');

  // A6. Add-on Prerequisite Matrix & Standalone NDR/ITDR
  var prereqMissingCalc = licMod.calculate(cloneState({
    selectedIds: ['sophos-xdr', 'sophos-managed-risk']
  }));
  assert(prereqMissingCalc.missingPrereqs.length === 1,
    'Managed Risk with only XDR (no MDR) must emit 1 missing-prerequisite warning');
  var prereq3Calc = licMod.calculate(cloneState({
    selectedIds: ['sophos-managed-risk', 'sophos-next-gen-siem', 'sophos-ai-defense']
  }));
  assert(prereq3Calc.missingPrereqs.length === 3,
    'Missing foundations for Managed Risk + SIEM + AI Defense must emit 3 warnings');
  var standaloneNdrItdr = licMod.calculate(cloneState({
    selectedIds: ['sophos-ndr', 'sophos-itdr', 'sophos-ciso-advantage']
  }));
  assert(standaloneNdrItdr.missingPrereqs.length === 0,
    'Standalone NDR, ITDR, and CISO Advantage must emit 0 missing-prerequisite warnings');

  // A7. BOM Sections Text/CSV Export + UTF-8 BOM + RFC 4180 Quote/Comma Escaping + Zero USD
  var csvCalc = licMod.calculate(cloneState({
    multiSite: true,
    term: '3y',
    hoUsers: 120,
    hoHa: 'ha-ap',
    fwPackage: 'standard',
    branches: [{ id: 'x1', name: '=SUM(1,2), "CN Test"', users: 30, ha: 'single' }],
    selectedIds: ['sophos-mdr', 'sophos-managed-risk', 'sophos-next-gen-siem', 'sophos-firewall'],
    subOptions: { mdrTier: 'mdr-plus', emailTier: 'email-plus', mobileTier: 'full', siemRetention: '7y' }
  }));
  var csvBom = licMod.buildBom(csvCalc);
  var bomText = licMod.formatBomText(csvBom, csvCalc);
  var fwSectionText = licMod.formatBomSectionText(csvBom.sectionsById.firewall);
  var bomCsv = licMod.formatBomCsv(csvBom, csvCalc);
  assert(bomCsv.charCodeAt(0) === 0xFEFF, 'formatBomCsv must start with UTF-8 BOM \\uFEFF');
  assert(bomText.indexOf('BOM ENDPOINT & SECOPS') !== -1 &&
         bomText.indexOf('BOM FIREWALL XGS') !== -1 &&
         bomText.indexOf('BOM FIREWALL XGS') < bomText.indexOf('BOM ENDPOINT & SECOPS') &&
         bomText.indexOf('Mô tả sản phẩm:') !== -1 &&
         bomText.indexOf('Ghi chú kỹ thuật:') === -1 &&
         bomText.indexOf('1 Prot') === -1 &&
         bomText.indexOf('1 Enh+') === -1 &&
         bomText.indexOf('PHẦN A') === -1 && bomText.indexOf('PHẦN B') === -1,
    'formatBomText must put BOM FIREWALL XGS before BOM ENDPOINT & SECOPS without Prot/Enh+');
  assert(fwSectionText.indexOf('[BOM Firewall XGS]') !== -1 &&
         fwSectionText.indexOf('2 x XGS 2100 Security Appliance - EU/UK power cord') !== -1 &&
         fwSectionText.indexOf('1 x XGS 2100 Enhanced to Enhanced Plus Support Upgrade - 36 MOS') !== -1,
    'formatBomSectionText must emit clean section copy format (XGS 2100 HO + XGS 128 branch)');
  assert(bomCsv.indexOf('Nhóm BOM') !== -1 &&
         bomCsv.indexOf('Dòng báo giá (SL x SKU)') !== -1 &&
         bomCsv.indexOf('Mô tả sản phẩm') !== -1 &&
         bomCsv.indexOf('Phạm vi / Site') !== -1 &&
         bomCsv.indexOf('HO · 120 Users · HA Active-Passive') !== -1 &&
         bomCsv.indexOf('1 Prot') === -1 &&
         bomCsv.indexOf('2 Prot') === -1 &&
         bomCsv.indexOf('HW /') === -1 &&
         bomCsv.indexOf('Enh+') === -1 &&
         bomCsv.indexOf('Ghi chú điều kiện triển khai') === -1,
    'formatBomCsv must include 9-column headers, clean HO/site labels, and omit Prot/Enh+');
  assert(bomText.indexOf('$') === -1 && bomText.indexOf('USD') === -1 &&
         bomCsv.indexOf('$') === -1 && bomCsv.indexOf('USD') === -1,
    'BOM exports must NOT embed hardcoded USD/$ pricing');
  assert(bomCsv.indexOf('""CN Test""') !== -1,
    'formatBomCsv must escape embedded double quotes as "" per RFC 4180');
  assertNoForbidden(bomText + '\n' + fwSectionText + '\n' + bomCsv, 'Licensing BOM Text/CSV');

  // A7b. Product Descriptions (19 XGS Hardware incl. xx80, Xstream Plus allocation, Protection, User+Server Full, Step 2A Add-ons)
  xgsList.forEach(function (tier) {
    assert(typeof tier.hwDescription === 'string' &&
           tier.hwDescription.indexOf('Base License') !== -1 &&
           tier.hwDescription.indexOf('EU/UK power cord') !== -1,
      'XGS_TIERS hwDescription missing or malformed for ' + tier.model);
  });
  var tByModel = licData.XGS_TIERS_BY_MODEL || {};
  assert(tByModel['XGS 88'] &&
         tByModel['XGS 88'].hwDescription.indexOf('4 x 2.5GE copper') !== -1 &&
         tByModel['XGS 88'].hwDescription.indexOf('SFP') === -1,
    'XGS 88 hwDescription must specify 4 x 2.5GE copper with zero SFP port');
  ['XGS 2380', 'XGS 3380', 'XGS 4580', 'XGS 5580'].forEach(function (xm) {
    assert(!!tByModel[xm] && tByModel[xm].hwDescription.indexOf(xm + ' HW Appliance') !== -1,
      'Missing or malformed new xx80 XGS_TIERS entry: ' + xm);
  });
  var calc2380 = licMod.calculate(cloneState({
    users: 400, fwPackage: 'xstream-plus', hoModelOverride: 'XGS 2380', selectedIds: ['sophos-firewall']
  }));
  var bom2380 = licMod.buildBom(calc2380);
  var xp2380Row = bom2380.sectionsById.firewall.rows[1];
  var expectedXp2380Desc = [
    '+ Network Protection: Xstream TLS/DPI engine, IPS, ATP, Security Heartbeat, SD-RED VPN, reporting',
    '+ Web Protection: Xstream TLS/DPI engine, Web Control, Application Control, reporting',
    '+ Zero-Day Protection: Machine Learning & Sandboxing file analysis, reporting',
    '+ Central Orchestration: SD-WAN VPN orchestration, Sophos Fusion Firewall Reporting (30-day), MDR/XDR-ready',
    '+ DNS Protection: Cloud-based DNS service for web protection and compliance',
    '+ Bundle-only Features: Active Threat Response (MDR/XDR & 3rd-party threat feeds), NDR Essentials',
    '+ Sophos Fusion Firewall Reporting: Extended up to 1-year retention (20 × 100 GB blocks)',
    '+ Sophos Workspace Protection: 100 included user licenses (XGS 2380)',
    '+ Enhanced Plus Support: VIP 24/7 support, add-on hardware warranty, Advanced RMA including passive HA device'
  ].join('\n');
  assert(calc2380.firewall.ho.model === 'XGS 2380' &&
         calc2380.firewall.ho.recommendedModel === 'XGS 3300' &&
         calc2380.firewall.ho.isUndersized === false &&
         xp2380Row.descriptionLines.length === 9 &&
         xp2380Row.description === expectedXp2380Desc &&
         xp2380Row.description.indexOf('Full Xstream Protection') === -1,
    'Manual XGS 2380 + Xstream Plus must emit exact 9-line full description without Full Xstream Protection shorthand');
  var text2380 = licMod.formatBomText(bom2380, calc2380);
  var csv2380 = licMod.formatBomCsv(bom2380, calc2380);
  assert(text2380.indexOf('+ Network Protection:') !== -1 &&
         text2380.indexOf('+ Bundle-only Features:') !== -1 &&
         text2380.indexOf('20 × 100 GB blocks') !== -1 &&
         text2380.indexOf('100 included user licenses (XGS 2380)') !== -1 &&
         csv2380.indexOf('• Network Protection:') !== -1 &&
         csv2380.indexOf('• Bundle-only Features:') !== -1 &&
         csv2380.indexOf('• Enhanced Plus Support:') !== -1,
    'XGS 2380 Xstream Plus text/CSV exports must emit all 9 expanded module lines');
  var bom88Xp = licMod.buildBom(licMod.calculate(cloneState({
    users: 8, fwPackage: 'xstream-plus', hoModelOverride: 'XGS 88', selectedIds: ['sophos-firewall']
  })));
  assert(bom88Xp.sectionsById.firewall.rows[1].descriptionLines.length === 9 &&
         bom88Xp.sectionsById.firewall.rows[1].description.indexOf('5 × 100 GB blocks') !== -1 &&
         bom88Xp.sectionsById.firewall.rows[1].description.indexOf('5 included user licenses (XGS 88)') !== -1,
    'XGS 88 + Xstream Plus must emit 9 lines with 5 × 100 GB blocks and 5 WS users');
  var bom5580 = licMod.buildBom(licMod.calculate(cloneState({
    users: 2500, fwPackage: 'xstream-plus', hoModelOverride: 'XGS 5580', selectedIds: ['sophos-firewall']
  })));
  assert(bom5580.sectionsById.firewall.rows[1].descriptionLines.length === 9 &&
         bom5580.sectionsById.firewall.rows[1].description.indexOf('50 × 100 GB blocks') !== -1 &&
         bom5580.sectionsById.firewall.rows[1].description.indexOf('300 included user licenses (XGS 5580)') !== -1 &&
         bom5580.sectionsById.firewall.rows[0].description.indexOf('dual hot-swap PSU') !== -1,
    'Manual XGS 5580 + Xstream Plus must emit 9 lines with 50 × 100 GB blocks, 300 WS user allowance and dual hot-swap PSU hwDescription');

  var epTierCases = [
    { id: 'sophos-endpoint', mdrTier: 'mdr', userLines: 3, srvLines: 4, mustHave: ['Next-gen endpoint protection (NGAV)', 'Endpoint threat exposure reduction', 'Centralized management (Sophos Fusion)'], mustNotHave: ['Sophos AI Core', 'Sophos AI Assistant'] },
    { id: 'sophos-edr', mdrTier: 'mdr', userLines: 5, srvLines: 6, mustHave: ['Next-gen endpoint protection (NGAV)', 'Endpoint threat exposure reduction', 'Endpoint detection and response (EDR)', 'Sophos AI Core', 'Centralized management (Sophos Fusion)'], mustNotHave: ['Sophos AI Assistant'] },
    { id: 'sophos-xdr', mdrTier: 'mdr', userLines: 7, srvLines: 8, mustHave: ['Next-gen endpoint protection (NGAV)', 'Endpoint threat exposure reduction', 'Endpoint detection and response (EDR)', 'Sophos AI Core', 'Sophos AI Assistant', 'Cross-environment XDR', 'Centralized management (Sophos Fusion)'], mustNotHave: ['NGAV & Threat Exposure Reduction', 'EDR & Sophos AI'] },
    { id: 'sophos-mdr', mdrTier: 'mdr', userLines: 9, srvLines: 10, mustHave: ['Next-gen endpoint protection (NGAV)', 'Endpoint threat exposure reduction', 'Endpoint detection and response (EDR)', 'Sophos AI Core', 'Sophos AI Assistant', 'Cross-environment XDR', '24/7 Managed Detection & Response (MDR)', 'Sophos X-Ops threat insights', 'Centralized management (Sophos Fusion)'], mustNotHave: ['NGAV & Threat Exposure Reduction', 'EDR, XDR & Sophos AI', 'Full-scale Incident Response'] },
    { id: 'sophos-mdr', mdrTier: 'mdr-plus', userLines: 10, srvLines: 11, mustHave: ['Next-gen endpoint protection (NGAV)', 'Endpoint threat exposure reduction', 'Endpoint detection and response (EDR)', 'Sophos AI Core', 'Sophos AI Assistant', 'Cross-environment XDR', '24/7 Managed Detection & Response (MDR)', 'Sophos X-Ops threat insights', 'Full-scale Incident Response & Warranty', 'Centralized management (Sophos Fusion)'], mustNotHave: ['NGAV & Threat Exposure Reduction', 'EDR, XDR & Sophos AI', '$', 'USD'] }
  ];
  epTierCases.forEach(function (tc) {
    var epCalc = licMod.calculate(cloneState({
      users: 100,
      servers: 10,
      term: '3y',
      selectedIds: [tc.id],
      subOptions: { mdrTier: tc.mdrTier, emailTier: 'email', mobileTier: 'full', siemRetention: '13m' }
    }));
    var epBom = licMod.buildBom(epCalc);
    var epRows = epBom.sectionsById.endpoint.rows;
    assert(epRows.length === 2, tc.id + ' (' + tc.mdrTier + ') with 100U/10S must produce exactly User + Server rows');
    for (var er = 0; er < epRows.length; er++) {
      var expectedCount = epRows[er].unit === 'Server' ? tc.srvLines : tc.userLines;
      assert(epRows[er].descriptionLines.length === expectedCount,
        tc.id + ' (' + tc.mdrTier + ', ' + epRows[er].unit + ') expected ' + expectedCount + ' BOM lines, got ' + epRows[er].descriptionLines.length);
      assert(epRows[er].description.indexOf('Cấp phép riêng') === -1 &&
             epRows[er].description.indexOf('Synchronized Security') !== -1,
        'Split BOM row ' + epRows[er].skuName + ' must emit full English description with Synchronized Security');
      tc.mustHave.forEach(function (needle) {
        assert(epRows[er].description.indexOf(needle) !== -1,
          epRows[er].skuName + ' missing expected inherited BOM line: ' + needle);
      });
      tc.mustNotHave.forEach(function (ban) {
        assert(epRows[er].description.indexOf(ban) === -1,
          epRows[er].skuName + ' must not contain merged/forbidden token: ' + ban);
      });
      if (epRows[er].unit === 'Server') {
        assert(epRows[er].description.indexOf('Server protection: Server lockdown & Windows/Linux workload protection') !== -1,
          'Server BOM row ' + epRows[er].skuName + ' must include Server protection add-on line');
      }
    }
  });

  // Verify Email Plus, Mobile Full & all Cloud/SecOps BOM rows keep full inheritance + Sophos Fusion management line
  var cloudAllCalc = licMod.calculate(cloneState({
    users: 100,
    servers: 10,
    term: '1y',
    selectedIds: [
      'sophos-mdr',
      'sophos-managed-risk',
      'sophos-next-gen-siem',
      'sophos-ai-defense',
      'sophos-ndr',
      'sophos-workspace-protection',
      'sophos-email',
      'sophos-itdr',
      'sophos-mobile',
      'sophos-ciso-advantage'
    ],
    subOptions: { mdrTier: 'mdr', emailTier: 'email-plus', mobileTier: 'full', siemRetention: '3y', ndrSensor: 'vm' }
  }));
  var cloudAllBom = licMod.buildBom(cloudAllCalc);
  var cloudRowsByProd = {};
  (cloudAllBom.sections || []).forEach(function (sec) {
    (sec.rows || []).forEach(function (r) {
      cloudRowsByProd[r.productId] = r;
    });
  });
  [
    'sophos-managed-risk',
    'sophos-next-gen-siem',
    'sophos-ai-defense',
    'sophos-ndr',
    'sophos-workspace-protection',
    'sophos-email',
    'sophos-itdr',
    'sophos-mobile',
    'sophos-ciso-advantage'
  ].forEach(function (cid) {
    assert(cloudRowsByProd[cid] &&
           cloudRowsByProd[cid].description.indexOf('Centralized management (Sophos Fusion)') !== -1,
      'Cloud/SaaS BOM row ' + cid + ' must include Centralized management (Sophos Fusion)');
  });
  assert(cloudRowsByProd['sophos-email'].descriptionLines.length === 3 &&
         cloudRowsByProd['sophos-email'].description.indexOf('impersonation defense') !== -1 &&
         cloudRowsByProd['sophos-email'].description.indexOf('URL Time-of-Click') !== -1 &&
         cloudRowsByProd['sophos-email'].description.indexOf('Email Plus advanced capabilities') !== -1,
    'Sophos Email Plus must inherit full Cloud Email Protection line + Email Plus advanced capabilities + Sophos Fusion');
  assert(cloudRowsByProd['sophos-mobile'].descriptionLines.length === 3 &&
         cloudRowsByProd['sophos-mobile'].description.indexOf('Mobile Device Management (MDM/UEM)') !== -1 &&
         cloudRowsByProd['sophos-mobile'].description.indexOf('Mobile Threat Defense (MTD)') !== -1,
    'Sophos Mobile Full must inherit both MDM/UEM and MTD lines + Sophos Fusion');
  var addonFwBom = licMod.buildBom(licMod.calculate(cloneState({
    users: 100,
    servers: 10,
    term: '3y',
    hoHa: 'ha-ap',
    fwPackage: 'xstream',
    fwAddons: { emailProtection: true, webServerProtection: true },
    selectedIds: ['sophos-firewall']
  })));
  var addonFwRows = addonFwBom.sectionsById.firewall.rows;
  assert(addonFwRows.length === 5 &&
         addonFwRows[0].description.indexOf('XGS 2100 HW Appliance') !== -1 &&
         addonFwRows[1].description.indexOf('Zero-Day Protection') !== -1 &&
         addonFwRows[2].description.indexOf('Active/Passive HA') !== -1 &&
         addonFwRows[3].kind === 'addon' &&
         addonFwRows[3].skuName === 'XGS 2100 Email Protection - 36 MOS' &&
         addonFwRows[3].description.indexOf('SPX Email Encryption') !== -1 &&
         addonFwRows[4].kind === 'addon' &&
         addonFwRows[4].skuName === 'XGS 2100 Web Server Protection - 36 MOS' &&
         addonFwRows[4].description.indexOf('Web Application Firewall (WAF)') !== -1,
    'Firewall Add-ons + XGS HA BOM rows must emit exact XGS 2100 SKUs and concise English descriptions');

  // A8. M1 Isolated DOM Tests (Step 1 & Step 2 UX, Zero Endpoint 100 / MSP Flex / w, Group Copy BOM)
  var m1FallbackSnap = {
    products: (window.SP.PRODUCTS_RIGHT || []).concat(window.SP.PRODUCTS_LEFT || []),
    categories: window.SP.CATEGORIES || [],
    useCases: window.SP.USE_CASES || [],
    coreLayers: window.SP.CORE_LAYERS || [],
    fusionData: window.SP.FUSION_DATA || null
  };
  var m1Toasts = [];
  var m1Callbacks = {
    onOpenProduct: function (pid) {
      if (window.SP.Drawer && typeof window.SP.Drawer.openProduct === 'function') {
        window.SP.Drawer.openProduct(pid, m1FallbackSnap, {});
      }
    },
    onToast: function (msg, type) {
      m1Toasts.push({ msg: String(msg || ''), type: type || 'info' });
    }
  };
  var m1Host = document.createElement('div');

  // Corrupt JSON & removed msp-flex fallback check
  window.localStorage.setItem('sp_portfolio_licensing_v1', '{broken_json');
  licMod.render(m1Host, m1FallbackSnap, m1Callbacks);
  var m1InitHtml = m1Host.innerHTML || '';
  assert(m1InitHtml.indexOf('Sophos Endpoint') !== -1 &&
         m1InitHtml.indexOf('Sophos Firewall') !== -1 &&
         m1InitHtml.indexOf('XGS 2100') !== -1 &&
         m1InitHtml.indexOf('>1. Cấu hình<') !== -1 &&
         m1InitHtml.indexOf('1. Cấu hình &amp; Tính License') === -1 &&
         m1InitHtml.indexOf('2A · Cấu hình') !== -1 &&
         m1InitHtml.indexOf('2B · Yêu cầu Phần mềm') !== -1 &&
         m1InitHtml.indexOf('2A · Cấu hình') < m1InitHtml.indexOf('2B · Yêu cầu Phần mềm') &&
         m1InitHtml.indexOf('Endpoint 100') === -1 &&
         m1InitHtml.indexOf('MSP Flex') === -1 &&
         m1InitHtml.indexOf('128w') === -1 &&
         m1InitHtml.indexOf('1 Prot') === -1 &&
         m1InitHtml.indexOf('1 Enh+') === -1 &&
         m1Host.querySelectorAll('[data-lic-step="1"]').length === 1 &&
         m1Host.querySelectorAll('[data-lic-step="2"]').length === 1,
    'Initial M1 DOM must show 1. Cấu hình, Firewall 2A before Endpoint 2B, 100U/10S XGS 2100, and omit Prot/Enh+/Endpoint 100/MSP Flex');
  assertNoForbidden(m1InitHtml, 'Licensing M1 Initial DOM');

  // Step 1 servers stepper button +1
  var srvPlusBtns = findByAttr(m1Host, 'data-lic-scale-step', 'servers:1');
  assert(srvPlusBtns.length >= 1, 'Missing Step 1 [data-lic-scale-step="servers:1"]');
  srvPlusBtns[0].dispatchEvent({ type: 'click' });
  assert((m1Host.innerHTML || '').indexOf('11 x Sophos Endpoint - Server - 12 MOS') !== -1,
    'Clicking Servers +1 stepper must update live SKU preview to 11 x Sophos Endpoint - Server');

  // Users input -> 250 -> XGS 3100, plus manual HO model override & reset
  var m1UsersInputs = m1Host.querySelectorAll('[data-lic-input="users"]');
  assert(m1UsersInputs.length >= 1, 'Missing [data-lic-input="users"] in M1 DOM');
  m1UsersInputs[0].value = '250';
  m1UsersInputs[0].dispatchEvent({ type: 'input' });
  assert((m1Host.innerHTML || '').indexOf('XGS 3100') !== -1,
    'Updating Users input to 250 must recalculate UI to XGS 3100 (xstream table)');

  var m1ModelSelect = findByAttr(m1Host, 'data-lic-ho-model', 'ho')[0];
  assert(!!m1ModelSelect, 'Missing [data-lic-ho-model="ho"] select in Step 2A');
  assert((m1Host.innerHTML || '').indexOf('XGS 2380') !== -1 &&
         (m1Host.innerHTML || '').indexOf('XGS 5580') !== -1 &&
         (m1Host.innerHTML || '').indexOf('XGS 2380 · Mới') === -1 &&
         (m1Host.innerHTML || '').indexOf('(Mới)') === -1,
    'HO model dropdown must include XGS 2380..5580 without Mới label');
  m1ModelSelect.value = 'XGS 4300';
  m1ModelSelect.dispatchEvent({ type: 'change' });
  assert((m1Host.innerHTML || '').indexOf('1 x XGS 4300 Security Appliance') !== -1,
    'Changing [data-lic-ho-model] to XGS 4300 must update BOM preview immediately');
  var m1ResetModelBtn = findByAttr(m1Host, 'data-lic-reset-ho-model', 'ho')[0];
  assert(!!m1ResetModelBtn, 'Missing [data-lic-reset-ho-model="ho"] button when manual model selected');
  m1ResetModelBtn.dispatchEvent({ type: 'click' });
  assert((m1Host.innerHTML || '').indexOf('1 x XGS 3100 Security Appliance') !== -1,
    'Clicking reset-ho-model must restore automatic sizing (XGS 3100)');

  // Firewall Bandwidth Sizing Validator collapsible toggle & 1-click model apply
  var bwToggleBtn = findByAttr(m1Host, 'data-lic-bw-toggle', '1')[0];
  assert(!!bwToggleBtn && (m1Host.innerHTML || '').indexOf('sp-lic-bw-panel') === -1,
    'Bandwidth validator must render toggle button and remain collapsed by default');
  bwToggleBtn.dispatchEvent({ type: 'click' });
  assert((m1Host.innerHTML || '').indexOf('sp-lic-bw-panel') !== -1 &&
         (m1Host.innerHTML || '').indexOf('Xstream SSL/TLS Inspection') !== -1,
    'Clicking [data-lic-bw-toggle] must expand Bandwidth Sizing Validator panel');
  var bwApplyBtns = m1Host.querySelectorAll('[data-lic-bw-apply-model]');
  assert(bwApplyBtns.length >= 2, 'Bandwidth validator must render quick model compare/apply buttons');
  bwToggleBtn = findByAttr(m1Host, 'data-lic-bw-toggle', '1')[0];
  if (bwToggleBtn) bwToggleBtn.dispatchEvent({ type: 'click' });

  // DOM Endpoint tier mutual exclusion: clicking MDR turns off Endpoint, clicking XDR switches down
  findByAttr(m1Host, 'data-lic-product', 'sophos-mdr')[0].dispatchEvent({ type: 'click' });
  var afterMdrHtml = m1Host.innerHTML || '';
  assert(findByAttr(m1Host, 'data-lic-product', 'sophos-mdr')[0].getAttribute('aria-pressed') === 'true' &&
         findByAttr(m1Host, 'data-lic-product', 'sophos-endpoint')[0].getAttribute('aria-pressed') === 'false' &&
         findByAttr(m1Host, 'data-lic-card', 'sophos-endpoint')[0].className.indexOf('is-included-in-higher') !== -1 &&
         afterMdrHtml.indexOf('Sophos MDR - User - 12 MOS</span>') !== -1 &&
         afterMdrHtml.indexOf('Sophos Endpoint - User - 12 MOS</span>') === -1 &&
         afterMdrHtml.indexOf('Đã gồm trong Sophos MDR') !== -1,
    'Selecting Sophos MDR must automatically deselect Sophos Endpoint and mark lower tiers included');
  findByAttr(m1Host, 'data-lic-product', 'sophos-xdr')[0].dispatchEvent({ type: 'click' });
  var afterXdrHtml = m1Host.innerHTML || '';
  assert(findByAttr(m1Host, 'data-lic-product', 'sophos-xdr')[0].getAttribute('aria-pressed') === 'true' &&
         findByAttr(m1Host, 'data-lic-product', 'sophos-mdr')[0].getAttribute('aria-pressed') === 'false' &&
         afterXdrHtml.indexOf('Sophos XDR - User - 12 MOS</span>') !== -1 &&
         afterXdrHtml.indexOf('Sophos MDR - User - 12 MOS</span>') === -1,
    'Selecting Sophos XDR must switch cleanly from Sophos MDR');
  findByAttr(m1Host, 'data-lic-product', 'sophos-endpoint')[0].dispatchEvent({ type: 'click' });

  // Group filter & Switch qty DOM interactions
  var m1SecOpsTab = findByAttr(m1Host, 'data-lic-group-filter', 'secops-addon');
  assert(m1SecOpsTab.length >= 1, 'Missing [data-lic-group-filter="secops-addon"]');
  m1SecOpsTab[0].dispatchEvent({ type: 'click' });
  assert(m1Host.querySelectorAll('[data-lic-card]').length === 4,
    'secops-addon group filter must narrow visible cards to 4');
  var m1AllGroupTab = findByAttr(m1Host, 'data-lic-group-filter', 'all');
  assert(m1AllGroupTab.length >= 1, 'Missing [data-lic-group-filter="all"]');
  m1AllGroupTab[0].dispatchEvent({ type: 'click' });
  assert(m1Host.querySelectorAll('[data-lic-card]').length === 15,
    'all group filter must restore all 15 non-firewall product cards');

  var m1SwitchInputs = m1Host.querySelectorAll('[data-lic-input="switchQty"]');
  assert(m1SwitchInputs.length >= 1, 'Missing [data-lic-input="switchQty"] in M1 DOM');
  m1SwitchInputs[0].value = '4';
  m1SwitchInputs[0].dispatchEvent({ type: 'input' });
  assert((m1Host.innerHTML || '').indexOf('4 Switch') !== -1,
    'Updating switchQty input to 4 must recalculate Switch summary to 4 Switch');

  // Step 1 Multi-Site radio + branch count stepper -> single site restore
  var m1MultiBtns = findByAttr(m1Host, 'data-lic-multisite', 'multi');
  assert(m1MultiBtns.length >= 1, 'Missing [data-lic-multisite="multi"] button in Step 1');
  m1MultiBtns[0].dispatchEvent({ type: 'click' });
  assert(m1Host.querySelectorAll('[data-lic-input="ho-users"]').length === 1 &&
         m1Host.querySelectorAll('[data-lic-input="users"]').length === 0 &&
         m1Host.querySelectorAll('[data-lic-input="branch-count"]').length === 1,
    'Enabling Multi-Site must replace shared Users input with HO Users and show branch-count control');
  var brPlusBtns = findByAttr(m1Host, 'data-lic-branch-count-step', '1');
  assert(brPlusBtns.length >= 1, 'Missing [data-lic-branch-count-step="1"]');
  brPlusBtns[0].dispatchEvent({ type: 'click' });
  assert((m1Host.innerHTML || '').indexOf('Chi nhánh 2') !== -1,
    'Clicking branch-count +1 must add Chi nhánh 2');
  var m1SingleBtns = findByAttr(m1Host, 'data-lic-multisite', 'single');
  assert(m1SingleBtns.length >= 1, 'Missing [data-lic-multisite="single"] button in Step 1');
  m1SingleBtns[0].dispatchEvent({ type: 'click' });
  assert(m1Host.querySelectorAll('[data-lic-input="users"]').length === 1 &&
         m1Host.querySelectorAll('[data-lic-input="ho-users"]').length === 0,
    'Switching back to single site must restore single shared Users input');

  // Switch to BOM sub-view, verify product-line BOM sections (BOM Firewall XGS, Mô tả sản phẩm), desc toggle & Add-ons
  var m1EmailAddonBtns = findByAttr(m1Host, 'data-lic-fw-addon', 'emailProtection');
  assert(m1EmailAddonBtns.length === 1, 'Missing [data-lic-fw-addon="emailProtection"] button in Step 2B');
  m1EmailAddonBtns[0].dispatchEvent({ type: 'click' });
  assert((m1Host.innerHTML || '').indexOf('Email Protection - 12 MOS') !== -1,
    'Clicking Step 2B Email Protection add-on must add Email Protection SKU to live preview');

  var m1BomBtns = findByAttr(m1Host, 'data-lic-subview-btn', 'bom');
  assert(m1BomBtns.length >= 1, 'Missing [data-lic-subview-btn="bom"] button');
  m1BomBtns[0].dispatchEvent({ type: 'click' });
  var m1BomHtml = m1Host.innerHTML || '';
  assert(m1BomHtml.indexOf('BOM Endpoint &amp; SecOps') !== -1 &&
         m1BomHtml.indexOf('BOM Firewall XGS') !== -1 &&
         m1BomHtml.indexOf('Mô tả sản phẩm') !== -1 &&
         m1BomHtml.indexOf('Ghi chú điều kiện triển khai') === -1 &&
         m1BomHtml.indexOf('Phần A') === -1 && m1BomHtml.indexOf('Phần B') === -1 &&
         m1BomHtml.indexOf('sp-lic-bom-table') !== -1,
    'BOM sub-view must render BOM Endpoint & SecOps + BOM Firewall XGS with Mô tả sản phẩm column');

  assert(m1Host.querySelectorAll('[data-lic-bom-desc-mode]').length === 0 &&
         (m1Host.innerHTML || '').indexOf('is-desc-compact') === -1,
    'BOM view must always render full descriptions without Chi tiết | Rút gọn toggle');

  var m1EmailAddonReset = findByAttr(m1Host, 'data-lic-fw-addon', 'emailProtection');
  if (m1EmailAddonReset.length > 0) {
    m1EmailAddonReset[0].dispatchEvent({ type: 'click' });
  }
  m1BomBtns = findByAttr(m1Host, 'data-lic-subview-btn', 'bom');
  m1BomBtns[0].dispatchEvent({ type: 'click' });
  var prevToastLen = m1Toasts.length;
  var fwCopySectionBtns = findByAttr(m1Host, 'data-lic-copy-section', 'firewall');
  assert(fwCopySectionBtns.length >= 1, 'Missing [data-lic-copy-section="firewall"] button');
  fwCopySectionBtns[0].dispatchEvent({ type: 'click' });
  assert(m1Toasts.length > prevToastLen && m1Toasts[m1Toasts.length - 1].msg.indexOf('BOM Firewall') !== -1,
    'Clicking Copy nhóm này on Firewall section must invoke onToast for BOM Firewall');

  prevToastLen = m1Toasts.length;
  var m1BomCopyBtns = findByAttr(m1Host, 'data-lic-action', 'copy-bom-text');
  assert(m1BomCopyBtns.length >= 1, 'Missing [data-lic-action="copy-bom-text"] in BOM view');
  m1BomCopyBtns[0].dispatchEvent({ type: 'click' });
  assert(m1Toasts.length > prevToastLen && m1Toasts[m1Toasts.length - 1].msg.indexOf('BOM') !== -1,
    'Copy BOM Text in BOM view must invoke onToast with BOM confirmation');

  // Switch back to Calc sub-view, click Copy Text in top bar, open SP.Drawer, reset default
  var m1CalcBtns = findByAttr(m1Host, 'data-lic-subview-btn', 'calc');
  assert(m1CalcBtns.length >= 1, 'Missing [data-lic-subview-btn="calc"] button');
  m1CalcBtns[0].dispatchEvent({ type: 'click' });
  prevToastLen = m1Toasts.length;
  var m1DockCopyBtns = findByAttr(m1Host, 'data-lic-action', 'copy-bom-text');
  assert(m1DockCopyBtns.length >= 1, 'Missing [data-lic-action="copy-bom-text"] in Calc top bar');
  m1DockCopyBtns[0].dispatchEvent({ type: 'click' });
  assert(m1Toasts.length > prevToastLen && m1Toasts[m1Toasts.length - 1].msg.indexOf('BOM') !== -1,
    'Copy BOM Text in Calc dock must invoke onToast with BOM confirmation');

  var m1OpenEpBtns = findByAttr(m1Host, 'data-lic-open-product', 'sophos-endpoint');
  assert(m1OpenEpBtns.length >= 1, 'Missing [data-lic-open-product="sophos-endpoint"] in calc sub-view');
  m1OpenEpBtns[0].dispatchEvent({ type: 'click' });
  assert(window.SP.Drawer.isOpen() &&
         ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos Endpoint') !== -1,
    'Clicking [data-lic-open-product="sophos-endpoint"] must open SP.Drawer with Sophos Endpoint');
  window.SP.Drawer.close(true);

  var m1ResetBtns = findByAttr(m1Host, 'data-lic-action', 'reset-default');
  assert(m1ResetBtns.length >= 1, 'Missing [data-lic-action="reset-default"] button');
  m1ResetBtns[0].dispatchEvent({ type: 'click' });
  assert((m1Host.innerHTML || '').indexOf('XGS 2100') !== -1,
    'Reset default must restore XGS 2100 (100U/10S)');

  // DOM 1-click prerequisite fix (Managed Risk + SIEM + AI Defense -> click sophos-mdr clears all 3)
  var prereqSnap = cloneState({
    selectedIds: ['sophos-managed-risk', 'sophos-next-gen-siem', 'sophos-ai-defense']
  });
  licMod.render(m1Host, { licensingState: prereqSnap }, m1Callbacks);
  var mdrFixBtns = findByAttr(m1Host, 'data-lic-add-prereq', 'sophos-mdr');
  assert(mdrFixBtns.length >= 1, 'Missing 1-click prerequisite fix button [data-lic-add-prereq="sophos-mdr"]');
  mdrFixBtns[0].dispatchEvent({ type: 'click' });
  assert(m1Host.querySelectorAll('[data-lic-add-prereq]').length === 0 &&
         (m1Host.innerHTML || '').indexOf('Sophos MDR') !== -1,
    'Clicking [data-lic-add-prereq="sophos-mdr"] must clear all 3 add-on prerequisite warnings');

  // Empty selection DOM state
  licMod.render(m1Host, { licensingState: cloneState({ selectedIds: [], infra: { switchQty: 0, apQty: 0 } }) }, m1Callbacks);
  assert((m1Host.innerHTML || '').indexOf('Chưa có giải pháp nào được chọn.') !== -1,
    'Empty selectedIds DOM must render clean empty-state summary');

  // XSS <script> escaping in branch name (DOM & BOM)
  var xssState = cloneState({
    multiSite: true,
    hoUsers: 100,
    branches: [{ id: 'xss1', name: '<script>alert(1)</script><img onerror=x>', users: 20, ha: 'single' }],
    activeSubView: 'bom'
  });
  licMod.render(m1Host, { licensingState: xssState }, m1Callbacks);
  var xssDomHtml = m1Host.innerHTML || '';
  assert(xssDomHtml.indexOf('<script>') === -1 &&
         xssDomHtml.indexOf('<img ') === -1 &&
         xssDomHtml.indexOf('&lt;script&gt;') !== -1,
    'Branch name XSS payload must be HTML-escaped in Licensing DOM and BOM');

  // Restore clean default 'calc' state in SP.Licensing runtime before unmount()
  licMod.render(m1Host, { licensingState: licMod.getDefaultState() }, {});
  licMod.unmount();
  window.localStorage.removeItem('sp_portfolio_licensing_v1');
  report.counts.licensingProducts = licProdIds.length;
  report.counts.licensingXgsTiers = xgsList.length;
})();

// ---------------------------------------------------------------------------
// Block C (M3): 4-Tab App Shell Integration, Persistence, Toast & isEditableTarget
// ---------------------------------------------------------------------------
(function () {
  var licData = window.SP.LICENSING_DATA;
  var licMod = window.SP.Licensing;
  if (!licData || !licMod || !window.SP.App) return;
  var hdrHtml = (__domById['sp-header'] && __domById['sp-header'].innerHTML) || '';
  if (hdrHtml.indexOf('data-tab="bom"') === -1) return;

  function findByAttr(root, attrName, attrVal) {
    if (attrName === 'data-lic-input' && attrVal) {
      return root.querySelectorAll('[' + attrName + '="' + attrVal + '"]');
    }
    var all = root.querySelectorAll('[' + attrName + ']');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute(attrName) === attrVal) out.push(all[i]);
    }
    return out;
  }

  window.SP.App.setActiveTab('bom');
  var viewEl = __domById['sp-view-container'];
  assert(viewEl.className.indexOf('is-licensing-view') !== -1,
    '#sp-view-container must have .is-licensing-view when bom tab active');
  var licHtml = viewEl.innerHTML || '';
  assert(licHtml.indexOf('Sophos Endpoint') !== -1 && licHtml.indexOf('Sophos Firewall') !== -1,
    'BOM tab default render must display pre-selected Sophos Endpoint and Sophos Firewall');
  assertNoForbidden(licHtml, 'BOM App-Shell Initial DOM');

  // Update Users input -> 250 -> XGS 3100
  var usersInputs = viewEl.querySelectorAll('[data-lic-input="users"]');
  assert(usersInputs.length >= 1, 'Missing [data-lic-input="users"] element');
  usersInputs[0].value = '250';
  usersInputs[0].dispatchEvent({ type: 'input' });
  assert((viewEl.innerHTML || '').indexOf('XGS 3100') !== -1,
    'Updating Users input to 250 must recalculate UI to XGS 3100');

  // T3-07: State persistence across tab switches ('bom' -> 'fusion' -> 'bom')
  window.SP.App.setActiveTab('fusion');
  assert(window.SP.App.getState().activeTab === 'fusion', 'Expected switch to fusion');
  window.SP.App.setActiveTab('bom');
  viewEl = __domById['sp-view-container'];
  assert((viewEl.innerHTML || '').indexOf('XGS 3100') !== -1,
    'Tab switch bom -> fusion -> bom must preserve 250U / XGS 3100 via localStorage');

  // T3-05: Real rendered BOM input must block global shortcut '1'
  var liveUsersInputs = viewEl.querySelectorAll('[data-lic-input="users"]');
  assert(liveUsersInputs.length >= 1, 'Missing live [data-lic-input="users"] after tab restore');
  if (typeof dispatchKey === 'function') {
    dispatchKey('1', { target: liveUsersInputs[0] });
    assert(window.SP.App.getState().activeTab === 'bom',
      'Pressing shortcut 1 inside live BOM Users input must NOT leave bom tab');
  }

  // Switch sub-views: BOM (+ Copy Text toast check) -> Topology (+ Fusion drawer & T3-10 Presentation) -> Calc
  var bomTabBtns = findByAttr(viewEl, 'data-lic-subview-btn', 'bom');
  assert(bomTabBtns.length >= 1, 'Missing [data-lic-subview-btn="bom"] button');
  bomTabBtns[0].dispatchEvent({ type: 'click' });
  var bomDomHtml = viewEl.innerHTML || '';
  assert(bomDomHtml.indexOf('BOM Endpoint &amp; SecOps') !== -1 &&
         bomDomHtml.indexOf('BOM Firewall XGS') !== -1 &&
         bomDomHtml.indexOf('Mô tả sản phẩm') !== -1 &&
         bomDomHtml.indexOf('Phần A') === -1 && bomDomHtml.indexOf('Phần B') === -1 &&
         bomDomHtml.indexOf('sp-lic-bom-table') !== -1,
    'Switching to BOM sub-view must render product-line sections (BOM Endpoint & SecOps, BOM Firewall XGS) with Mô tả sản phẩm');

  var toastRoot = __domById['sp-toast-root'];
  var prevToasts = toastRoot && toastRoot.children ? toastRoot.children.length : 0;
  var bomCopyBtns = findByAttr(viewEl, 'data-lic-action', 'copy-bom-text');
  assert(bomCopyBtns.length >= 1, 'Missing [data-lic-action="copy-bom-text"] in BOM sub-view');
  bomCopyBtns[0].dispatchEvent({ type: 'click' });
  assert(toastRoot && toastRoot.children && toastRoot.children.length > prevToasts,
    'Copy BOM Text in BOM sub-view must append a toast child in #sp-toast-root');

  assert(findByAttr(viewEl, 'data-lic-subview-btn', 'topology').length === 0,
    'Removed topology sub-view button must not be rendered');

  // T3-10: Presentation Mode -> #sp-presentation-bar BOM -> preserve BOM -> Escape exit
  document.getElementById('sp-toggle-fullscreen-btn').dispatchEvent({ type: 'click' });
  assert(document.body.classList.contains('sp-presentation-mode'),
    'T3-10: Entering presentation mode must add sp-presentation-mode');
  var presLicBtn = __domById['sp-presentation-bar'].querySelectorAll('[data-pres-tab]').filter(function (b) {
    return b.getAttribute('data-pres-tab') === 'bom';
  })[0];
  assert(!!presLicBtn, 'T3-10: Missing bom button in #sp-presentation-bar');
  presLicBtn.dispatchEvent({ type: 'click' });
  viewEl = __domById['sp-view-container'];
  assert(window.SP.App.getState().activeTab === 'bom' && (viewEl.innerHTML || '').indexOf('sp-lic-bom-table') !== -1,
    'T3-10: Presentation BOM click must preserve BOM sub-view');
  if (typeof dispatchKey === 'function') {
    dispatchKey('Escape');
    assert(!document.body.classList.contains('sp-presentation-mode') &&
           window.SP.App.getState().activeTab === 'bom',
      'T3-10: Escape must exit presentation mode cleanly while staying on bom');
  }

  var calcTabBtns = findByAttr(viewEl, 'data-lic-subview-btn', 'calc');
  assert(calcTabBtns.length >= 1, 'Missing [data-lic-subview-btn="calc"] button');
  calcTabBtns[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Sophos Firewall XGS') !== -1,
    'Switching back to Calc sub-view must restore Licensing product matrix');

  prevToasts = toastRoot && toastRoot.children ? toastRoot.children.length : 0;
  var dockCopyBtns = findByAttr(viewEl, 'data-lic-action', 'copy-bom-text');
  assert(dockCopyBtns.length >= 1, 'Missing [data-lic-action="copy-bom-text"] in Calc dock');
  dockCopyBtns[0].dispatchEvent({ type: 'click' });
  assert(toastRoot && toastRoot.children && toastRoot.children.length > prevToasts,
    'Copy BOM Text in Calc dock must append a toast child in #sp-toast-root');

  // Open SP.Drawer from Licensing product detail button (no silent if-skip!)
  var infoBtns = findByAttr(viewEl, 'data-lic-open-product', 'sophos-endpoint');
  assert(infoBtns.length >= 1, 'Missing [data-lic-open-product="sophos-endpoint"] button in calc sub-view');
  infoBtns[0].dispatchEvent({ type: 'click' });
  assert(window.SP.Drawer.isOpen() &&
         ((__domById['sp-drawer-root'] && __domById['sp-drawer-root'].innerHTML) || '').indexOf('Sophos Endpoint') !== -1,
    'Clicking Licensing product info must open SP.Drawer with Sophos Endpoint');

  // T2-F6-04: Escape priority on Tab 'bom' (Drawer first, then Fullscreen)
  var fsBtn = document.getElementById('sp-toggle-fullscreen-btn');
  assert(!!fsBtn, 'Missing #sp-toggle-fullscreen-btn');
  fsBtn.dispatchEvent({ type: 'click' });
  assert(document.body.classList.contains('sp-presentation-mode') && window.SP.Drawer.isOpen(),
    'Expected sp-presentation-mode and open SP.Drawer on bom tab');
  if (typeof dispatchKey === 'function') {
    dispatchKey('Escape');
    assert(!window.SP.Drawer.isOpen() && document.body.classList.contains('sp-presentation-mode'),
      'First Escape on bom must close SP.Drawer while staying in sp-presentation-mode');
    dispatchKey('Escape');
    assert(!document.body.classList.contains('sp-presentation-mode') &&
           window.SP.App.getState().activeTab === 'bom',
      'Second Escape on bom must exit sp-presentation-mode while keeping activeTab === bom');
  } else {
    window.SP.Drawer.close(true);
    fsBtn.dispatchEvent({ type: 'click' });
  }

  // Restore clean default Licensing state & assert restoration + restore activeTab = 'wheel'
  var resetBtns = findByAttr(viewEl, 'data-lic-action', 'reset-default');
  assert(resetBtns.length >= 1, 'Missing [data-lic-action="reset-default"] button');
  resetBtns[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('XGS 2100') !== -1,
    'Reset default must restore XGS 2100 (100U/10S) in DOM');
  window.localStorage.removeItem('sp_portfolio_licensing_v1');

  window.SP.App.setActiveTab('wheel');
  assert(window.SP.App.getState().activeTab === 'wheel',
    'Must restore activeTab to wheel after Licensing DOM suite');
})();

// ---------------------------------------------------------------------------
// Block D (Tier 4): Real-World Vietnam Sales / Pre-Sales Workload Scenarios (T4-01..T4-06)
// ---------------------------------------------------------------------------
(function () {
  var licMod = window.SP.Licensing;
  if (!licMod) return;

  function cloneState(overrides) {
    var base = licMod.getDefaultState();
    for (var k in overrides) {
      if (Object.prototype.hasOwnProperty.call(overrides, k)) base[k] = overrides[k];
    }
    return base;
  }

  // T4-01: SMB Single-Site (45U / 4S)
  var t401Calc = licMod.calculate(cloneState({
    users: 45, servers: 4, term: '1y', multiSite: false, hoHa: 'single',
    fwPackage: 'xstream', fwLoadProfile: 'standard',
    selectedIds: ['sophos-endpoint', 'sophos-firewall', 'sophos-email'],
    subOptions: { emailTier: 'email' }
  }));
  var t401Bom = licMod.buildBom(t401Calc);
  assert(t401Calc.totalUsers === 45 && t401Calc.endpoint100Eligible === undefined &&
         t401Calc.firewall.totalHw === 1 && t401Calc.firewall.totalLic === 1 && t401Calc.firewall.totalEnhancedPlus === 0 &&
         t401Calc.firewall.ho.model === 'XGS 138' && t401Calc.missingPrereqs.length === 0 &&
         t401Bom.sections.length === 3 &&
         t401Bom.sections[0].id === 'firewall' &&
         t401Bom.sections[1].id === 'endpoint' &&
         t401Bom.sectionsById.endpoint.rows[0].quoteLine === '45 x Sophos Endpoint - User - 12 MOS',
    'T4-01 SMB Single-Site (45U/4S -> XGS 138) failed');

  // T4-02: Mid-Market 3-Site (HO 120U ha-ap Xstream + CN Hà Nội 65U + CN Đà Nẵng 65U, 12S, 2y)
  var t402Calc = licMod.calculate(cloneState({
    multiSite: true, hoUsers: 120, hoHa: 'ha-ap', servers: 12, term: '2y',
    fwPackage: 'xstream',
    branches: [
      { id: 't4-hn', name: 'CN Hà Nội', users: 65, ha: 'single' },
      { id: 't4-dn', name: 'CN Đà Nẵng', users: 65, ha: 'single' }
    ],
    selectedIds: ['sophos-xdr', 'sophos-firewall', 'sophos-switch', 'sophos-wireless'],
    infra: { switchQty: 4, apQty: 8 }
  }));
  var t402Bom = licMod.buildBom(t402Calc);
  assert(t402Calc.totalUsers === 250 && t402Calc.firewall.totalHw === 4 &&
         t402Calc.firewall.totalLic === 3 && t402Calc.firewall.totalEnhancedPlus === 1 &&
         t402Calc.termLabel === '2 năm' && t402Calc.mosLabel === '24 MOS' &&
         t402Bom.sectionsById.infra.rows.some(function (r) { return r.productId === 'sophos-switch' && r.qty === 4; }) &&
         t402Bom.sectionsById.infra.rows.some(function (r) { return r.productId === 'sophos-wireless' && r.qty === 8; }) &&
         t402Bom.sectionsById.firewall.rows.some(function (r) { return r.quoteLine === '1 x XGS 2100 Enhanced to Enhanced Plus Support Upgrade - 24 MOS'; }),
    'T4-02 Mid-Market 3-Site (250U/12S -> XGS 2100) failed');

  // T4-03: Enterprise 9-Site (HO 600U ha-aa + 8 branches = 1500U, 80S, 3y, heavy-tls, xstream-plus, MDR Plus, SIEM 7y)
  var t403Sizes = [150, 150, 120, 120, 100, 100, 80, 80];
  var t403Branches = [];
  for (var ebi = 0; ebi < t403Sizes.length; ebi++) {
    t403Branches.push({
      id: 't4-ent-' + (ebi + 1),
      name: 'Chi nhánh ' + (ebi + 1),
      users: t403Sizes[ebi],
      ha: ebi === 0 ? 'ha-ap' : 'single'
    });
  }
  var t403Calc = licMod.calculate(cloneState({
    multiSite: true, hoUsers: 600, hoHa: 'ha-aa', servers: 80, term: '3y',
    fwLoadProfile: 'heavy-tls', fwPackage: 'xstream-plus',
    branches: t403Branches,
    selectedIds: ['sophos-mdr', 'sophos-managed-risk', 'sophos-next-gen-siem', 'sophos-ndr', 'sophos-firewall', 'sophos-switch', 'sophos-wireless'],
    subOptions: { mdrTier: 'mdr-plus', siemRetention: '7y' },
    infra: { switchQty: 20, apQty: 50 }
  }));
  var t403Bom = licMod.buildBom(t403Calc);
  var t403Text = licMod.formatBomText(t403Bom, t403Calc);
  assert(t403Calc.totalUsers === 1500 && t403Calc.firewall.totalHw === 11 &&
         t403Calc.firewall.totalLic === 10 && t403Calc.firewall.totalEnhancedPlus === 0 &&
         t403Calc.missingPrereqs.length === 0 &&
         t403Text.indexOf('MDR Plus') !== -1 && t403Text.indexOf('7 năm') !== -1 && t403Text.indexOf('SPAN/TAP') !== -1 &&
         t403Text.indexOf('Enhanced to Enhanced Plus Support Upgrade') === -1,
    'T4-03 Enterprise 9-Site (1500U/80S xstream-plus) failed');

  // T4-04: SecOps Add-on Upgrade & 1-Click Fix (200U / 20S)
  var t404Host = document.createElement('div');
  var t404State = cloneState({
    users: 200, servers: 20,
    selectedIds: ['sophos-firewall', 'sophos-managed-risk', 'sophos-next-gen-siem', 'sophos-ai-defense']
  });
  assert(licMod.calculate(t404State).missingPrereqs.length === 3,
    'T4-04 initial state must report 3 missing prerequisites');
  licMod.render(t404Host, { licensingState: t404State }, {});
  var t404FixBtns = t404Host.querySelectorAll('[data-lic-add-prereq]').filter(function (b) {
    return b.getAttribute('data-lic-add-prereq') === 'sophos-mdr';
  });
  assert(t404FixBtns.length >= 1, 'T4-04 missing [data-lic-add-prereq="sophos-mdr"] button');
  t404FixBtns[0].dispatchEvent({ type: 'click' });
  assert(t404Host.querySelectorAll('[data-lic-add-prereq]').length === 0 &&
         (t404Host.innerHTML || '').indexOf('Sophos MDR') !== -1,
    'T4-04 1-click Sophos MDR fix must resolve all 3 prerequisites');
  licMod.render(t404Host, { licensingState: licMod.getDefaultState() }, {});
  licMod.unmount();

  // T4-05: Zero-Trust Workspace & Remote Work (180U / 0S, 36 MOS, No Firewall/HW)
  var t405Calc = licMod.calculate(cloneState({
    users: 180, servers: 0, term: '3y', multiSite: false,
    selectedIds: ['sophos-workspace-protection', 'sophos-itdr', 'sophos-mobile', 'sophos-ciso-advantage'],
    subOptions: { mobileTier: 'full' },
    infra: { switchQty: 0, apQty: 0 }
  }));
  var t405Bom = licMod.buildBom(t405Calc);
  assert(t405Calc.termLabel === '3 năm' && t405Calc.mosLabel === '36 MOS' &&
         t405Calc.firewall.enabled === false &&
         t405Calc.firewall.totalHw === 0 && t405Calc.firewall.totalLic === 0 &&
         t405Calc.missingPrereqs.length === 0 &&
         t405Bom.sections.length === 1 && t405Bom.sections[0].id === 'workspace' &&
         t405Bom.sections[0].rows.length === 4,
    'T4-05 Zero-Trust Workspace (180U/0S 36 MOS no-FW) failed');

  // T4-06: High-Throughput Edge Clamp & Adversarial CSV
  var t406Calc = licMod.calculate(cloneState({
    multiSite: true, hoUsers: 6000, hoHa: 'ha-aa', servers: 120, fwLoadProfile: 'heavy-tls',
    branches: [{ id: 't4-clamp-cn1', name: '=SUM(1,2), "CN Thủ Đức"', users: 500, ha: 'single' }],
    selectedIds: ['sophos-endpoint', 'sophos-firewall']
  }));
  var t406Bom = licMod.buildBom(t406Calc);
  var t406Csv = licMod.formatBomCsv(t406Bom, t406Calc);
  assert(t406Calc.totalUsers === 6500 &&
         t406Calc.firewall.ho.tierIndex === 16 &&
         String(t406Calc.firewall.ho.model || '').indexOf('6500') !== -1 &&
         t406Calc.firewall.totalHw === 3 && t406Calc.firewall.totalLic === 3 &&
         t406Csv.charCodeAt(0) === 0xFEFF && t406Csv.indexOf('""CN Thủ Đức""') !== -1,
    'T4-06 High-Scale (6000U HO -> XGS 6500) & Adversarial CSV failed');
  assertNoForbidden(t406Csv, 'T4-06 CSV');

  window.localStorage.removeItem('sp_portfolio_licensing_v1');
  if (window.SP.App) {
    window.SP.App.setActiveTab('wheel');
  }
})();

// ---------------------------------------------------------------------------
// Block E (Tier 5): Adversarial Hardening Regressions & Full Licensing DOM Matrix
// ---------------------------------------------------------------------------
(function () {
  var licData = window.SP.LICENSING_DATA;
  var licMod = window.SP.Licensing;
  if (!licData || !licMod || !window.SP.App) return;

  function cloneState(overrides) {
    var base = licMod.getDefaultState();
    for (var k in overrides) {
      if (Object.prototype.hasOwnProperty.call(overrides, k)) base[k] = overrides[k];
    }
    return base;
  }

  function findByAttr(root, attrName, attrVal) {
    var all = root.querySelectorAll('[' + attrName + ']');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute(attrName) === attrVal) out.push(all[i]);
    }
    return out;
  }

  // E1. Scientific notation & invalid type sanitization in clampInt()
  var sciCalc = licMod.calculate(cloneState({ users: '1e5', servers: '2e2' }));
  assert(sciCalc.totalUsers === 100000 && sciCalc.servers === 200 &&
         sciCalc.firewall.ho.model === 'XGS 8500',
    'Tier 5 clampInt: calculate({ users: "1e5", servers: "2e2" }) must resolve 100000U / 200S / XGS 8500');
  var sciFracCalc = licMod.calculate(cloneState({ users: '2.5e3', servers: '1e-5' }));
  assert(sciFracCalc.totalUsers === 2500 && sciFracCalc.servers === 0,
    'Tier 5 clampInt: calculate({ users: "2.5e3", servers: "1e-5" }) must resolve 2500U / 0S');
  var badTypeCalc = licMod.calculate(cloneState({ users: null, servers: undefined }));
  assert(badTypeCalc.totalUsers === 100 && badTypeCalc.servers === 10,
    'Tier 5 clampInt: null/undefined must fall back cleanly to defaults');
  var boolWsCalc = licMod.calculate(cloneState({ users: true, servers: '   ' }));
  assert(boolWsCalc.totalUsers === 100 && boolWsCalc.servers === 10,
    'Tier 5 clampInt: boolean/whitespace must fall back cleanly to defaults');

  // E4. Full Licensing DOM Interaction Coverage
  var origCreateEl = document.createElement;
  var origPrint = window.print;
  window.localStorage.removeItem('sp_portfolio_licensing_v1');
  window.SP.App.setActiveTab('bom');
  var viewEl = __domById['sp-view-container'];

  // DOM users='1e5' -> 100.000 & XGS 8500
  var usersIn = viewEl.querySelectorAll('[data-lic-input="users"]')[0];
  assert(!!usersIn, 'Tier 5: missing [data-lic-input="users"]');
  usersIn.value = '1e5';
  usersIn.dispatchEvent({ type: 'input' });
  assert((viewEl.innerHTML || '').indexOf('100.000') !== -1 &&
         (viewEl.innerHTML || '').indexOf('XGS 8500') !== -1,
    'Tier 5: DOM [data-lic-input="users"]="1e5" must render 100.000 and XGS 8500');

  // Presets: smb -> midmarket -> enterprise
  findByAttr(viewEl, 'data-lic-preset', 'smb')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('XGS 138') !== -1, 'Tier 5: preset smb (35U Xstream) must size XGS 138');

  // Preset .is-active sync in updateDynamicSlotsInPlace() on manual input
  var origGetComputedStyle = window.getComputedStyle;
  try {
    window.getComputedStyle = function () { return {}; };
    var usersAfterPreset = viewEl.querySelectorAll('[data-lic-input="users"]')[0];
    usersAfterPreset.value = '250';
    usersAfterPreset.dispatchEvent({ type: 'input' });
    var smbBtnAfterEdit = findByAttr(viewEl, 'data-lic-preset', 'smb')[0];
    assert(smbBtnAfterEdit && !smbBtnAfterEdit.classList.contains('is-active'),
      'Tier 5: manual Users change in real-browser path must clear .is-active on stale preset button');
  } finally {
    if (origGetComputedStyle === undefined) {
      delete window.getComputedStyle;
    } else {
      window.getComputedStyle = origGetComputedStyle;
    }
  }

  findByAttr(viewEl, 'data-lic-preset', 'midmarket')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Chi nhánh 1') !== -1 && (viewEl.innerHTML || '').indexOf('150') !== -1,
    'Tier 5: preset midmarket must activate Multi-Site 150 Users');
  findByAttr(viewEl, 'data-lic-preset', 'enterprise')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('500') !== -1 && (viewEl.innerHTML || '').indexOf('Chi nhánh 4') !== -1,
    'Tier 5: preset enterprise must activate Multi-Site 500 Users + 4 CN');

  // Terms, FW package, Manual XGS Model Select, HO HA
  findByAttr(viewEl, 'data-lic-preset', 'smb')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-term', '3y')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('3 năm') !== -1, 'Tier 5: clicking term=3y failed');
  findByAttr(viewEl, 'data-lic-fw-pkg', 'xstream-plus')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Xstream Protection Plus') !== -1, 'Tier 5: fw-pkg=xstream-plus failed');
  var t5HoSel = findByAttr(viewEl, 'data-lic-ho-model', 'ho')[0];
  assert(!!t5HoSel, 'Tier 5: missing [data-lic-ho-model="ho"] select');
  t5HoSel.value = 'XGS 3100';
  t5HoSel.dispatchEvent({ type: 'change' });
  assert((viewEl.innerHTML || '').indexOf('1 x XGS 3100 Security Appliance') !== -1, 'Tier 5: manual XGS model select failed');
  findByAttr(viewEl, 'data-lic-ho-ha', 'ha-aa')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('2 thiết bị · 2 License') !== -1, 'Tier 5: ho-ha=ha-aa must render 2 thiết bị · 2 License');
  findByAttr(viewEl, 'data-lic-ho-ha', 'single')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-reset-ho-model', 'ho')[0].dispatchEvent({ type: 'click' });

  // Multi-Site CRUD: toggle multisite, add-branch, ho-users, branch-users, branch-name, branch-ha, apply-even-users, remove-branch
  findByAttr(viewEl, 'data-lic-multisite', 'multi')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Chi nhánh 1') !== -1, 'Tier 5: toggling multisite ON must add Chi nhánh 1');
  findByAttr(viewEl, 'data-lic-action', 'add-branch')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Chi nhánh 2') !== -1, 'Tier 5: add-branch must add Chi nhánh 2');

  var hoUsersIn = viewEl.querySelectorAll('[data-lic-input="ho-users"]')[0];
  hoUsersIn.value = '120';
  hoUsersIn.dispatchEvent({ type: 'input' });
  var br0UsersIn = findByAttr(viewEl, 'data-lic-branch-users', '0')[0];
  br0UsersIn.value = '80';
  br0UsersIn.dispatchEvent({ type: 'input' });
  var br0NameIn = findByAttr(viewEl, 'data-lic-branch-name', '0')[0];
  br0NameIn.value = 'CN Cần Thơ';
  br0NameIn.dispatchEvent({ type: 'input' });
  findByAttr(viewEl, 'data-lic-branch-ha', '0:ha-ap')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('CN Cần Thơ') !== -1 &&
         (viewEl.innerHTML || '').indexOf('225') !== -1,
    'Tier 5: Multi-Site HO 120 + CN Cần Thơ 80 + CN2 25 must total 225 Users');

  findByAttr(viewEl, 'data-lic-action', 'apply-even-users')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('225') !== -1,
    'Tier 5: apply-even-users must preserve total 225 Users across 3 sites');
  findByAttr(viewEl, 'data-lic-remove-branch', '1')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Chi nhánh 2') === -1,
    'Tier 5: remove-branch=1 must remove Chi nhánh 2');

  // Servers input, product toggles, sub-option pills, Switch/AP stepper & input
  var srvIn = viewEl.querySelectorAll('[data-lic-input="servers"]')[0];
  srvIn.value = '2e2';
  srvIn.dispatchEvent({ type: 'input' });
  assert((viewEl.innerHTML || '').indexOf('200') !== -1, 'Tier 5: servers="2e2" must render 200 Servers');

  findByAttr(viewEl, 'data-lic-product', 'sophos-mdr')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-opt-mdr', 'mdr-plus')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-product', 'sophos-email')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-opt-email', 'email-plus')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-product', 'sophos-mobile')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-opt-mobile', 'mtd')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-product', 'sophos-next-gen-siem')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-siem-pill', '7y')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-opt-ndr-sensor', 'ndr-5500-fiber')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-lic-opt-ndr-idsips', 'toggle')[0].dispatchEvent({ type: 'click' });
  assert((viewEl.innerHTML || '').indexOf('Sophos NDR 5500 Appliance (Fiber)') !== -1 &&
         (viewEl.innerHTML || '').indexOf('Sophos NDR 5500 IDS/IPS') !== -1,
    'Tier 5: DOM NDR 5500 Fiber + IDS/IPS selection must emit hardware, support, and IDS/IPS SKUs');
  findByAttr(viewEl, 'data-lic-qty-step', 'switchQty:1')[0].dispatchEvent({ type: 'click' });
  var apIn = viewEl.querySelectorAll('[data-lic-input="apQty"]')[0];
  apIn.value = '12';
  apIn.dispatchEvent({ type: 'input' });

  var savedMultiJson = window.localStorage.getItem('sp_portfolio_licensing_v1');
  assert(!!savedMultiJson && savedMultiJson.indexOf('CN Cần Thơ') !== -1 &&
         savedMultiJson.indexOf('mdr-plus') !== -1 && savedMultiJson.indexOf('7y') !== -1,
    'Tier 5: localStorage must persist Multi-Site branch & sub-option selections');

  // DOM Export BOM CSV & Print BOM
  var origBlob = typeof Blob !== 'undefined' ? Blob : undefined;
  var origURL = typeof URL !== 'undefined' ? URL : undefined;
  var domDownloads = [];
  var domPrintCalls = 0;
  try {
    Blob = function (parts, opts) { this.parts = parts; this.type = opts && opts.type ? opts.type : ''; };
    URL = {
      createObjectURL: function () { return 'blob:dom-export-url'; },
      revokeObjectURL: function () {}
    };
    window.print = function () { domPrintCalls++; };
    document.createElement = function (tag) {
      var t = String(tag || '').toLowerCase();
      if (t === 'a') {
        var anchor = origCreateEl('a');
        anchor.click = function () {
          domDownloads.push({
            href: anchor.href || anchor.getAttribute('href'),
            download: anchor.download || anchor.getAttribute('download')
          });
        };
        return anchor;
      }
      return origCreateEl(tag);
    };

    findByAttr(viewEl, 'data-lic-subview-btn', 'bom')[0].dispatchEvent({ type: 'click' });
    findByAttr(viewEl, 'data-lic-action', 'export-bom-csv')[0].dispatchEvent({ type: 'click' });
    findByAttr(viewEl, 'data-lic-action', 'print-bom')[0].dispatchEvent({ type: 'click' });

    assert(domPrintCalls === 1 &&
           domDownloads.some(function (d) { return /\.csv$/i.test(d.download || ''); }),
      'Tier 5: DOM export-bom-csv and print-bom must execute cleanly');
  } finally {
    if (origBlob === undefined) { try { delete globalThis.Blob; } catch (e) { Blob = undefined; } } else { Blob = origBlob; }
    if (origURL === undefined) { try { delete globalThis.URL; } catch (e) { URL = undefined; } } else { URL = origURL; }
    document.createElement = origCreateEl;
    if (origPrint === undefined) { delete window.print; } else { window.print = origPrint; }
  }

  // #tab=bom hashchange routing & persistence verification
  window.SP.App.setActiveTab('wheel');
  window.location.hash = '#tab=bom';
  (__winListeners['hashchange'] || []).forEach(function (fn) { fn({ type: 'hashchange' }); });
  assert(window.SP.App.getState().activeTab === 'bom' &&
         (__domById['sp-view-container'].innerHTML || '').indexOf('BOM Firewall XGS') !== -1 &&
         (__domById['sp-view-container'].innerHTML || '').indexOf('CN Cần Thơ') !== -1,
    'Tier 5: hashchange #tab=bom must switch to bom tab and render restored state');

  // Cleanup all test state
  window.localStorage.removeItem('sp_portfolio_licensing_v1');
  window.location.hash = '';
  if (window.SP.Drawer && window.SP.Drawer.isOpen()) {
    window.SP.Drawer.close(true);
  }
  if (__domById['sp-toast-root']) {
    __domById['sp-toast-root'].innerHTML = '';
    __domById['sp-toast-root'].children = [];
  }
  window.SP.App.setActiveTab('wheel');
})();

// Tab 5: EPP vs EDR vs XDR vs MDR vs MDR Plus Feature Comparison Matrix checks
(function () {
  function findByAttr(root, attrName, attrVal) {
    var all = root.querySelectorAll('[' + attrName + ']');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].getAttribute(attrName) === attrVal) out.push(all[i]);
    }
    return out;
  }
  var epcData = window.SP.EPP_COMPARE_DATA;
  assert(!!epcData && Array.isArray(epcData.tiers) && epcData.tiers.length === 5,
    'EPP_COMPARE_DATA must expose 5 tiers');
  assert(Array.isArray(epcData.groups) && epcData.groups.length === 8,
    'EPP_COMPARE_DATA must expose 8 feature groups');
  assert(Array.isArray(epcData.features) && epcData.features.length === 74,
    'EPP_COMPARE_DATA must expose exact 74 features');
  report.counts.eppCompareFeatures = epcData.features.length;

  for (var fi = 0; fi < epcData.features.length; fi++) {
    assert(epcData.features[fi].stt === fi + 1,
      'EPP_COMPARE_DATA STT mismatch at index ' + fi + ': got ' + epcData.features[fi].stt);
    assert(!epcData.features[fi].star,
      'EPP_COMPARE_DATA features must not carry removed star highlight flag at STT ' + epcData.features[fi].stt);
  }

  window.SP.App.setActiveTab('epp-compare');
  var viewEl = __domById['sp-view-container'];
  assert(window.SP.App.getState().activeTab === 'epp-compare' &&
         viewEl.className.indexOf('is-epp-compare-view') !== -1,
    'App.setActiveTab(epp-compare) must activate Tab 5 with .is-epp-compare-view');
  var initialHtml = viewEl.innerHTML || '';
  assert(initialHtml.indexOf('74 tính năng · 8 nhóm năng lực') !== -1 &&
         (initialHtml.match(/class="sp-epc-group-row"/g) || []).length === 8 &&
         (initialHtml.match(/data-epc-stt="/g) || []).length === 74 &&
         initialHtml.indexOf('$1M Breach Protection Warranty') !== -1,
    'Tab 5 initial render must show all 74 features across 8 groups');
  assert(initialHtml.indexOf('sp-epc-controls') === -1 &&
         initialHtml.indexOf('data-epc-search') === -1 &&
         initialHtml.indexOf('data-epc-mode') === -1 &&
         initialHtml.indexOf('data-epc-platform') === -1 &&
         initialHtml.indexOf('data-epc-group=') === -1 &&
         initialHtml.indexOf('data-epc-lang') === -1 &&
         initialHtml.indexOf('data-epc-reset') === -1 &&
         initialHtml.indexOf('data-epc-mode="mdr-star"') === -1 &&
         initialHtml.indexOf('is-star-row') === -1 &&
         initialHtml.indexOf('is-mdr-plus-head') === -1 &&
         initialHtml.indexOf('is-mdr-plus-col') === -1 &&
         initialHtml.indexOf('★') === -1,
    'Tab 5 must NOT render removed filter toolbar, search, lang toggle, star highlights, or MDR Plus special accent');
  assertNoForbidden(initialHtml, 'Tab 5 epp-compare');

  // Clicking tier card opens SP.Drawer
  findByAttr(viewEl, 'data-epc-open-product', 'sophos-xdr')[0].dispatchEvent({ type: 'click' });
  assert(window.SP.Drawer.isOpen(), 'Clicking Tab 5 tier card must open SP.Drawer');
  window.SP.Drawer.close(true);

  // Unit & Math checks for calculateSocVsMdr (50..5000 users, SIEM bloat, 100% SOC sum, neutral % output)
  assert(typeof epcData.calculateSocVsMdr === 'function',
    'EPP_COMPARE_DATA.calculateSocVsMdr must be a function');
  var calc100 = epcData.calculateSocVsMdr({ users: 100, logProfile: 'standard', horizon: '3y' });
  var calc300 = epcData.calculateSocVsMdr({ users: 300, logProfile: 'standard', horizon: '3y' });
  var calc1000 = epcData.calculateSocVsMdr({ users: 1000, logProfile: 'standard', horizon: '3y' });
  var calc5000 = epcData.calculateSocVsMdr({ users: 5000, logProfile: 'standard', horizon: '3y' });
  var calc3000Heavy = epcData.calculateSocVsMdr({ users: 3000, logProfile: 'heavy', horizon: '1y' });
  var calcNeg = epcData.calculateSocVsMdr({ users: -10 });
  var calcLow = epcData.calculateSocVsMdr({ users: 12 });
  var calcHigh = epcData.calculateSocVsMdr({ users: 999999 });
  assert(calcNeg.users === 300 && calcLow.users === 50 && calcHigh.users === 5000,
    'calculateSocVsMdr must safely clamp/fallback user counts');
  [calc100, calc300, calc1000, calc5000, calc3000Heavy].forEach(function (c) {
    var sumSoc = c.socBreakdownPct.staffingPct + c.socBreakdownPct.siemInfraPct +
                 c.socBreakdownPct.deployTuningPct + c.socBreakdownPct.turnoverHiddenPct;
    assert(sumSoc === 100, 'SOC breakdown percentages must sum to 100 at ' + c.users + 'U, got ' + sumSoc);
    assert(c.mdrTotalPct < 100 && c.savingsMidPct > 0 && c.savingsRangePct[0] < c.savingsRangePct[1],
      'MDR total % must remain below 100 with valid savings range at ' + c.users + 'U');
  });
  assert(calc100.estimatedDailyGb < calc1000.estimatedDailyGb &&
         calc1000.estimatedDailyGb < calc5000.estimatedDailyGb &&
         calc100.estimatedPeakEps < calc1000.estimatedPeakEps &&
         calc1000.estimatedPeakEps < calc5000.estimatedPeakEps &&
         calc100.socBreakdownPct.siemInfraPct < calc1000.socBreakdownPct.siemInfraPct &&
         calc1000.socBreakdownPct.siemInfraPct < calc5000.socBreakdownPct.siemInfraPct,
    'SIEM GB/day, peak EPS, and SIEM % share must increase strictly as users scale 100 -> 1000 -> 5000');
  var calc3000Std = epcData.calculateSocVsMdr({ users: 3000, logProfile: 'standard', horizon: '1y' });
  assert(calc3000Heavy.estimatedDailyGb > calc3000Std.estimatedDailyGb &&
         calc3000Heavy.socBreakdownPct.siemInfraPct > calc3000Std.socBreakdownPct.siemInfraPct,
    'Heavy logProfile must produce higher daily GB and SIEM % share than standard');

  // Sub-view 2: Split-Column MDR vs In-House SOC interactive UI checks
  findByAttr(viewEl, 'data-epc-subview', 'mdr-vs-soc')[0].dispatchEvent({ type: 'click' });
  assert(window.SP.EppCompare.getState().subView === 'mdr-vs-soc',
    'Clicking [data-epc-subview="mdr-vs-soc"] must activate mdr-vs-soc subview');
  var socHtml = viewEl.innerHTML || '';
  assert(Array.isArray(calc100.comparisonPairs) && calc100.comparisonPairs.length === 4,
    'calculateSocVsMdr must return 4 structured comparisonPairs');
  assert(socHtml.indexOf('sp-epc-split-head-grid') !== -1 &&
         socHtml.indexOf('sp-epc-stacked-bar') !== -1 &&
         (socHtml.match(/class="sp-epc-pair-block"/g) || []).length === 4 &&
         socHtml.indexOf('Góc nhìn Quản trị') !== -1 &&
         socHtml.indexOf('Góc nhìn Kỹ thuật') !== -1 &&
         socHtml.indexOf('<svg class="sp-epc-curve-svg"') === -1 &&
         socHtml.indexOf('★') === -1 &&
         !/[$]|USD|VNĐ/i.test(socHtml) &&
         !/\b(?:nuôi|sếp|phình to)\b/i.test(socHtml) &&
         socHtml.indexOf('triệu') === -1,
    'Tab 5 mdr-vs-soc subview must render 2-column split header, 4 pair blocks (executive + technical), ZERO curve SVG, ZERO currency symbols, and polite executive wording');
  assertNoForbidden(socHtml, 'Tab 5 mdr-vs-soc');

  // Switch preset to 3000 Users + heavy log profile
  findByAttr(viewEl, 'data-epc-soc-preset', '3000')[0].dispatchEvent({ type: 'click' });
  findByAttr(viewEl, 'data-epc-soc-log', 'heavy')[0].dispatchEvent({ type: 'click' });
  var soc3kHtml = viewEl.innerHTML || '';
  assert(window.SP.EppCompare.getState().socUsers === 3000 &&
         window.SP.EppCompare.getState().socLogProfile === 'heavy' &&
         soc3kHtml.indexOf('3.000 Users') !== -1 &&
         soc3kHtml.indexOf('TB/ngày') !== -1,
    'Tab 5 mdr-vs-soc 3000U + heavy profile must update UI and switch log metric to TB/ngày');

  // Manual user count input
  var socNumIn = viewEl.querySelectorAll('[data-epc-soc-input]')[0];
  socNumIn.value = '1500';
  socNumIn.dispatchEvent({ type: 'input' });
  assert(window.SP.EppCompare.getState().socUsers === 1500 &&
         (viewEl.innerHTML || '').indexOf('1.500 Users') !== -1,
    'Tab 5 mdr-vs-soc manual user input must update socUsers to 1500');

  // Open Sophos MDR product drawer from SOC view & return to matrix view
  findByAttr(viewEl, 'data-epc-open-product', 'sophos-mdr')[0].dispatchEvent({ type: 'click' });
  assert(window.SP.Drawer.isOpen(), 'Clicking Sophos MDR button in mdr-vs-soc view must open SP.Drawer');
  window.SP.Drawer.close(true);
  findByAttr(viewEl, 'data-epc-subview', 'matrix')[0].dispatchEvent({ type: 'click' });
  assert(window.SP.EppCompare.getState().subView === 'matrix' &&
         ((viewEl.innerHTML || '').match(/data-epc-stt="/g) || []).length === 74,
    'Switching back to matrix subview must restore all 74 comparison rows');

  // Hashchange #tab=epp-compare routing
  window.SP.App.setActiveTab('wheel');
  window.location.hash = '#tab=epp-compare';
  (__winListeners['hashchange'] || []).forEach(function (fn) { fn({ type: 'hashchange' }); });
  assert(window.SP.App.getState().activeTab === 'epp-compare' &&
         (__domById['sp-view-container'].className || '').indexOf('is-epp-compare-view') !== -1,
    'hashchange #tab=epp-compare must switch to Tab 5 epp-compare');
  window.location.hash = '';
  window.SP.App.setActiveTab('wheel');
})();

// Keyboard Shortcuts Verification (1 / 2 / 3 / 4 / 5 / M / ArrowRight / ArrowLeft / Escape + Guards + Presentation Bar)
function dispatchKey(key, extra) {
  var list = (__listeners['keydown'] || []).slice();
  extra = extra || {};
  var ev = {
    key: key,
    metaKey: !!extra.metaKey,
    ctrlKey: !!extra.ctrlKey,
    altKey: !!extra.altKey,
    target: extra.target || document.body,
    preventDefault: function () {},
    stopImmediatePropagation: function () {}
  };
  for (var li = 0; li < list.length; li++) {
    list[li](ev);
  }
}

dispatchKey('1');
assert(window.SP.App.getState().activeTab === 'wheel', 'Shortcut 1 must switch to wheel (Fusion)');
dispatchKey('2');
assert(window.SP.App.getState().activeTab === 'fusion', 'Shortcut 2 must switch to fusion (Hệ sinh thái)');
dispatchKey('3');
assert(window.SP.App.getState().activeTab === 'licensing', 'Shortcut 3 must switch to licensing');
dispatchKey('4');
assert(window.SP.App.getState().activeTab === 'epp-compare', 'Shortcut 4 must switch to epp-compare');
dispatchKey('5');
assert(window.SP.App.getState().activeTab === 'network3d', 'Shortcut 5 must switch to network3d');
dispatchKey('6');
assert(window.SP.App.getState().activeTab === 'bom', 'Shortcut 6 must switch to bom');
dispatchKey('7');
assert(window.SP.App.getState().activeTab === 'bom', 'Shortcut 7 must be ignored in 6-tab layout');

// Editable target and modifier keys must be ignored by global shortcuts (including Tab 6 BOM inputs)
dispatchKey('6');
assert(window.SP.App.getState().activeTab === 'bom', 'Expected bom tab before editable target guard check');
dispatchKey('1', { target: { tagName: 'INPUT' } });
dispatchKey('2', { target: { tagName: 'TEXTAREA' } });
dispatchKey('4', { target: { tagName: 'SELECT' } });
dispatchKey('1', { target: { tagName: 'DIV', isContentEditable: true } });
assert(window.SP.App.getState().activeTab === 'bom',
  'Shortcuts 1-4 must be ignored on INPUT, TEXTAREA, SELECT, and contentEditable targets');
dispatchKey('1', { metaKey: true });
dispatchKey('2', { ctrlKey: true });
dispatchKey('4', { altKey: true });
assert(window.SP.App.getState().activeTab === 'bom', 'Shortcuts must be ignored with meta/ctrl/alt modifiers');
dispatchKey('4');
assert(window.SP.App.getState().activeTab === 'epp-compare', 'Shortcut 4 on document.body must switch bom -> epp-compare');

// Tab 1 (wheel / Fusion) shortcuts: M, ArrowRight/ArrowLeft, and 4-level Escape chain
dispatchKey('1');
window.SP.App.setWheelViewMode('detail');
dispatchKey('m');
assert(window.SP.App.getState().wheelViewMode === 'presentation', 'Shortcut m on Tab 1 (wheel) must toggle detail -> presentation');
window.SP.App.openProduct('sophos-endpoint');
dispatchKey('ArrowRight');
assert(window.SP.App.getState().selectedId === 'sophos-firewall',
  'ArrowRight in Tab 1 (wheel) presentation must advance sophos-endpoint -> sophos-firewall');
dispatchKey('ArrowLeft');
assert(window.SP.App.getState().selectedId === 'sophos-endpoint',
  'ArrowLeft in Tab 1 (wheel) presentation must step back sophos-firewall -> sophos-endpoint');
// Level 1 Escape: close Drawer if open
__domById['sp-view-container'].querySelector('.sp-wheel-workspace')
  .querySelector('[data-spotlight-action="full-detail"]').dispatchEvent({ type: 'click' });
assert(window.SP.Drawer.isOpen(), 'Expected Drawer open before Escape Level 1 check');
dispatchKey('Escape');
assert(!window.SP.Drawer.isOpen(), 'Escape Level 1 must close open Drawer');
// Level 2 Escape: close Spotlight modal
window.SP.App.openProduct('sophos-endpoint');
assert(window.SP.App.getState().selectedId === 'sophos-endpoint', 'Expected Spotlight open before Escape Level 2 check');
dispatchKey('Escape');
assert(window.SP.App.getState().selectedId === null, 'Escape Level 2 must close wheel Spotlight modal');
// Level 3 Escape: exit Fullscreen (#sp-presentation-bar)
document.getElementById('sp-toggle-fullscreen-btn').dispatchEvent({ type: 'click' });
assert(document.body.classList.contains('sp-presentation-mode'), 'Expected Fullscreen active before Escape Level 3 check');
dispatchKey('Escape');
assert(!document.body.classList.contains('sp-presentation-mode'), 'Escape Level 3 must exit Fullscreen mode');
// Level 4 Escape: clear pinned selection in Chi tiết mode
dispatchKey('M');
assert(window.SP.App.getState().wheelViewMode === 'detail', 'Shortcut M on Tab 1 (wheel) must toggle presentation -> detail');
window.SP.App.openProduct('sophos-endpoint');
assert(window.SP.App.getState().selectedId === 'sophos-endpoint', 'Expected pinned selection in wheel detail mode');
dispatchKey('Escape');
assert(window.SP.App.getState().selectedId === null, 'Escape Level 4 must clear pinned wheel selection in Chi tiết mode');

// Tab 2 (fusion / Hệ sinh thái) shortcuts: M, ArrowRight/ArrowLeft across all node kinds (model, tier/foundation, group, item), Escape
dispatchKey('2');
dispatchKey('m');
assert(window.SP.App.getState().fusionViewMode === 'detail', 'Shortcut M must toggle Fusion presentation -> detail');
dispatchKey('M');
assert(window.SP.App.getState().fusionViewMode === 'presentation', 'Shortcut M must toggle Fusion detail -> presentation');

window.SP.App.openFusionNode('model-customers');
dispatchKey('ArrowRight');
assert(window.SP.App.getState().fusionSelectedId === 'model-partners',
  'ArrowRight on model must advance model-customers -> model-partners');
dispatchKey('ArrowLeft');
assert(window.SP.App.getState().fusionSelectedId === 'model-customers',
  'ArrowLeft on model must return model-partners -> model-customers');

window.SP.App.openFusionNode('tier-services');
dispatchKey('ArrowRight');
assert(window.SP.App.getState().fusionSelectedId === 'tier-threat-prevention',
  'ArrowRight on tier must advance tier-services -> tier-threat-prevention');
dispatchKey('ArrowLeft');
assert(window.SP.App.getState().fusionSelectedId === 'tier-services',
  'ArrowLeft on tier must return tier-threat-prevention -> tier-services');
window.SP.App.openFusionNode('foundation-ai-native');
dispatchKey('ArrowRight');
assert(window.SP.App.getState().fusionSelectedId === 'tier-services',
  'ArrowRight on foundation-ai-native must wrap to tier-services');

window.SP.App.openFusionNode('group-controls');
dispatchKey('ArrowRight');
assert(window.SP.App.getState().fusionSelectedId === 'group-integrations',
  'ArrowRight on group must advance group-controls -> group-integrations');
dispatchKey('ArrowLeft');
assert(window.SP.App.getState().fusionSelectedId === 'group-controls',
  'ArrowLeft on group must return group-integrations -> group-controls');

window.SP.App.openFusionNode('srv-mdr');
dispatchKey('ArrowRight');
assert(window.SP.App.getState().fusionSelectedId === 'srv-incident-response',
  'ArrowRight in Fusion presentation must advance srv-mdr -> srv-incident-response');
dispatchKey('ArrowLeft');
assert(window.SP.App.getState().fusionSelectedId === 'srv-mdr',
  'ArrowLeft in Fusion presentation must step back srv-incident-response -> srv-mdr');
dispatchKey('Escape');
assert(window.SP.App.getState().fusionSelectedId === null,
  'Escape in Fusion presentation must close Spotlight modal');

// Drawer-on-tab-switch: opening Drawer and switching tabs must close Drawer unconditionally
window.SP.App.openProduct('sophos-endpoint');
assert(window.SP.Drawer.isOpen(), 'Expected Drawer open on fusion tab');
dispatchKey('3');
assert(window.SP.App.getState().activeTab === 'licensing' && !window.SP.Drawer.isOpen(),
  'Switching to licensing must unconditionally close open SP.Drawer');
window.SP.App.openProduct('sophos-firewall');
assert(window.SP.Drawer.isOpen(), 'Expected Drawer open on licensing tab');
dispatchKey('4');
assert(window.SP.App.getState().activeTab === 'epp-compare' && !window.SP.Drawer.isOpen(),
  'Switching from licensing to epp-compare must unconditionally close open SP.Drawer');

// Header .sp-tab-btn click switching (6 tabs)
var headerTabBtns = __domById['sp-header'].querySelectorAll('.sp-tab-btn');
assert(headerTabBtns.length === 6, 'Expected 6 .sp-tab-btn buttons in header');
headerTabBtns[5].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'bom', 'Clicking Header Tab 6 must switch to bom');
headerTabBtns = __domById['sp-header'].querySelectorAll('.sp-tab-btn');
headerTabBtns[4].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'network3d', 'Clicking Header Tab 5 must switch to network3d');
headerTabBtns = __domById['sp-header'].querySelectorAll('.sp-tab-btn');
headerTabBtns[2].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'licensing', 'Clicking Header Tab 3 must switch to licensing');
headerTabBtns = __domById['sp-header'].querySelectorAll('.sp-tab-btn');
headerTabBtns[3].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'epp-compare', 'Clicking Header Tab 4 must switch to epp-compare');
headerTabBtns = __domById['sp-header'].querySelectorAll('.sp-tab-btn');
headerTabBtns[1].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'fusion', 'Clicking Header Tab 2 must switch to fusion (Hệ sinh thái)');
headerTabBtns = __domById['sp-header'].querySelectorAll('.sp-tab-btn');
headerTabBtns[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'wheel', 'Clicking Header Tab 1 must switch to wheel (Fusion)');

// #sp-presentation-bar Fullscreen Auto-Reveal interactive flow
document.getElementById('sp-toggle-fullscreen-btn').dispatchEvent({ type: 'click' });
var presBarEl = __domById['sp-presentation-bar'];
assert(document.body.classList.contains('sp-presentation-mode') &&
       presBarEl && presBarEl.classList.contains('is-revealed'),
  'Entering Fullscreen must add sp-presentation-mode and reveal #sp-presentation-bar');
var presTabButtons = presBarEl.querySelectorAll('[data-pres-tab]');
assert(presTabButtons.length === 6, 'Expected 6 [data-pres-tab] buttons in #sp-presentation-bar');
presTabButtons.filter(function (b) { return b.getAttribute('data-pres-tab') === 'bom'; })[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'bom', '#sp-presentation-bar bom tab click failed');
presBarEl = __domById['sp-presentation-bar'];
presTabButtons = presBarEl.querySelectorAll('[data-pres-tab]');
presTabButtons.filter(function (b) { return b.getAttribute('data-pres-tab') === 'epp-compare'; })[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'epp-compare', '#sp-presentation-bar epp-compare tab click failed');
presBarEl = __domById['sp-presentation-bar'];
presTabButtons = presBarEl.querySelectorAll('[data-pres-tab]');
presTabButtons.filter(function (b) { return b.getAttribute('data-pres-tab') === 'licensing'; })[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'licensing', '#sp-presentation-bar licensing tab click failed');
presBarEl = __domById['sp-presentation-bar'];
presTabButtons = presBarEl.querySelectorAll('[data-pres-tab]');
presTabButtons.filter(function (b) { return b.getAttribute('data-pres-tab') === 'fusion'; })[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'fusion', '#sp-presentation-bar fusion tab click failed');
presBarEl = __domById['sp-presentation-bar'];
presBarEl.querySelectorAll('[data-pres-tab]').filter(function (b) { return b.getAttribute('data-pres-tab') === 'network3d'; })[0].dispatchEvent({ type: 'click' });
assert(window.SP.App.getState().activeTab === 'network3d', '#sp-presentation-bar network3d tab click failed');
presBarEl.classList.remove('is-revealed');
var peekBtnEl = document.getElementById('sp-pres-peek-btn');
assert(!!peekBtnEl, 'Missing #sp-pres-peek-btn via document.getElementById');
peekBtnEl.dispatchEvent({ type: 'click' });
assert(presBarEl.classList.contains('is-revealed'), 'Clicking #sp-pres-peek-btn must reveal #sp-presentation-bar');
presBarEl.classList.remove('is-revealed');
(__listeners['mousemove'] || []).forEach(function (fn) { fn({ clientY: 10 }); });
assert(presBarEl.classList.contains('is-revealed'), 'mousemove clientY<=18 must reveal #sp-presentation-bar');
var exitPresBtnEl = document.getElementById('sp-exit-pres-btn');
assert(!!exitPresBtnEl, 'Missing #sp-exit-pres-btn via document.getElementById');
exitPresBtnEl.dispatchEvent({ type: 'click' });
assert(!document.body.classList.contains('sp-presentation-mode'),
  'Clicking #sp-exit-pres-btn must exit sp-presentation-mode');

window.SP.App.setFusionViewMode('detail');
dispatchKey('1');
assert(window.SP.App.getState().activeTab === 'wheel', 'Failed restoring wheel tab (Tab 1 Fusion) after keyboard shortcut tests');

// Version tag pill & build metadata verification (Header pill + Online/Offline/Local resolution)
assert(typeof window.SP.App.getBuildInfo === 'function', 'window.SP.App.getBuildInfo must be a function');
var buildInfo = window.SP.App.getBuildInfo();
assert(buildInfo && typeof buildInfo.version === 'string' && buildInfo.version.length >= 2 &&
       typeof buildInfo.tooltip === 'string' && buildInfo.tooltip.length > 5,
  'getBuildInfo() returned incomplete version/tooltip metadata');
var headerHtml = (__domById['sp-header'] && __domById['sp-header'].innerHTML) || '';
assert(headerHtml.indexOf('id="sp-version-tag"') !== -1 &&
       headerHtml.indexOf('class="sp-version-tag"') !== -1 &&
       headerHtml.indexOf(buildInfo.version) !== -1 &&
       headerHtml.indexOf('title="') !== -1,
  'Header missing subtle #sp-version-tag pill with version and tooltip');
if (window.SP_IS_STANDALONE) {
  assert(buildInfo.env === 'offline' && buildInfo.tooltip.indexOf('Offline') !== -1,
    'Offline bundle getBuildInfo() must report env=offline and Offline tooltip');
}

// Dual-deploy host label detection (GitHub Pages vs Cloudflare Pages) in getBuildInfo()
(function () {
  var origMeta = window.SP_APP_META;
  var origVer = window.SP_APP_VERSION;
  var origStandalone = window.SP_IS_STANDALONE;
  var origHost = window.location.hostname;
  try {
    window.SP_IS_STANDALONE = false;
    window.SP_APP_VERSION = 'v2.7.2';
    window.location.hostname = '499k.github.io';
    window.SP_APP_META = { version: 'v2.7.2', env: 'online', host: 'github-pages', commit: 'abc1234' };
    var ghInfo = window.SP.App.getBuildInfo();
    assert(ghInfo.env === 'online' && ghInfo.tooltip.indexOf('Online (GitHub Pages)') !== -1,
      'getBuildInfo() must label github-pages host as Online (GitHub Pages)');

    window.location.hostname = 'portfolio.custom.vn';
    window.SP_APP_META = { version: 'v2.7.2', env: 'online', host: 'cloudflare-pages', commit: 'abc1234' };
    var cfMetaInfo = window.SP.App.getBuildInfo();
    assert(cfMetaInfo.env === 'online' && cfMetaInfo.tooltip.indexOf('Online (Cloudflare Pages)') !== -1,
      'getBuildInfo() must label cloudflare-pages meta.host as Online (Cloudflare Pages)');

    window.location.hostname = 'sophos-portfolio-vn.pages.dev';
    window.SP_APP_META = { version: 'v2.7.2', env: 'online', commit: 'abc1234' };
    var cfDomInfo = window.SP.App.getBuildInfo();
    assert(cfDomInfo.env === 'online' && cfDomInfo.tooltip.indexOf('Online (Cloudflare Pages)') !== -1,
      'getBuildInfo() must detect *.pages.dev hostname as Online (Cloudflare Pages)');
  } finally {
    window.SP_APP_META = origMeta;
    window.SP_APP_VERSION = origVer;
    window.SP_IS_STANDALONE = origStandalone;
    window.location.hostname = origHost;
  }
})();

// ---------------------------------------------------------------------------
// Deep Security & Logic Audit Regression Suite (F-01 .. F-11)
// ---------------------------------------------------------------------------
(function () {
  // F-04: SP.renderIcon attribute escaping & prototype-key safety
  var xssIconSvg = window.SP.renderIcon('"><img src=x onerror=1>\'', 20);
  assert(xssIconSvg.indexOf('<img') === -1 &&
         xssIconSvg.indexOf('onerror=1"') === -1 &&
         xssIconSvg.indexOf('&quot;&gt;&lt;img') !== -1 &&
         xssIconSvg.indexOf('&#39;') !== -1,
    'F-04: SP.renderIcon must escape quotes/angle brackets in iconKey attribute');
  var protoIconSvg = window.SP.renderIcon('toString', 20);
  var ctorIconSvg = window.SP.renderIcon('constructor', 20);
  assert(protoIconSvg.indexOf('function') === -1 && protoIconSvg.indexOf('native code') === -1 &&
         ctorIconSvg.indexOf('function') === -1 && ctorIconSvg.indexOf('native code') === -1,
    'F-04: SP.renderIcon must ignore Object.prototype keys and fall back to shield glyph');

  // F-07: ztna-gateway 2.5D sprite front Ethernet ports & LEDs within hardware bounds
  var ztnaGwSvg = window.SP.DiagramSprites.MODEL_RENDERERS['ztna-gateway']();
  var ztnaGwBounds = window.SP.DiagramSprites.getHardwareBounds('ztna-gateway');
  var ztnaPortCount = (ztnaGwSvg.match(/fill="#0F172A"/g) || []).length;
  assert(ztnaPortCount >= 5 && ztnaGwSvg.indexOf('#60A5FA') !== -1 && ztnaGwSvg.indexOf('#10B981') !== -1,
    'F-07: ztna-gateway sprite must render >= 5 front Ethernet ports and status LEDs');
  var ptMatches = ztnaGwSvg.match(/points="([^"]+)"/g) || [];
  for (var pmi = 0; pmi < ptMatches.length; pmi++) {
    var coords = ptMatches[pmi].slice(8, -1).trim().split(/\s+/);
    for (var pci = 0; pci < coords.length; pci++) {
      var xy = coords[pci].split(',');
      var px = parseFloat(xy[0]);
      var py = parseFloat(xy[1]);
      if (isFinite(px) && isFinite(py)) {
        assert(px >= ztnaGwBounds.minX && px <= ztnaGwBounds.maxX &&
               py >= ztnaGwBounds.minY && py <= ztnaGwBounds.maxY,
          'F-07: ztna-gateway polygon point (' + px + ',' + py + ') out of hardware bounds');
      }
    }
  }

  // F-01: RFC 4180 CSV parser + CWE-1236 formula injection & default Excel #NAME? guard
  function parseRfc4180Csv(rawCsv) {
    var s = rawCsv.charCodeAt(0) === 0xFEFF ? rawCsv.slice(1) : rawCsv;
    var rows = [];
    var row = [];
    var cur = '';
    var inQuotes = false;
    for (var ci = 0; ci < s.length; ci++) {
      var ch = s[ci];
      if (inQuotes) {
        if (ch === '"') {
          if (s[ci + 1] === '"') {
            cur += '"';
            ci++;
          } else {
            inQuotes = false;
          }
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cur);
        cur = '';
      } else if (ch === '\r' && s[ci + 1] === '\n') {
        row.push(cur);
        rows.push(row);
        row = [];
        cur = '';
        ci++;
      } else if (ch === '\n') {
        row.push(cur);
        rows.push(row);
        row = [];
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.length > 0 || row.length > 0) {
      row.push(cur);
      rows.push(row);
    }
    return rows;
  }

  var licMod = window.SP.Licensing;
  var defCalc = licMod.calculate(licMod.getDefaultState());
  var defBom = licMod.buildBom(defCalc);
  var defCsvRows = parseRfc4180Csv(licMod.formatBomCsv(defBom, defCalc));
  assert(defCsvRows.length >= 4, 'F-01: default BOM CSV must have header + >= 3 data rows');
  for (var dri = 0; dri < defCsvRows.length; dri++) {
    for (var dci = 0; dci < defCsvRows[dri].length; dci++) {
      var cell = defCsvRows[dri][dci];
      assert(!(/^[\t\r ]*[=+\-@]/.test(cell) || /^[\t\r]/.test(cell)),
        'F-01: unneutralized formula trigger at default CSV [' + dri + ',' + dci + ']: ' + cell.slice(0, 30));
    }
  }
  assert(defCsvRows[2][7].indexOf('• Network Protection:') === 0,
    'F-01: default Firewall Protection CSV description must use clean bullet "• " instead of "+ "');

  var injState = licMod.getDefaultState();
  injState.multiSite = true;
  injState.hoUsers = 80;
  injState.fwAddons = { emailProtection: true, webServerProtection: true };
  injState.branches = [
    { id: 'inj1', name: '=HYPERLINK("https://evil.example","CN1")', users: 20, ha: 'single' },
    { id: 'inj2', name: '+cmd|\'/C calc\'!A0', users: 25, ha: 'single' },
    { id: 'inj3', name: '-Chi nhánh Đà Nẵng', users: 30, ha: 'single' },
    { id: 'inj4', name: '  @SUM(1,2)', users: 35, ha: 'single' },
    { id: 'inj5', name: '\t=1+1', users: 45, ha: 'single' },
    { id: 'inj6', name: '\n=HYPERLINK("https://evil.example","CN6")', users: 50, ha: 'single' },
    { id: 'inj7', name: '|/usr/bin/id', users: 55, ha: 'single' }
  ];
  var injCalc = licMod.calculate(injState);
  var injCsvRows = parseRfc4180Csv(licMod.formatBomCsv(licMod.buildBom(injCalc), injCalc));
  for (var iri = 0; iri < injCsvRows.length; iri++) {
    for (var ici = 0; ici < injCsvRows[iri].length; ici++) {
      var icell = injCsvRows[iri][ici];
      assert(!(/^\s*[=+\-@|]/.test(icell) || /^[\t\r\n]/.test(icell)),
        'F-01: CSV formula injection bypassed at [' + iri + ',' + ici + ']: ' + icell);
    }
  }

  // F-02: 2026 1U XGS xx80 manual sizing capacity checks & dynamic stdCapLimit hint
  function checkManualSizing(users, pkg, addons, overrideModel) {
    var s = licMod.getDefaultState();
    s.users = users;
    s.fwPackage = pkg;
    s.fwAddons = addons || { emailProtection: false, webServerProtection: false };
    s.hoModelOverride = overrideModel;
    return licMod.calculate(s).firewall.ho;
  }
  assert(checkManualSizing(500, 'xstream', null, 'XGS 2380').isUndersized === false,
    'F-02: XGS 2380 (maxXstream=600) must NOT be undersized at 500U xstream');
  assert(checkManualSizing(700, 'standard', null, 'XGS 2380').isUndersized === false,
    'F-02: XGS 2380 (maxStandard=750) must NOT be undersized at 700U standard');
  assert(checkManualSizing(480, 'xstream', { emailProtection: true, webServerProtection: false }, 'XGS 2380').isUndersized === false,
    'F-02: XGS 2380 (maxFullStack=500) must NOT be undersized at 480U xwaf');
  assert(checkManualSizing(650, 'xstream', null, 'XGS 2380').isUndersized === true,
    'F-02: XGS 2380 (maxXstream=600) MUST be undersized at 650U xstream');
  assert(checkManualSizing(1100, 'xstream', null, 'XGS 3380').isUndersized === false &&
         checkManualSizing(2100, 'xstream', null, 'XGS 4580').isUndersized === false &&
         checkManualSizing(2900, 'xstream', null, 'XGS 5580').isUndersized === false,
    'F-02: XGS 3380 / 4580 / 5580 must NOT be flagged undersized within rated capacity');

  var capHost = makeEl('div');
  var xwafHighState = licMod.getDefaultState();
  xwafHighState.users = 6200;
  xwafHighState.fwAddons = { emailProtection: true, webServerProtection: false };
  licMod.render(capHost, { licensingState: xwafHighState }, {});
  assert((capHost.innerHTML || '').indexOf('Quy mô &gt; 6.000 Users') !== -1,
    'F-02: xwaf > 6000U must display dynamic "Quy mô > 6.000 Users" hint');
  licMod.unmount();

  // F-08 & F-11: Real-browser in-place Switch SKU preview, Chuyển sang label & deep preset match
  var origGcs = window.getComputedStyle;
  try {
    window.getComputedStyle = function () { return {}; };
    var rbHost = makeEl('div');
    var origRbQsa = rbHost.querySelectorAll;
    var cachedCardNodes = null;
    var cachedCardSource = '';
    rbHost.querySelectorAll = function (sel) {
      if (sel === '[data-lic-card]') {
        var curHtml = rbHost.innerHTML || '';
        if (!cachedCardNodes || cachedCardSource !== curHtml) {
          cachedCardSource = curHtml;
          cachedCardNodes = [];
          var artRe = /<article\s+([^>]*data-lic-card="([^"]+)"[^>]*)>([\s\S]*?)<\/article>/g;
          var am;
          while ((am = artRe.exec(curHtml)) !== null) {
            var cardNode = makeEl('article');
            cardNode.setAttribute('data-lic-card', am[2]);
            var clsM = am[1].match(/class="([^"]*)"/);
            if (clsM) cardNode.className = clsM[1];
            cardNode.innerHTML = am[3];
            var btnM = am[3].match(/<button[^>]*data-lic-product="([^"]+)"[^>]*>([\s\S]*?)<\/button>/);
            var boxM = am[3].match(/<div class="sp-lic-card-metric-box">([\s\S]*?)<\/div>\s*(?:<div class="sp-lic-subopt-row"|<div class="sp-lic-card-note")/);
            var btnEl = makeEl('button');
            if (btnM) {
              btnEl.setAttribute('data-lic-product', btnM[1]);
              btnEl.textContent = btnM[2];
            }
            var boxEl = makeEl('div');
            boxEl.className = 'sp-lic-card-metric-box';
            if (boxM) boxEl.innerHTML = boxM[1];
            cardNode.querySelector = function ( b, bx ) {
              return function (subSel) {
                if (subSel === '[data-lic-product]') return b;
                if (subSel === '.sp-lic-card-metric-box') return bx;
                return null;
              };
            }(btnEl, boxEl);
            cachedCardNodes.push(cardNode);
          }
        }
        return cachedCardNodes;
      }
      return origRbQsa.call(rbHost, sel);
    };
    var rbState = licMod.getDefaultState();
    rbState.selectedIds = ['sophos-mdr', 'sophos-firewall', 'sophos-switch'];
    rbState.infra = { switchQty: 1, apQty: 0 };
    licMod.render(rbHost, { licensingState: rbState }, {});
    var swIn = rbHost.querySelectorAll('[data-lic-input="switchQty"]')[0];
    assert(!!swIn, 'F-08: missing switchQty input');
    swIn.value = '6';
    swIn.dispatchEvent({ type: 'input' });
    var cardsNow = rbHost.querySelectorAll('[data-lic-card]');
    var epCardEl = cardsNow.filter(function (c) { return c.getAttribute('data-lic-card') === 'sophos-endpoint'; })[0];
    var swCardEl = cardsNow.filter(function (c) { return c.getAttribute('data-lic-card') === 'sophos-switch'; })[0];
    var epBtnEl = epCardEl && epCardEl.querySelector('[data-lic-product]');
    var swBoxEl = swCardEl && swCardEl.querySelector('.sp-lic-card-metric-box');
    assert(epBtnEl && epBtnEl.textContent === 'Chuyển sang',
      'F-08: switchQty in-place update must preserve "Chuyển sang" on covered Endpoint tier');
    assert(swBoxEl && swBoxEl.innerHTML.indexOf('6 x Sophos Switch') !== -1,
      'F-08: switchQty in-place update must refresh live SKU preview to 6 x Sophos Switch');

    var mmPresetBtn = rbHost.querySelectorAll('[data-lic-preset]').filter(function (b) {
      return b.getAttribute('data-lic-preset') === 'midmarket';
    })[0];
    mmPresetBtn.dispatchEvent({ type: 'click' });
    var mmAfterApply = rbHost.querySelectorAll('[data-lic-preset]').filter(function (b) {
      return b.getAttribute('data-lic-preset') === 'midmarket';
    })[0];
    assert(mmAfterApply && mmAfterApply.classList.contains('is-active'),
      'F-11: midmarket preset must be .is-active right after apply');
    var hoSingleBtn = rbHost.querySelectorAll('[data-lic-ho-ha]').filter(function (b) {
      return b.getAttribute('data-lic-ho-ha') === 'single';
    })[0];
    hoSingleBtn.dispatchEvent({ type: 'click' });
    var mmAfterHaEdit = rbHost.querySelectorAll('[data-lic-preset]').filter(function (b) {
      return b.getAttribute('data-lic-preset') === 'midmarket';
    })[0];
    assert(mmAfterHaEdit && !mmAfterHaEdit.classList.contains('is-active'),
      'F-11: changing hoHa from ha-ap to single must clear .is-active on midmarket preset');
    licMod.unmount();

    // F-10: Real-browser Tab 4 SOC calculator input/slider in-place update without replacing input element
    var epcHost = makeEl('div');
    window.SP.EppCompare.render(epcHost, null, {});
    window.SP.EppCompare.setSubView('mdr-vs-soc');
    var socNumBefore = epcHost.querySelectorAll('[data-epc-soc-input]')[0];
    var socRangeBefore = epcHost.querySelectorAll('[data-epc-soc-range]')[0];
    assert(!!socNumBefore && !!socRangeBefore, 'F-10: missing SOC number/range inputs');
    socNumBefore.value = '2400';
    socNumBefore.dispatchEvent({ type: 'input' });
    var socBoardSlot = epcHost.querySelector('[data-epc-slot="soc-board"]');
    var socVerdictSlot = epcHost.querySelector('[data-epc-slot="soc-verdict"]');
    assert(window.SP.EppCompare.getState().socUsers === 2400 &&
           socRangeBefore.value === '2400' &&
           socVerdictSlot && socVerdictSlot.innerHTML.indexOf('2.400 USERS') !== -1 &&
           socBoardSlot && socBoardSlot.innerHTML.indexOf('sp-epc-split-head-grid') !== -1,
      'F-10: real-browser SOC input must update slots and sync slider without replacing input element');
    window.SP.EppCompare.setSubView('matrix');
    window.SP.EppCompare.unmount();
  } finally {
    if (origGcs === undefined) { delete window.getComputedStyle; } else { window.getComputedStyle = origGcs; }
    window.localStorage.removeItem('sp_portfolio_licensing_v1');
  }

  // F-09: Async clipboard rejection fallback & honest toast status
  var origNav = typeof navigator !== 'undefined' ? navigator : undefined;
  var origExec = document.execCommand;
  var origProto = window.location.protocol;
  try {
    var execCalls = 0;
    var clipToasts = [];
    window.location.protocol = 'https:';
    globalThis.navigator = {
      clipboard: {
        writeText: function () {
          return {
            then: function (_onOk, onErr) {
              if (typeof onErr === 'function') onErr(new Error('NotAllowedError'));
            }
          };
        }
      }
    };
    document.execCommand = function (cmd) {
      if (cmd === 'copy') { execCalls++; return true; }
      return false;
    };
    var clipHost = makeEl('div');
    licMod.render(clipHost, { licensingState: licMod.getDefaultState() }, {
      onToast: function (msg, kind) { clipToasts.push({ msg: msg, kind: kind }); }
    });
    clipHost.querySelectorAll('[data-lic-action]').filter(function (b) {
      return b.getAttribute('data-lic-action') === 'copy-bom-text';
    })[0].dispatchEvent({ type: 'click' });
    assert(execCalls === 1 && clipToasts.length === 1 && clipToasts[0].kind === 'success',
      'F-09: rejected navigator.clipboard.writeText must fall back to document.execCommand("copy")');

    document.execCommand = function () { return false; };
    clipHost.querySelectorAll('[data-lic-action]').filter(function (b) {
      return b.getAttribute('data-lic-action') === 'copy-bom-text';
    })[0].dispatchEvent({ type: 'click' });
    assert(clipToasts.length === 2 && clipToasts[1].kind === 'info',
      'F-09: when both clipboard API and execCommand fail, toast kind must be info (not false-positive success)');
    licMod.unmount();
  } finally {
    window.location.protocol = origProto;
    if (origExec === undefined) { delete document.execCommand; } else { document.execCommand = origExec; }
    if (origNav === undefined) { try { delete globalThis.navigator; } catch (e) { globalThis.navigator = undefined; } } else { globalThis.navigator = origNav; }
    window.localStorage.removeItem('sp_portfolio_licensing_v1');
  }
})();

// ---------------------------------------------------------------------------
// Block G: Industry Presets (3.1) & 1-Page Executive Proposal (2.2) Verification
// ---------------------------------------------------------------------------
(function () {
  var licData = window.SP.LICENSING_DATA;
  var licMod = window.SP.Licensing;
  assert(licData && Array.isArray(licData.INDUSTRY_PRESETS) && licData.INDUSTRY_PRESETS.length === 5,
    'INDUSTRY_PRESETS must contain exact 5 Vietnamese industry playbooks');

  var expectedIndIds = ['bfsi', 'manufacturing', 'retail', 'tech-hybrid', 'healthcare-edu'];
  expectedIndIds.forEach(function (eid) {
    var ind = licData.INDUSTRY_PRESETS_BY_ID && licData.INDUSTRY_PRESETS_BY_ID[eid];
    assert(!!ind, 'Missing industry preset: ' + eid);
    assert(String(ind.shortScale || '').length <= 27,
      'Industry preset ' + eid + ' shortScale too long (risk of line wrap): ' + ind.shortScale);
    var indCalc = licMod.calculate(ind.state);
    assert(indCalc.counts.missingPrereqCount === 0 && indCalc.counts.bomTotalLines >= 4,
      'Industry preset ' + eid + ' must satisfy all Sophos prerequisites cleanly');
    assertNoForbidden([ind.label, ind.challenge, ind.architectureSummary, (ind.valueHighlights || []).join(' ')].join('\n'),
      'IndustryPreset:' + eid);
  });

  var pHost = makeEl('div');
  licMod.render(pHost, { licensingState: licMod.getDefaultState() }, {});
  assert((pHost.innerHTML || '').indexOf('sp-lic-ind-tok') !== -1,
    'Industry cards must wrap scale tokens in .sp-lic-ind-tok to prevent orphaned unit wrapping');
  var bfsiBtn = pHost.querySelectorAll('[data-lic-industry]').filter(function (b) {
    return b.getAttribute('data-lic-industry') === 'bfsi';
  })[0];
  assert(!!bfsiBtn, 'Missing [data-lic-industry="bfsi"] button in Step 1');
  bfsiBtn.dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('sp-lic-industry-callout') !== -1 &&
         (pHost.innerHTML || '').indexOf('sp-lic-industry-card is-active') !== -1 &&
         (pHost.innerHTML || '').indexOf('Cấu hình chuẩn ngành') !== -1,
    'Clicking industry card must keep Step 1 calc view and render industry context callout');

  // Verify quick-remove '✕' button on BOM summary rail (product removal & firewall add-on removal)
  assert((pHost.innerHTML || '').indexOf('Mở Bảng BOM (10)') !== -1,
    'BFSI preset must start with 10 BOM lines before quick-remove test');
  var rmItdrBtn = pHost.querySelectorAll('[data-lic-rail-remove]').filter(function (b) {
    return b.getAttribute('data-lic-rail-remove') === 'product:sophos-itdr';
  })[0];
  assert(!!rmItdrBtn, 'Summary rail missing [data-lic-rail-remove="product:sophos-itdr"] button');
  rmItdrBtn.dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('product:sophos-itdr') === -1 &&
         (pHost.innerHTML || '').indexOf('Mở Bảng BOM (9)') !== -1,
    'Clicking rail remove button for sophos-itdr must remove ITDR from BOM preview');

  // Re-test firewall add-on removal keeps Sophos Firewall while removing the add-on line
  var fwAddonBtn = pHost.querySelectorAll('[data-lic-fw-addon]').filter(function (b) {
    return b.getAttribute('data-lic-fw-addon') === 'emailProtection';
  })[0];
  assert(!!fwAddonBtn, 'Missing [data-lic-fw-addon="emailProtection"] button');
  fwAddonBtn.dispatchEvent({ type: 'click' });
  var rmAddonBtn = pHost.querySelectorAll('[data-lic-rail-remove]').filter(function (b) {
    return b.getAttribute('data-lic-rail-remove') === 'addon:emailProtection';
  })[0];
  assert(!!rmAddonBtn, 'Summary rail missing [data-lic-rail-remove="addon:emailProtection"] button');
  rmAddonBtn.dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('addon:emailProtection') === -1 &&
         (pHost.innerHTML || '').indexOf('Xstream Protection Plus') !== -1,
    'Clicking rail remove button for Firewall add-on must remove only the add-on and keep Firewall');

  // Restore exact BFSI preset before switching to Proposal view
  pHost.querySelectorAll('[data-lic-industry]').filter(function (b) {
    return b.getAttribute('data-lic-industry') === 'bfsi';
  })[0].dispatchEvent({ type: 'click' });

  var propNavBtns = pHost.querySelectorAll('[data-lic-subview-btn]').filter(function (b) {
    return b.getAttribute('data-lic-subview-btn') === 'proposal';
  });
  assert(propNavBtns.length >= 1, 'Missing [data-lic-subview-btn="proposal"] button');
  propNavBtns[0].dispatchEvent({ type: 'click' });
  var propHtml = pHost.innerHTML || '';
  assert(propHtml.indexOf('sp-lic-prop-sheet') !== -1 &&
         propHtml.indexOf('sp-lic-prop-tco-box') !== -1 &&
         propHtml.indexOf('sp-lic-prop-table') !== -1 &&
         propHtml.indexOf('sp-lic-prop-appendix') === -1 &&
         propHtml.indexOf(' dòng<') === -1 &&
         propHtml.indexOf(' dòng)') === -1,
    'Proposal view with MDR industry must render 1-page sheet + TCO highlight without "dòng" suffix and hide appendix by default');
  assertNoForbidden(propHtml, 'Proposal Sheet (bfsi)');

  // Toggle Technical Appendix (Page 2) on and off
  var appToggleBtn = pHost.querySelectorAll('[data-lic-prop-toggle]')[0];
  assert(!!appToggleBtn, 'Missing [data-lic-prop-toggle="appendix"] button');
  appToggleBtn.dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('sp-lic-prop-appendix') !== -1,
    'Toggling technical appendix on must render .sp-lic-prop-appendix');
  pHost.querySelectorAll('[data-lic-prop-toggle]')[0].dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('sp-lic-prop-appendix') === -1,
    'Toggling technical appendix off must remove .sp-lic-prop-appendix');

  // Verify customerName XSS escaping + clear industry preserves user edits cleanly
  var custInput = pHost.querySelectorAll('[data-lic-prop-input]').filter(function (inp) {
    return inp.getAttribute('data-lic-prop-input') === 'customerName';
  })[0];
  assert(!!custInput, 'Missing [data-lic-prop-input="customerName"]');
  custInput.value = '<img src=x onerror=alert(1)> Ngân hàng ABC';
  custInput.dispatchEvent({ type: 'input' });
  assert((pHost.innerHTML || '').indexOf('&lt;img src=x onerror=alert(1)&gt; Ngân hàng ABC') !== -1 &&
         (pHost.innerHTML || '').indexOf('<img src=x') === -1,
    'Proposal customerName must escape HTML payload safely');

  // Switch back to Calc & check clear-industry + TCO box hidden when non-MDR preset (retail)
  pHost.querySelectorAll('[data-lic-subview-btn]').filter(function (b) {
    return b.getAttribute('data-lic-subview-btn') === 'calc';
  })[0].dispatchEvent({ type: 'click' });
  pHost.querySelectorAll('[data-lic-industry]').filter(function (b) {
    return b.getAttribute('data-lic-industry') === 'retail';
  })[0].dispatchEvent({ type: 'click' });
  pHost.querySelectorAll('[data-lic-subview-btn]').filter(function (b) {
    return b.getAttribute('data-lic-subview-btn') === 'proposal';
  })[0].dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('sp-lic-prop-tco-box') === -1,
    'Proposal view for non-MDR preset (retail) must NOT render MDR TCO highlight box');

  pHost.querySelectorAll('[data-lic-subview-btn]').filter(function (b) {
    return b.getAttribute('data-lic-subview-btn') === 'calc';
  })[0].dispatchEvent({ type: 'click' });
  var clrIndBtn = pHost.querySelectorAll('[data-lic-action]').filter(function (b) {
    return b.getAttribute('data-lic-action') === 'clear-industry';
  })[0];
  assert(!!clrIndBtn, 'Missing [data-lic-action="clear-industry"] button');
  clrIndBtn.dispatchEvent({ type: 'click' });
  assert((pHost.innerHTML || '').indexOf('sp-lic-industry-callout') === -1,
    'Clicking clear-industry must remove .sp-lic-industry-callout');

  licMod.unmount();
  window.localStorage.removeItem('sp_portfolio_licensing_v1');
})();

// ---------------------------------------------------------------------------
// Block H: Sales LicenseGuide Infographic (Tab 3) & Firewall Feature Matrix (Tab 4)
// ---------------------------------------------------------------------------
(function () {
  var lg = window.SP.LicenseGuide;
  var epcData = window.SP.EPP_COMPARE_DATA;
  assert(!!lg && typeof lg.render === 'function', 'Missing SP.LicenseGuide module');
  assert(epcData && epcData.firewallMatrix && Array.isArray(epcData.firewallMatrix.features) &&
         epcData.firewallMatrix.features.length === 30,
    'EPP_COMPARE_DATA.firewallMatrix must contain exact 30 Firewall features');

  // Switch to Tab 3 (Licensing Presentation Infographic) via App shell
  window.SP.App.setLicensingViewMode('detail');
  window.SP.App.setActiveTab('licensing');
  var lgView = __domById['sp-view-container'];
  var fwHtml = lgView.innerHTML || '';
  assert(window.SP.App.getState().activeTab === 'licensing' &&
         lgView.className.indexOf('is-license-guide-view') !== -1 &&
         fwHtml.indexOf('Sophos Firewall XGS') !== -1 &&
         fwHtml.indexOf('sp-lg-inspector') !== -1,
    'Tab 3 Licensing must render SP.LicenseGuide in Chi tiết mode');
  assert(lgView.querySelectorAll('[data-lg-fw-mode]').length === 0 &&
         lgView.querySelectorAll('[data-lg-fw-pkg]').length === 0,
    'LicenseGuide must display all-in-one infographic without config selector buttons');
  assert(fwHtml.indexOf('Base License') !== -1 &&
         fwHtml.indexOf('Standard Protection') !== -1 &&
         fwHtml.indexOf('Xstream Protection') !== -1 &&
         fwHtml.indexOf('Xstream Protection Plus') !== -1 &&
         fwHtml.indexOf('Network Protection') !== -1 &&
         fwHtml.indexOf('Web Protection') !== -1 &&
         fwHtml.indexOf('Zero-Day Protection') !== -1 &&
         fwHtml.indexOf('Central Orchestration') !== -1 &&
         fwHtml.indexOf('DNS Protection') !== -1 &&
         fwHtml.indexOf('Email Protection') !== -1 &&
         fwHtml.indexOf('Web Server Protection') !== -1 &&
         fwHtml.indexOf('XGS 88') !== -1 &&
         fwHtml.indexOf('XGS 2100') !== -1 &&
         fwHtml.indexOf('XGS 4300') !== -1 &&
         fwHtml.indexOf('XGS 8500') !== -1 &&
         fwHtml.indexOf('HA Active-Passive') !== -1 &&
         fwHtml.indexOf('HA Active-Active') !== -1,
    'LicenseGuide Firewall infographic must display all 4 packages, modules, add-ons, XGS sizing bands and HA rules');
  assert(fwHtml.indexOf('Full Cloud') === -1 && fwHtml.indexOf('Khuyên dùng') !== -1,
    'LicenseGuide Xstream Protection subtitle must be Khuyên dùng without Full Cloud');
  assertNoForbidden(fwHtml, 'LicenseGuide Firewall DOM');

  // Click a bundle module focus item -> updates focusTopicId & Inspector talking points
  lgView.querySelectorAll('[data-lg-focus]').filter(function (b) {
    return b.getAttribute('data-lg-focus') === 'fw-mod-zeroday';
  })[0].dispatchEvent({ type: 'click' });
  assert(lg.getState().focusTopicId === 'fw-mod-zeroday' &&
         (lgView.innerHTML || '').indexOf('Zero-Day Threat Protection') !== -1,
    'Clicking [data-lg-focus="fw-mod-zeroday"] must pin Inspector talk track');

  // Switch pillars: Security Operations (Concentric Protection Orbit C)
  assert(lg.PILLAR_ORDER.length === 2 &&
         lgView.querySelectorAll('[data-lg-pillar]').length === 2,
    'LicenseGuide must display 2 unified pillars (firewall + secops)');
  lgView.querySelectorAll('[data-lg-pillar]').filter(function (b) {
    return b.getAttribute('data-lg-pillar') === 'secops';
  })[0].dispatchEvent({ type: 'click' });
  var secHtml = lgView.innerHTML || '';
  assert(lgView.querySelectorAll('[data-lg-sec-variant]').length === 0 &&
         secHtml.indexOf('Tính License theo số lượng User và Server') !== -1 &&
         secHtml.indexOf('sp-lg-orbit-svg') !== -1 &&
         secHtml.indexOf('USER + SERVER') !== -1 &&
         secHtml.indexOf('AI-powered NGAV') !== -1 &&
         secHtml.indexOf('Sophos AI Core') !== -1 &&
         secHtml.indexOf('Sophos AI Assistant') !== -1 &&
         secHtml.indexOf('Sophos X-Ops') !== -1 &&
         secHtml.indexOf('Critical Incident Response') !== -1 &&
         secHtml.indexOf('1 Triệu USD') !== -1 &&
         secHtml.indexOf('AGENTIC SOC') !== -1 &&
         secHtml.indexOf('SOPHOS ENDPOINT') !== -1 &&
         secHtml.indexOf('SOPHOS EDR') !== -1 &&
         secHtml.indexOf('SOPHOS XDR') !== -1 &&
         secHtml.indexOf('SOPHOS MDR') !== -1 &&
         secHtml.indexOf('SOPHOS MDR PLUS') !== -1,
    'LicenseGuide Security Operations Orbit must display 5 concentric rings and 10 capability layers');
  assert(secHtml.indexOf('1 Mã ') === -1,
    'LicenseGuide Security Operations must omit 1 Mã text from formula badge and orbit center');
  assertNoForbidden(secHtml, 'LicenseGuide SecOps Orbit DOM');

  // Step tiers in Orbit (0 -> 4) & pin Inspector talk track
  lgView.querySelectorAll('[data-lg-sec-tier]').filter(function (b) {
    return b.getAttribute('data-lg-sec-tier') === '0';
  })[0].dispatchEvent({ type: 'click' });
  assert(lg.getState().secTierIdx === 0, 'Clicking ring/tier 0 must set secTierIdx=0');
  lgView.querySelectorAll('[data-lg-sec-tier]').filter(function (b) {
    return b.getAttribute('data-lg-sec-tier') === '4';
  })[0].dispatchEvent({ type: 'click' });
  assert(lg.getState().secTierIdx === 4, 'Clicking ring/tier 4 must set secTierIdx=4');

  lgView.querySelectorAll('[data-lg-focus]').filter(function (b) {
    return b.getAttribute('data-lg-focus') === 'so-row-7';
  })[0].dispatchEvent({ type: 'click' });
  assert(lg.getState().focusTopicId === 'so-row-7' &&
         (lgView.innerHTML || '').indexOf('Sophos MDR: Đội ngũ Chuyên gia SOC Giám sát &amp; Ứng phó 24/7') !== -1,
    'Clicking [data-lg-focus="so-row-7"] must pin Inspector talk track');

  // Step back to MDR tier (3) before Spotlight / Firewall jump tests
  lgView.querySelectorAll('[data-lg-sec-step]').filter(function (b) {
    return b.getAttribute('data-lg-sec-step') === '-1';
  })[0].dispatchEvent({ type: 'click' });
  assert(lg.getState().secTierIdx === 3, 'Clicking step -1 from tier 4 must restore secTierIdx=3');

  // Shortcut 'M' -> Presentation mode + Spotlight + ArrowRight + Escape
  dispatchKey('m');
  assert(window.SP.App.getState().licensingViewMode === 'presentation' &&
         (lgView.innerHTML || '').indexOf('sp-lg-inspector') === -1,
    'Shortcut m on Tab 3 must switch detail -> presentation and hide right inspector');
  lgView.querySelectorAll('[data-lg-action]').filter(function (b) {
    return b.getAttribute('data-lg-action') === 'open-spotlight';
  })[0].dispatchEvent({ type: 'click' });
  assert(lg.isSpotlightOpen() && (lgView.innerHTML || '').indexOf('sp-lg-spotlight-modal') !== -1,
    'Open spotlight button must render .sp-lg-spotlight-modal');
  dispatchKey('ArrowRight');
  assert(lg.getState().activePillar === 'firewall',
    'ArrowRight inside LicenseGuide Spotlight must step secops -> firewall');
  dispatchKey('Escape');
  assert(!lg.isSpotlightOpen(), 'Escape must close active LicenseGuide Spotlight');
  dispatchKey('M');
  assert(window.SP.App.getState().licensingViewMode === 'detail',
    'Shortcut M on Tab 3 must toggle presentation -> detail');

  // Jump from Tab 3 directly to Tab 4 Firewall Matrix & inspect 30 features + 4 tiers
  lgView.querySelectorAll('[data-lg-action]').filter(function (b) {
    return b.getAttribute('data-lg-action') === 'jump-compare';
  })[0].dispatchEvent({ type: 'click' });
  var epcView = __domById['sp-view-container'];
  assert(window.SP.App.getState().activeTab === 'epp-compare' &&
         window.SP.EppCompare.getState().subView === 'firewall-matrix' &&
         ((epcView.innerHTML || '').match(/data-epc-fw-stt="/g) || []).length === 30 &&
         (epcView.innerHTML || '').indexOf('Base License') !== -1 &&
         (epcView.innerHTML || '').indexOf('Xstream Protection Plus') !== -1,
    'Jumping from LicenseGuide Firewall to Tab 4 must open firewall-matrix with 30 features and 4 tiers');
  assertNoForbidden(epcView.innerHTML || '', 'Firewall Matrix Tab 4 DOM');

  // Reset EpCompare to default matrix and restore wheel tab
  window.SP.EppCompare.setSubView('matrix');
  window.SP.App.setActiveTab('wheel');
})();

report.wheel17StepDeg = Number(expectedStep17.toFixed(4));
report.isStandalone = !!window.SP_IS_STANDALONE;
report.errors = errors;
JSON.stringify(report);
"""
    active_checks_js = custom_checks_js if custom_checks_js is not None else checks_js
    active_checks_js = active_checks_js.replace("__EXPECTED_IDS__", json.dumps(EXPECTED_PRODUCT_IDS)).replace(
        "__EXPECTED_EXTRA_ICONS__", json.dumps(EXPECTED_EXTRA_ICONS)
    ).replace("__FORBIDDEN_TOKENS__", json.dumps(FORBIDDEN_MODE_TOKENS)).replace(
        "__FORBIDDEN_HEXES__", json.dumps(FORBIDDEN_DARK_HEXES)
    )

    parts = [mock_dom_js]
    if pre_boot_js:
        parts.append(pre_boot_js)
    parts.extend(eval_lines)
    parts.append(active_checks_js)
    return "\n".join(parts)


def run_jxa_check(label: str, jxa_source: str, failures: list[str]) -> dict:
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write(jxa_source)
        temp_path = Path(tf.name)
    try:
        proc = subprocess.run(
            [OSASCRIPT_BIN, "-l", "JavaScript", str(temp_path)],
            capture_output=True,
            text=True,
            check=False,
        )
    finally:
        temp_path.unlink(missing_ok=True)

    if proc.returncode != 0:
        failures.append(f"{label} osascript execution failed (rc={proc.returncode}): {proc.stderr.strip()}")
        return {}

    raw_out = proc.stdout.strip()
    try:
        data = json.loads(raw_out)
    except json.JSONDecodeError as exc:
        failures.append(f"{label} invalid JSON from osascript: {exc}; output={raw_out[:300]}")
        return {}

    if data.get("errors"):
        for err in data["errors"]:
            failures.append(f"{label}: {err}")
    return data


def check_js_and_bundle_runtime(failures: list[str]) -> list[str]:
    summaries = []
    js_paths = [ROOT_DIR / rel for rel in EXPECTED_JS_ORDER]
    src_report = run_jxa_check("Source JS suite", build_jxa_runner(js_paths=js_paths), failures)
    if src_report:
        counts = src_report.get("counts", {})
        summaries.append(
            "Source JS + DOM Runtime (osascript): "
            f"{counts.get('productsTotal')}/16 products (0..15 clockwise exact), "
            f"{counts.get('categories')} cats, {counts.get('useCases')} useCases, "
            f"{counts.get('coreLayers')} coreLayers, {counts.get('iconsTotal')} icons, "
            f"{counts.get('industryPresets')} industryPresets, "
            f"{counts.get('models')} registered models + synthetic test-autolayout, "
            f"{counts.get('licensingProducts')}/16 licensing products ({counts.get('licensingXgsTiers')} XGS tiers), "
            f"{counts.get('eppCompareFeatures')} EPP-compare features, "
            f"N=17 wheel step={src_report.get('wheel17StepDeg')}°"
        )

    offline_html = OFFLINE_PATH.read_text(encoding="utf-8")
    inline_scripts = re.findall(r"<script\b[^>]*>(.*?)</script>", offline_html, flags=re.IGNORECASE | re.DOTALL)
    inline_scripts = [s for s in inline_scripts if s.strip()]
    bundle_report = run_jxa_check("Offline bundle suite", build_jxa_runner(inline_scripts=inline_scripts), failures)
    if bundle_report:
        if not bundle_report.get("isStandalone"):
            failures.append("Offline bundle did not set window.SP_IS_STANDALONE = true")
        summaries.append(
            f"Offline Bundle Runtime (osascript): {len(inline_scripts)} script blocks evaluated, "
            f"isStandalone={bundle_report.get('isStandalone')}, N=16 & N=17 verified"
        )
    cold_boot_pre_js = r"""
window.location.hash = '#tab=bom';
window.localStorage.setItem('sp_portfolio_licensing_v1', JSON.stringify({
  multiSite: true,
  hoUsers: 140,
  hoHa: 'ha-ap',
  servers: 16,
  term: '2y',
  branches: [{ id: 'cb-1', name: 'CN Hải Phòng', users: 60, ha: 'single' }],
  fwPackage: 'xstream',
  fwLoadProfile: 'standard',
  selectedIds: ['sophos-endpoint', 'sophos-firewall']
}));
"""
    cold_boot_checks_js = r"""
var errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}
var st = window.SP.App ? window.SP.App.getState() : null;
var viewHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(st && st.activeTab === 'bom', 'Cold boot #tab=bom failed: activeTab=' + (st && st.activeTab));
assert(viewHtml.indexOf('CN Hải Phòng') !== -1 && viewHtml.indexOf('200') !== -1,
  'Cold boot #tab=bom must restore localStorage Multi-Site branch (CN Hải Phòng) and total 200 Users');
JSON.stringify({ errors: errors, activeTab: st && st.activeTab });
"""

    src_cold = run_jxa_check(
        "Source JS cold-boot #tab=bom",
        build_jxa_runner(js_paths=js_paths, pre_boot_js=cold_boot_pre_js, custom_checks_js=cold_boot_checks_js),
        failures,
    )
    bundle_cold = run_jxa_check(
        "Offline bundle cold-boot #tab=bom",
        build_jxa_runner(inline_scripts=inline_scripts, pre_boot_js=cold_boot_pre_js, custom_checks_js=cold_boot_checks_js),
        failures,
    )
    if src_cold and bundle_cold and not failures:
        summaries.append("Cold Boot (#tab=bom + localStorage Multi-Site reload): Source JS & Offline Bundle verified")

    lg_cold_pre_js = "window.location.hash = '#tab=licensing';"
    lg_cold_checks_js = r"""
var errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}
var st = window.SP.App ? window.SP.App.getState() : null;
var viewHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(st && st.activeTab === 'licensing', 'Cold boot #tab=licensing failed: activeTab=' + (st && st.activeTab));
assert(viewHtml.indexOf('Sophos Firewall XGS') !== -1 &&
       viewHtml.indexOf('Security Operations') !== -1,
  'Cold boot #tab=licensing must render SP.LicenseGuide presentation stage');
JSON.stringify({ errors: errors, activeTab: st && st.activeTab });
"""
    src_lg_cold = run_jxa_check(
        "Source JS cold-boot #tab=licensing",
        build_jxa_runner(js_paths=js_paths, pre_boot_js=lg_cold_pre_js, custom_checks_js=lg_cold_checks_js),
        failures,
    )
    bundle_lg_cold = run_jxa_check(
        "Offline bundle cold-boot #tab=licensing",
        build_jxa_runner(inline_scripts=inline_scripts, pre_boot_js=lg_cold_pre_js, custom_checks_js=lg_cold_checks_js),
        failures,
    )
    if src_lg_cold and bundle_lg_cold and not failures:
        summaries.append("Cold Boot (#tab=licensing LicenseGuide): Source JS & Offline Bundle verified")

    epc_cold_pre_js = "window.location.hash = '#tab=epp-compare';"
    epc_cold_checks_js = r"""
var errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}
var st = window.SP.App ? window.SP.App.getState() : null;
var viewHtml = (__domById['sp-view-container'] && __domById['sp-view-container'].innerHTML) || '';
assert(st && st.activeTab === 'epp-compare', 'Cold boot #tab=epp-compare failed: activeTab=' + (st && st.activeTab));
assert((viewHtml.match(/data-epc-stt="/g) || []).length === 74 &&
       viewHtml.indexOf('$1M Breach Protection Warranty') !== -1 &&
       viewHtml.indexOf('sp-epc-controls') === -1,
  'Cold boot #tab=epp-compare must render all 74 features without filter toolbar');
JSON.stringify({ errors: errors, activeTab: st && st.activeTab });
"""
    src_epc_cold = run_jxa_check(
        "Source JS cold-boot #tab=epp-compare",
        build_jxa_runner(js_paths=js_paths, pre_boot_js=epc_cold_pre_js, custom_checks_js=epc_cold_checks_js),
        failures,
    )
    bundle_epc_cold = run_jxa_check(
        "Offline bundle cold-boot #tab=epp-compare",
        build_jxa_runner(inline_scripts=inline_scripts, pre_boot_js=epc_cold_pre_js, custom_checks_js=epc_cold_checks_js),
        failures,
    )
    if src_epc_cold and bundle_epc_cold and not failures:
        summaries.append("Cold Boot (#tab=epp-compare): Source JS & Offline Bundle verified")
    return summaries


def check_live_http(failures: list[str]) -> list[str]:
    handler = functools.partial(QuietHandler, directory=str(ROOT_DIR))
    try:
        server = ReusableTCPServer(("127.0.0.1", 0), handler)
    except OSError as exc:
        failures.append(f"Live HTTP server bind failed on 127.0.0.1: {exc}")
        return []
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    checked_paths = [
        "/",
        "/index.html",
        "/manifest.webmanifest",
        "/sw.js",
        "/dist/Sophos-Portfolio-VN-Offline.html",
    ] + [
        "/" + p for p in EXPECTED_CSS_ORDER + EXPECTED_JS_ORDER
    ]
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    ok_count = 0
    try:
        for path in checked_paths:
            url = f"http://127.0.0.1:{port}{path}"
            req = urllib.request.Request(url, method="GET")
            try:
                with opener.open(req, timeout=5) as resp:
                    status = resp.status
                    body = resp.read().decode("utf-8")
            except (urllib.error.URLError, OSError) as exc:
                failures.append(f"HTTP GET {path} failed: {exc}")
                break
            if status != 200 or not body:
                failures.append(f"HTTP GET {path} returned status={status}, len={len(body)}")
                continue
            if path in ("/", "/index.html") and 'id="app"' not in body:
                failures.append(f"HTTP GET {path} missing id='app'")
                continue
            if path == "/dist/Sophos-Portfolio-VN-Offline.html" and "window.SP_IS_STANDALONE = true;" not in body:
                failures.append("HTTP GET offline bundle missing window.SP_IS_STANDALONE")
                continue
            ok_count += 1
    finally:
        server.shutdown()
        server.server_close()

    if ok_count == len(checked_paths):
        return [f"Live HTTP Check (127.0.0.1:{port}): {ok_count}/{len(checked_paths)} endpoints returned 200 OK"]
    return []


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate Sophos Portfolio VN")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--no-http", action="store_true", help="Skip live HTTP server check")
    group.add_argument("--http-only", action="store_true", help="Run only live HTTP server check")
    args = parser.parse_args()

    failures: list[str] = []
    summaries: list[str] = []

    if not args.http_only:
        summaries.extend(check_files(failures))
        if not failures:
            summaries.extend(check_html_and_ids(failures))
            summaries.extend(check_offline_purity(failures))
            summaries.extend(check_js_and_bundle_runtime(failures))

    if not args.no_http and not failures:
        summaries.extend(check_live_http(failures))

    print("=== Sophos Portfolio VN Validation Report ===")
    for line in summaries:
        print(f"[PASS] {line}")

    if failures:
        for err in failures:
            print(f"[FAIL] {err}", file=sys.stderr)
        return 1

    print("[PASS] ALL CHECKS PASSED 100%")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
