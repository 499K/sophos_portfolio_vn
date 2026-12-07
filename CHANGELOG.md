# Changelog — Sophos Portfolio VN

Mọi thay đổi đáng chú ý của **Sophos Portfolio VN** được ghi nhận theo [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) và [Semantic Versioning](https://semver.org/).  
Bản đơn tệp chạy Offline: [`dist/Sophos-Portfolio-VN-Offline.html`](dist/Sophos-Portfolio-VN-Offline.html).

---

## [2.8.0] - 2026-12-07

*(Tag `v2.8.0`, tiếp sau `v2.7.9`)*

### Tính năng mới (Added)
- **Chế độ Trình chiếu Toàn màn hình (Executive Presentation Stage) phủ kín 16/16 giải pháp trên Tab `1. Fusion` (`src/data/products-left.js`, `src/data/products-right.js`, `src/app.js`, `src/components/wheel.js`, `src/styles/wheel.css`, `scripts/validate.py`)**:
  - Tổng quát hóa kiến trúc dựng **3 Cảnh toàn màn hình** theo dữ liệu `consultPitch.focusStage` (không cần cuộn ở `1440×900` / `1920×1080`) cho **toàn bộ 16 giải pháp Sophos Fusion** (`Sophos Firewall`, `Endpoint`, `EDR`, `XDR`, `MDR`, `Email`, `Managed Risk`, `NDR`, `AI Defense`, `Switch`, `Mobile`, `Wireless`, `Workspace Protection`, `ITDR`, `Next-Gen SIEM`, `CISO Advantage`):
    - **Cảnh 1 (`1. Tổng quan & Năng lực`)**: Quả cầu lõi xanh Sophos căn đúng tâm 50% hỗ trợ linh hoạt **4 trụ cột (`2+2`)** cho 15 giải pháp và **6 trụ cột (`3+3`)** cho `Sophos Firewall` nối bằng đường cong Bezier SVG động, **thanh 4 KPI ngang** bên dưới và dải thuyết minh + kịch bản thực tế tương tác ở đáy.
    - **Cảnh 2 (`Kiến trúc Phối hợp / Vận hành`)**: Tiêu đề, nhãn trạng thái và biểu tượng 3 trạm tùy biến theo từng giải pháp kèm lưới **3 hoặc 4 kịch bản triển khai thực tế** tự chia đều chiều ngang.
    - **Cảnh 3 (`Triển khai & Bản quyền`)**: Ma trận 3 tầng thích ứng từng nhóm giải pháp — tự tô sáng bậc đang xem trên **Lộ trình 5 cấp Single-Agent** (*Endpoint → EDR → XDR → MDR → MDR Plus*), hỗ trợ bảng **2 hoặc 3 cột gói Bản quyền** (`4` đầu mục + khung `Phù hợp:`), cùng thanh đáy **Tùy chọn mở rộng / Điều kiện tiên quyết & Quy tắc cấp phép** (`0` phí Alias/DL cho Email, `0` phí GB/ngày cho SIEM, bao gồm sẵn `5–500 User` Workspace trong gói XGS Xstream Protection Plus, `2 Phần cứng · 1 License` kèm quy tắc Passive RMA cho Firewall HA).
  - Đa điểm kích hoạt & điều hướng liên tiếp: nút **`⤢ Toàn màn hình`**, **`⤢ Trình chiếu toàn màn hình`**, công tắc **`⤢ Mở toàn màn hình khi chọn`**, phím tắt **`F`** / **`Esc`**, phím **`1`–`3`** chuyển cảnh trực tiếp trong trình chiếu, cùng bộ nút **`‹` / `›`** & phím **`←` / `→`** lướt nhanh giữa 16 giải pháp ngay trong giao diện toàn màn hình.
  - Chuẩn hóa toàn bộ câu chữ chuẩn Pre-Sales Sophos, đồng bộ CTA **`Xem chi tiết sản phẩm`**, tách 100% cấu hình `Sophos Firewall` ra dữ liệu chuẩn hóa, tinh gọn text lõi cầu / Cảnh 3 cho toàn bộ 16/16 giải pháp và bổ sung vòng lặp QA kiểm thử đủ **16/16 giải pháp** trong `scripts/validate.py`.

### Thay đổi & Cải tiến (Changed)
- **Nâng cấp bố cục Trình chiếu Toàn màn hình chuẩn Executive Slide (`max-width: 1860px`) thích ứng từ `1440×900` đến `1920×1080`+ (`src/components/wheel.js`, `src/styles/wheel.css`)**:
  - Mở rộng khung `.sp-focus-stage-shell` từ `1380px` lên **`1860px`** và thu gọn viền ngoài bằng `clamp(...)`, loại bỏ khoảng trống hai bên trên màn hình lớn.
  - Bổ sung **Executive Hero Header (`.is-overview-hero`)** trên Cảnh 1 kèm nhãn vị trí **`01 / 16`**, đồng thời thay thế `margin: auto` trôi lơ lửng bằng bố cục co giãn `flex: 1 0 auto` + tỷ lệ `clamp(...)` cho quả cầu lõi (`224px–276px`), thẻ trụ cột, dải KPI, trạm phối hợp Cảnh 2 và thẻ bản quyền Cảnh 3 — lấp đầy cân đối cả 3 cảnh mà vẫn giữ `0px` tràn dọc ở `1440×900`.
- **Kiểm toán nguồn dữ liệu & chuẩn hóa sự thật kỹ thuật trên 16/16 giải pháp + 3 tệp tham chiếu (`src/data/products-left.js`, `src/data/products-right.js`, `src/components/wheel.js`, `src/components/license-guide.js`, `src/data/epp-compare.js`, `src/data/licensing.js`, `scripts/validate.py`)**:
  - **Khử 100% cụm từ tự biên & ngôn từ khuyến mãi**: Loại bỏ `"tặng kèm"`, `"Miễn phí 100%"`, `"nâng cấp 1 chạm"`, `"SLA/SLT"`, `"Graph API"` (trên Google Workspace), `"mã hóa SPX"` (trên Email Cloud), `"Tận dụng Agent MDR"` (sửa đúng sang `Tenable Virtual Scanner`), `"Tự xóa Container"`, `"Prompt DLP"`, `"0 VPN"`, và `"không suy giảm thông lượng"`. Gỡ KPI XGS khỏi Cảnh 1 của `Sophos Workspace Protection`, thay bằng **`Triển khai Độc lập`**.
  - **Hiển thị trung tính cho sản phẩm Single-SKU / Thành phần ghép cặp**: Gỡ nhãn `"Khuyên dùng ★"` và viền `popular`/`premium` giả lập trên các giải pháp chỉ có 1 SKU thương mại hoặc mô hình Phần cứng + Support (`AI Defense`, `ITDR`, `CISO Advantage`, `Managed Risk`, `Switch`, `Wireless`, `NDR`, `Next-Gen SIEM`); đồng thời chỉnh `wheel.js` không tự gán nổi bật mặc định và bổ sung ngữ cảnh đúng (`~52% vụ MDR` cho `~89 giây`, `Virtual FastPath 88–128` vs `NPU 138+`, `1 User : tối đa 5 thiết bị cá nhân`, quy tắc RMA cụm HA & điều kiện MDR Plus).
  - **Đồng bộ 4 lỗi mâu thuẫn dữ liệu gốc**: Chốt đúng mốc **`5 đến 500 User`** Workspace Protection đi kèm Xstream Plus (`500U` ở `XGS 7500/8500`) trên `license-guide.js`, bỏ mô tả quản trị `AP6` qua Firewall Controller (AP6 quản trị qua Sophos Central / local UI; giữ controller tích hợp cho APX / XGS W) trên `license-guide.js` & `epp-compare.js`, tách đúng phân khúc `XGS 2380/3380`, chuyển `Sophos NDR` trên `epp-compare.js` sang `'all-opt'` (Standalone), và khóa cứng bằng guard kiểm thử trong `scripts/validate.py`.

---

## [2.7.9] - 2026-12-01

*(Tag `v2.7.9`, tiếp sau `v2.7.8`)*

### Thay đổi & Cải tiến (Changed)
- **Chuẩn hóa mô tả chi tiết BOM theo nguyên tắc kế thừa đầy đủ (không gộp rút gọn) & bổ sung quản trị tập trung Sophos Fusion trên Tab `6. Tư vấn & BOM` (`src/data/licensing.js`, `scripts/validate.py`)**:
  - **Firewall XGS — `Xstream Protection Plus`**: Bỏ dòng gộp `Full Xstream Protection`, tách đủ **9 dòng** (6 mô-đun cốt lõi kế thừa từ `Xstream Protection` + `Sophos Fusion Firewall Reporting` theo số block 100 GB + `Sophos Workspace Protection` theo số User tặng kèm từng model `XGS 88`–`8500` + `Enhanced Plus Support`).
  - **Chuỗi `Endpoint → EDR → XDR → MDR → MDR Plus`**: Loại bỏ toàn bộ các dòng gộp (`NGAV & Threat Exposure Reduction`, `EDR & Sophos AI`, `EDR, XDR & Sophos AI`), tách cộng dồn rõ từng lớp (`NGAV`, `Endpoint threat exposure reduction`, `EDR`, `Sophos AI Core`, `Sophos AI Assistant` chỉ từ XDR trở lên, `Cross-environment XDR`, `24/7 MDR` hướng dẫn khắc phục vs `MDR Plus` ứng phó sự cố toàn diện) — tự đồng bộ trên Bảng BOM, Copy Text, CSV 9 cột và Phụ lục Đề xuất A4.
  - **Chuỗi `Email → Email Plus`, `Mobile MTD/MDM → Full` & Quản trị tập trung Sophos Fusion**: Tách kế thừa nguyên vẹn cho `Email Plus` (3 dòng) & `Mobile Full` (3 dòng), đồng thời bổ sung dòng `Centralized management (Sophos Fusion)` cho cả 5 bậc Endpoint/SecOps và các sản phẩm Cloud/SaaS còn lại.

---

## [2.7.8] - 2026-12-01

*(Tag `v2.7.8`, tiếp sau `v2.7.7`)*

### Tính năng mới (Added)
- **Bộ Kiểm chứng Sizing Firewall theo Băng thông (WAN / Mbps) cho đủ 19 dòng XGS trên Tab `6. Tư vấn & BOM` (`src/data/licensing.js`, `src/components/licensing.js`, `src/styles/licensing.css`)**:
  - Bổ sung & đối chiếu đồng bộ 100% thông số Datasheet chính hãng Sophos XGS Series mới nhất (`Firewall`, `Threat Protection`, `Xstream SSL/TLS Inspection`, `IPsec VPN`, kiến trúc phần cứng/cổng) cho toàn bộ **19 dòng XGS** (`XGS 88` đến `XGS 8500`, gồm cả `XGS 2380/3380/4580/5580`).
  - Bổ sung khối thu gọn **`Kiểm chứng Sizing theo Băng thông (WAN / Mbps)`** ngay trong bước `2A · Sophos Firewall XGS` (mặc định thu gọn để giữ giao diện thoáng): hỗ trợ 2 chế độ tính **`Theo User × Mbps`** *(mức Nhẹ/Chuẩn/Nặng, hệ số đồng thời 40/60/100%, dự phòng +30%)* và **`Theo tổng WAN (ISP) + Inter-VLAN`**, tự khấu hao 35% Datasheet về ngưỡng an toàn thực tế 65%, hiển thị thanh `%` tải Threat Protection & TLS 1.3, chip so & chọn nhanh các dòng XGS lân cận, lưu ý kiểm tra cổng/WAF khi hạ thấp hơn chuẩn User và nút **`Sao chép dẫn chứng`** dán nhanh cho khách hàng.

### Thay đổi & Cải tiến (Changed)
- **Tái cấu trúc & chuẩn hóa mã nguồn nội bộ (không làm thay đổi tính năng 6 phân hệ `v2.7.7`)**:
  - Đổi tên `src/styles/catalog.css` → [`src/styles/drawer.css`](src/styles/drawer.css) để phản ánh đúng vai trò phục vụ `SP.Drawer` & badge dùng chung (cập nhật [`index.html`](index.html), [`sw.js`](sw.js), [`scripts/validate.py`](scripts/validate.py)).
  - Chuẩn hóa 6 mã màu phân nhóm Light Mode trực tiếp trong [`src/data/taxonomy.js`](src/data/taxonomy.js) (`CATEGORIES[*].color`) và gom các hàm dùng chung (`SP.escapeHtml`, `SP.isRealBrowser`, `SP.renderIconSafe`, `SP.getCategoryColor`, `SP.resolveFallbackState`) về [`src/components/icons.js`](src/components/icons.js) để tái sử dụng xuyên suốt các component.
  - Gọn hóa dữ liệu thuyết trình Security Operations trên Tab 3 (`SECOPS_STAIRCASE_ROWS` → `SECOPS_TOPICS`) trong [`src/components/license-guide.js`](src/components/license-guide.js).

### Loại bỏ (Removed)
- Xóa toàn bộ thư mục thử nghiệm `prototypes/fusion-3d/` khỏi working tree.
- Loại bỏ state & luồng lọc cũ không còn UI sử dụng (`activeUseCase`, `activeSegment`, `searchQuery`, `compareIds`, `normalizeVi()`, `onFilterUseCase`) khỏi [`src/app.js`](src/app.js) và [`src/components/wheel.js`](src/components/wheel.js), xóa bản sao trùng `DEFAULT_CORE_LAYERS` và hai bảng `LIGHT_CAT_COLORS` dư thừa trong [`wheel.js`](src/components/wheel.js) / [`drawer.js`](src/components/drawer.js), xóa trường `featuredRingHighlight` dư trên 16 sản phẩm ở [`products-left.js`](src/data/products-left.js) & [`products-right.js`](src/data/products-right.js).
- Loại bỏ 18 khối CSS mồ côi trên [`base.css`](src/styles/base.css), [`drawer.css`](src/styles/drawer.css), [`wheel.css`](src/styles/wheel.css), [`licensing.css`](src/styles/licensing.css) và [`network3d.css`](src/styles/network3d.css).

---

## [2.7.7] - 2026-12-01

*(Tag `v2.7.7`, tiếp sau `v2.7.6`)*

### Tính năng mới (Added)
- **Highlight màu xanh lá (`is-included`) làm rõ phạm vi kế thừa gói trên Tab `1. Fusion` & Tab `2. Hệ sinh thái` (`src/data/products-*.js`, `src/data/fusion.js`, `src/components/wheel.js`, `src/components/fusion.js`, `src/components/drawer.js`, `src/styles/wheel.css`, `src/styles/fusion.css`, `src/styles/catalog.css`)**:
  - **Tab `1. Fusion` (Vòng tròn)**: Bổ sung trường `includesProducts` — khi rê chuột hoặc chọn **`Sophos EDR`** (*tô xanh `Endpoint`*), **`Sophos XDR`** (*tô xanh `Endpoint`, `EDR`*) hoặc **`Sophos MDR`** (*tô xanh `Endpoint`, `EDR`, `XDR`*), các nút đã nằm sẵn trong gói sáng viền/nền xanh lá kèm dấu tích `✓` SVG, các nút ngoài phạm vi mờ nhẹ và thanh trạng thái hiển thị rõ `Đã bao gồm: ...`.
  - **Tab `2. Hệ sinh thái` (Sơ đồ xanh dương)**: Bổ sung `includedFusionIds` và `requiresFusionIds` — tô thẻ **xanh lá Emerald** kèm dấu `✓` cho các thành phần đi kèm trong `EDR`, `XDR`, `MDR` (*Endpoint, EDR, [XDR], SOAR, 500+ Third Party Integrations, UNIFIED CONTEXT LAKE*) và tô thẻ **cam Amber** cho điều kiện bắt buộc của `SIEM` (*XDR/MDR*) và `Vulnerability Management` (*MDR*).
  - **Inspector & Drawer**: Bổ sung hộp xanh lá `✓ Đã bao gồm sẵn trong gói này` kèm chip nhảy nhanh ngay trong phần Cấp phép / Chi tiết.
- **Điều hướng tư vấn 1 chạm từ Tab `1` & Tab `2` sang Tab `3`, Tab `4` và Tab `6` (`src/components/license-guide.js`, `src/app.js`)**: Bổ sung `SP.LicenseGuide.setFocus(pillar, tierIdx)` và thanh nút đi tiếp ngữ cảnh (mở đúng bậc *Endpoint/EDR/XDR/MDR* hoặc *Firewall XGS* trên Tab `3. Licensing`, bảng so sánh/TCO trên Tab `4. So sánh` hoặc *Lập BOM* trên Tab `6`).

### Thay đổi & Cải tiến (Changed)
- **Tái cấu trúc toàn bộ Popup (Hover Popover & Spotlight Modal) theo góc nhìn tư vấn Pre-Sales (`src/data/products-*.js`, `src/components/wheel.js`, `src/components/fusion.js`, `src/styles/wheel.css`)**:
  - Bổ sung dữ liệu `consultPitch` cho cả 16 giải pháp (bài toán thực tế giải quyết, chân dung khách hàng phù hợp, đơn vị tính phí & triển khai thực tế, 3 điểm nổi bật có dẫn chứng và liên kết nhanh).
  - Thu gọn Hover Popover (`316px`) hiển thị đúng 4 thông tin khách cần trong 3 giây (Bài toán, Chip Xanh/Cam phạm vi gói, Phù hợp, Tính phí thực tế — bỏ câu chung chung *"Độc lập — không cần gói nền tảng"*), đồng thời cải tiến định vị tránh che cụm nút xanh/cam đang sáng.
  - Nâng cấp Spotlight Modal thành **Thẻ Tư vấn Khách hàng** có hộp xanh lá `✓ Đã bao gồm sẵn`, hộp chân dung khách hàng phù hợp, 3 điểm nổi bật thực tế, thông tin tính phí & thanh nút chuyển nhanh Tab `3`/`4`/`6`.
  - **Chuẩn hóa 100% Popup phong cách Visual Bento (ít chữ, giàu trực quan) cho toàn bộ 16/16 giải pháp Tab `1. Fusion` & 31/31 thành phần + 2 thanh nền tảng Tab `2. Hệ sinh thái` (`src/components/icons.js`, `src/data/products-right.js`, `src/data/products-left.js`, `src/data/fusion.js`, `src/components/wheel.js`, `src/components/fusion.js`, `src/styles/wheel.css`)**:
    - Bổ sung 12 micro-icon SVG nội bộ (`heartbeat`, `cpu`, `sparkles`, `terminal`, `rollback`, `plug`, `lock`, `radar`, `clock`, `chart`, `globe`, `wifi`) nâng tổng kho lên **`36` biểu tượng** (0 CDN ngoài).
    - **`Sophos Firewall`**: Chip cốt lõi (*Network Protection, Web & App Control, Next-Gen IPS, Zero-Day Sandbox, TLS 1.3 DPI*) + chip mở rộng **`+ WAF`**, **`+ Email Protection`** và lưới thẻ Visual Icon 2×2 (Hover) / 2×3 (Spotlight), kèm nút mở thẳng **`So sánh Firewall (Tab 4)`** (`firewall-matrix`).
    - **`Endpoint`, `EDR`, `XDR`, `MDR`**: **Thanh bậc kế thừa 1 dòng** (`Endpoint › EDR › XDR › MDR 24/7`, tô xanh lá `✓`, bấm chuyển bậc trực tiếp trên Spotlight), **dải KPI 3 số lớn** cho `MDR` (`24/7/365` · `~89 giây` · `Tới $1M`), phân tách chính xác **`Sophos AI Core`** trên `EDR` và **`Sophos AI Assistant`** trên `XDR`, cùng liên kết `mdr-vs-soc` trên Tab `4`.
    - **11 giải pháp còn lại Tab `1` (`Email`, `Managed Risk`, `NDR`, `AI Defense`, `Switch`, `Mobile`, `Wireless`, `Workspace Protection`, `ITDR`, `Next-Gen SIEM`, `CISO Advantage`) & 21 thành phần đặc thù Tab `2` (`Incident Response`, `Professional Services`, 4 `Advisory Services`, `Cloud`, `500+ Integrations`, `SOAR`, 5 `Sophos X-Ops`, 5 `AI/Automation/Engineering`, `Unified Context Lake`, `AI-Native Defense System`)**: Toàn bộ được chuyển sang Visual Bento đồng bộ (bổ sung dải KPI 3 số cho `ITDR`, `Next-Gen SIEM`, `500+ Integrations`, `Unified Context Lake`, `AI-Native`; giữ rõ khối điều kiện cam cho 3 gói Add-on bắt buộc nền tảng).
    - **Cải thiện khả năng cập nhật tài nguyên cục bộ (`sw.js`) & phóng to cân đối Pop-up trong chế độ Thuyết trình (`src/styles/wheel.css`, `src/styles/fusion.css`, `src/styles/license-guide.css`, `src/components/wheel.js`, `src/components/fusion.js`)**:
      - Áp dụng `cache: 'no-cache'` cho chiến lược `networkFirst` với tài nguyên tĩnh không có chuỗi `?v=` để tránh dính disk cache cũ khi phát triển cục bộ.
      - Phóng to cân đối **Spotlight Modal** theo biến `--sp-spotlight-w` (`488px–540px` trên laptop `1280px–1440px`, `600px–640px` trên Full HD / Toàn màn hình) đồng bộ tự động dịch Vòng tròn (`Tab 1`) và chừa lề Sơ đồ xanh (`Tab 2`), nâng cỡ chữ trình chiếu (+18%–26%) và mở khóa chiều cao Toàn màn hình (`100dvh - 40px`) mà vẫn không tràn cuộn dọc.
      - Tách kích thước **Hover Popover** riêng cho chế độ `Thuyết trình` (`384px–416px` thường / `452px–484px` Visual Bento; giữ nguyên `316px / 372px` ở chế độ `Chi tiết`), cập nhật đo kích thước thực (`offsetWidth`) trong `positionHoverPopover()` và nâng kích thước **Licensing Spotlight Modal** (`Tab 3`) lên `820px–880px`.
- **Mở rộng kiểm thử QA (`scripts/validate.py`)**: Bổ sung kiểm tra schema `includesProducts` / `consultPitch`, kiểm thử DOM runtime `.is-included` & `.is-prereq` trên cả Tab `1` lẫn Tab `2`, kiểm tra nội dung popup tư vấn và luồng nhảy nhanh sang Tab `3. Licensing`.

---

## [2.7.6] - 2026-11-29

*(Tag `v2.7.6`, tiếp sau `v2.7.5`)*

### Thay đổi & Cải tiến (Changed)
- **Chuẩn hóa toàn diện văn phong & thuật ngữ Pre-Sales trên cả 6 phân hệ (`index.html`, `src/app.js`, `src/data/*`, `src/components/*`)**:
  - **Gỡ lời nhắc bài nội bộ trên màn hình trình chiếu**: Chuyển các nhãn/câu hướng dẫn nội bộ trên Tab `3. Licensing` (*Kịch bản trình bày*, *Điểm cần nhấn*, *Quy tắc cần nhớ*, câu nhắc đối thủ) và Tab `4. So sánh` (*Bản dịch thuật ngữ dành cho Presales*) sang văn phong tư vấn khách quan (*Tóm tắt cấp phép*, *Nguyên tắc áp dụng*, *Đối chiếu Thông số Kỹ thuật*).
  - **Thống nhất bảng thuật ngữ ATTT & khử lỗi dịch sát nghĩa (calques)**: Đồng bộ `Ứng phó sự cố`, `AI-native`, `Agentic AI`, `chuyên gia SOC`, `Kho dữ liệu ngữ cảnh hợp nhất`, `quá tải cảnh báo (Alert Fatigue)`, `tài khoản hệ thống (Non-Human Identities)`, `thời gian ẩn mình trong mạng (dwell time)`, `tầng quản trị Cloud (Control Plane)`, `mã độc fileless`, `lừa đảo mã QR (Quishing)`, `lưu lượng nội bộ (East–West)`, `kết nối mã hóa mTLS`, `kênh xử lý từ xa (Live Response · HTTPS 443)`, `trạng thái bảo mật thiết bị (Device Health)`, `Tiết kiệm ước tính TCO`; lược bỏ các ẩn dụ kiểu AI (*vòng khiên*, *bán kính bảo vệ*, *bảo chứng tài chính*, *trực chiến*, *hồ dữ liệu*, *mã độc không tệp*...) và cắt giảm lối viết rào đón lặp lại.
  - **Nâng cấp Hồ sơ Đề xuất PDF 1 trang (`Tab 6`)**: Viết lại gọn sắc cho Ban Lãnh đạo, đồng bộ toàn bộ sang thương hiệu **`Sophos Fusion`**, và tự động ẩn vế `& Hiệu quả Đầu tư (TCO)` khỏi tiêu đề mục `02` khi cấu hình không chọn `Sophos MDR`.
  - **Bổ sung 11 luật chặn hồi quy văn phong R3 trong `scripts/validate.py`**: Khóa tự động các calque nặng và rò rỉ kịch bản nội bộ trên toàn bộ mã nguồn và bản đóng gói offline.

### Sửa lỗi (Fixed)
- **Chuẩn hóa ánh xạ nội dung Tab `1. Fusion` và Tab `2. Hệ sinh thái` (`src/app.js`, `scripts/validate.py`, `README.md`)**: Gán đúng Tab `(1)` **`Fusion`** về sơ đồ vòng tròn giải pháp (`wheel`, mặc định khi mở) và Tab `(2)` **`Hệ sinh thái`** về sơ đồ kiến trúc nền xanh dương (`fusion`), đồng bộ trên thanh Header, thanh Toàn màn hình và phím tắt `1`/`2`.
- **Sửa các lỗi kỹ thuật, tham chiếu cũ và nhãn hiển thị phát hiện trong quá trình rà soát**:
  - Đồng bộ tên nền tảng **`Sophos Fusion`** tại các chỗ còn sót `Sophos Central` (Hồ sơ Đề xuất PDF, 2 kịch bản ngành *Sản xuất* / *Bán lẻ*, nhãn Security Operations trên Tab 3 và dòng `fw-sync-app` trên Tab 4).
  - Sửa các diễn đạt lệch kỹ thuật: cơ chế `TLS 1.3` qua **Xstream DPI Engine** + **FastPath**, `NDR Essentials` phát hiện *mối đe dọa trong lưu lượng mã hóa*, `parsers` (*bộ phân tích chuẩn hóa log*), *ứng dụng chưa phân loại* (thay *ứng dụng ẩn danh*), *lỗ hổng* vs *mối đe dọa* (`taxonomy.js`), `Gateway (MX)`, `mirror lưu lượng qua SPAN`, và bổ sung chữ `Protection` cho `L2 Lateral Movement Protection`.
  - Sửa `02-sync-ep-edr-fw.js` còn tham chiếu cũ tới *Mô hình 3 (XDR/MDR 24/7)* (chuyển thành *Lộ trình mở rộng Phase 2+*), bổ sung đủ `11` nhãn tiếng Việt còn thiếu cho `specs` Model 2 trong `diagram-inspector.js`, sửa `aria-label="Góc nhìn Camera"` (`diagram-engine.js`), sửa đảo nhãn loading Tab 1/2 & nhãn cũ *Tư vấn & So sánh* trong `src/app.js`, bỏ lặp `Chuẩn sizing` trùng tên gói Firewall và sửa `bfsi` `3 CN` → `3 điểm` (`Tab 6`).

---

## [2.7.5] - 2026-11-28

*(Tag `v2.7.5`, tiếp sau `v2.7.4`)*

### Tính năng mới (Added)
- **Tái cấu trúc 6 phân hệ tách bạch Sales Present & Sales Engineer (`src/app.js`, `src/styles/base.css`, `index.html`, `sw.js`)**:
  - Sắp xếp lại điều hướng theo đúng luồng trình bày: **`1. Fusion`** (`#tab=fusion`, mặc định khi mở) → **`2. Hệ sinh thái`** (`#tab=wheel`) → **`3. Licensing`** (`#tab=licensing`) → **`4. So sánh`** (`#tab=epp-compare`) → **`5. Mô hình Triển khai`** (`#tab=network3d`) → **`6. Tư vấn & BOM`** (`#tab=bom`), hỗ trợ phím tắt `1`–`6`.
- **Tab `3. Licensing` mới — Infographic Trình bày 2 trụ cột (`src/components/license-guide.js`, `src/styles/license-guide.css`)**:
  - Giao diện sáng trắng đồng bộ hỗ trợ 2 chế độ **`Chi tiết`** | **`Thuyết trình`** (`M`, Spotlight `←`/`→`/`Esc`), thanh Kịch bản thuyết trình bên dưới và liên kết nhanh sang **So sánh** (`Tab 4`) / **Tư vấn & BOM** (`Tab 6`):
    - **`01. Sophos Firewall XGS`**: Bảng 4 gói × 8 mô-đun (*Base*, *Standard*, *Xstream ★*, *Xstream Plus*), dải 2 Add-on, thước ước tính Model `XGS 88`–`8500` và 3 thẻ quy tắc HA.
    - **`02. Security Operations`**: Sơ đồ **Vòng Khiên Tâm điểm** SVG 5 vòng đồng tâm xoay quanh `USER + SERVER` (*Endpoint → EDR → XDR → MDR → MDR Plus*).
- **Mở rộng Tab `4. So sánh` thêm bảng Firewall XGS (`src/data/epp-compare.js`, `src/components/epp-compare.js`, `src/styles/epp-compare.css`)**:
  - Bổ sung chế độ **`2. Tính năng & Gói License Firewall (30 mục)`** (6 nhóm × 4 gói) bên cạnh bảng Endpoint & MDR (`74` mục) và bài toán Đầu tư `MDR vs Tự xây SOC`.

### Thay đổi & Cải tiến (Changed)
- **Tách riêng luồng Sizing & BOM sang Tab `6. Tư vấn & BOM` (`#tab=bom`)**: Bảo toàn toàn bộ tính năng `SP.Licensing` (mẫu Ngành dọc, 19 XGS, NDR 5500, xuất CSV 9 cột và Hồ sơ Đề xuất 1 trang A4).
- **Tinh gọn tài liệu & dọn mã thừa**: Rút gọn `README.md`, `CHANGELOG.md` và bỏ tham chiếu `SP.COMPARISONS` cũ trong `src/components/epp-compare.js`.

### Sửa lỗi (Fixed)
- **Hoàn thiện UI Tab `3. Licensing` (`src/components/license-guide.js`, `src/styles/license-guide.css`)**:
  - Rút gọn phụ đề `Xstream Protection ★` thành `Khuyên dùng`; bỏ nhãn `1 Mã ...` trên huy hiệu công thức và tâm vòng khiên.
  - Gỡ viền focus vuông đen trên các vòng tròn SVG/nút, nới khoảng thở chữ `USER + SERVER` và `01 · Endpoint` không chạm viền vòng, đồng thời làm nổi bật hàng 5 nút chọn giải pháp Security Operations.

---

## [2.7.4] - 2026-11-26

*(Tag `v2.7.4`, tiếp sau `v2.7.3`)*

### Tính năng mới (Added)
- **Tùy chọn phần cứng `Sophos NDR 5500` & `License IDS/IPS` (`src/data/licensing.js`, `src/components/licensing.js`)**: Hỗ trợ `Sensor VM` | `NDR 5500 Copper` | `NDR 5500 Fiber` (`1..100` thiết bị + `Enhanced Support`), bật License IDS/IPS và nút xóa nhanh `✕` ngay trên *Xem trước BOM*.
- **5 Bộ mẫu Giải pháp theo Ngành dọc (`INDUSTRY_PRESETS`)**: *Tài chính – Chứng khoán*, *Sản xuất – KCN*, *Chuỗi Bán lẻ đa điểm*, *Công nghệ & Hybrid SaaS*, *Y tế – Giáo dục* (khớp 100% điều kiện tiên quyết, kèm tóm tắt kiến trúc & bối cảnh ngành).
- **Chế độ `3. Hồ sơ Đề xuất (PDF)`**: Bản xem trước 1 trang A4 cho Lãnh đạo (KPI quy mô, bối cảnh, trụ cột kiến trúc, điểm nhấn TCO `%` khi có MDR, BOM rút gọn) và tùy chọn kèm Phụ lục kỹ thuật SKU ở trang 2.
- **PWA Offline Cache (`manifest.webmanifest`, `sw.js`, `src/app.js`)**: Bổ sung manifest không CDN, Service Worker (`Network-First` shell / `Cache-First` assets) và CSP `'self'` cho bản Online (giữ `connect-src 'none'` ở bản Offline).

### Loại bỏ (Removed)
- Gỡ bỏ `src/components/catalog.js`, `src/data/comparisons.js` và `1.024` dòng CSS dư thừa trong `src/styles/catalog.css`.

---

## [2.7.3] - 2026-11-26

*(Tag `v2.7.3`)*

- **Bảo mật chiều sâu & CI/CD**: Thêm `Content-Security-Policy` tự chứa, `Path.is_relative_to()` + HTML5 escaping trong `build_offline.py`, DOM XSS hardening, và Dual-Deploy GitHub Pages + Cloudflare Pages (`.github/workflows/deploy-pages.yml`).
- **Sửa lỗi & QA**: Chống CSV Formula Injection (`csvEscape()`), sửa ngưỡng tải 4 dòng XGS 1U 2026 (`2380/3380/4580/5580`), sửa `ztna-gateway` port/LED, fallback Clipboard trên `file://` và giữ con trỏ máy tính SOC.

---

## [2.7.2] - 2026-11-26

*(Tag `v2.7.2`)*

- Đổi vị trí Tab `4. Tư vấn & So sánh` (`epp-compare`) và Tab `5. Mô hình Triển khai` (`network3d`), rút gọn mô tả hero SOC xuống 1 dòng.
- Giới hạn 3 mẫu nhanh (`SMB` / `Mid-Market` / `Enterprise`) chỉ tự tính Firewall + Endpoint; luôn hiển thị đầy đủ cột `Mô tả sản phẩm` trên bảng BOM.

---

## [2.7.1] - 2026-11-26

*(Tag `v2.7.1`)*

- Ra mắt Tab `So sánh Endpoint` (`src/data/epp-compare.js`, `src/components/epp-compare.js`, `src/styles/epp-compare.css`) gồm **Bảng 74 tính năng / 8 nhóm / 5 cấp độ** (*Endpoint* → *MDR Plus*) và **Bài toán Đầu tư `SOC Nội bộ vs. Sophos MDR 24/7`** đối chiếu 2 cột `%` (`50`–`5.000` Users).

---

## [2.7.0] - 2026-11-25

*(Tag `v2.7.0`)*

- Ra mắt **Công cụ Tính License Sophos 2026 & Bảng BOM** (`src/data/licensing.js`, `src/components/licensing.js`, `src/styles/licensing.css`): sizing **19 dòng Firewall XGS** (kèm 1U gen mới), Multi-Site HO/Chi nhánh, HA A-P/A-A, **15 giải pháp phần mềm**, copy từng nhóm/toàn BOM, xuất CSV 9 cột và In PDF; gỡ Sơ đồ 2D cũ.

---

## [2.6.1] - 2026-11-24

- Sửa triệt để hiện tượng nháy màn hình khi thao tác trên `Sophos Fusion` và `Hệ sinh thái` bằng cập nhật DOM tại chỗ và giới hạn View Transitions.

---

## [2.6.0] - 2026-11-24

*(Tag `v2.6.0`)*

- Ra mắt sơ đồ tương tác **`SOPHOS FUSION`** (`src/data/fusion.js`, `src/components/fusion.js`, `src/styles/fusion.css`) gồm 4 tầng, 7 nhóm, 31 thành phần (`46` nút) và bộ lọc 3 mô hình quản trị.
- Nâng cấp View Transitions API, CSS `linear()` spring, Liquid Glass và chuẩn hóa toàn diện thuật ngữ tiếng Việt.

---

## [2.5.2] - 2026-11-23

*(Tag `v2.5.2`)*

- Nâng cấp Liquid Glass, dock 4 Lớp lõi & chỉ số Fusion (`625K+`, `500+`, `~89s`), chấm nhận diện Add-on và thanh tiến trình Spotlight.

---

## [2.5.1] - 2026-11-23

*(Tag `v2.5.1`)*

- Bổ sung pill phiên bản `#sp-version-tag` trên Header, thanh Fullscreen Auto-Reveal, mở rộng vòng tròn ~24% (`100vh`) và gỡ toàn bộ các khối "nhắc bài".

---

## [2.5.0] - 2026-11-23

*(Tag `v2.5.0`)*

- Thêm **Mô hình 3 (`03-ztna-identity.js`)** minh họa ZTNA với Microsoft Entra ID & Active Directory (`6` bước, `5` sprite mới).
- Thiết kế lại Mô hình 2 (`secops-fusion`) với 5 kịch bản Heartbeat™; gỡ bỏ chức năng Studio CRUD và chuẩn hóa `AGENTS.md`.

---

## [2.4.0] - 2026-11-23

*(Tag `v2.4.0`)*

- Thiết lập workflow `.github/workflows/deploy-pages.yml` tự động deploy GitHub Pages khi push tag `v*`.

---

## [2.3.0] - 2026-11-23

*(Tag `v2.3.0`)*

- Thêm thẻ nổi kính mờ (`.sp-hover-popover`), Spotlight nổi song song, mở rộng sân khấu sơ đồ toàn bề ngang và bộ kiểm thử `validate.py`.

---

## [2.2.0] - 2026-11-23

*(Tag `v2.2-balanced-model1`)*

- Nâng cấp Mô hình 1 (`01-network-infra.js`) theo bố cục lưới đối xứng 4 tầng (`12` vùng, `17` thành phần, `16` kết nối phẳng `0` giao cắt).

---

## [2.1.0] - 2026-11-20

- Thêm chế độ `Chi tiết` | `Thuyết trình` (phím `M`) & Spotlight trên Vòng tròn Hệ sinh thái, chuẩn hóa thứ tự thoát `Esc`.

---

## [2.0.0] - 2026-11-20

*(Tag `v2.0-modular-engine`)*

- Tái kiến trúc Mô hình Triển khai 2.5D dạng Plug-and-Play (`registry.js`, `diagram-sprites.js`, `diagram-layout.js`, `diagram-inspector.js`, `diagram-engine.js`) kèm `Multi-Model Linter`.

---

## [1.4.0] - 2026-11-19

*(Tag `v1.0-pre-refactor`)*

- Chuyển `Sophos NDR` sang mô hình Độc lập (`requiresBefore: []`) và cân chỉnh nhãn 360° quanh vòng tròn cho `N=17+` giải pháp.

---

## [1.3.0] - 2026-11-19

- Chuẩn hóa danh mục & chỉ số **Sophos Fusion 2026** (`500+` tích hợp, *Endpoint / EDR / XDR / MDR Plus*, *XGS Gen 2*, *ITDR*, *Next-Gen SIEM*, lưới KPI `2×2`).

---

## [1.2.0] - 2026-11-19

- Bổ sung 53 Use Cases thực tế, tách Mục 05 Cấp phép, đồng bộ hiệu ứng sáng 4 vòng lõi và gỡ bỏ cung nối cũ.

---

## [1.1.0] - 2026-11-19

- Chuyển toàn bộ giao diện sang **Executive Light-Mode & Split-Screen Master-Detail** và áp dụng bộ nhận diện Sophos 2025/2026.

---

## [1.0.0] - 2026-11-19

- Ra mắt phiên bản đầu tiên của **Sophos Portfolio VN** thuần HTML5/CSS/JS Offline với `build_offline.py` và `validate.py`.
