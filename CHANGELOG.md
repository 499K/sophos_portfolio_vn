# Changelog — Sophos Portfolio VN

Mọi thay đổi đáng chú ý của dự án **Sophos Portfolio VN** được ghi nhận theo chuẩn [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) và quy ước đánh số phiên bản [Semantic Versioning](https://semver.org/).

Tệp phân phối độc lập chạy Offline: `dist/Sophos-Portfolio-VN-Offline.html`.

---

## [2.7.4] - 2026-11-26

*(Gắn tag `v2.7.4`, phát triển tiếp sau bản `v2.7.3`)*

### Tính năng mới (Added)
- **Tùy chọn phần cứng `Sophos NDR 5500` & `License IDS/IPS` trên thẻ `Sophos NDR` (`src/data/licensing.js`, `src/components/licensing.js`, `src/styles/licensing.css`, `src/data/products-right.js`)**:
  - Bổ sung chọn cảm biến `Sensor VM` | `NDR 5500 Copper` | `NDR 5500 Fiber`, bộ đếm số lượng thiết bị `1..100` (tự động xuất `Sophos NDR 5500 Appliance - EU/UK power cord` và `Enhanced Support` khớp thời hạn `12/24/36 MOS`), nút bật **License IDS/IPS** (*Active Inline*) và hỗ trợ gỡ nhanh từng hạng mục trực tiếp trên khung *Xem trước BOM*.
- **Bộ mẫu Giải pháp theo Ngành dọc (`INDUSTRY_PRESETS`) trên Tab `3` (`Licensing`) (`src/data/licensing.js`, `src/components/licensing.js`, `src/styles/licensing.css`)**:
  - Bổ sung dải 5 mẫu Ngành dọc đặc thù tại Việt Nam ngay dưới Bước 1 (cạnh hàng nút mẫu nhanh *Theo quy mô*): **Tài chính – Chứng khoán**, **Sản xuất – Khu công nghiệp**, **Chuỗi Bán lẻ Đa điểm**, **Công nghệ & Hybrid SaaS** và **Y tế – Giáo dục**.
  - Mỗi mẫu được kiểm chứng khớp 100% điều kiện tiên quyết cấp phép Sophos 2026 (`0` cảnh báo thiếu nền tảng), tự động điền quy mô tham chiếu, hiển thị khung tóm tắt *Thách thức trọng tâm* & *Kiến trúc Sophos khuyến nghị* ngay tại Bước 1 và tự động truyền ngữ cảnh ngành sang Hồ sơ Đề xuất PDF.
- **Mục con `3. Hồ sơ Đề xuất (PDF)` (`1-Page Executive Proposal`) trên Tab `3` (`src/components/licensing.js`, `src/styles/licensing.css`)**:
  - Thêm chế độ xem trước chuẩn khổ A4 ngay trên thanh điều hướng Tab `3`, đi kèm thanh tùy biến thông tin không in (*Tên Khách hàng / Dự án*, *Đơn vị tư vấn*, *Ghi chú trọng tâm*) và nút `In / Lưu PDF Hồ sơ Đề xuất`.
  - Mặc định tối ưu gọn trên 1 trang A4 (Tiêu đề khách hàng, KPI quy mô, Bối cảnh/Thách thức, Trụ cột kiến trúc, Khối điểm nhấn tối ưu TCO `%` `Sophos MDR 24/7 vs. SOC Nội bộ` tự động hiện khi chọn `Sophos MDR`, và Bảng BOM rút gọn), kèm công tắc tùy chọn **`+ Kèm Phụ lục mô tả kỹ thuật SKU (Trang 2)`** ngắt trang sạch sẽ cho bộ phận Kỹ thuật.
- **PWA Offline Cache đầy đủ cho bản Online (`manifest.webmanifest`, `sw.js`, `index.html`, `src/app.js`, `.github/workflows/deploy-pages.yml`)**:
  - Bổ sung `manifest.webmanifest` (icon khiên Sophos SVG nội bộ không CDN) và Service Worker `sw.js` (`Network-First` cho app shell & HTML, `Cache-First` cho tài nguyên tĩnh gắn mã phiên bản `?v=`, tự động dọn cache cũ khi nâng cấp), cùng chính sách CSP mở hẹp nội bộ cho bản Online (`connect-src 'self'; worker-src 'self'; manifest-src 'self'`) trong khi vẫn giữ `connect-src 'none'` và gỡ manifest ở bản đơn tệp Offline (`scripts/build_offline.py`).

### Thay đổi & Cải tiến (Changed)
- **Thêm nút xóa nhanh `✕` trên khung `Xem trước BOM` & cân đối 5 thẻ `Theo ngành dọc` (`src/components/licensing.js`, `src/data/licensing.js`, `src/styles/licensing.css`)**:
  - Đặt nút `✕` nhỏ ngang hàng bên phải từng dòng trong khung **Xem trước BOM** giúp loại bỏ nhanh sản phẩm (hoặc tách riêng từng Firewall Add-on mà không xóa nhầm Firewall XGS) ngay tại Bước 1–2.
  - Chuẩn hóa độ dài nhãn quy mô 5 thẻ ngành dọc (`23–26` ký tự) kèm lớp `.sp-lic-ind-tok` (`white-space: nowrap`) và `height: 100%; align-items: center` giúp cả 5 thẻ cân đối đều nhau trên 1 dòng.

### Loại bỏ (Removed)
- **Dọn mã nguồn cũ `catalog.js`, `comparisons.js` và CSS không còn dùng (`src/components/catalog.js`, `src/data/comparisons.js`, `src/styles/catalog.css`, `index.html`, `src/app.js`)**: Gỡ bỏ vĩnh viễn 2 mô-đun JS đã ngừng sử dụng và cắt gọn `1.024` dòng CSS dư thừa của giao diện Catalog/Comparisons cũ khỏi `src/styles/catalog.css` (giữ nguyên style dùng chung cho `SP.Drawer`, `Inspector` và huy hiệu).

---

## [2.7.3] - 2026-11-26

*(Gắn tag `v2.7.3`, phát triển tiếp sau bản `v2.7.2`)*

### Thay đổi & Cải tiến (Changed)
- **Gia cố bảo mật chiều sâu cho HTML, đóng gói Offline, DOM XSS & CI/CD (`index.html`, `scripts/build_offline.py`, `src/components/icons.js`, `src/components/diagram/*.js`, `.github/workflows/deploy-pages.yml`)**:
  - Bổ sung `<meta http-equiv="Content-Security-Policy">` tự chứa (`connect-src 'none'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`) cho cả bản Online và Offline.
  - Chuyển kiểm tra ranh giới đường dẫn trong `scripts/build_offline.py` sang `Path.is_relative_to()`, thoát thẻ `</script>` vô điều kiện theo chuẩn HTML5 script-data và kiểm tra cân bằng cặp thẻ `<script>`.
  - Escape đầy đủ thuộc tính và chặn truy xuất khóa `Object.prototype` trong `SP.renderIcon`, `renderLicIcon` cùng các hàm `esc()` của sơ đồ 2.5D; thay thế `sed` nội suy biến shell trong `deploy-pages.yml` bằng bước Python kiểm tra định dạng phiên bản nghiêm ngặt.
- **Mở rộng bộ kiểm thử QA & đồng bộ quy chuẩn thuật ngữ R3 toàn kho mã (`scripts/validate.py`, `src/components/diagram/diagram-inspector.js`, `src/data/models/*.js`, `src/data/comparisons.js`, `README.md`)**: Mở rộng quét thuật ngữ R3 lên toàn bộ `23` tệp JS (chuẩn hóa `lây lan ngang`, `tệp`, gỡ chú thích lịch sử thừa), xử lý gọn lỗi socket trong `check_live_http` và bổ sung bộ kiểm thử hồi quy bảo mật/logic (`F-01` → `F-11`).
- **Hỗ trợ Dual-Deploy song song lên GitHub Pages & Cloudflare Pages theo tag `v*` (`.github/workflows/deploy-pages.yml`, `src/app.js`, `scripts/validate.py`, `README.md`)**: Tách workflow thành 2 job độc lập `deploy-github-pages` và `deploy-cloudflare-pages` (`cloudflare/wrangler-action@v3` với `_headers` cache/bảo mật, dùng `secrets.CLOUDFLARE_ACCOUNT_ID`, `secrets.CLOUDFLARE_API_TOKEN`, mặc định `sophos-portfolio-vn` hoặc `vars.CLOUDFLARE_PROJECT_NAME`), đồng thời bổ sung nhận diện `Online (Cloudflare Pages)` trong `getBuildInfo()` khi chạy trên `*.pages.dev` hoặc `meta.host === 'cloudflare-pages'`.

### Sửa lỗi (Fixed)
- **Chống CSV Formula Injection (CWE-1236) & khắc phục lỗi `#NAME?` trên Microsoft Excel khi xuất BOM `.csv` (`src/components/licensing.js`)**: Trung hòa các ô bắt đầu bằng `=`, `+`, `-`, `@`, `\t`, `\r` trong `csvEscape()` và chuyển ký tự đầu dòng mô tả Firewall trong CSV sang dấu `•` thay vì `+`.
- **Khắc phục cảnh báo thiếu tải sai trên 4 dòng phần cứng 1U 2026 (`XGS 2380`, `XGS 3380`, `XGS 4580`, `XGS 5580`) & đồng bộ giao diện Licensing (`src/components/licensing.js`, `src/data/licensing.js`)**: Đối chiếu trực tiếp trần chịu tải thực tế theo từng chế độ (`maxStandard`, `maxXstream`, `maxFullStack`) khi chọn tay model, hiển thị động ngưỡng `> 6.000 / 6.500 / 7.000 Users`, cập nhật tức thời danh sách SKU Switch/AP6 kèm bảo toàn nhãn `'Chuyển sang'`, đối chiếu sâu trạng thái mẫu nhanh (`matchesPreset`) và dọn listener `fwLoadProfile` không dùng.
- **Khôi phục cổng Ethernet & đèn LED mặt trước của `ztna-gateway`, sửa Clipboard trên `file://` & giữ con trỏ máy tính SOC (`src/components/diagram/diagram-sprites.js`, `src/components/diagram/diagram-engine.js`, `src/components/licensing.js`, `src/components/epp-compare.js`, `src/app.js`)**: Truyền đúng cấu hình object vào `renderIsoPorts()` cho `ztna-gateway` trên Mô hình 3; bổ sung fallback `document.execCommand('copy')` khi `navigator.clipboard.writeText` từ chối bất đồng bộ hoặc chạy qua `file://`; cập nhật tại chỗ kết quả máy tính SOC ở Tab `(4)` để không làm mất con trỏ/thanh trượt khi đang nhập liệu; và làm chính xác nhãn môi trường `Online` trong `getBuildInfo()`.

---

## [2.7.2] - 2026-11-26

*(Gắn tag `v2.7.2`, phát triển tiếp sau bản `v2.7.1`)*

### Thay đổi & Cải tiến (Changed)
- **Hiển thị mặc định mô tả chi tiết trên Bảng BOM & gỡ nút chuyển `Chi tiết | Rút gọn` (`src/components/licensing.js`, `src/styles/licensing.css`, `scripts/validate.py`, `README.md`)**: Luôn hiển thị đầy đủ chi tiết cột `Mô tả sản phẩm` trong Bảng BOM chuẩn báo giá Sophos, loại bỏ cụm nút chuyển `Mô tả: Chi tiết | Rút gọn` và CSS thu gọn `.is-desc-compact`.
- **Giới hạn các Mẫu nhanh Tab `(3)` `Licensing` chỉ chọn Firewall & Endpoint (`src/data/licensing.js`, `scripts/validate.py`)**: Cập nhật 3 mẫu nhanh (`SMB`, `Mid-Market`, `Enterprise`) để chỉ tự động tính `Sophos Firewall` và `Sophos Endpoint`, không tự bật thêm các giải pháp bổ trợ khác.
- **Đổi tên, chuyển vị trí Tab `(4)` `Tư vấn & So sánh` & rút gọn mô tả hero (`src/app.js`, `src/components/epp-compare.js`, `src/styles/epp-compare.css`, `scripts/validate.py`, `README.md`)**: Thay nhãn hiển thị cũ *So sánh Endpoint* thành **`Tư vấn & So sánh`**, hoán đổi vị trí để **`Tư vấn & So sánh`** (`epp-compare`) nằm ở **Tab `(4)`** (phím tắt `4`) và **`Mô hình Triển khai`** (`network3d`) nằm ở **Tab `(5)`** (phím tắt `5`), đồng thời rút gọn dòng mô tả phụ trên banner `Bài toán Đầu tư` xuống 1 dòng ngắn gọn.

---

## [2.7.1] - 2026-11-26

*(Gắn tag `v2.7.1`, phát triển tiếp sau bản `v2.7.0`)*

### Tính năng mới (Added)
- **Xây dựng Tab `(5)` tương tác: `So sánh Endpoint` — Bảng So sánh 5 cấp độ Endpoint & Bài toán Đầu tư `Sophos MDR vs. Tự xây SOC 24/7` (`src/data/epp-compare.js`, `src/components/epp-compare.js`, `src/styles/epp-compare.css`)**:
  - **Chế độ `1. Bảng So sánh Tính năng (74 mục)`**: Đối chiếu đầy đủ **74 tính năng** thuộc **8 nhóm năng lực** (*Thu hẹp bề mặt tấn công*, *Ngăn chặn mối đe dọa*, *Phát hiện*, *Điều tra*, *Ứng phó*, *Thu thập & lưu trữ dữ liệu*, *Dịch vụ giám sát & ứng phó sự cố 24/7 (MDR)*, *Tùy chọn mở rộng (Add-on)*) trên **5 cấp độ bảo vệ** (*Sophos Endpoint*, *Sophos EDR*, *Sophos XDR*, *Sophos MDR*, *Sophos MDR Plus*), kèm cột **Nền tảng** (*Windows / macOS / Linux*), 5 thẻ tóm tắt sản phẩm mở nhanh `SP.Drawer` và quy tắc in/xuất PDF (`@media print`).
  - **Chế độ `2. Bài toán Đầu tư: MDR vs Tự xây SOC`**: Thiết kế bố cục **chia đôi 2 cột đối chiếu trực tiếp 1-1** (*Phương án A: Tự xây dựng SOC Nội bộ `100%`* ↔ *Phương án B: Dịch vụ Sophos MDR 24/7*), tự động tính theo số lượng người dùng (`50`–`5.000` Users, `Hạ tầng tiêu chuẩn | Nhiều Server, Cloud & Đa chi nhánh`, `3 năm | 1 năm đầu`) bằng tỷ lệ phần trăm (`%`) trung lập; hiển thị dải tóm tắt kết quả, thước tỷ trọng ngân sách song song ở đầu hai cột và **4 cặp hạng mục đối chiếu** (*Nguồn lực Nhân sự 24/7*, *Công nghệ SIEM & Lưu trữ*, *Thời gian Triển khai & Vận hành*, *Chi phí Duy trì & Ứng phó Sự cố*) với 2 tầng thông tin chuẩn mực cho **Góc nhìn Quản trị** và **Góc nhìn Kỹ thuật** (`FTE`, `GB/TB log/ngày`, `EPS`) tham chiếu dữ liệu Việt Nam & quốc tế (`NCA`, `ITviec`, `TopDev`, `Robert Walters`, `Gartner`, `Forrester`, `ESG`, `Sophos`).

### Thay đổi & Cải tiến (Changed)
- **Tích hợp điều hướng 5 Tab & phím tắt `1`–`5` (`index.html`, `src/app.js`, `src/styles/base.css`)**: Thêm nút `So sánh Endpoint` (`#tab=epp-compare`, phím tắt `5`) vào thanh Header và thanh Fullscreen Auto-Reveal.
- **Cập nhật kiểm thử QA, bản Offline & tài liệu (`scripts/validate.py`, `dist/Sophos-Portfolio-VN-Offline.html`, `README.md`, `CHANGELOG.md`)**: Mở rộng `scripts/validate.py` (`34` tệp, `7` CSS + `23` JS, `33` endpoint HTTP) kiểm thử đầy đủ ma trận 74 tính năng, bố cục 2 cột `SOC Nội bộ vs. Sophos MDR 24/7` và cold-boot `#tab=epp-compare`.

---

## [2.7.0] - 2026-11-25

*(Gắn tag `v2.7.0`, phát triển tiếp sau bản `v2.6.1`)*

### Tính năng mới (Added)
- **Xây dựng Tab `(3)` tương tác: `Licensing` — Tính License Sophos 2026 & Bảng BOM chuẩn báo giá (`src/data/licensing.js`, `src/components/licensing.js`, `src/styles/licensing.css`)**:
  - **Động cơ tính License Sophos 2026 (`SP.Licensing` + `SP.LICENSING_DATA`)**: Bố cục hướng dẫn từng bước trực quan với sub-view gọn **`1. Cấu hình`** (**Bước 1**: nhập `Users`, `Servers` với nút `−`/`+`, thời hạn chuẩn `12 MOS` / `24 MOS` / `36 MOS`, 3 mẫu quy mô nhanh `SMB` / `Mid-Market` / `Enterprise` và chọn `1 Trụ sở chính (HO)` hoặc `Nhiều chi nhánh` kèm chỉnh User & Model XGS từng site → **Bước 2A**: cấu hình `Sophos Firewall XGS` lên trên cùng → **Bước 2B**: chọn giải pháp phần mềm & hạ tầng phụ trợ, tự động tắt bậc Endpoint thấp hơn trong chuỗi `Endpoint → EDR → XDR → MDR`); mặc định tích sẵn **Sophos Endpoint** + **Sophos Firewall** (`Xstream Protection`) ở mức `100` Users / `10` Servers và mở Ngăn chi tiết `SP.Drawer` khi bấm vào sản phẩm.
  - **Khối Sophos Firewall XGS & Multi-Site**: Danh mục **19 dòng XGS (`XGS 88`..`XGS 8500`, bổ sung 4 dòng 1U `XGS 2380`, `XGS 3380`, `XGS 4580`, `XGS 5580`)** theo Datasheet mới nhất (chuẩn hóa thông số cổng `XGS 88`, lưu trữ `M.2`/`SATA-III`/`NVMe SSD`, PoE & nguồn dự phòng, tự động điền hạn mức `Sophos Workspace Protection` `5–500` users cho `Xstream Protection Plus`), giữ nguyên mốc tự động đề xuất theo công thức **3 bảng ngưỡng Users chuẩn `spvn.app`** (`Standard`, `Xstream`, `Xstream + Mail / WAF`), hỗ trợ **dropdown chọn tay Model XGS** trên HO & từng Chi nhánh, loại bỏ hậu tố wireless `w`, dùng dây nguồn `EU/UK power cord`, chế độ HA (`Đơn (1 thiết bị)`, `HA Active-Passive (2 thiết bị)` tự động thêm `Enhanced to Enhanced Plus Support Upgrade` cho `Standard` / `Xstream` — riêng `Xstream Protection Plus` đã gồm sẵn, và `HA Active-Active (2 thiết bị)`) và **2 tùy chọn Firewall Add-ons** (`Email Protection`, `Web Server Protection (WAF)`).
  - **Bảng BOM chuẩn báo giá Sophos tách theo Nhóm Giải pháp & Cột `Mô tả sản phẩm`**: Đưa **`BOM Firewall XGS`** lên **đầu tiên** (*{Model} Security Appliance - EU/UK power cord*, *{Model} {Protection} - XX MOS*, *{Model} Enhanced to Enhanced Plus Support Upgrade - XX MOS*, kèm *Email Protection* / *Web Server Protection*), tiếp theo là **BOM Endpoint & SecOps** (*Sophos Endpoint - User / Server - XX MOS*, *Sophos EDR*, *XDR*, *MDR / MDR Plus* & Add-on SecOps, gọn hóa mô tả SIEM thành **`Next-Gen SIEM:`**), **BOM Workspace, Email & Identity** và **BOM Hạ tầng mạng mở rộng**; thay nhãn viết tắt bằng mô tả Site rõ ràng (`HO · 5.000 Users · HA Active-Passive`, `2 thiết bị · 1 License`), thay cột ghi chú bằng **Mô tả sản phẩm** tiếng Anh súc tích chuẩn báo giá Sophos (đầy đủ cho cả `- User` và `- Server`, kèm nút **`Mô tả: Chi tiết | Rút gọn`**), hỗ trợ **Copy từng nhóm**, **Copy toàn bộ BOM**, xuất **`.csv` 9 cột (UTF-8 BOM)** và **In / Lưu PDF** (`@media print`).

### Thay đổi & Cải tiến (Changed)
- **Tích hợp điều hướng 4 Tab & phím tắt `1`–`4` (`index.html`, `src/app.js`, `src/styles/base.css`)**: Đưa **Licensing** (`licensing`, `#tab=licensing`) vào vị trí Tab `(3)` trên thanh Header và thanh Fullscreen Auto-Reveal, chuyển **Mô hình Triển khai** (`network3d`) sang vị trí Tab `(4)` và bổ sung bảo vệ `isEditableTarget` khi đang nhập liệu.
- **Tinh gọn Tab `(3)` `Licensing` về 2 chế độ xem (`1. Cấu hình` | `2. Bảng BOM`) (`src/components/licensing.js`, `src/styles/licensing.css`, `index.html`)**: Gỡ bỏ mô-đun và chế độ xem Sơ đồ Mạng 2D (`licensing-topology.js`) để tập trung hoàn toàn vào tính License và xuất BOM.
- **Cập nhật kiểm thử QA, bản Offline & tài liệu (`scripts/validate.py`, `dist/Sophos-Portfolio-VN-Offline.html`, `README.md`, `CHANGELOG.md`)**: Cập nhật `scripts/validate.py` (`31` tệp, `6` CSS + `21` JS, `30` endpoint HTTP) cho bộ tính License Sophos 2026 & bảng BOM chuẩn; đóng gói lại `dist/Sophos-Portfolio-VN-Offline.html` và đồng bộ `README.md`.

---

## [2.6.1] - 2026-11-24

*(Phát triển tiếp sau tag `v2.6.0`)*

### Sửa lỗi (Fixed)
- **Khắc phục triệt để hiện tượng nháy màn hình khi nhấn vào các mục trên Tab `(2)` `Sophos Fusion` (và Tab `1`) (`src/styles/base.css`, `src/styles/wheel.css`, `src/styles/fusion.css`, `src/app.js`, `src/components/fusion.js`)**:
  - Giới hạn `animation: spViewFadeIn` chỉ chạy khi chuyển tab ở trình duyệt không hỗ trợ View Transitions (`.sp-view-container.is-tab-entering > *`), loại bỏ tình trạng `opacity: 0 → 1` chạy lại trên toàn khung nền navy `#03114B` mỗi lần nhấp nút.
  - Bỏ qua render thừa trong `setActiveTab(tab)` khi nhấn lại chính tab đang mở, đồng thời chỉ gắn `view-transition-name` (`sp-fusion-wheel` / `sp-fusion-board`) qua class `html.is-vt-mode-switch` lúc chuyển chế độ `Chi tiết` ↔ `Thuyết trình`.
  - Cập nhật DOM tại chỗ (*in-place update*) trong `src/components/fusion.js` khi ghim nút, lọc mô hình, bỏ ghim hoặc chuyển bước Spotlight (`←` / `→`), bảo toàn vị trí cuộn `.sp-fusion-stage` và giúp khối sơ đồ trượt ngang mượt mà không nhấp nháy.

---

## [2.6.0] - 2026-11-24

*(Gắn tag `v2.6.0`, phát triển tiếp sau tag `v2.5.2`)*

### Tính năng mới (Added)
- **Xây dựng Tab `(2)` tương tác: Sơ đồ `SOPHOS FUSION` (`src/data/fusion.js`, `src/components/fusion.js`, `src/styles/fusion.css`, `src/components/drawer.js`)**:
  - Thiết kế sơ đồ kiến trúc hợp nhất **SOPHOS FUSION** kèm thanh phụ đề **`Managed by Customers | Managed by Partners | Managed by Sophos`**, đầy đủ **4 tầng** (`SERVICES`, `THREAT PREVENTION AND CONTROLS`, `THREAT INTELLIGENCE`, `UNIFIED CONTEXT LAKE`), **7 nhóm** (`MANAGED SERVICES`, `ADVISORY SERVICES`, `CONTROLS`, `INTEGRATIONS`, `SECURITY OPERATIONS`, `SOPHOS X-OPS`, `AI, AUTOMATION & ENGINEERING`), **31 thành phần con** (bao gồm khối `500+ Third Party Integrations` cao 2 hàng) và nền tảng đáy **`AI-NATIVE DEFENSE SYSTEM`** (`46` nút tương tác).
  - Chuẩn hóa dữ liệu tiếng Việt bám sát tài liệu chính thức của Sophos cho các hạng mục dịch vụ, vận hành SOC, tình báo mối đe dọa, năng lực AI/tự động hóa và `Unified Context Lake`, không bịa đặt SKU hay số liệu.
  - Bổ sung bộ lọc theo mô hình quản trị (`Mô hình: Tất cả | Managed by Customers | Managed by Partners | Managed by Sophos`) và hỗ trợ đầy đủ 2 chế độ tương tác đồng bộ với Tab `(1)`:
    - **`Chi tiết`**: Bố cục chia đôi màn hình kèm bảng Inspector xem trước khi rê chuột, ghim chi tiết và thẻ nổi xem nhanh (`.sp-hover-popover`) khi rê sang nút khác lúc đang ghim.
    - **`Thuyết trình`**: Sân khấu toàn khung kèm thẻ nổi kính mờ khi rê chuột, hộp thoại **Spotlight** chuyển bước (`← Trước` / `Tiếp →`) và mở **Ngăn chi tiết (`SP.Drawer`)** (`01`–`04`) với liên kết chéo tới 16 giải pháp trên Tab `(1)`.

### Thay đổi & Cải tiến (Changed)
- **Tái cấu trúc điều hướng 3 tab & gỡ tạm Tab `(2)`, `(3)` cũ (`index.html`, `src/app.js`)**:
  - Tạm gỡ `Danh mục & Tư vấn` (`catalog`) và `So sánh Giải pháp` (`comparisons`) khỏi thanh Header, thanh Fullscreen Auto-Reveal (`#sp-presentation-bar`), bảng định tuyến `VALID_TABS` và phím tắt; giữ nguyên các tệp dữ liệu/mã nguồn gốc (`src/components/catalog.js`, `src/data/comparisons.js`, và `src/styles/catalog.css` dùng chung style cho Ngăn chi tiết `Drawer`) trong kho mã nguồn để sẵn sàng khôi phục sau.
  - Đưa **`Mô hình Triển khai`** (`network3d`) lên vị trí Tab `(3)` và cập nhật phím tắt `1`, `2`, `3`, `M` (hỗ trợ cả Tab `1` và Tab `2`), `←` / `→` và thứ tự thoát `Esc`.
- **Rà soát toàn diện câu chữ, thuật ngữ và nhãn giao diện Tab `(1)` (`src/data/taxonomy.js`, `src/data/products-right.js`, `src/data/products-left.js`, `src/components/wheel.js`, `src/components/drawer.js`, `src/app.js`, `index.html`)**:
  - Đồng bộ `<title>`, `<meta name="description">`, tiêu đề Header (`Hệ sinh thái giải pháp Sophos`), tên tab `Sơ đồ Hệ sinh thái`, nút `Toàn màn hình`, nhãn `4 lớp lõi Sophos Fusion`, `Ghim chi tiết`, `Tình huống ứng dụng thực tế` và `Giá trị cho khách hàng`.
  - Chuẩn hóa thuật ngữ kỹ thuật, đơn vị và văn phong tiếng Việt nhất quán: chuẩn hóa `lây lan ngang trong mạng nội bộ (lateral movement)`, thuật toán DGA, `tệp`, `cô lập`, `hộp thư`, `nhấp vào liên kết`, `USD`, đơn vị cấp phép `User và Server` / `(thuê bao 1–3 năm hoặc MSP Flex hằng tháng)`, bỏ viết hoa Title Case tiếng Anh trong tiêu đề tiếng Việt, bỏ lặp `(trước đây là Sophos Central)` và `hơn` trước số có `+`.
  - Đồng bộ cách phân loại và hiển thị huy hiệu `Độc lập / Add-on` giữa `wheel.js` và `drawer.js` (bao gồm `sophos-ndr`, `sophos-itdr` và nhánh `standalone`/`is-addon`).
- **Cập nhật kiểm thử QA, bản Offline và tài liệu (`scripts/validate.py`, `dist/Sophos-Portfolio-VN-Offline.html`, `README.md`, `CHANGELOG.md`)**:
  - Cập nhật `scripts/validate.py` (`28` tệp dự án, `5` CSS + `19` JS, `27` endpoint HTTP) để kiểm thử cấu trúc 3 tab, phím tắt `1`/`2`/`3`/`M`/`←`/`→`/`Esc`, toàn bộ 46 nút và 2 chế độ của Tab `(2)` `Sophos Fusion`, cùng các kiểm tra không hồi quy câu chữ Tab `(1)`.
  - Đóng gói lại `dist/Sophos-Portfolio-VN-Offline.html` và cập nhật `README.md` khớp với ứng dụng 3 tab hiện hành.
- **Nâng cấp giao diện mượt & chuẩn Web Platform 2025/2026 không phụ thuộc thư viện ngoài (`src/app.js`, `src/components/wheel.js`, `src/components/fusion.js`, `src/components/drawer.js`, `src/styles/*.css`)**:
  - Tích hợp **View Transitions API** (`document.startViewTransition` kèm fallback đồng bộ khi không khả dụng hoặc bật `prefers-reduced-motion`) khi chuyển giữa 3 tab (`sp-app-header` giữ ổn định) và khi bật/tắt chế độ `Thuyết trình` trên cả Tab `(1)` (`sp-fusion-wheel`) lẫn Tab `(2)` (`sp-fusion-board`).
  - Áp dụng **CSS `linear()` spring physics** (`--sp-spring`, `--sp-spring-snappy`), **`color-mix(in oklch, ...)`** pha màu động chuẩn cảm nhận theo từng nhóm sản phẩm/tầng Fusion trên thẻ hover & Spotlight, **`@starting-style` + `transition-behavior: allow-discrete`** cho hiệu ứng xuất hiện mượt và đóng trượt êm trên `SP.Drawer` (`.is-closing` hủy hẹn giờ an toàn khi mở lại).
  - Bổ sung **`100dvh`** song song `100vh`, **`@container` queries** (`container-type: inline-size`) trên các khung sân khấu & Inspector của Tab `(1)`, `(2)`, `(3)`, **`ResizeObserver`** tự căn lại `.sp-hover-popover` khi khung thay đổi kích thước, **`animation-timeline: view()`** trên các mục `SP.Drawer`, cùng tinh chỉnh kiểu chữ hiện đại (`text-wrap: balance/pretty`, `tabular-nums`, `scrollbar-gutter: stable`, `color-scheme: light`).

### Sửa lỗi (Fixed)
- **Khắc phục các lỗi dịch thuật, lặp từ và câu chữ trên Tab `(1)` (`src/data/*.js`, `src/components/wheel.js`, `src/components/drawer.js`)**: Sửa các cụm dịch sai/chưa tự nhiên (`lateral movement`, `giao thức` → `thuật toán` cho DGA, `hòm thư` → `hộp thư`, `bấm vào đường link` → `nhấp vào liên kết`), loại bỏ lặp từ/lặp ý (`bất thường`, `rủi ro`, `kiểm soát`, mô tả Island, `chuyên gia`, `cấu hình định danh`), đồng bộ fallback `DEFAULT_CORE_LAYERS` và làm chặt regex phủ định `isStrictPrereq` trong `drawer.js`.
- **Hoàn thiện chi tiết tương tác UI trên Tab `(2)` và chuyển tab (`src/components/fusion.js`, `src/data/fusion.js`, `src/app.js`)**: Bù trừ độ cuộn `.sp-fusion-stage` khi định vị `.sp-hover-popover`, đồng bộ nhãn tóm tắt thanh trạng thái (`4 tầng · 31 thành phần`), sửa lặp âm tiết (`Hỗ trợ trợ lý AI` → `Tích hợp trợ lý AI`) và đóng `SP.Drawer` khi chuyển sang Tab `(3)` `Mô hình Triển khai`.

---

## [2.5.2] - 2026-11-23

*(Gắn tag `v2.5.2`, phát triển tiếp sau tag `v2.5.1`)*

### Tính năng mới (Added)
- **Nâng cấp UI/UX toàn diện chuẩn Thiết kế Trình chiếu (`src/components/wheel.js`, `src/styles/*.css`)**:
  - **Nhận diện trực quan tức thì trên Vòng tròn (`sp-node-addon-dot` & Gradient đa tầng)**: Gắn chấm hổ phách nhận diện nhanh 3 gói Add-on cần nền tảng (kèm chú giải `.sp-addon-legend-pill`), nâng cấp 4 vòng lõi sang gradient bán xuyên sáng có chiều sâu và hào quang trung tâm dịu (`spCoreAura`).
  - **Cụm điều hướng nhanh 4 Lớp lõi & Thanh chỉ số Fusion nổi trên sân khấu (`Thuyết trình`)**: Neo gọn bảng kính mờ chọn nhanh 4 lớp lõi (`.sp-stage-layer-dock`) và dải KPI `625K+` / `500+` / `~89s` (`.sp-stage-kpi-bar`) ở góc trái sân khấu, tự làm mờ thông minh khi thẻ hover mở sang trái.
  - **Thanh tiến trình slide Spotlight & Đánh số trực quan**: Bổ sung thanh tiến trình (`.sp-spotlight-progress`), hào quang đầu thẻ Spotlight và đánh số thứ tự tự động (`1 · 2 · 3`) trong danh sách nổi bật.

### Thay đổi & Cải tiến (Changed)
- **Đồng bộ ngôn ngữ Executive Light & Liquid Glass cho Shell, Tab 2, Tab 3, Drawer & Tab 4**:
  - Nâng cấp nền trang chuyển sắc hướng tâm dịu (`src/styles/base.css`), hiệu ứng xuất hiện tab mượt (`spViewFadeIn`), Header/Tabs/Nút chính dùng gradient xanh Sophos chuẩn và hiệu ứng chuyển động có hỗ trợ `prefers-reduced-motion`.
  - Gắn thanh nhấn màu theo nhóm (`.sp-prod-card::before`) và nâng chiều sâu thẻ sản phẩm, kính mờ cho thanh so sánh nổi (`.sp-compare-dock`), bảng đối chiếu sọc zebra + hover hàng (Tab 3), thẻ gói đề xuất phong cách proposal (`.sp-bundle-card::before`), huy hiệu chỉ mục Drawer (`src/styles/catalog.css`) và bo góc/tương tác đồng bộ cho Tab 4 (`src/styles/network3d.css`).

---

## [2.5.1] - 2026-11-23

*(Gắn tag `v2.5.1`, phát triển tiếp sau tag `v2.5.0`)*

### Tính năng mới (Added)
- **Thẻ phiên bản gọn trên Header & Tự động đồng bộ theo môi trường (`src/app.js`, `src/styles/base.css`, `scripts/build_offline.py`, `.github/workflows/deploy-pages.yml`)**:
  - Gắn pill phiên bản nhỏ (`.sp-version-tag` / `#sp-version-tag`, tự ẩn khi bật `Thuyết trình (Fullscreen)`) cạnh badge `SOPHOS FUSION 2026` ở dòng phụ Header; hiển thị phiên bản gọn (vd `v2.5.1`) và rê chuột hiện tooltip chi tiết môi trường (*Online GitHub Pages* / *Bản Offline HTML* / *Bản Local*, short commit SHA và trạng thái chưa phát hành nếu có).
  - Tự động đọc và nhúng `window.SP_APP_VERSION` & `window.SP_APP_META` khi build Offline (`build_offline.py`, hỗ trợ cờ `--release`), khi deploy GitHub Pages (`deploy-pages.yml`), cùng fallback về tham số `?v=` hoặc `DEFAULT_APP_VERSION` khi mở cục bộ (`index.html`), kèm API `SP.App.getBuildInfo()`.
- **Thanh điều khiển Auto-Reveal ở chế độ Thuyết trình Toàn màn hình (`src/app.js`, `src/styles/base.css`)**:
  - Thanh `#sp-presentation-bar` tự động trượt gọn lên mép trên (`sp-pres-peek-pill` mảnh ở giữa trên cùng), tự trượt xuống khi rê chuột sát mép trên (`clientY <= 18`) hoặc nhấn nút `#sp-pres-peek-btn`, giúp tối đa không gian trình chiếu.

### Thay đổi & Cải tiến (Changed)
- **Tràn viền `100vh` & Phóng to sơ đồ vòng tròn ~24% (`src/components/wheel.js`, `src/styles/wheel.css`, `src/styles/network3d.css`)**:
  - Cắt gọn SVG `viewBox="120 26 1000 748"` (bỏ phần viền trống hai bên và trên/dưới trong SVG, chuẩn hóa lại tính tọa độ Hover Popover theo `VB_X/VB_Y/VB_W/VB_H`).
  - Khóa chiều cao `.sp-wheel-pane` / `.sp-inspector-pane` và `.sp-wheel-stage` co giãn `flex: 1 1 0%` vừa khít `100vh`; bỏ `padding-top: 58px` ở `body.sp-presentation-mode` để Tab 1 & Tab 4 hiển thị tràn viền, cân đối hai cột không còn khoảng trống trên/dưới.
- **Giữ chi tiết nội dung 4 mục đầu & thu gọn Mục `05 Cấp phép (Licensing)` (`src/data/products-*.js`, `taxonomy.js`, `comparisons.js`, `src/components/drawer.js`, `wheel.js`, `src/styles/catalog.css`)**:
  - Giữ đầy đủ nội dung chi tiết cho `01 Định vị & Tổng quan`, `02 Điểm mạnh cốt lõi`, `03 Synchronized Security™` và `04 Use Cases thực tế` (cùng `4` vòng lõi và `4` bảng so sánh).
  - Rút gọn câu chữ và gom Mục `05 Cấp phép (Licensing)` thành bố cục tinh gọn với `.sp-lic-header-row` và lưới 2 cột `.sp-lic-meta-grid` (*Điều kiện* | *Tính phí*, responsive `< 560px`).
- **Đóng gói & Kiểm thử**: Cập nhật `README.md` và `scripts/validate.py` để kiểm tra cấu trúc 5 mục, `.sp-lic-meta-grid`, `viewBox="120 26 1000 748"`, tràn viền `100vh`, Auto-Reveal bar, thẻ phiên bản `.sp-version-tag` / đồng bộ 3 nguồn phiên bản / `SP.App.getBuildInfo()`, và assert âm toàn bộ khối nhắc bài đã gỡ.


- **Gỡ bỏ đồng bộ toàn bộ các khối nội dung kiểu "gợi ý / nhắc bài" trên toàn ứng dụng**:
  - Xóa Mục `06 Tư vấn Mở rộng & Câu hỏi Khai thác` (`.sp-advisory-section`) và dữ liệu `partnerKit` (`crossSellUpsell`, `discoveryQuestions`, `licensingNote`) khỏi 16 giải pháp.
  - Xóa Mục `04 Lưu ý khi giới thiệu kiến trúc` (`.sp-partner-kit-card`) và `partnerPitch` khỏi 4 vòng lõi Sophos Fusion.
  - Xóa khung `Lưu ý tư vấn` (`partnerTakeaway`), hàng `Gợi ý kết hợp & mở rộng` (`is-partner-row`) và khung `Gợi ý triển khai` (`partnerTip`) trong Tab 3 (`So sánh Giải pháp`), kèm toàn bộ quy tắc CSS liên quan trong `src/styles/catalog.css`.

---

## [2.5.0] - 2026-11-23

*(Gắn tag `v2.5.0`, phát triển tiếp sau tag `v2.4.0`)*

### Tính năng mới (Added)
- **Mô hình 3 (`ztna-identity` — Triển khai Sophos ZTNA với Microsoft Entra ID & Active Directory)** trong `src/data/models/03-ztna-identity.js` (`1580 × 980`):
  - Minh họa **quy trình 6 bước kết nối External Users** cho cả **ZTNA Agent + Sophos Endpoint** (Web/ERP, RDP, SSH, DB) và **Agentless qua Sophos Protected Browser** (BYOD / Nhà thầu), kiểm tra **Device Health (`Security Heartbeat™`)** trên **Sophos Fusion**, ghép luồng qua **Sophos Cloud PoP** và **ZTNA Gateway Outbound 443** (0 cổng mở Inbound).
  - Hỗ trợ cả **Microsoft Entra ID** (Cloud SSO + MFA + Hybrid Entra Connect) lẫn **Active Directory tại chỗ** (AD Sync & Direct AD IdP từ ZTNA 2.1+ kèm Email OTP) qua bộ mô phỏng 3 kịch bản trực tiếp, thanh lọc 6 bước flow, bảng đối chiếu 4 tiêu chí ZTNA và 5 sprite 2.5D mới (`idp-entra`, `ad-directory`, `ztna-broker`, `ztna-gateway`, `protected-browser` — nâng tổng sprite lên 36).
- **Chống dính cache CSS/JS tự động khi deploy GitHub Pages (`.github/workflows/deploy-pages.yml`)**: Tự động gắn tham số `?v=<tag|short-sha>` cho toàn bộ thẻ `<link rel="preload">`, `<link rel="stylesheet">` và `<script src="src/...">` trong `_site/index.html` lúc đóng gói Pages (không sửa `index.html` gốc), giúp trình duyệt của team nạp ngay bản CSS/JS mới sau mỗi lần phát hành.

### Thay đổi & Cải tiến (Changed)
- **Rút gọn văn bản Mô hình 3 (`ztna-identity`) thành gạch đầu dòng thuyết trình (`03-ztna-identity.js`)**: Chuyển mô tả tổng quan sang `subtitle` 1 dòng + `4` `summaryBullets`, rút gọn các bước mô phỏng kịch bản ZTNA (`entra-healthy`, `ad-onprem`, `health-red`), bảng đối chiếu 4 tiêu chí, `quickSteps` và thẻ chi tiết của 9 thành phần để dễ trình chiếu và quét nhanh.
- **Thiết kế lại toàn diện Mô hình 2 (`secops-fusion`) chuẩn tài liệu chính thức Sophos Synchronized Security (`9` nodes, `13` connections, `5` kịch bản mô phỏng)**:
  - **Branch (Chi nhánh — Không Server)**: Bổ sung node `Branch Clean Peers` (`wired-users`) và kết nối `conn-branch-l2` (`kind: 'guard'`) minh họa **L2 Lateral Movement Protection** (Branch Firewall làm MAC Layer-2 Proxy báo cho máy sạch cùng LAN tự chặn traffic east-west), kết hợp khóa WAN & đường hầm **Xstream SD-WAN** (`conn-sdwan-tunnel`) ngay tại biên Branch khi máy trạm báo Heartbeat™ Đỏ (`TLS 52.5.76.173:8347`).
  - **VPN / Remote Users (`red-vpn` — `■ Đỏ: Chặn VPN`)**: Bổ sung kịch bản mô phỏng kiểm tra **Security Heartbeat™ qua VPN** (`SecurityHeartbeat_over_VPN` cho SSL VPN split-tunnel & `Send Security Heartbeat through tunnel` cho Sophos Connect IPsec); khi thiết bị từ xa báo Đỏ hoặc Missing/No Heartbeat, HO XGS Firewall (`Minimum source HB = Green` + `Block clients with no heartbeat`) tự động ngắt truy cập VPN vào HO (`conn-remote-ho` `kind: 'vpn'`, rào chặn đỏ `✕`), trong khi vẫn giữ kênh cứu hộ **HTTPS `443`** lên **Sophos Fusion** để dọn sạch từ xa và tự phục hồi về Xanh.
  - **Head Office (HO — `red-ho`)**: Cân đối lại kịch bản cô lập HO, tách bạch cơ chế L2 Lateral Movement Protection cùng subnet với phân đoạn **ISFW** (`Minimum source/destination HB = Green`) bảo vệ **HO Server Zone**, kèm kênh cứu hộ **HTTPS `443`** và Auto-Restore.
  - Bổ sung cơ chế tổng quát `connStates` (`alert` / `blocked` / `warning` / `protected` / `rescue`), dấu chặn `blockPos` (`✕`), vùng cách ly `is-quarantined`, và lọc flow động (`onlyInSimStates`, `excludeInSimStates`, `reverse`) vào `diagram-layout.js`, `diagram-engine.js` và `network3d.css`.
- **Rút gọn và chuẩn hóa `README.md` theo chuẩn GitHub cho Sophos Team**: Tối giản bố cục hướng dẫn sử dụng nhanh (Online/Offline, bảng 4 phân hệ, phím tắt thuyết trình), gỡ bỏ mục Studio và thu gọn phần kỹ thuật/CI-CD vào mục mở rộng `<details>`.
- **Tách riêng quy trình Git trong `AGENTS.md`**: Bỏ tự động commit sau mỗi lần chỉnh sửa, tách thành 3 mục độc lập (Build/Validate/Docs → Git Commit/Push/Deploy theo yêu cầu → Quy ước đa Agent).
- **Đóng gói & Kiểm thử**: Cập nhật `index.html` (`17` JS), mở rộng `scripts/validate.py` (`25` tệp / `24` endpoint HTTP, kiểm thử cả `5` trạng thái Mô hình 2, đồng bộ Flow Filter khi Đỏ, và kiểm tra chống chồng lấn badge-badge / `badgeOverrides` trong `lintTopologyGeometry`) và build lại `dist/Sophos-Portfolio-VN-Offline.html`.

### Sửa lỗi (Fixed)
- **Đồng bộ Flow Filter & Trạng thái Mô phỏng (`src/components/diagram/diagram-engine.js`)**: Sửa lỗi `isFlowActive()` và `syncSceneVisualStates()` khiến khi bật Flow Filter (`2. Branch + SD-WAN`, `4. VPN / Remote & WAN`, v.v.) trong lúc đang mô phỏng Đỏ bị mất rào chặn `✕` và vẫn chạy gói tin qua đường hầm đã bị khóa; sửa `applyBadgeConfig()` tôn trọng `connMeta.minBadgeWidth` để badge không bị cắt ngắn khi chuyển trạng thái về Xanh.
- **Dọn CSS (`src/styles/network3d.css`)**: Xóa các selector cũ không còn dùng từ v2.0 (`conn-heartbeat`, `conn-auto-isolate`, `conn-lateral-guard`, `zone-servers`) và tối ưu bố cục 5 nút mô phỏng trên thanh công cụ & Inspector.

### Loại bỏ (Removed)
- **Loại bỏ hoàn toàn chức năng Quản lý sản phẩm / Studio**: Xóa `src/components/studio.js`, gỡ `#sp-studio-root` khỏi `index.html`, gỡ nút `+ Quản lý Sản phẩm` trên thanh tiêu đề (`src/app.js`), nút `+ Thêm sản phẩm mới` & `Sửa` trên Danh mục (`src/components/catalog.js`), nút `Chỉnh sửa` trên Sơ đồ Hệ sinh thái (`src/components/wheel.js`) và Drawer (`src/components/drawer.js`), cùng toàn bộ luồng CRUD/Import/Export và CSS của Studio trong `src/styles/catalog.css`. Giữ nguyên toàn bộ tính năng xem, lọc, tìm kiếm, Drawer chi tiết, so sánh giải pháp, chế độ thuyết trình toàn màn hình và đóng gói HTML offline.

---

## [2.4.0] - 2026-11-23

*(Gắn tag `v2.4.0`, commit `32a5670`)*

### Tính năng mới (Added)
- **Tự động deploy GitHub Pages khi push tag `v*` (`.github/workflows/deploy-pages.yml`)**: Bổ sung workflow tối giản trên `ubuntu-latest` xuất bản trực tiếp `index.html` và `src/` lên GitHub Pages (`https://499k.github.io/sophos_portfolio_vn/`) khi push tag `v*` hoặc kích hoạt thủ công (`workflow_dispatch`).

---

## [2.3.0] - 2026-11-23

*(Gắn tag `v2.3.0`, phát triển tiếp sau tag `v2.2-balanced-model1`)*

### Tính năng mới (Added)
- **Thẻ nổi kính mờ trong suốt khi rê chuột (`.sp-hover-popover`) trên Tab 1 (`Sơ đồ Hệ sinh thái`)**: Rê chuột vào bất kỳ nút giải pháp hay vòng lõi nào trong chế độ `Thuyết trình` (hoặc khi xem nhanh mục khác lúc đang ghim ở chế độ `Chi tiết`) sẽ hiển thị ngay thẻ Liquid Glass trong suốt (`backdrop-filter: blur(22px)`) kèm điểm nhấn màu nhóm, định vị, 3 điểm nổi bật / 4 chỉ số lõi và tình trạng cấp phép — tự động định vị 4 hướng thông minh để không che nút hay nhãn sản phẩm.
- **Mở rộng sơ đồ hết bề ngang & Nút ẩn/hiện bảng mô tả**: Gỡ giới hạn `1560px` trên khung xem sơ đồ (`max-width: 100%` trong `src/styles/base.css`) và bổ sung nút **`⤢ Toàn bề ngang`** / **`◧ Hiện mô tả`** (cùng nút **`⇥ Ẩn`** ở đầu bảng tổng quan) để ẩn/hiện panel bên phải chỉ bằng 1 chạm khi trình chiếu.

### Thay đổi & Cải tiến (Changed)
- **Thiết kế lại Spotlight thành thẻ kính mờ nổi song song (Floating Frosted-Glass Spotlight)**: Loại bỏ nền phủ tối giữa màn hình kiểu cổ điển; thay bằng thẻ kính mờ tinh gọn neo bên phải (`max-width: 468px`) kèm vòng tròn Sophos Fusion tự dịch nhẹ sang trái trên màn hình rộng (`.sp-wheel-svg`) để vừa trình bày vừa giữ nguyên góc nhìn toàn bộ hệ sinh thái.
- **Hiện đại hóa thị giác Tab 1 & Ngăn chi tiết (`SP.Drawer`)**: Bổ sung nền chấm kiến trúc kèm quầng sáng hướng tâm tinh tế (`.sp-wheel-stage`), thanh công tắc & thẻ lọc kính mờ có hiệu ứng nổi khi hover, nút vòng tròn phóng nhẹ kèm đổ bóng xanh mềm, và nền Ngăn chi tiết sáng thoáng hơn (`src/styles/catalog.css`).
- **Mô tả mô hình dạng gạch đầu dòng phục vụ trình chiếu & thuyết minh**: Rút gọn văn bản dài trong `01-network-infra.js`, `02-sync-ep-edr-fw.js` và `SP.DiagramInspector` thành bố cục gạch đầu dòng súc tích (`summaryBullets`, `Tóm tắt trình bày`, `Điểm nổi bật`, ma trận & mô phỏng Heartbeat™ ngắn gọn).
- **Cố định chiều cao Flexbox cho khung sơ đồ (`.sp-net3d-stage-card`)**: Chuyển `.sp-net3d-stage` sang co giãn `flex: 1 1 0%` bên trong khung chuẩn `100vh`, đảm bảo thanh chú giải và hàng công tắc lớp phía dưới luôn hiển thị trọn vẹn không bị thụt khỏi mép dưới màn hình.
- **Quy chuẩn hóa quy trình dự án (`AGENTS.md`)**: Thiết lập quy trình build/validate bắt buộc, cập nhật `README.md`/`CHANGELOG.md`, tự động `git commit` có chọn lọc và quy ước phối hợp đa Agent (`/teamwork` / Swarm).
- **Đóng gói & Kiểm thử**: Build lại `dist/Sophos-Portfolio-VN-Offline.html` (`~971.6 KB`, gồm `4 CSS + 17 JS`, `0` CDN bên ngoài), đồng bộ `README.md` và mở rộng bộ kiểm thử tự động trong `scripts/validate.py` (`ALL CHECKS PASSED 100%`).

---

## [2.2.0] - 2026-11-23

*(Gắn tag `v2.2-balanced-model1`, commit `5ececb4`)*

### Thay đổi & Cải tiến (Changed)
- **Nâng cấp bố cục Lưới Đối xứng 4 Tầng chuẩn Sophos Fusion cho Mô hình 1 (`src/data/models/01-network-infra.js`)**:
  - Chuẩn hóa khung `1580 × 1005` với trục xương sống chính tâm `x = 790` (*Internet / Cloud → Sophos Firewall XGS → Core Switch*), `12` vùng sử dụng modern pill headers, `17` thành phần, `16` kết nối phẳng `0` giao cắt và `11` luồng lưu lượng.
  - Sắp xếp dọc **DMZ Zone** (*Web Server* [WAF] & *Email Server* [Email Protection]) nối thẳng không vòng dây; cân bằng 3 khối truy cập tầng đáy đồng kích thước (`484 × 230`: *Office Wired LAN*, *Wireless Zone `AP6`*, *IoT / OT · Legacy*) và bổ sung bảng **Tóm tắt 4 Tầng Bảo vệ** (`inspectorWidgets`).
- **Đóng gói & Kiểm thử**: Cập nhật `README.md`, build lại `dist/Sophos-Portfolio-VN-Offline.html` và cập nhật các kiểm tra hình học bố cục trong `scripts/validate.py`.

---

## [2.1.0] - 2026-11-20

*(Phát triển tiếp sau tag `v2.0-modular-engine`)*

### Tính năng mới (Added)
- **Công tắc 2 chế độ cho Board 1 (`Sơ đồ Hệ sinh thái`)**: Thêm công tắc phân đoạn `Chi tiết` | `Thuyết trình` (hỗ trợ phím tắt `M`, lưu trạng thái trong `localStorage` qua khóa `sp_portfolio_wheel_view_v1`, mặc định `Chi tiết`) ngay trên thanh công cụ bên phải sơ đồ.
- **Chế độ `Thuyết trình` & Pop-up Spotlight giữa màn hình (Kiểu A)**:
  - Khi chuyển sang `Thuyết trình`, bảng thông tin nhiều chữ bên phải được ẩn đi để mở rộng và căn giữa vòng tròn hệ sinh thái (`max-width: 1180px`).
  - Rê chuột chỉ làm nổi bật giải pháp hoặc vòng lõi (không tự bật pop-up gây nhiễu); nhấn chuột vào nút giải pháp hoặc vòng lõi sẽ mở **Pop-up Spotlight giữa màn hình** (`max-width: 680px`) hiển thị tóm tắt ngắn gọn và 3 điểm nổi bật (hoặc 4 chỉ số + 2 lợi ích đối với vòng lõi).
  - Hỗ trợ dải cấp phép / yêu cầu gói nền tảng kèm nút nhảy nhanh tới sản phẩm điều kiện, điều hướng slide `← Trước` / `Tiếp →` (`ArrowLeft` / `ArrowRight`) và nút **`Xem chi tiết đầy đủ`** để đóng Spotlight gọn gàng và chuyển thẳng sang ngăn chi tiết `SP.Drawer`.

### Thay đổi & Cải tiến (Changed)
- **Tách biệt 2 cơ chế trình chiếu**: Giữ độc lập hoàn toàn giữa chế độ `Thuyết trình` của Board 1 và nút **`Thuyết trình (Fullscreen)`** toàn trang trên thanh tiêu đề chính.
- **Chuẩn hóa thứ tự thoát phím `Esc`**: Xử lý tuần tự theo thứ tự ưu tiên `Studio → Drawer → Spotlight → Fullscreen → Bỏ ghim chi tiết`.
- **Đóng gói & Kiểm thử**: Build lại `dist/Sophos-Portfolio-VN-Offline.html` (`~950.4 KB`, gồm `4 CSS + 17 JS`, `0` CDN bên ngoài), cập nhật `README.md` và bổ sung các bài kiểm thử cho 2 chế độ Board 1 trong `scripts/validate.py`.

---

## [2.0.0] - 2026-11-20

*(Gắn tag `v2.0-modular-engine`, commit `84c5613`)*

### Tính năng mới (Added)
- **Kiến trúc Đa mô hình Plug-and-Play (Option B) cho Tab 4 (`Mô hình Triển khai`)**:
  - `src/data/models/registry.js`: Sổ đăng ký `SP.ModelRegistry` và `SP.registerDeploymentModel` hỗ trợ phân nhóm, sắp xếp thứ tự và gỡ đăng ký mô hình.
  - `src/components/diagram/diagram-sprites.js`: Bộ vẽ thiết bị 2.5D isometric (`MODEL_RENDERERS`), `registerSprite()` và các hàm chuẩn hóa biên hình học.
  - `src/components/diagram/diagram-layout.js`: Bộ phân giải bố cục không đột biến `resolveTopology()` hỗ trợ định vị lưới **Grid**, khung vùng tự co giãn **Auto-Fit Zone** và bộ định tuyến **Auto-Port Orthogonal Router**.
  - `src/components/diagram/diagram-inspector.js`: Bảng điều khiển bên phải dựng hoàn toàn theo dữ liệu (`simulator` đa trạng thái và `inspectorWidgets`: `comparison-matrix`, `kpi-grid`, `callout-note`).
  - `src/components/diagram/diagram-engine.js`: Động cơ SVG tương tác hỗ trợ Pan/Zoom, `Replay`/`Pause`, `Reset View`, menu chọn Kịch bản phân nhóm (`Alt + 1..9`), và **URL Hash Deep-Linking** (`#tab=network3d&model=...&sim=...`) kèm nút **`Copy Link`**.
- **2 mô hình kiến trúc chuẩn hóa theo hệ mô-đun mới**:
  - **Mô hình 1 (`src/data/models/01-network-infra.js` — Hạ tầng Bảo mật Mạng)**: `12` vùng, `17` thành phần, `16` kết nối, `11` luồng lưu lượng (bao gồm Internal Firewall / ISFW, Sophos NDR giám sát thụ động qua SPAN/Port Mirror, Access Point `AP6` và vùng IoT/OT & Legacy).
  - **Mô hình 2 (`src/data/models/02-sync-ep-edr-fw.js` — Phòng thủ Đồng bộ: Firewall · Endpoint & EDR)**: `6` vùng, `9` thành phần, `13` kết nối, `13` luồng, minh họa **Same Single Agent** và bộ mô phỏng 3 trạng thái `Security Heartbeat™`.
- **Universal Multi-Model Linter & Tài liệu mở rộng**: Bổ sung bộ kiểm thử đa mô hình tự động trong `scripts/validate.py` và hướng dẫn thêm Mô hình `#3+` trong `README.md`.

### Loại bỏ (Removed)
- Gỡ bỏ 4 tệp nguyên khối cũ sau khi tách kiến trúc mô-đun: `src/data/network-3d.js`, `src/data/secops-3d.js`, `src/components/network3d-models.js`, `src/components/network3d.js`.

---

## [1.4.0] - 2026-11-19

*(Checkpoint trước tách mô-đun — tag `v1.0-pre-refactor`, commit `518870b`)*

### Thay đổi & Cải tiến (Changed)
- **Sophos NDR vận hành độc lập (Standalone)**: Cập nhật `requiresBefore: []` cho `sophos-ndr` (không còn bắt buộc triển khai trước XDR/MDR; toàn hệ sinh thái còn đúng 3 gói Add-on có điều kiện nền tảng bắt buộc là *Managed Risk*, *AI Defense* và *Next-Gen SIEM*).
- **Cân chỉnh hình học nhãn 360° quanh vòng tròn**: Chuẩn hóa vị trí nhãn hướng tâm đối xứng cho `FIREWALL`, `XDR`, `SWITCH` và `CISO ADVANTAGE`, đảm bảo khoảng hở đồng đều `37.2–41.5 px` quanh quỹ đạo và không chồng lấn khi mở rộng lên `N=17+` sản phẩm.
- **Tinh gọn thanh lọc Tab 2 (`Danh mục & Tư vấn`)**: Chuyển nút **`Xóa bộ lọc`** sang căn thẳng hàng bên phải cùng dòng `Danh mục:`, đồng thời giữ nguyên thẻ phân khúc đại diện (`SMB`, `Mid-Market`, `Enterprise`, `MSP`) trên thẻ giải pháp, Drawer, So sánh và Studio.

### Loại bỏ (Removed)
- Bỏ logo Sophos ở góc phải dưới của sơ đồ vòng tròn để giao diện thoáng hơn.
- Bỏ bộ lọc `Bài toán khách hàng` và bộ lọc `Phân khúc` trên Tab 2.
- Bỏ hàng nút lọc 4 vòng lõi (`1. Context Lake` đến `4. Control Points`) bên dưới dòng `NHÓM:` trên Tab 1.

---

## [1.3.0] - 2026-11-19

### Thay đổi & Cải tiến (Changed)
- **Chuẩn hóa danh mục & chỉ số Sophos Fusion 2026**:
  - Nâng chỉ số tích hợp từ mức cũ lên **`500+` nguồn tích hợp**.
  - Chuẩn hóa tên nền tảng quản trị hợp nhất sang **Sophos Fusion (trước đây là Sophos Central)**.
  - Gỡ bỏ tên gọi cũ *Intercept X*, chuyển đồng bộ sang **Sophos Endpoint** (`User`, `Server`, `Sophos Endpoint 100`, `Sophos Endpoint Plus Workspace Protection`), **Sophos EDR** và **Sophos XDR**.
  - Cập nhật phân cấp **Sophos MDR** vs. **Sophos MDR Plus** (không giới hạn giờ ứng cứu IR, IR Lead chuyên trách, SLT, cam kết bảo vệ *Breach Protection Warranty* lên tới 1 triệu USD / 1.000 USD mỗi thiết bị, lưu trữ dữ liệu mặc định 90 ngày).
  - Cập nhật **Sophos Email** vs. **Sophos Email Plus** (tích hợp DMARC Manager, lưu trữ lịch sử/cách ly 90 ngày, Message Replay, Outbound DKIM, BATV, không tính phí alias/distribution list).
  - Cập nhật **Sophos Mobile** theo 3 gói mô-đun (*Sophos Mobile Threat Defense*, *Sophos Mobile Device Management*, *Sophos Mobile*).
  - Cập nhật **Sophos Firewall** (`XGS Series Gen 2`, các gói *Standard Protection*, *Xstream Protection*, *Xstream Protection Plus*), **Sophos ITDR** (`160+` kiểm tra trạng thái định danh mỗi `2 giờ` ánh xạ MITRE ATT&CK) và **Sophos Next-Gen SIEM** (lưu trữ tiêu chuẩn `13 tháng`, tùy chọn mở rộng `3, 5, 7 hoặc 10 năm`).
  - Nâng cấp lưới chỉ số Tổng quan bên phải thành bố cục **2×2**: `625.000+` tổ chức, `500+` tích hợp, `~89 giây` AI phân tích, `16 giải pháp`.

---

## [1.2.0] - 2026-11-19

### Tính năng mới (Added)
- **53 Use Cases thực tế riêng biệt**: Xây dựng kịch bản ứng dụng thực tế đặc thù cho từng giải pháp thay cho mô tả trùng lặp.
- **Tách riêng Mục 05 & Mục 06 trong bảng chi tiết**:
  - **Mục 05 (`Mô hình Cấp phép & Điều kiện`)**: Hiển thị cấu trúc gói, điều kiện tiên quyết và đơn vị tính phí.
  - **Mục 06 (`Tư vấn Mở rộng & Câu hỏi Khai thác`)**: Đóng gói trong khối `<details>` có thể thu gọn hoặc mở rộng chỉ với 1 lần nhấn.
- **Hiệu ứng đồng bộ 4 vòng lõi**: Khi rê chuột hoặc chọn bất kỳ vòng nào trong 4 vòng lõi (*Unified Context Lake*, *Synchronized Security™*, *Agentic Autonomy + Human Judgment*, *Control Points*), các vòng liên kết và toàn bộ nút giải pháp xung quanh đều sáng đồng bộ.

### Thay đổi & Cải tiến (Changed)
- Chuẩn hóa văn phong kỹ thuật khách quan, chính xác, loại bỏ các cụm từ cường điệu tiếp thị.
- Chuyển **Sophos CISO Advantage** sang mô hình Độc lập (Standalone).
- Khi chọn hoặc rê chuột vào một giải pháp, chỉ làm nổi bật nút đang chọn và nhóm **Cần đầu tư trước (màu vàng cam)** đối với Add-on; đặt mặc định `synchronizedWith: []` cho 16 giải pháp gốc (người dùng tự cấu hình thêm trong Studio nếu cần).

### Loại bỏ (Removed)
- Gỡ bỏ các đường cung nối (`.sp-sync-arcs`) trên sơ đồ hệ sinh thái.
- Gỡ bỏ toàn bộ tham chiếu văn bản pháp quy chưa kiểm chứng khỏi nội dung giải pháp và tài liệu.

---

## [1.1.0] - 2026-11-19

### Thay đổi & Cải tiến (Changed)
- **Chuyển đổi sang giao diện Executive Light-Mode & Split-Screen Master-Detail**: Thay thế nền tối và hiệu ứng neon bằng bảng màu sáng doanh nghiệp (`#FFFFFF`, `#F6F8FC`, `#0A1633`, `#005BC8`), đặt sơ đồ vòng tròn và bảng chi tiết song song.
- **Cập nhật bộ nhận diện Sophos 2025/2026**: Áp dụng Logo & Shield chính thức (`viewBox="0 0 336 36"`), bỏ hiệu ứng phát sáng tĩnh trên nút `ENDPOINT` và các vòng nhấp nháy.
- **Tối ưu HTML5 & HTTP/2**: Bổ sung thẻ ngữ nghĩa HTML5 và thẻ `<link rel="preload">` cho các tài nguyên cốt lõi.

### Loại bỏ (Removed)
- Gỡ bỏ bộ chuyển đổi chế độ Khách hàng / Đối tác (Customer/Partner toggle và banner đi kèm).

---

## [1.0.0] - 2026-11-19

### Tính năng mới (Added)
- **Ra mắt Sophos Portfolio VN**: Ứng dụng web tương tác thuần HTML5/CSS/JS vận hành hoàn toàn Offline (không phụ thuộc Node.js hay thư viện CDN ngoài) với 4 phân hệ chính:
  1. **Sơ đồ Hệ sinh thái**: Trực quan hóa 16 giải pháp Sophos xung quanh 4 vòng lõi đồng tâm.
  2. **Danh mục & Tư vấn**: Tìm kiếm tiếng Việt có/không dấu, lọc nhanh và mở Ngăn chi tiết sản phẩm (`SP.Drawer`).
  3. **So sánh Giải pháp**: Các bảng đối chiếu giải pháp tiêu biểu, công cụ chọn so sánh tùy biến 2–4 sản phẩm và 4 gói đề xuất theo quy mô doanh nghiệp.
  4. **Mô hình Triển khai**: Trình diễn kiến trúc bảo mật dạng vector 2.5D trực quan.
- **Công cụ Quản lý Sản phẩm (Studio)**: Hỗ trợ thêm mới giải pháp `#17+`, chỉnh sửa thông tin, xuất/nhập cấu hình JSON và **xuất 1-click file HTML Offline cập nhật**.
- **Chế độ Thuyết trình Toàn màn hình (`Fullscreen`)**: Ẩn thanh điều hướng chính khi trình chiếu trực tiếp.
- **Hệ thống Build & Kiểm thử tự động**: Tích hợp trình đóng gói `scripts/build_offline.py` tạo `dist/Sophos-Portfolio-VN-Offline.html` và bộ kiểm thử `scripts/validate.py`.
