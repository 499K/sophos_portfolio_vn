# Sophos Portfolio VN

> Ứng dụng web tương tác giới thiệu **Hệ sinh thái Bảo mật Sophos Fusion (2026)** dành cho đội ngũ **Sales / Pre-Sales / Partner Sophos tại Việt Nam** — hỗ trợ trình chiếu trực tiếp online hoặc chạy hoàn toàn offline trong 1 tệp HTML duy nhất.

**Truy cập ngay:** [https://499k.github.io/sophos_portfolio_vn/](https://499k.github.io/sophos_portfolio_vn/) · **Phiên bản:** `v2.3.0` · **Lịch sử thay đổi:** [CHANGELOG.md](CHANGELOG.md)

---

## Bắt đầu nhanh cho Sophos Team

| Tình huống sử dụng | Cách mở |
| :--- | :--- |
| **Trình chiếu Online (khuyên dùng cho team)** | Mở trực tiếp [https://499k.github.io/sophos_portfolio_vn/](https://499k.github.io/sophos_portfolio_vn/) trên trình duyệt bất kỳ — không cần cài đặt. |
| **Trình bày Offline (không có Wi-Fi)** | Mở tệp [`dist/Sophos-Portfolio-VN-Offline.html`](dist/Sophos-Portfolio-VN-Offline.html) bằng Chrome, Edge, Safari hoặc Firefox. Có thể gửi thẳng file này qua Email, Teams, Zalo hoặc USB. |

---

## 4 phân hệ chính

| Phím | Phân hệ | Mục đích sử dụng | Điểm nổi bật |
| :---: | :--- | :--- | :--- |
| `1` | **Sơ đồ Hệ sinh thái** | Giới thiệu tổng quan **Sophos Fusion** (16 giải pháp & 4 vòng lõi đồng tâm) | Chuyển nhanh **`Chi tiết`** \| **`Thuyết trình`** (`M`); rê chuột xem **Thẻ kính mờ (Liquid Glass)**; bấm chọn mở **Spotlight** nổi song song; bảng 6 mục gồm Use Cases thực tế, Licensing 2026 & câu hỏi khai thác |
| `2` | **Danh mục & Tư vấn** | Tra cứu nhanh giải pháp theo bài toán khách hàng | Tìm kiếm tiếng Việt có/không dấu, lọc theo nhóm, hiển thị phân khúc (`SMB` / `Mid-Market` / `Enterprise` / `MSP`) & loại cấp phép (`Độc lập` / `Add-on`), chọn 2–4 giải pháp để so sánh |
| `3` | **So sánh & Gói đề xuất** | Làm rõ khác biệt giữa các cấp gói & đề xuất combo | 4 bảng đối chiếu tiêu biểu (*Endpoint/EDR/XDR/MDR*, *Managed Risk vs CISO Advantage*, *Firewall vs Workspace Protection*, *Next-Gen SIEM*), công cụ tự chọn so sánh 2–4 sản phẩm và 4 gói đề xuất theo quy mô |
| `4` | **Mô hình Triển khai** | Demo kiến trúc bảo mật 2.5D trực quan | 3 mô hình tương tác (*Hạ tầng Bảo mật Mạng*, *Multi-Site Enterprise + Cô lập Tự động 4 kịch bản Security Heartbeat™*, *ZTNA với Entra ID & Active Directory*), Pan/Zoom, kịch bản lưu lượng, nút **`⤢ Toàn bề ngang`** ẩn/hiện mô tả và **`Copy Link`** chia sẻ đúng góc nhìn |

---

## Phím tắt & Mẹo thuyết trình

| Thao tác / Phím tắt | Chức năng |
| :--- | :--- |
| `1` `2` `3` `4` | Chuyển nhanh giữa 4 phân hệ |
| `M` | Đổi chế độ **`Chi tiết`** ↔ **`Thuyết trình`** trên Tab 1 (*Sơ đồ*) |
| `←` / `→` | Chuyển slide giải pháp kế tiếp khi đang mở Spotlight (Tab 1) |
| `Alt + 1..9` | Chuyển nhanh giữa các mô hình trên Tab 4 (*Mô hình Triển khai*) |
| **Thuyết trình (Fullscreen)** | Ẩn thanh tiêu đề, tối đa không gian chiếu trên màn hình/máy chiếu |
| `Esc` | Đóng lần lượt cửa sổ/ngăn chi tiết/Spotlight hoặc thoát Fullscreen |

### Tùy biến nhanh cho buổi gặp khách hàng
- Nhấn **`+ Quản lý Sản phẩm`** trên thanh tiêu đề để chỉnh nội dung hoặc thêm giải pháp mới (`#17+` — vòng tròn tự chia đều `360° / N`).
- Dùng **`Xuất file HTML Offline cập nhật (.html)`** để lưu ngay bản riêng mang đi trình chiếu, hoặc **`Xuất / Nhập dữ liệu (.json)`** để chia sẻ nội bộ trong team.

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
- `build_offline.py` đóng gói toàn bộ CSS/JS nội bộ vào `dist/Sophos-Portfolio-VN-Offline.html` (`0` phụ thuộc CDN ngoài).
- `validate.py` kiểm tra toàn vẹn 26 tệp dự án, Offline Purity, runtime JS/DOM, Multi-Model Linter (3 mô hình) và 25 endpoint HTTP (`200 OK`).

### Deploy web mới cho team (GitHub Pages CI/CD)
Workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) tự động xuất bản `index.html` và `src/` lên GitHub Pages mỗi khi push tag `v*` (hoặc bấm **Run workflow** trong tab **Actions**):
```bash
git tag v2.x.x
git push origin v2.x.x
```

### Cấu trúc thư mục chính
```text
├── index.html                        # Trang chính (HTML5 thuần, không cần Node.js)
├── src/
│   ├── components/                   # Giao diện 4 phân hệ & động cơ sơ đồ 2.5D (diagram/)
│   ├── data/                         # Dữ liệu 16 giải pháp, so sánh & mô hình (models/)
│   └── styles/                       # CSS theo từng phân hệ
├── dist/Sophos-Portfolio-VN-Offline.html  # Bản đơn tệp chạy Offline
├── scripts/                          # build_offline.py & validate.py
└── .github/workflows/                # CI/CD deploy GitHub Pages theo tag v*
```

> Xem thêm quy ước phát triển & làm việc đa Agent tại [AGENTS.md](AGENTS.md) và chi tiết từng phiên bản tại [CHANGELOG.md](CHANGELOG.md).

</details>
