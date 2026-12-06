# THTT · Góc ôn tập

Web ôn luyện cá nhân từ các bộ câu hỏi trong `Cauhoi/`.

Mở web ôn tập: **https://giangpvg.me/thtt/**.

Địa chỉ GitHub Pages `https://giangpvg.github.io/thtt/` chuyển hướng sang tên miền riêng `giangpvg.me` đang được tài khoản sử dụng. Dùng link HTTPS ở trên để vào học trực tiếp.

## Chạy trên máy

Cần Node.js 20.19+ hoặc 22.12+ và Python 3.

```bash
npm install
npm run dev
```

Mở địa chỉ được Vite in ra, thường là `http://localhost:5173`. Điện thoại cùng mạng có thể mở địa chỉ Network trong đầu ra của Vite.

## Tính năng

- Ôn luyện: chọn đáp án là hiện đáp án đúng và giải thích chi tiết ngay.
- Thi thử: chọn thời gian, sửa đáp án trước khi nộp, tự chấm khi hết giờ.
- Bấm vào chương để ôn ngay toàn bộ câu hỏi, gồm lý thuyết và bài tập, với thứ tự được đảo ngẫu nhiên.
- Nút ôn luyện tổng hợp và thi thử cho chọn chương, phần kiến thức, số câu và thời gian.
- Giữ bảng số liệu, dữ liệu dùng chung và hiển thị công thức toán.
- Lưu câu hỏi, đánh dấu xem lại, luyện câu sai và câu bỏ trống sau bài.
- Lưu bài đang làm, tiến độ và 100 kết quả gần nhất trên trình duyệt.
- Tiến độ theo chương, tìm chương không dấu, giao diện điện thoại và phím tắt 1–4/Enter.

Dữ liệu học tập nằm trong `localStorage` của trình duyệt đang dùng; xóa dữ liệu trang sẽ xóa tiến độ. Đồng hồ thi vẫn chạy khi rời trang. Bài thi là công cụ tự ôn cá nhân.

## Cập nhật câu hỏi

Thêm/sửa file Markdown trong `Cauhoi/` theo cấu trúc hiện có. `npm run dev` và `npm run build` tự chuyển đổi lại dữ liệu trước khi chạy. Khi sửa câu hỏi trong lúc dev đang mở, chạy `npm run data` để tải lại dữ liệu.

Bộ chuyển đổi kiểm tra bốn phương án, số câu, lời giải và sự nhất quán giữa bảng đáp án với đáp án trong lời giải. Nội dung học thuật được giữ từ nguồn; đây không phải bước kiểm chứng lại tính đúng đắn học thuật của bộ đề.

## Kiểm tra và build

```bash
npm test
npm run build
npm run preview
```

Có thể đưa thư mục `dist/` lên hosting tĩnh. Ứng dụng không cần backend. Font trực tuyến có font dự phòng; thư viện toán và Markdown được đóng gói cùng bản build.

## GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` tự kiểm thử, build và xuất bản web khi push lên nhánh `main`. GitHub Pages của repo dùng nguồn **GitHub Actions**. Chỉ nội dung `dist/` được đưa lên website; đường dẫn tài nguyên được tạo theo đường dẫn Pages của repo.

Để cập nhật web, sửa câu hỏi hoặc mã nguồn, commit rồi push lên `main`. Theo dõi tiến trình trong tab **Actions** của repo. Có thể chạy lại bằng **Run workflow**. Kiểm tra bản build có cùng đường dẫn với web:

```bash
npm run build -- --base=/thtt/
npm run preview -- --base=/thtt/
```

Mở `http://localhost:4173/thtt/`. Tiến độ trên web được lưu riêng với tiến độ ở localhost vì khác địa chỉ website.

Chi tiết thiết kế: `docs/00-overview.md`.
