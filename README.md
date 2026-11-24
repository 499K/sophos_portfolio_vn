# Sophos Portfolio VN

> Ứng dụng web tương tác giới thiệu **Hệ sinh thái Bảo mật Sophos Fusion (2026)** dành cho đội ngũ **Sales / Pre-Sales / Partner Sophos tại Việt Nam** — hỗ trợ trình chiếu trực tiếp online hoặc chạy hoàn toàn offline trong 1 tệp HTML duy nhất.

**Truy cập ngay:** [https://499k.github.io/sophos_portfolio_vn/](https://499k.github.io/sophos_portfolio_vn/) · **Phiên bản:** `v2.6.0` · **Lịch sử thay đổi:** [CHANGELOG.md](CHANGELOG.md)

---

## Bắt đầu nhanh cho Sophos Team

| Tình huống sử dụng | Cách mở |
| :--- | :--- |
| **Trình chiếu Online (khuyên dùng cho team)** | Mở trực tiếp [https://499k.github.io/sophos_portfolio_vn/](https://499k.github.io/sophos_portfolio_vn/) trên trình duyệt bất kỳ — không cần cài đặt. |
| **Trình bày Offline (không có Wi-Fi)** | Mở tệp [`dist/Sophos-Portfolio-VN-Offline.html`](dist/Sophos-Portfolio-VN-Offline.html) bằng Chrome, Edge, Safari hoặc Firefox. Có thể gửi thẳng file này qua Email, Teams, Zalo hoặc USB. |

---

## 3 phân hệ chính

| Phím | Phân hệ | Mục đích sử dụng | Điểm nổi bật |
| :---: | :--- | :--- | :--- |
| `1` | **Sơ đồ Hệ sinh thái** | Giới thiệu tổng quan **Sophos Fusion** (16 giải pháp & 4 lớp lõi đồng tâm) | Hỗ trợ 2 chế độ **`Chi tiết`** \| **`Thuyết trình`** (`M`): chế độ `Chi tiết` chia đôi màn hình kèm bảng Inspector xem trước khi rê chuột & ghim chi tiết 5 mục; chế độ `Thuyết trình` mở rộng toàn khung kèm dock **4 Lớp lõi**, **chỉ số Fusion** (`625K+`, `500+`, `~89s`), chấm hổ phách nhận diện Add-on, **Thẻ kính mờ** khi rê chuột, **Spotlight** chuyển bước (`←`/`→`) và Ngăn chi tiết (`Drawer`) |
| `2` | **Sophos Fusion** | Trình bày kiến trúc hợp nhất **SOPHOS FUSION** (*Managed by Customers \| Partners \| Sophos*) | Sơ đồ tương tác **4 tầng** (*Services*, *Threat Prevention and Controls*, *Threat Intelligence*, *Unified Context Lake*), **7 nhóm**, **31 thành phần** (kèm khối *500+ Third Party Integrations*) và nền tảng đáy *AI-Native Defense System* (`46` nút tương tác); lọc theo **3 mô hình vận hành**; hỗ trợ đầy đủ 2 chế độ **`Chi tiết`** (Inspector xem trước, ghim & thẻ nổi khi rê nút khác) và **`Thuyết trình`** (thẻ nổi kính mờ, Spotlight `←`/`→` & mở Drawer liên kết chéo sang 16 giải pháp) |
| `3` | **Mô hình Triển khai** | Demo kiến trúc bảo mật 2.5D trực quan | 3 mô hình tương tác (*Hạ tầng Bảo mật Mạng*, *Synchronized Security 5 kịch bản Heartbeat™ cho Branch, VPN Remote & HO*, *ZTNA với Entra ID & Active Directory*), Pan/Zoom, kịch bản lưu lượng, nút **`⤢ Toàn bề ngang`** / **`◧ Hiện mô tả`** và **`🔗 Copy Link`** chia sẻ đúng góc nhìn |

> **Lưu ý:** Hai phân hệ cũ *Danh mục & Tư vấn* và *So sánh Giải pháp* hiện được tạm gỡ khỏi thanh điều hướng và phím tắt để tinh gọn trải nghiệm trình chiếu; mã nguồn/dữ liệu gốc vẫn được lưu giữ an toàn trong kho mã nguồn để phục vụ khôi phục khi cần.

---

## Phím tắt & Mẹo thuyết trình

| Thao tác / Phím tắt | Chức năng |
| :--- | :--- |
| `1` `2` `3` | Chuyển nhanh giữa 3 phân hệ (*Sơ đồ Hệ sinh thái*, *Sophos Fusion*, *Mô hình Triển khai*) |
| `M` | Đổi chế độ **`Chi tiết`** ↔ **`Thuyết trình`** trên Tab `1` (*Sơ đồ Hệ sinh thái*) và Tab `2` (*Sophos Fusion*) |
| `←` / `→` | Chuyển bước kế tiếp/trước đó khi đang mở **Spotlight** ở chế độ `Thuyết trình` (Tab `1` & Tab `2`) |
| `Alt + 1..9` | Chuyển nhanh giữa các mô hình trên Tab `3` (*Mô hình Triển khai*) |
| **Toàn màn hình (Fullscreen Auto-Reveal)** | Bấm nút **`Toàn màn hình`** trên Header để tràn viền trình chiếu; thanh điều khiển tự trượt gọn thành thẻ mảnh **`Toàn màn hình · Esc`** ở mép trên — rê chuột lên mép trên màn hình hoặc bấm vào thẻ để hiện lại thanh chuyển 3 tab / nút **`Thoát (Esc)`** |
| `Esc` | Đóng tuần tự Ngăn chi tiết (`Drawer`) → Spotlight (Tab `1`/`2`) → Toàn màn hình (`Fullscreen`) → Bỏ chọn/bỏ ghim hiện tại |

---

## Dành cho quản trị & phát triển dự án

<details>
<summary><strong>Chạy cục bộ, Build Offline, Kiểm thử & Deploy GitHub Pages</strong></summary>

### Chạy cục bộ từ mã nguồn
```bash
python3 -m http.server 8080
# Mở http://localhost:8080
```

### Build bản Offline & Kiểm thử QA
Sau khi chỉnh sửa `src/` hoặc `index.html`:
```bash
python3 scripts/build_offline.py
python3 scripts/validate.py
```
- `build_offline.py` đóng gói toàn bộ CSS/JS nội bộ (`5` CSS + `19` JS) vào `dist/Sophos-Portfolio-VN-Offline.html` (`0` phụ thuộc CDN ngoài), đồng thời tự nhúng siêu dữ liệu phiên bản (`window.SP_APP_VERSION`, `SP_APP_META`) để hiển thị ở thẻ tag nhỏ trên Header.
- `validate.py` kiểm tra toàn vẹn `28` tệp dự án, đồng bộ phiên bản (`src/app.js` · `CHANGELOG.md` · `README.md`), Offline Purity, runtime JS/DOM cho đủ 3 phân hệ (bao gồm 46 nút & 2 chế độ của Tab `Sophos Fusion`), Multi-Model Linter (3 mô hình) và `27` endpoint HTTP (`200 OK`).

### Deploy web mới cho team (GitHub Pages CI/CD)
Workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) tự động xuất bản `index.html` (kèm cache-busting `?v=<tag>` và tự nhúng siêu dữ liệu phiên bản Online) và `src/` lên GitHub Pages mỗi khi push tag `v*` (hoặc bấm **Run workflow** trong tab **Actions**):
```bash
git tag v2.x.x
git push origin v2.x.x
```

### Cấu trúc thư mục chính
```text
├── index.html                        # Trang chính (HTML5 thuần, nạp 5 CSS + 19 JS)
├── src/
│   ├── app.js                        # Bộ định tuyến 3 tab, thanh Fullscreen Auto-Reveal & phím tắt
│   ├── components/                   # Thành phần giao diện (wheel.js, fusion.js, drawer.js, icons.js),
│   │                                 # động cơ sơ đồ 2.5D (diagram/, 4 tệp) & catalog.js (tạm ẩn)
│   ├── data/                         # Dữ liệu hệ sinh thái (taxonomy.js, products-*.js), Sophos Fusion (fusion.js),
│   │                                 # mô hình triển khai (models/, 4 tệp) & comparisons.js (tạm ẩn)
│   └── styles/                       # 5 tệp CSS (base.css, wheel.css, fusion.css, network3d.css,
│                                     # cùng catalog.css dùng chung style cho Drawer & huy hiệu)
├── dist/Sophos-Portfolio-VN-Offline.html  # Bản đơn tệp chạy Offline
├── scripts/                          # build_offline.py & validate.py
└── .github/workflows/                # CI/CD deploy GitHub Pages theo tag v*
```

> Xem thêm quy ước phát triển & làm việc đa Agent tại [AGENTS.md](AGENTS.md) và chi tiết từng phiên bản tại [CHANGELOG.md](CHANGELOG.md).

</details>
