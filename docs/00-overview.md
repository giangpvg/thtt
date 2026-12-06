# Web ôn luyện THTT

Mục tiêu: biến các bộ câu hỏi có sẵn trong `Cauhoi/` thành web ôn cá nhân, gồm luyện tập có giải thích ngay và thi thử chấm cuối bài. Giao diện tiếng Việt, dùng được trên điện thoại; lưu tiến độ và bài đang làm trên trình duyệt.

## Thiết kế

- Vite, JavaScript thuần và CSS; không cần tài khoản hay máy chủ dữ liệu.
- `scripts/build_questions.py` chuyển Markdown nguồn thành dữ liệu có cấu trúc, kiểm tra đủ bốn lựa chọn, đối chiếu bảng đáp án với lời giải và giữ dữ liệu chung theo khoảng câu.
- `src/quiz.js` xử lý lọc câu, trộn câu, chấm điểm; `src/main.js` điều phối giao diện và lưu trữ.
- Markdown được làm sạch bằng DOMPurify, công thức hiển thị bằng KaTeX. Các gói được đóng cùng bản build.
- `localStorage` lưu lịch sử, kết quả từng câu, câu đánh dấu và phiên đang làm. Đồng hồ thi dùng thời điểm kết thúc tuyệt đối để tải lại trang vẫn đúng giờ.

## Luồng sử dụng

Bấm thẻ chương để vào ôn ngay toàn bộ câu của chương, gồm cả hai phần, với thứ tự được trộn ngẫu nhiên; không mở bảng cấu hình. Các nút ôn luyện tổng hợp và thi thử vẫn mở bảng tùy chọn. Luyện tập chấm ngay khi chọn đáp án và hiển thị đáp án đúng cùng lời giải, không cần nút kiểm tra. Thi thử cho sửa lựa chọn đến khi nộp bài hoặc hết giờ. Kết quả cho phép xem lại toàn bộ, lọc câu sai và luyện lại.

## Công việc và tiêu chí hoàn tất

1. P0: Chuyển đổi và kiểm tra toàn bộ dữ liệu nguồn.
2. P0: Danh sách chương và bộ lọc, luyện tập, thi thử có đồng hồ.
3. P0: Chấm điểm, xem lời giải, lưu/tiếp tục phiên.
4. P1: Đánh dấu, ôn câu sai, lịch sử và tiến độ theo chương.
5. P0: Kiểm tra build, kiểm thử dữ liệu và chạy trình duyệt ở kích thước máy tính/điện thoại.

Phạm vi triển khai: mã nguồn tại repo `giangpvg/thtt`, nhánh `main`. Workflow `.github/workflows/deploy-pages.yml` kiểm thử, build với đường dẫn Pages của repo và xuất bản riêng `dist/` lên GitHub Pages khi push. Nguồn Pages là GitHub Actions. Không tự sinh thêm câu hỏi hoặc thay đổi nội dung học thuật gốc.

## Kết quả triển khai

Web đã xuất bản tại **https://giangpvg.me/thtt/** bằng GitHub Pages; địa chỉ `https://giangpvg.github.io/thtt/` chuyển hướng theo tên miền riêng của tài khoản. Đã kiểm tra trực tiếp bản production bằng Chrome: 13 chương/513 câu, bố cục điện thoại, chọn đáp án, lời giải, lưu/tiếp tục sau tải lại và tài nguyên; không có lỗi JavaScript.

Đã hoàn thành các mục P0 và P1. Phiên bản đầu đọc 13 chương với 513 câu. Câu hỏi tham chiếu câu trước được kèm đề bài liên quan để vẫn đủ dữ liệu khi trộn câu.

Kiểm chứng: bộ chuyển đổi đối chiếu bảng đáp án với lời giải; các kiểm thử logic bao phủ lọc/trộn câu, chấm điểm, dữ liệu chung, câu tham chiếu và đồng hồ. Kiểm thử Chrome kiểm tra luyện tập, thi thử, sửa lựa chọn, lưu/tiếp tục sau tải lại, đánh dấu, ôn lại, tự nộp, công thức và bảng số liệu. Đã kiểm tra bố cục ở chiều rộng 320, 390, 768, 1024 và 1440 px.

Chạy kiểm thử trình duyệt khi dev server đang mở và máy đã có Python Playwright cùng Google Chrome:

```bash
python3 tests/browser_check.py
```

Ảnh kiểm tra được ghi vào `test-results/`, được bỏ qua bởi Git.

## Đọc đáp án trên điện thoại

Ở màn hình rộng tối đa 680 px, nhãn A/B/C/D và dấu đúng/sai nằm ở hàng riêng; nội dung đáp án dùng toàn bộ hàng bên dưới với cỡ chữ 16 px. Mã nội dòng được giữ thành cụm khi đủ chỗ, cụm dài vẫn có thể xuống dòng. Đã kiểm tra câu 16 chương 01 ở chiều rộng 320, 360, 390 và 430 px, trước/sau chấm; giao diện máy tính giữ bố cục cũ.

Bản sửa điện thoại đã kiểm tra tại máy; chưa triển khai vì bước push lên GitHub bị xét duyệt tự động chặn, cần người dùng cho phép đẩy repo và kích hoạt workflow.

## Nhận diện

Logo và favicon dùng đúng ảnh gốc do người dùng cung cấp tại `public/image.png`. Logo được hiển thị đầy đủ bằng `object-fit: contain`, kích thước 56–72 px theo màn hình; đường dẫn ảnh theo base URL để chạy được ở `/thtt/`. Build và Chrome đã xác nhận tải logo/favicon, chuyển chương và bố cục ở 320, 390, 768, 1440 px. Bản cập nhật đã kiểm tra tại máy; trạng thái triển khai vẫn chờ cho phép push như ghi ở trên.
