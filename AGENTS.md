# Quy tắc dự án — Sophos Portfolio VN

## Quy trình hoàn tất thay đổi (Build, Kiểm thử, Tài liệu & Git)

Áp dụng cho mọi thay đổi mã nguồn, dữ liệu hoặc cấu hình có ảnh hưởng đến tính năng, giao diện, cấu trúc hoặc hướng dẫn sử dụng.

### 1. Build & Kiểm thử trước khi chốt
- Khi có thay đổi trong `src/` hoặc `index.html`, chạy lại script đóng gói bản offline trước khi kiểm thử:
  ```bash
  python3 scripts/build_offline.py
  ```
- Chạy bộ kiểm thử QA và đảm bảo toàn bộ kiểm tra đều đạt (`ALL CHECKS PASSED 100%`):
  ```bash
  python3 scripts/validate.py
  ```
- Không cập nhật hoàn tất hoặc tạo commit khi bước build/validate còn lỗi.

### 2. Cập nhật `README.md`
- Kiểm tra và cập nhật các mục bị ảnh hưởng trong `README.md` (tính năng, cấu trúc mô hình/tệp, số liệu, hướng dẫn sử dụng hoặc build/validate) để tài liệu luôn khớp với mã nguồn hiện tại.
- Bỏ qua bước này nếu thay đổi chỉ là sửa lỗi vặt nội bộ, chỉnh chính tả, cấu hình công cụ phát triển hoặc refactor không làm thay đổi hành vi/cách sử dụng.

### 3. Cập nhật `CHANGELOG.md`
- Ghi nhận các thay đổi đáng chú ý theo chuẩn **Keep a Changelog** sẵn có trong `CHANGELOG.md` (`Tính năng mới (Added)`, `Thay đổi & Cải tiến (Changed)`, `Sửa lỗi (Fixed)`, `Loại bỏ (Removed)`).
- Mặc định ghi vào mục `## [Unreleased]` ở đầu lịch sử thay đổi; **chỉ tạo mục phiên bản mới (`## [x.y.z] - YYYY-MM-DD`) khi người dùng yêu cầu release hoặc chỉ định rõ số phiên bản**.
- Bỏ qua bước này cho các thay đổi nhỏ không đáng kể (sửa chính tả nhỏ, format code, cấu hình nội bộ).

### 4. Tự động Git Commit sau khi pass kiểm thử
- Sau khi toàn bộ bước build, kiểm thử và cập nhật tài liệu (nếu cần) đã hoàn tất và pass 100%, **tự động thực hiện `git commit`** mà không cần hỏi xác nhận lại.
- Kiểm tra `git status` và chỉ `git add` đúng các tệp thuộc phạm vi thay đổi của nhiệm vụ hiện tại (**không** dùng `git add -A` hay `git add .` bừa bãi để tránh gom nhầm tệp rác hoặc thay đổi chưa liên quan).
- Viết commit message ngắn gọn, rõ ý theo chuẩn **Conventional Commits** (`feat(...): ...`, `fix(...): ...`, `docs(...): ...`, `refactor(...): ...`, `chore(...): ...`).
- **Không tự ý** chạy `git push`, `git tag`, `git commit --amend`, hoặc các lệnh ghi đè lịch sử (`reset --hard`, `push --force`) trừ khi người dùng yêu cầu rõ ràng.
