# Lịch sử thay đổi

| Ngày       | Tác nhân | Thay đổi                                                                                                                                                                               | Tệp liên quan                                                                    |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 2026-12-06 | Codex | Kết nối repo `giangpvg/thtt`, chuyển sang nhánh `main`, thêm GitHub Actions để kiểm thử/build/xuất bản GitHub Pages và tài liệu cập nhật web. Cả 7 kiểm thử đạt; build 13 chương/513 câu và Chrome trên đường dẫn `/thtt/` đạt kiểm tra luyện tập, lời giải, lưu phiên, tài nguyên và bố cục điện thoại. | `.github/workflows/deploy-pages.yml`, `README.md`, `docs/00-overview.md` |
| 2026-12-06 | Codex | Bấm thẻ chương để ôn trực tiếp tất cả câu lý thuyết và bài tập, mặc định đảo thứ tự và bỏ bước cấu hình. Đã kiểm tra build, kiểm thử logic và Chrome cho hai chương. | `src/main.js`, `tests/browser_check.py`, `README.md`, `docs/00-overview.md` |
| 2026-12-06 | Codex | Ôn luyện chấm và hiện đáp án đúng/lời giải ngay khi chọn; bỏ nút kiểm tra, cập nhật phím Enter. Đã kiểm tra build, 7 kiểm thử logic và luồng Chrome; thi thử vẫn chấm cuối bài. | `src/main.js`, `tests/browser_check.py`, `README.md`, `docs/00-overview.md` |
| 2026-12-05 | Codex    | Tạo web ôn luyện và thi thử THTT từ các bộ câu hỏi hiện có; thêm dữ liệu chung/câu tham chiếu, công thức, chấm điểm, đồng hồ, lưu phiên, câu đánh dấu, lịch sử và kiểm thử responsive. | `src/`, `scripts/`, `tests/`, `index.html`, `package.json`, `README.md`, `docs/` |

Dự án chưa có thư mục `.ai/` khi bắt đầu. Thiết kế và trạng thái bàn giao được lưu tại `docs/00-overview.md`.
