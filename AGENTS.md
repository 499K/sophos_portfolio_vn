# Quy tắc dự án — Sophos Portfolio VN

## 1. Quy trình hoàn tất thay đổi (Build, Kiểm thử & Tài liệu)

Áp dụng cho mọi thay đổi mã nguồn, dữ liệu hoặc cấu hình có ảnh hưởng đến tính năng, giao diện, cấu trúc hoặc hướng dẫn sử dụng. **Không tự động `git commit` sau mỗi lần thay đổi.**

### Build & Kiểm thử trước khi chốt
- Khi có thay đổi trong `src/` hoặc `index.html`, chạy lại script đóng gói bản offline trước khi kiểm thử:
  ```bash
  python3 scripts/build_offline.py
  ```
- Chạy bộ kiểm thử QA và đảm bảo toàn bộ kiểm tra đều đạt (`ALL CHECKS PASSED 100%`):
  ```bash
  python3 scripts/validate.py
  ```
- Không báo hoàn tất thay đổi khi bước build/validate còn lỗi.

### Cập nhật `README.md`
- Kiểm tra và cập nhật các mục bị ảnh hưởng trong `README.md` (tính năng, cấu trúc mô hình/tệp, số liệu, hướng dẫn sử dụng hoặc build/validate) để tài liệu luôn khớp với mã nguồn hiện tại.
- Bỏ qua bước này nếu thay đổi chỉ là sửa lỗi vặt nội bộ, chỉnh chính tả, cấu hình công cụ phát triển hoặc refactor không làm thay đổi hành vi/cách sử dụng.

### Cập nhật `CHANGELOG.md`
- Ghi nhận các thay đổi đáng chú ý theo chuẩn **Keep a Changelog** sẵn có trong `CHANGELOG.md` (`Tính năng mới (Added)`, `Thay đổi & Cải tiến (Changed)`, `Sửa lỗi (Fixed)`, `Loại bỏ (Removed)`).
- Mặc định ghi vào mục `## [Unreleased]` ở đầu lịch sử thay đổi; **chỉ tạo mục phiên bản mới (`## [x.y.z] - YYYY-MM-DD`) khi người dùng yêu cầu release hoặc chỉ định rõ số phiên bản**.
- Bỏ qua bước này cho các thay đổi nhỏ không đáng kể (sửa chính tả nhỏ, format code, cấu hình nội bộ).

---

## 2. Quy trình Git: Commit, Push & Deploy (Chỉ thực hiện khi người dùng yêu cầu)

Tách hoàn toàn khỏi bước chỉnh sửa mã nguồn. **Không tự ý** chạy `git commit`, `git push`, `git tag`, `git commit --amend`, hoặc các lệnh ghi đè lịch sử (`reset --hard`, `push --force`) trừ khi người dùng yêu cầu rõ ràng.

### Commit (khi người dùng yêu cầu commit)
- Đảm bảo `python3 scripts/validate.py` đạt `ALL CHECKS PASSED 100%` trước khi commit.
- Kiểm tra `git status` và chỉ `git add` đúng các tệp thuộc phạm vi thay đổi cần chốt (**không** dùng `git add -A` hay `git add .` bừa bãi để tránh gom nhầm tệp rác hoặc thay đổi chưa liên quan).
- Viết commit message ngắn gọn, rõ ý theo chuẩn **Conventional Commits** (`feat(...): ...`, `fix(...): ...`, `docs(...): ...`, `refactor(...): ...`, `chore(...): ...`).

### Push (khi người dùng yêu cầu push)
- Rà soát `git status`, `README.md` và `CHANGELOG.md` trước khi đẩy lên remote.
- Chạy `git push origin main` (không `--force`).

### Deploy / Release GitHub Pages (khi người dùng yêu cầu release/deploy)
- Chốt mục `## [Unreleased]` trong `CHANGELOG.md` thành phiên bản mới (`## [x.y.z] - YYYY-MM-DD`) và đồng bộ số phiên bản trong `README.md`.
- Chạy `python3 scripts/validate.py` đạt `ALL CHECKS PASSED 100%`, commit bản release, sau đó gắn tag `v<x.y.z>` và push:
  ```bash
  git tag -a v<x.y.z> -m "Release v<x.y.z>: ..."
  git push origin main
  git push origin v<x.y.z>
  ```
- Tag `v*` sẽ tự động kích hoạt workflow `.github/workflows/deploy-pages.yml` để deploy web lên GitHub Pages.

---

## 3. Quy ước phối hợp đa Agent (`/teamwork` / Swarm)

Áp dụng khi thực hiện từ 2 đầu việc độc lập trở lên song song trong cùng một phiên làm việc:

- **Cô lập workspace**: Mỗi worker có chỉnh sửa mã nguồn phải chạy trên workspace riêng (`share` hoặc `branch`) và được phân rõ phạm vi tệp phụ trách (tránh để 2 worker cùng sửa `src/styles/base.css`, `src/styles/network3d.css` hoặc `index.html`).
- **Tránh xung đột tệp dùng chung**: Các worker con chỉ chỉnh sửa mã nguồn/dữ liệu thuộc phần được giao — **không** tự chạy `scripts/build_offline.py` để ghi đè `dist/Sophos-Portfolio-VN-Offline.html` và **không** tự chỉnh `README.md`, `CHANGELOG.md` hay chạy lệnh Git.
- **Chốt tập trung tại Coordinator**: Sau khi hợp nhất (merge) toàn bộ thay đổi của các worker về nhánh chính, Coordinator thực hiện 1 lần duy nhất chuỗi `build_offline.py` → `validate.py` → cập nhật `README.md` & `CHANGELOG.md` (giữ thay đổi tại working tree, chỉ commit/push/deploy khi người dùng yêu cầu).
