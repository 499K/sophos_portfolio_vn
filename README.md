# Sophos Portfolio VN

> Ứng dụng web tương tác giới thiệu **Hệ sinh thái Bảo mật Sophos Fusion (2026)** cho đội ngũ **Sales / Pre-Sales / Partner Sophos tại Việt Nam** — hỗ trợ trình chiếu online hoặc chạy hoàn toàn offline trong một tệp HTML duy nhất.

**Truy cập ngay:** [https://499k.github.io/sophos_portfolio_vn/](https://499k.github.io/sophos_portfolio_vn/) · **Phiên bản:** `v2.8.0` · **Lịch sử thay đổi:** [CHANGELOG.md](CHANGELOG.md)

---

## Bắt đầu nhanh cho Sophos Team

| Tình huống | Cách mở |
| :--- | :--- |
| **Online (khuyên dùng)** | Mở [https://499k.github.io/sophos_portfolio_vn/](https://499k.github.io/sophos_portfolio_vn/) — tự lưu **PWA Offline Cache** sau lần đầu và cài được lên iPad / Laptop như app riêng. |
| **Offline (không Wi-Fi)** | Mở [`dist/Sophos-Portfolio-VN-Offline.html`](dist/Sophos-Portfolio-VN-Offline.html) bằng Chrome, Edge, Safari hoặc Firefox (gửi trực tiếp qua Email / Zalo / Teams / USB). |

---

## 6 phân hệ chính

| Phím | Phân hệ | Mục đích | Điểm nổi bật |
| :---: | :--- | :--- | :--- |
| `1` | **Fusion** | Vòng tròn tổng quan **Sophos Fusion** (16 giải pháp & 4 lớp lõi) | Vòng tròn tương tác 2 chế độ **`Chi tiết`** \| **`Thuyết trình`** (`M`): tô **xanh lá** (`✓`) các gói kế thừa (*EDR→Endpoint*, *XDR→Endpoint+EDR*, *MDR→Endpoint+EDR+XDR*), chấm cam Add-on, **16/16 thẻ Visual Bento**, **Trình chiếu Toàn màn hình (`F`) cho toàn bộ 16/16 giải pháp** & nối thẳng sang Tab `3`/`4`/`6`. |
| `2` | **Hệ sinh thái** | Sơ đồ kiến trúc nền xanh dương **SOPHOS FUSION** (*Customers \| Partners \| Sophos*) | 4 tầng, 7 nhóm, 31 thành phần & nền tảng *AI-Native Defense System* (`46` nút tương tác); lọc 3 mô hình quản trị; đồng bộ tô **xanh lá** / **cam**, **31/31 thành phần + 2 thanh nền tảng Visual Bento**, Spotlight trình chiếu (`←`/`→`) & nối thẳng Tab `3`/`4`/`6`. |
| `3` | **Licensing** | Trình bày trực quan **Firewall XGS & Security Operations** (`#tab=licensing`) | Giao diện sáng trắng hỗ trợ `Chi tiết` \| `Thuyết trình` (`M`): **(01) Firewall XGS** (bảng 4 gói × 8 mô-đun, 2 Add-on, thước Model `XGS 88`→`8500` & 3 thẻ HA); **(02) Security Operations** (sơ đồ vòng tròn đồng tâm 5 cấp *Endpoint → EDR → XDR → MDR → MDR Plus*). |
| `4` | **So sánh** | Đối chiếu tính năng & bài toán **MDR vs. SOC** (`#tab=epp-compare`) | 3 chế độ: **`1. Endpoint & MDR (74 mục)`** (5 cấp độ), **`2. Firewall XGS (30 mục)`** (4 gói), **`3. MDR vs Tự xây SOC`** (đối chiếu 2 cột `%` theo `50`–`5.000` User). |
| `5` | **Mô hình Triển khai** | Demo kiến trúc bảo mật 2.5D trực quan (`#tab=network3d`) | 3 mô hình (*Hạ tầng Mạng*, *Synchronized Security 5 kịch bản Heartbeat™*, *ZTNA Entra ID & AD*), Pan/Zoom, kịch bản lưu lượng, nút ẩn/hiện mô tả & **`🔗 Copy Link`**. |
| `6` | **Tư vấn & BOM** | Sizing, lập BOM & xuất **Hồ sơ Đề xuất PDF** cho Sales Engineer (`#tab=bom`) | Nhập quy mô (`Users/Servers`, `12/24/36 MOS`), chọn mẫu **Quy mô** hoặc **5 Ngành dọc**, multi-site `HO/Chi nhánh`, sizing `19` XGS kèm **Kiểm chứng theo Băng thông (WAN / Mbps)** + `15` giải pháp (kèm *NDR 5500*), copy/xuất **`.csv` 9 cột** & **Hồ sơ Đề xuất 1 trang A4**. |

---

## Phím tắt & Thuyết trình

| Phím tắt | Chức năng |
| :--- | :--- |
| `1`–`6` | Chuyển nhanh giữa 6 phân hệ (khi đang mở **Trình chiếu Toàn màn hình**, `1`–`3` chuyển cảnh ngay trong slide) |
| `M` | Chuyển chế độ **`Chi tiết`** ↔ **`Thuyết trình`** trên Tab `1`, `2` và `3` |
| `F` | Bật/thu gọn **Trình chiếu toàn màn hình** cho cả **16/16 giải pháp** trên Tab `1` Fusion |
| `←` / `→` | Chuyển nhanh giải pháp trước / tiếp khi đang mở **Spotlight** (Tab `1`, `2`, `3`) hoặc **Trình chiếu Toàn màn hình** (Tab `1`) |
| `Alt + 1..9` | Đổi nhanh mô hình trên Tab `5` (*Mô hình Triển khai*) |
| **Toàn màn hình** | Tràn viền trình chiếu; thanh điều khiển thu gọn lên mép trên (`Toàn màn hình · Esc`) |
| `Esc` | Đóng tuần tự `Drawer` → `Focus Stage` → `Spotlight` → `Toàn màn hình` → Bỏ chọn hiện tại |

---

## Quản trị & Phát triển dự án

<details>
<summary><strong>Chạy cục bộ, Build Offline, Kiểm thử & Deploy</strong></summary>

### Chạy cục bộ & Build / Kiểm thử
```bash
python3 -m http.server 8080          # Mở http://localhost:8080
python3 scripts/build_offline.py     # Đóng gói dist/Sophos-Portfolio-VN-Offline.html (8 CSS + 22 JS, 0 CDN)
python3 scripts/validate.py          # Chạy toàn bộ QA (cấu trúc tệp, CSP, R3, runtime 6 tab, 35 HTTP 200)
```

### Deploy tự động (GitHub Pages & Cloudflare Pages)
Workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) tự xuất bản bản web (`index.html`, `manifest.webmanifest`, `sw.js` kèm `?v=<tag>` và `src/`) lên GitHub Pages và Cloudflare Pages khi push tag `v*` (hoặc chạy tay trên tab **Actions**):
```bash
git tag v2.x.x && git push origin v2.x.x
```
- **Cloudflare Pages (tùy chọn)**: cần `CLOUDFLARE_ACCOUNT_ID` và `CLOUDFLARE_API_TOKEN`; thiếu 2 secret này job Cloudflare tự bỏ qua không ảnh hưởng GitHub Pages. Tên project mặc định `sophos-portfolio-vn` (ghi đè qua `CLOUDFLARE_PROJECT_NAME`).

### Cấu trúc thư mục
```text
├── index.html                        # Trang chính (HTML5, nạp 8 CSS + 22 JS + manifest)
├── manifest.webmanifest              # Khai báo PWA cài đặt độc lập (icon SVG nội bộ)
├── sw.js                             # Service Worker lưu đệm Offline (Network-First / Cache-First)
├── src/
│   ├── app.js                        # Bộ định tuyến 6 tab, Fullscreen & đăng ký SW
│   ├── components/                   # fusion.js, wheel.js, license-guide.js, epp-compare.js,
│   │                                 # licensing.js, drawer.js, icons.js & diagram/ (4 tệp)
│   ├── data/                         # taxonomy.js, products-*.js, fusion.js, licensing.js, epp-compare.js & models/ (4 tệp)
│   └── styles/                       # 8 tệp CSS (base, fusion, wheel, license-guide, epp-compare, network3d, licensing, drawer)
├── dist/Sophos-Portfolio-VN-Offline.html
├── scripts/                          # build_offline.py & validate.py
└── .github/workflows/                # CI/CD GitHub Pages & Cloudflare Pages
```

> Xem thêm quy ước làm việc tại [AGENTS.md](AGENTS.md) và lịch sử phiên bản tại [CHANGELOG.md](CHANGELOG.md).

</details>
