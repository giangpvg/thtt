# Hướng dẫn tạo câu hỏi trắc nghiệm ôn thi (THTT)

Khi người dùng yêu cầu tạo bộ câu hỏi trắc nghiệm ôn tập từ các slide bài giảng trong dự án này, cần tuân thủ đầy đủ các quy tắc sau:

## 1. Nguồn tham chiếu & Đầu ra
- **Đề minh họa chuẩn:** Luôn đối chiếu văn phong, thuật ngữ và cách đặt câu hỏi nhiễu theo `./Cau hoi thi minh hoa THTT.pdf`.
- **Nguồn kiến thức:** Bám sát toàn bộ nội dung bài giảng và phần bài tập cuối slide trong thư mục `./Slides/`.
  - Khi đọc slide `.pdf` hoặc `.pptx`, nếu phát hiện trang có sơ đồ, bảng biểu, công thức hoặc mã giả dạng hình ảnh bị thiếu khi trích xuất text, phải kiểm tra trực tiếp hình ảnh của trang đó để không bỏ sót kiến thức.
- **Vị trí lưu output:** Mỗi chủ đề/slide lưu thành **1 file `.md`** trong thư mục `./Cauhoi/` với tên file rõ ràng theo số thứ tự bài học (ví dụ: `./Cauhoi/01-Trac-nghiem-Mo-hinh-truy-hoi-Boole.md`).

## 2. Quy tắc thiết kế câu hỏi
- **Hình thức:** Câu hỏi trắc nghiệm 4 lựa chọn (`A.`, `B.`, `C.`, `D.`), mỗi câu có **duy nhất 1 đáp án đúng** không gây mơ hồ; các phương án nhiễu phải hợp lý và bám sát lỗi sai thường gặp.
- **Ngôn ngữ & Thuật ngữ:** Tiếng Việt học thuật rõ ràng, giữ đúng thuật ngữ môn học dùng trong slide (ví dụ: *tập tài liệu*, *câu truy vấn*, *chỉ mục ngược*, *từ vựng*, *danh sách thẻ định vị*, *tần số tài liệu*, *ma trận từ–tài liệu*, *độ phù hợp*, ...).
- **Cấu trúc gồm 2 phần chính + phần đáp án tách riêng:**
  1. **Phần I – Kiến thức nền tảng & Thuật toán:** Bao phủ toàn bộ khái niệm, phân loại, quy trình, công thức, độ phức tạp, điều kiện áp dụng, ưu/nhược điểm và các chi tiết trong mã giả/sơ đồ của slide.
  2. **Phần II – Bài tập tổng hợp & Dạng toán tương tự:**
     - **Tuyệt đối không chép nguyên lại dữ liệu bài tập gốc** trong slide.
     - Phải **sinh mới hoàn toàn các bài tập tương tự** dựa trên các dạng bài ở cuối slide và ví dụ tính toán trong bài giảng (tạo tập tài liệu mới, bảng số liệu/tần số `df`/`tf` mới, véctơ nhị phân mới, biểu thức truy vấn mới, danh sách thẻ định vị mới để chạy tay thuật toán, kịch bản tính kích thước/độ thưa/chi phí mới, phản ví dụ mới...).
  3. **Đáp án và Giải thích chi tiết (đặt ở cuối file):**
     - Có bảng tra cứu đáp án nhanh cho toàn bộ câu hỏi.
     - Có giải thích rõ ràng, từng bước (đặc biệt với các câu tính toán, chạy tay thuật toán hoặc bẫy lý thuyết).

## 3. Kiểm chứng trước khi hoàn tất
- Toàn bộ phép tính, thao tác bit, kết quả truy vấn, độ phức tạp và bước chạy tay thuật toán trong câu hỏi và lời giải phải được kiểm tra chéo (nên chạy script Python kiểm chứng với các bài có số liệu/tập hợp) để đảm bảo **không sai sót số học hoặc lệch đáp án** giữa phần đề và bảng đáp án.
- Chỉ sử dụng đường dẫn tương đối trong các file tài liệu của dự án.
