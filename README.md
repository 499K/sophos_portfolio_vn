# Sophos Portfolio — Hệ Sinh Thái Bảo Mật Tương Tác (Tiếng Việt)

Ứng dụng web tương tác với giao diện **Executive Light-Mode & Split-Screen** hỗ trợ đội ngũ **Sales / Partner / Pre-Sales Sophos** giới thiệu trực quan các giải pháp thuộc **Hệ sinh thái Sophos Fusion (2026)** tới khách hàng và đối tác — vận hành **hoàn toàn Offline trên trình duyệt**, không cần kết nối internet, không cần cài đặt Node.js hay máy chủ ứng dụng.

---

## 1. Cách mở, chia sẻ & triển khai Web

### Cách A: Mở Offline ngay hoặc gửi trực tiếp cho Partner / Khách hàng (Khuyên dùng)
- Mở trực tiếp file **`dist/Sophos-Portfolio-VN-Offline.html`** bằng trình duyệt bất kỳ (Chrome, Edge, Safari, Firefox).
- Đây là **1 file HTML duy nhất** đã nhúng sẵn giao diện, CSS, sơ đồ SVG, biểu tượng và dữ liệu tiếng Việt — dễ dàng gửi qua Email, Teams, Zalo hoặc chép vào USB để trình bày trực tiếp ngay cả khi không có Wi-Fi.

### Cách B: Mở cục bộ từ mã nguồn phát triển
- Mở trực tiếp file **`index.html`** trên trình duyệt, hoặc chạy web server cục bộ bằng Python:
  ```bash
  python3 -m http.server 8080
  ```
  Sau đó truy cập `http://localhost:8080`.

### Cách C: Triển khai Web tĩnh chuẩn HTML5 / HTTP/2 (Static Hosting)
Dự án sử dụng kiến trúc HTML5 thuần không phụ thuộc runtime server (`index.html` tích hợp `<link rel="preload">` hỗ trợ HTTP/2 multiplexing cho `base.css` và `app.js`):
- **GitHub Pages tự động qua Tag (`v*`)**: Workflow `.github/workflows/deploy-pages.yml` tự động xuất bản `index.html` và `src/` lên `https://499k.github.io/sophos_portfolio_vn/` mỗi khi push tag `v*` (hoặc chạy tay qua `workflow_dispatch`).
- **Cloudflare Pages / Vercel / Netlify**: Trỏ thư mục gốc chứa `index.html` và `src/` lên bất kỳ dịch vụ static hosting nào; HTTPS + HTTP/2 được kích hoạt tự động.
- **Nginx (`http2`) nội bộ**: Cấu hình `listen 443 ssl http2;` trỏ `root` vào thư mục dự án, bật `gzip`/`brotli` cho `.html`, `.css`, `.js`.

---

## 2. Các tính năng chính

1. **Sơ đồ Hệ sinh thái Sophos Fusion (Phím tắt `1`)**
   - **2 chế độ hiển thị ngay trên thanh công cụ bên phải của sơ đồ (`Chi tiết` | `Thuyết trình`, hoặc phím `M`)** — hoạt động độc lập với nút **`Thuyết trình (Fullscreen)`** trên thanh tiêu đề chính:
     - **Chế độ `Chi tiết` (mặc định)**: Giao diện Master-Detail 2 cột gồm vòng tròn **Sophos Fusion** (trước đây là Sophos Central) bên trái (bộ nhận diện **Logo & Shield Sophos 2025/2026**, **4 lớp lõi đồng tâm** và **16 giải pháp**) kết hợp **Bảng Chi tiết 6 mục bên phải (Right Inspector Panel)** luôn hiển thị song song. Khi chưa ghim sản phẩm, bảng tổng quan hiển thị 4 chỉ số nền tảng **Sophos Fusion 2026**: **625.000+ tổ chức**, **500+ nguồn tích hợp**, **~89 giây** AI Agent phân tích và **16 giải pháp** điểm kiểm soát.
     - **Chế độ `Thuyết trình`**: Ẩn bảng nhiều chữ bên phải để mở rộng vòng tròn trên nền chấm kiến trúc kèm quầng sáng xanh tinh tế:
       - **Rê chuột hiện Thẻ nổi kính mờ trong suốt (Transparent Frosted-Glass Hover Popover)**: Rê chuột vào giải pháp hoặc vòng lõi để xem ngay định vị, 3 điểm nổi bật (hoặc 4 chỉ số lớp lõi) và điều kiện cấp phép trên nền kính mờ Glassmorphism tự định vị thông minh tránh đè nút đang chọn (cũng hỗ trợ xem nhanh khi đang ghim mục khác ở chế độ `Chi tiết`).
       - **Nhấn chuột ghim Thẻ Spotlight kính mờ nổi (Floating Glass Spotlight)**: Mở thẻ tương tác trong suốt neo gọn bên phải (không phủ nền tối cổ điển), đồng thời vòng tròn tự dịch nhẹ sang trái trên màn hình rộng để quan sát song song; hỗ trợ `← / →` chuyển slide, nút **`Xem chi tiết đầy đủ`** mở Ngăn chi tiết `SP.Drawer` và phím **`Esc`** để đóng.
   - **Không còn đường nối rối mắt**: Mặc định khi rê chuột (Hover) hoặc nhấn chọn sản phẩm độc lập sẽ làm sáng trực tiếp nút đang chọn (không làm mờ các giải pháp còn lại); đối với gói Add-on sẽ tự động làm sáng nhóm **Cần đầu tư trước (màu vàng cam)** trên sơ đồ (người dùng vẫn có thể cấu hình thêm sản phẩm liên kết bất kỳ lúc nào trong **Quản lý Sản phẩm**).
   - **Triết lý đồng bộ trên 4 vòng lõi**: Rê chuột hoặc chọn bất kỳ vòng lõi nào (*Unified Context Lake* với **500+ nguồn tích hợp**, *Synchronized Security™*, *Agentic Autonomy + Human Judgment*, *Control Points*) sẽ làm sáng đồng bộ các vòng liên kết và tất cả các giải pháp xung quanh.
   - **Nội dung Chi tiết 6 mục** (trong Bảng bên phải ở chế độ `Chi tiết`, hoặc khi nhấn **`Xem chi tiết đầy đủ`** từ chế độ `Thuyết trình` — nhấn **`× Bỏ ghim`** hoặc **`Esc`** để quay lại bảng tổng quan):
     - **Mục 01–04**: Định vị, điểm mạnh cốt lõi, kịch bản phối hợp hệ sinh thái (hiển thị *Cần đầu tư trước* cho gói Add-on, và các liên kết bổ sung nếu người dùng tự cấu hình) và **Use Cases thực tế riêng biệt cho từng giải pháp**.
     - **Mục 05 — Mô hình Cấp phép (Licensing & Điều kiện)**: Hiển thị rõ loại cấp phép (*Độc lập*, *Gói bổ sung Add-on*, *Phần cứng + Thuê bao*), danh mục gói **2026** cập nhật (**Sophos Endpoint** `User` / `Server` / `Endpoint 100`, **Sophos EDR**, **Sophos XDR**, **Sophos MDR** vs. **Sophos MDR Plus**; **Sophos Email** vs. **Sophos Email Plus**; **Sophos Mobile Threat Defense** / **Sophos Mobile Device Management** / **Sophos Mobile**; **Sophos Firewall** **Standard / Xstream Protection / Xstream Protection Plus**; **Next-Gen SIEM** lưu trữ **13 tháng tiêu chuẩn** với tùy chọn **3, 5, 7 hoặc 10 năm**), **Điều kiện / Yêu cầu gói nền tảng** (Managed Risk cần MDR / MDR Plus; Next-Gen SIEM cần XDR hoặc MDR / MDR Plus; AI Defense cần EDR / XDR / MDR / MDR Plus; Sophos NDR và CISO Advantage triển khai độc lập không bắt buộc XDR/MDR) và đơn vị tính phí.
     - **Mục 06 — Tư vấn Mở rộng & Câu hỏi Khai thác**: Đặt trong khối `<details>` có thể **thu gọn / mở rộng bằng 1 click** khi trình bày trực tiếp với khách hàng.
   - Lọc nhanh theo **Nhóm giải pháp** ngay trên thanh công cụ phía trên sơ đồ; nhấn trực tiếp vào **4 vòng lõi** trên sơ đồ hoặc trong bảng Tổng quan bên phải để xem chi tiết từng lớp.

2. **Danh mục & Tư vấn theo Bài toán (Phím tắt `2`)**
   - Tìm kiếm tiếng Việt không dấu/có dấu nhanh chóng trên các trường thông tin sản phẩm (bao gồm **Use Cases thực tế riêng biệt**, phân khúc đại diện, thông tin Cấp phép, điều kiện tiên quyết và gợi ý kết hợp).
   - Lọc nhanh theo **Phân loại (Danh mục)** ngay trên thanh công cụ cùng nút **Xóa bộ lọc** gọn gàng khi đang lọc hoặc tìm kiếm.
   - Mỗi thẻ hiển thị rõ **Phân khúc đại diện** (`SMB`, `Mid-Market`, `Enterprise`, `MSP`), **nhãn mô hình cấp phép** (`Độc lập`, `Add-on`, `Phần cứng + Thuê bao`) và điều kiện triển khai tóm tắt. Chọn **2–4 sản phẩm** bằng nút so sánh trên thẻ để mở bảng đối chiếu song song, hoặc nhấn vào thẻ để mở Ngăn chi tiết (Detail Drawer).

3. **So sánh Giải pháp & Gói đề xuất (Phím tắt `3`)**
   - **4 bảng so sánh giải pháp** (kèm *Lưu ý tư vấn* và hàng *Cấp phép & Điều kiện*):
     - *Endpoint vs EDR vs XDR vs MDR — Chọn cấp độ nào?*
     - *Managed Risk vs CISO Advantage — Quản lý lỗ hổng hay Chiến lược vCISO?*
     - *Firewall vs Workspace Protection — Biên mạng hay Không gian làm việc Hybrid?*
     - *Sophos Next-Gen SIEM vs SIEM Truyền thống*
   - **Công cụ so sánh tùy chọn**: Tự chọn 2–4 sản phẩm bất kỳ để đối chiếu theo từng tiêu chí (hiển thị **Use Cases thực tế riêng biệt**, tách biệt chip *Cần có trước* / *Liên quan* và hàng *Cấp phép & Điều kiện* / *Gợi ý kết hợp*).
   - **4 Gói giải pháp gợi ý** theo mô hình doanh nghiệp (SMB, Hybrid Workspace & AI, Hạ tầng chi nhánh, Doanh nghiệp SecOps).

4. **Mô hình Triển khai (`Mô hình Triển khai`, Phím tắt `4` — Kiến trúc Plug-and-Play Đa mô hình)**
   - Trực quan hóa kiến trúc bảo mật bằng **2.5D Isometric Vector SVG** sắc nét (vận hành mượt hoàn toàn Offline) với **thanh chuyển đổi mô hình** (`Mô hình`), nút điều hướng nhanh **`‹` / `›`** (hoặc phím tắt **`Alt + 1..9`** khi đang mở tab), **Menu Kịch bản phân nhóm (`Kịch bản (N)`)** và nút **`🔗 Copy Link`** hỗ trợ chia sẻ **URL Hash Deep-Linking** (ví dụ `#tab=network3d&model=secops-fusion&sim=red`):
     - **Mô hình 1 — `Hạ tầng Bảo mật Mạng`** (`src/data/models/01-network-infra.js`, `1580 × 1005`): bố cục **Lưới Đối xứng 4 Tầng chuẩn Sophos Fusion** (`12` vùng dùng modern pill headers, `17` thành phần, `16` kết nối phẳng 0 giao cắt, `11` luồng lưu lượng) với trục xương sống chính tâm **`x = 790`** (**Internet / Cloud** → **Sophos Firewall XGS** → **Core Switch**), cánh trái **DMZ Zone** xếp dọc (**Web Server** [WAF] & **Email Server** [Email Protection]) nối thẳng không vòng dây, nhánh **Xstream SD-WAN Branches (`Dual-ISP`)** hai chiều + hành lang **Remote VPN & Sophos ZTNA**, trục giữa **Core Switch → Sophos Firewall (Internal / ISFW) → Server Zone** và **Sophos NDR** qua **SPAN / Port Mirror**, cùng 3 khối truy cập tầng đáy đồng kích thước (`484 × 230`: **Office Wired LAN**, **Wireless Zone `AP6`**, **IoT / OT · Legacy** không cài agent) và bảng **Tóm tắt 4 Tầng Bảo vệ** (`inspectorWidgets`). Hỗ trợ **7 góc nhìn camera**, thanh kịch bản **6 bước** (`All Flows` + 5 bước) và **6 lớp thiết bị** + **Network Connections / Traffic Animation**.
     - **Mô hình 2 — `Multi-Site Enterprise: Endpoint/EDR · Firewall · SD-WAN · Sophos Fusion`** (`src/data/models/02-sync-ep-edr-fw.js`, ID `secops-fusion`, `1580 × 980`): minh họa kiến trúc bảo mật doanh nghiệp đa điểm (Multi-Site) quản trị hợp nhất trên **Sophos Fusion** (Single Pane of Glass), gồm **5 vùng** (`zone-fusion`, `zone-branch`, `zone-ho`, `zone-wan`, `zone-remote`), **8 thành phần** (`sophos-fusion`, `branch-firewall`, `branch-users`, `ho-firewall`, `ho-users`, `ho-servers`, `wan-threats`, `remote-users`), **11 kết nối phẳng không giao cắt** và **11 luồng lưu lượng**:
       - **Head Office (`zone-ho`)**: **HO XGS Firewall** (Core Gateway, SD-WAN Hub, VPN/ZTNA Termination & ISFW), **HO Users** (*Endpoint/EDR Same Single Agent*) và **HO Server Zone** (*Server Lockdown, Remote CryptoGuard, FIM & EDR*).
       - **Branch Office — Không có Server cục bộ (`zone-branch`)**: kiến trúc chi nhánh tinh gọn chỉ triển khai **Branch Firewall** + **Branch Users** (*Endpoint/EDR*), truy cập tài nguyên tập trung tại HO Server Zone qua đường hầm **Xstream SD-WAN** hai chiều (`conn-sdwan-tunnel`).
       - **Remote Users WFH (`zone-remote`)** & **Internet / WAN (`zone-wan`)**: nhân sự làm việc từ xa duy trì **Endpoint/EDR** liên thông đám mây **Sophos Fusion** kèm xác thực sức khỏe thiết bị (**VPN / Sophos ZTNA**) về HO, cùng lớp kiểm tra **WAN DPI & Threat Protection** tại HO Firewall.
       - Bảng bên phải tích hợp widget **Ma trận Bảo vệ Đa điểm Multi-Site** (`comparison-matrix` 4 hàng: *Head Office Users*, *Head Office Servers*, *Branch Office (Không có Server)*, *Remote Users (WFH / Di động)*) và bộ **mô phỏng trực tiếp 3 trạng thái `Security Heartbeat™`** (*Xanh · Healthy*, *Vàng · Nghi ngờ EDR*, *Đỏ · Cô lập Tự động*: cô lập `branch-users` tại chỗ, `branch-firewall` chặn di chuyển ngang qua **Xstream SD-WAN**, bảo vệ trọn vẹn **Head Office** `zone-ho` an toàn). Hỗ trợ **5 góc nhìn camera** (`Overview`, `Sophos Fusion`, `Branch + SD-WAN`, `Head Office`, `Remote & WAN`), **5 lớp thiết bị** (`Sophos Fusion`, `Firewall & SD-WAN`, `Endpoint & EDR`, `Server Zone`, `Remote & ZTNA`) và **5 bộ lọc luồng** (`All Flows` + `1. Sophos Fusion` · `2. Branch + SD-WAN` · `3. Head Office` · `4. Remote & WAN`); nhấn **Sophos Fusion** để mở nhanh cả 3 ngăn chi tiết **Sophos Endpoint**, **Sophos EDR** và **Sophos Firewall**.
   - **Kiến trúc Mô-đun Option B (Dễ mở rộng Mô hình #3+)**:
     - `src/data/models/registry.js` (`SP.ModelRegistry` & `SP.registerDeploymentModel`): sổ đăng ký mô hình theo nhóm, hỗ trợ sắp xếp thứ tự (`order`), phân nhóm (`group` / `groupLabel`) và gỡ đăng ký (`unregister`).
     - `src/components/diagram/diagram-sprites.js` (`SP.DiagramSprites`): bộ vẽ thiết bị 2.5D isometric (`MODEL_RENDERERS`), `registerSprite()`, cùng các hàm chuẩn hóa biên hình học (`getHardwareBounds`, `getPlaqueBounds`, `getZoneHeaderSafeRects`).
     - `src/components/diagram/diagram-layout.js` (`SP.DiagramLayout`): bộ phân giải bố cục không đột biến `resolveTopology(rawTopology)` hỗ trợ định vị lưới **Grid (`row`/`col`)**, khung vùng tự co giãn **Auto-Fit Zone (`autoFit`)** và bộ định tuyến **Auto-Port Orthogonal Router** (`fromPort`/`toPort`/`portOffset`, tự cấp khe port đối xứng & tránh chồng chéo hành lang dây).
     - `src/components/diagram/diagram-inspector.js` (`SP.DiagramInspector`): bộ dựng bảng điều khiển bên phải hoàn toàn theo dữ liệu (`simulator` đa trạng thái và `inspectorWidgets`: `comparison-matrix`, `kpi-grid`, `callout-note`), trình bày tóm tắt dạng gạch đầu dòng súc tích (`summaryBullets`, `Tóm tắt trình bày`, `Điểm nổi bật`) kèm nút thu gọn **`⇥ Ẩn`**, và tự động hỗ trợ CTA đơn (`productId`) hoặc đa sản phẩm (`recommendedProducts`).
     - `src/components/diagram/diagram-engine.js` (`SP.DiagramEngine` / `SP.Network3D`): động cơ SVG tương tác **Pan / Zoom** (kéo di chuyển, cuộn chuột hoặc `+`/`−`), **`Replay` / `Pause`**, **`Reset View`**, mở rộng toàn màn hình ngang (`max-width: 100%`) kèm nút **`⤢ Toàn bề ngang`** / **`◧ Hiện mô tả`** (`toggleInspector`), trình chọn kịch bản phân nhóm và **URL Hash Deep-Linking** (`applyRouteParams`, `getRouteParams`, `copyDemoLink`) — **không hardcode logic riêng theo từng model ID**.

5. **Chế độ Thuyết trình Toàn màn hình (`Fullscreen`)**
   - Nhấn **"Thuyết trình (Fullscreen)"** để ẩn thanh điều hướng, mở rộng không gian trình chiếu; thanh điều khiển nổi gọn nhẹ cho phép chuyển nhanh giữa `Sơ đồ`, `Danh mục`, `So sánh` và `Mô hình Triển khai`. Nhấn **`Esc`** để thoát.

---

## 3. Tự thêm sản phẩm mới (#17+) & Xuất bản Offline mới

Khi Sophos ra mắt giải pháp mới hoặc đội ngũ Partner muốn tùy biến nội dung giới thiệu riêng:

### Cách 1: Thao tác trực tiếp trên giao diện (1-Click Export)
1. Nhấn nút **"+ Quản lý Sản phẩm"** trên thanh tiêu đề (hoặc nút **"Sửa"** trên bảng chi tiết / thẻ sản phẩm).
2. Điền thông tin sản phẩm mới (#17, #18...), chọn biểu tượng SVG từ 24 icon có sẵn, đánh dấu **"Hiển thị trên Vòng tròn"**, cấu hình điểm mạnh, **Use Cases thực tế riêng biệt**, sản phẩm đồng bộ, **Fieldset 5 (Thông tin Cấp phép & Điều kiện + danh sách gói Cần có trước)** và **Fieldset 6 (Tư vấn Mở rộng & Câu hỏi Khai thác)**.
3. Nhấn **"Lưu sản phẩm"** — vòng tròn hệ sinh thái sẽ **tự động chia lại góc đều (`360° / N`)** để hiển thị cân đối sản phẩm mới.
4. Để gửi phiên bản đã cập nhật cho đồng nghiệp hoặc đối tác:
   - Nhấn **"Xuất file HTML Offline cập nhật (.html)"** ngay trong cửa sổ Quản lý Sản phẩm (hoạt động ổn định nhất khi mở từ `dist/Sophos-Portfolio-VN-Offline.html` hoặc qua `http://localhost`), trình duyệt sẽ tải về một file `.html` độc lập chứa sẵn danh sách sản phẩm đã cập nhật.
   - Hoặc dùng **"Xuất dữ liệu (.json)"** / **"Nhập dữ liệu (.json)"** để chia sẻ cấu hình nhanh.

### Cách 2: Build lại file Offline & Kiểm thử QA từ mã nguồn
Nếu bạn chỉnh sửa dữ liệu trong `src/data/` (bao gồm `src/data/models/01-network-infra.js`, `02-sync-ep-edr-fw.js`) hoặc cập nhật mã nguồn, chạy lần lượt các lệnh sau từ thư mục gốc dự án:

```bash
/opt/homebrew/bin/python3 scripts/build_offline.py
/opt/homebrew/bin/python3 scripts/validate.py
```

- `build_offline.py` loại bỏ các thẻ `<link rel="preload">` không cần thiết trong bản đơn file, đóng gói toàn bộ CSS/JS nội bộ vào **`dist/Sophos-Portfolio-VN-Offline.html`** và kiểm tra đảm bảo **0 kết nối CDN bên ngoài**.
- `validate.py` tự động kiểm tra đủ **25 tệp dự án** (`index.html`, `README.md`, `scripts/build_offline.py`, `dist/Sophos-Portfolio-VN-Offline.html`, `4` CSS và `17` JS; đảm bảo đã gỡ bỏ 4 tệp nguyên khối cũ), tính toàn vẹn HTML/JS/Offline Purity, **Universal Multi-Model Linter** trên toàn bộ các mô hình trong `SP.ModelRegistry` (stage bounds, 0 trùng lặp zone/node/header, 0 giao cắt kết nối, sprite/product ID hợp lệ, thử nghiệm tương tác từng model, Scenario Picker, URL Hash Deep-Linking và kiểm thử đơn vị Grid + Auto-Fit + Auto-Port), và kiểm tra **24 endpoint HTTP (`200 OK`)** qua máy chủ cục bộ.

---

## 4. Hướng dẫn Thêm Mô hình Demo Mới (Plug-and-Play)

Kiến trúc Option B cho phép thêm **Mô hình #3, #4...** (ví dụ: *Sophos XDR & MDR 24/7*, *Workspace Protection & ZTNA*, hoặc *Cloud & Identity ITDR*) chỉ bằng **khai báo dữ liệu** — không cần sửa `diagram-engine.js` hay tính tọa độ pixel thủ công:

### Bước 1: Tạo tệp mô hình mới trong `src/data/models/`
Tạo tệp mới, ví dụ `src/data/models/03-xdr-mdr.js`. Tệp **phải** tuân thủ chuẩn classic script tương thích `file://`:
- Dòng đầu tiên luôn là `window.SP = window.SP || {};`
- Gói toàn bộ logic trong IIFE `(function (SP) { 'use strict'; ... })(window.SP);` (không dùng `import`/`export` cấp module).

### Bước 2: Dùng Grid + Auto-Fit Zone + Auto-Port Routing
Thay vì ghi tay `svgPos`, `svgRect` hay `svgPoints`, chỉ cần khai báo:

```javascript
window.SP = window.SP || {};

(function (SP) {
  'use strict';

  var topology = {
    meta: {
      id: 'xdr-mdr',
      title: 'Mô hình Vận hành SecOps: Sophos XDR & MDR 24/7',
      eyebrow: 'SOPHOS FUSION · MÔ HÌNH 3',
      stageViewBox: '0 0 1580 980',
      badge: 'SOPHOS XDR · MDR 24/7',
      solutionsHud: 'Sophos Fusion · XDR · MDR · ITDR · Next-Gen SIEM',
      quickSteps: [
        'Hợp nhất 500+ nguồn telemetry vào Unified Context Lake.',
        'Agentic AI tự động phân tích ~52% sự cố trong ~89 giây.',
        'Đội ngũ Sophos MDR 24/7 phối hợp xử lý hoặc ủy quyền toàn phần.'
      ]
    },
    // 1) Lưới Grid tự tính svgPos cho từng node
    grid: { cols: 4, rows: 3, marginX: 90, marginY: 80 },

    layers: [
      { id: 'fusion', label: 'Sophos Fusion', color: '#4F46E5', defaultVisible: true, productId: null },
      { id: 'xdr', label: 'XDR / MDR', color: '#7C3AED', defaultVisible: true, productId: 'sophos-xdr' },
      { id: 'fw', label: 'Firewall', color: '#005BC8', defaultVisible: true, productId: 'sophos-firewall' }
    ],

    // 2) Auto-Fit Zone: tự động ôm sát node + header/badge
    zones: [
      {
        id: 'zone-cloud',
        label: 'UNIFIED CONTEXT LAKE',
        badge: '500+ TÍCH HỢP',
        borderColor: '#4F46E5',
        accentBg: '#EEF2FF',
        autoFit: { padX: 48, padYTop: 72, padYBottom: 32, rx: 24 }
      },
      {
        id: 'zone-secops',
        label: 'XDR & MDR 24/7',
        tagLabel: 'SOC & AI ENGINE',
        borderColor: '#7C3AED',
        accentBg: '#F5F3FF',
        autoFit: { padX: 118, padYTop: 52, padYBottom: 32, rx: 24 }
      }
    ],

    // 3) Node chỉ cần grid: { row, col, colSpan } + modelType (từ SP.DiagramSprites.MODEL_RENDERERS)
    nodes: [
      {
        id: 'fusion-lake',
        zoneId: 'zone-cloud',
        layerId: 'fusion',
        modelType: 'sophos-fusion',
        iconKey: 'shield',
        productId: null,
        recommendedProducts: ['sophos-xdr', 'sophos-mdr'],
        grid: { row: 0, col: 1, colSpan: 2 },
        name: 'Sophos Fusion',
        plaqueTitle: 'Sophos Fusion',
        plaqueSub: '500+ Tích hợp'
      },
      {
        id: 'xdr-node',
        zoneId: 'zone-secops',
        layerId: 'xdr',
        modelType: 'secops-xdr',
        iconKey: 'xdr',
        productId: 'sophos-xdr',
        grid: { row: 1, col: 0 },
        name: 'Sophos XDR',
        plaqueTitle: 'Sophos XDR',
        plaqueSub: 'Taegis Context Lake'
      },
      {
        id: 'mdr-node',
        zoneId: 'zone-secops',
        layerId: 'xdr',
        modelType: 'secops-mdr',
        iconKey: 'mdr',
        productId: 'sophos-mdr',
        grid: { row: 1, col: 3 },
        name: 'Sophos MDR 24/7',
        plaqueTitle: 'Sophos MDR 24/7',
        plaqueSub: 'SOC Managed'
      }
    ],

    // 4) Auto-Port Orthogonal Router: tự động nối thẳng / L-bend / Z-bend cách thiết bị 14px
    connections: [
      { id: 'c-lake-xdr', from: 'fusion-lake', to: 'xdr-node', kind: 'telemetry', fromPort: 'left', toPort: 'top' },
      { id: 'c-lake-mdr', from: 'fusion-lake', to: 'mdr-node', kind: 'telemetry', fromPort: 'right', toPort: 'top' },
      { id: 'c-xdr-mdr', from: 'xdr-node', to: 'mdr-node', kind: 'heartbeat', fromPort: 'right', toPort: 'left', tag: 'AI + SOC Handoff' }
    ],

    // 5) Bộ mô phỏng khai báo (tùy chọn)
    simulator: {
      id: 'soc-response',
      label: 'Mô phỏng Phản ứng SOC:',
      defaultState: 'steady',
      states: [
        {
          id: 'steady',
          tone: 'green',
          buttonLabel: 'Giám sát 24/7',
          cardBadge: 'MONITORING',
          title: 'Giám sát Đa nguồn Chủ động',
          statusSummary: 'Thu thập telemetry từ 500+ nguồn tích hợp và phát hiện sớm bất thường.',
          actions: [{ component: 'Sophos XDR', text: 'Tương quan sự kiện Firewall, Endpoint, Email & Cloud.' }]
        },
        {
          id: 'contain',
          tone: 'red',
          buttonLabel: 'Cô lập Phản ứng',
          cardBadge: 'CONTAINED',
          title: 'AI + MDR Cô lập Tự động',
          statusSummary: 'Agentic AI xử lý trong ~89 giây và đội MDR khóa phiên tấn công.',
          actions: [{ component: 'Sophos MDR', text: 'Cô lập máy chủ bị ảnh hưởng và chặn IOC trên toàn mạng.' }],
          nodeStates: { 'xdr-node': 'warning', 'mdr-node': 'protected' },
          highlightNodeIds: ['fusion-lake', 'xdr-node', 'mdr-node'],
          highlightConnIds: ['c-lake-xdr', 'c-xdr-mdr'],
          badgeOverrides: {
            'c-xdr-mdr': { text: 'MDR Đã Cô lập (~89s)', stroke: '#DC2626', dot: '#DC2626', textFill: '#991B1B', bgFill: '#FEF2F2' }
          }
        }
      ]
    },

    // 6) Inspector Widgets khai báo (kpi-grid / comparison-matrix / callout-note)
    inspectorWidgets: [
      {
        type: 'kpi-grid',
        title: 'Hiệu năng Vận hành SOC',
        items: [
          { value: '500+', label: 'Nguồn Tích hợp', tone: 'purple' },
          { value: '~89 giây', label: 'AI Phân tích', tone: 'blue' }
        ]
      },
      {
        type: 'callout-note',
        title: 'Lưu ý Triển khai',
        tag: 'BREACH PROTECTION WARRANTY',
        tone: 'green',
        text: 'Gói Sophos MDR Plus hỗ trợ cam kết bảo vệ lên tới $1 triệu USD khi kích hoạt đầy đủ cấu hình khuyến nghị.'
      }
    ]
  };

  // (Tùy chọn) Nếu cần biểu tượng 2.5D mới, gọi:
  // SP.DiagramSprites.registerSprite('my-appliance', renderFn, { minX: -62, maxX: 62, minY: -34, maxY: 24 });

  SP.registerDeploymentModel({
    id: 'xdr-mdr',
    order: 3,
    group: 'secops-ops',
    groupLabel: 'Vận hành SOC · XDR & MDR',
    badge: 'Mô hình 3',
    label: 'Sophos XDR & MDR 24/7',
    shortLabel: 'XDR & MDR 24/7',
    description: 'Tương quan 500+ nguồn telemetry trên Unified Context Lake và ứng cứu 24/7.',
    topology: topology
  });
})(window.SP);
```

### Bước 3: Nạp tệp vào `index.html` & Kiểm thử tự động
1. Mở **`index.html`**, thêm `<script defer src="src/data/models/03-xdr-mdr.js"></script>` ngay sau `src/data/models/02-sync-ep-edr-fw.js` (trước `src/components/icons.js`).
2. Cập nhật `EXPECTED_JS_ORDER` và `EXPECTED_FILES` trong **`scripts/validate.py`** để bao gồm tệp mới.
3. Chạy build & kiểm thử:
   ```bash
   /opt/homebrew/bin/python3 scripts/build_offline.py
   /opt/homebrew/bin/python3 scripts/validate.py
   ```
   **Universal Multi-Model Linter** trong `validate.py` sẽ tự động kiểm tra mô hình mới của bạn (stage bounds, không chồng lấn vùng/thiết bị/tiêu đề, không giao cắt dây, hợp lệ sprite & `productId`, chuyển trạng thái simulator, mở Ngăn chi tiết sản phẩm) và cập nhật đường dẫn chia sẻ `#tab=network3d&model=xdr-mdr` tự động!

---

## 5. Lịch sử Thay đổi (Changelog)

**Phiên bản hiện tại: `v2.3.0`** (`2026-11-23`) — theo dõi chi tiết các cột mốc phát triển, cập nhật sản phẩm **Sophos Fusion (2026)**, cải tiến giao diện và kiến trúc kỹ thuật của dự án tại tệp [CHANGELOG.md](CHANGELOG.md).
