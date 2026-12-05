# Câu hỏi trắc nghiệm ôn tập: Câu truy vấn ký tự đại diện và Sửa lỗi chính tả

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/03-Cau truy van ky tu dai dien va sua loi chinh ta.pdf`
- **Tổng số câu:** 35 câu (19 câu lý thuyết & thuật toán; 16 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Trong câu truy vấn ký tự đại diện (wildcard query), dấu `*` biểu thị điều gì?
   A. Đúng 1 ký tự chữ cái duy nhất (không thể rỗng).
   B. Một xâu ký tự tùy ý (có thể là xâu rỗng).
   C. Chỉ các chữ số từ `0` đến `9`.
   D. Dấu phân tách giữa hai tài liệu khác nhau.

**Câu 2.** Ý nghĩa của câu truy vấn ký tự đại diện `S*dney` là gì?
   A. Chỉ tìm đúng duy nhất từ `Sydney`.
   B. Tìm các tài liệu chứa một từ bắt đầu bằng `S` và kết thúc bằng `dney` (ví dụ bao gồm cả `Sydney` lẫn `Sidney`).
   C. Tìm các tài liệu chứa hai từ tách rời `S` và `dney`.
   D. Tìm các tài liệu không chứa chữ `dney`.

**Câu 3.** Trong **chỉ mục $k$-gram** (Slide 3), ký tự đặc biệt `$` và cấu trúc của chỉ mục $k$-gram được quy định như thế nào?
   A. `$` biểu thị điểm đầu hoặc điểm cuối của một từ; từ vựng của chỉ mục $k$-gram chứa các $k$-gram rút ra từ các từ trong từ vựng chuẩn, mỗi $k$-gram trỏ tới một danh sách các **từ** chứa $k$-gram đó.
   B. `$` thay thế cho mọi nguyên âm; mỗi $k$-gram trỏ trực tiếp tới danh sách các `docID`.
   C. `$` chỉ đặt ở cuối từ, không đặt ở đầu từ; mỗi $k$-gram chỉ trỏ tới 1 từ duy nhất.
   D. `$` biểu thị khoảng trắng giữa các câu trong tài liệu.

**Câu 4.** Quy trình đầy đủ để xử lý câu truy vấn ký tự đại diện (như `re*ve` hay `red*`) bằng **chỉ mục $k$-gram** và **chỉ mục chuẩn** gồm các bước nào theo đúng thứ tự (Slides 4–5)?
   A. Tách các $k$-gram thành câu truy vấn Boole (`AND`) $\rightarrow$ Tra cứu trên chỉ mục $k$-gram lấy tập từ ứng viên $\rightarrow$ **Lọc bỏ từ vi phạm** không khớp với mẫu gốc $\rightarrow$ Tra cứu từng từ còn lại trên chỉ mục chuẩn và **hợp** các kết quả `docID`.
   B. Tra cứu trực tiếp mẫu có `*` trên chỉ mục chuẩn $\rightarrow$ Giao các danh sách thẻ định vị.
   C. Tách các $k$-gram thành câu truy vấn `OR` $\rightarrow$ Lấy giao tất cả tài liệu từ chỉ mục chuẩn.
   D. Bỏ qua bước lọc từ vi phạm và lấy giao các tập `docID` của từng từ ứng viên.

**Câu 5.** Vì sao sau khi tra cứu trên chỉ mục $k$-gram cho câu truy vấn ký tự đại diện, hệ thống bắt buộc phải thực hiện thêm bước **lọc bỏ từ vi phạm** (post-filtering)?
   A. Vì các từ trong chỉ mục $k$-gram chưa được sắp xếp tăng dần.
   B. Vì một từ có thể chứa đầy đủ các $k$-gram trong câu truy vấn Boole sinh ra nhưng lại **không khớp** với cấu trúc/thứ tự mẫu ký tự đại diện gốc (ví dụ `retired` chứa `$re` và `red` nhưng không khớp `red*`).
   C. Vì chỉ mục $k$-gram thường trả về thiếu các từ hợp lệ (âm tính giả).
   D. Vì bước lọc giúp xóa các từ dừng khỏi câu truy vấn.

**Câu 6.** Trong bước cuối cùng khi đã có danh sách các từ hợp lệ khớp với câu truy vấn ký tự đại diện (ví dụ `relive`, `remove`, `retrieve` khớp `re*ve`), ta kết hợp danh sách tài liệu của các từ này từ chỉ mục chuẩn bằng phép toán nào?
   A. Phép **hợp (OR)** — trả về tất cả các tài liệu chứa ít nhất một trong các từ hợp lệ đó.
   B. Phép **giao (AND)** — chỉ trả về các tài liệu chứa đồng thời cả 3 từ đó.
   C. Phép **trừ (AND NOT)**.
   D. Chỉ lấy danh sách tài liệu của từ đầu tiên theo bảng chữ cái.

**Câu 7.** Hai nguyên tắc cơ bản khi **sửa lỗi chính tả (spelling correction)** cho một từ truy vấn sai chính tả (Slide 6) là gì?
   A. (1) Chọn cách sửa **gần nhất** với từ gốc (dựa theo độ đo gần); (2) Nếu có nhiều cách sửa gần ngang nhau, chọn từ **phổ biến hơn** (trong tập tài liệu hoặc lịch sử truy vấn).
   B. (1) Luôn chọn từ dài nhất trong từ vựng; (2) Nếu dài bằng nhau thì chọn từ hiếm nhất.
   C. (1) Luôn thay thế ký tự đầu tiên bằng `$`; (2) Chọn ngẫu nhiên một từ khác.
   D. (1) Xóa bỏ hoàn toàn từ sai chính tả khỏi truy vấn; (2) Không gợi ý lại cho người dùng.

**Câu 8.** Trong các cách trình diễn kết quả tìm kiếm khi gặp từ sai chính tả `carot` (Slide 7), cách nào thường ít gây nhiễu nhất khi từ người dùng gõ vẫn có mặt trong từ vựng với số lượng tài liệu phù hợp rất nhiều?
   A. Luôn tự động trả về kết quả của cả `carot`, `carrot` và `tarot` bất kể `carot` trả về bao nhiêu tài liệu.
   B. Chỉ mở rộng sang từ sửa lỗi hoặc hiện gợi ý `"Did you mean ...?"` khi từ gốc không có trong từ vựng hoặc **số tài liệu trả về ít hơn một ngưỡng định trước** (ví dụ ít hơn $5$).
   C. Cấm người dùng tìm kiếm bất kỳ từ nào có độ dài $5$ ký tự.
   D. Luôn tự động thay thế `carot` thành `tarot` mà không báo cho người dùng.

**Câu 9.** Sự khác biệt giữa **sửa lỗi chính tả cách ly (isolated-term correction)** và **sửa lỗi chính tả nhận biết ngữ cảnh (context-sensitive correction)** là gì (Slide 8)?
   A. Sửa cách ly sửa từng từ đứng riêng biệt nên không phát hiện được lỗi khi một từ đúng chính tả đứng riêng nhưng sai ngữ cảnh cụm từ (như `flew form Heathrow` thay vì `flew from Heathrow`); sửa nhận biết ngữ cảnh có thể phát hiện lỗi này.
   B. Sửa cách ly chỉ áp dụng cho câu có 10 từ trở lên; sửa nhận biết ngữ cảnh chỉ áp dụng cho câu 1 từ.
   C. Sửa cách ly dùng lịch sử truy vấn còn sửa nhận biết ngữ cảnh chỉ dùng khoảng cách biên tập trên từng từ riêng lẻ.
   D. Hai phương pháp hoàn toàn giống nhau về khả năng phát hiện lỗi `form` thành `from`.

**Câu 10.** Định nghĩa chính xác của **khoảng cách biên tập (edit distance / Levenshtein distance)** giữa hai xâu ký tự là gì (Slide 9)?
   A. Số lượng **nhỏ nhất** các phép **chèn, xóa hoặc thay thế** một ký tự để biến xâu thứ nhất thành xâu thứ hai.
   B. Chiều dài hiệu tuyệt đối giữa hai xâu ký tự.
   C. Số lượng các ký tự giống nhau ở cùng vị trí tính từ đầu xâu.
   D. Tổng số lần mỗi ký tự xuất hiện trong cả hai xâu.

**Câu 11.** Định nghĩa của **dãy con chung dài nhất (Longest Common Subsequence – LCS)** giữa hai xâu ký tự (Slide 10) là gì?
   A. Chiều dài của xâu con **liên tiếp** dài nhất có trong cả hai xâu.
   B. Chiều dài của **dãy con** dài nhất xuất hiện trong cả hai xâu (trong đó một dãy con thu được bằng cách xóa $0$, $1$ hoặc nhiều ký tự không nhất thiết liên tiếp, nhưng vẫn giữ nguyên thứ tự trước–sau).
   C. Số lần thay thế ký tự cần thiết để biến xâu này thành xâu kia.
   D. Tổng độ dài của hai xâu trừ đi khoảng cách biên tập.

**Câu 12.** Vì sao cách làm đơn giản "quét tuần tự mọi từ trong từ vựng và tính khoảng cách biên tập với từ truy vấn" lại **không hiệu quả** khi sửa lỗi chính tả (Slide 11)?
   A. Vì khoảng cách biên tập không tính được trên các từ có độ dài khác nhau.
   B. Vì kích thước từ vựng rất lớn (hàng trăm nghìn đến hàng triệu từ), việc tính khoảng cách biên tập cho tất cả các từ trong từ vựng sẽ chạy quá chậm.
   C. Vì các từ trong từ vựng không có ký tự `$`.
   D. Vì quét tuần tự luôn bỏ sót các từ phổ biến nhất.

**Câu 13.** Cách giải quyết đơn giản "chỉ xét các từ trong từ vựng có **cùng chữ cái đầu** với từ truy vấn" có nhược điểm gì (Slide 11)?
   A. Giả thiết rằng chữ cái đầu ít khi bị gõ nhầm, nên **không đảm bảo** luôn tìm ra từ gần nhất nếu người dùng gõ sai ngay ở ký tự đầu tiên (ví dụ gõ `phish` thay vì `fish` hoặc `knigh` thay vì `night`).
   B. Làm tăng số lượng từ phải tính khoảng cách biên tập lên gấp $26$ lần.
   C. Không thể dùng với khoảng cách biên tập.
   D. Chỉ áp dụng được cho từ có độ dài bằng $2$.

**Câu 14.** Quy trình 3 bước để tìm từ sửa lỗi chính tả bằng **chỉ mục $k$-gram** (Slide 12) gồm các bước nào?
   A. (1) Sinh các $k$-gram của từ truy vấn; (2) Tìm trên chỉ mục $k$-gram những từ ứng viên chứa đủ nhiều $k$-gram trùng khớp; (3) Tính độ tương tự (như khoảng cách biên tập) trên tập ứng viên thu gọn đó và chọn từ tốt nhất.
   B. (1) Xóa hết các $k$-gram ở đầu và cuối từ; (2) Tính xác suất Bayes; (3) Trả về toàn bộ từ vựng.
   C. (1) Sắp xếp từ theo độ dài; (2) Dùng thuật toán $k$-means; (3) Trả về trọng tâm cụm.
   D. (1) Thay mọi ký tự bằng `*`; (2) Chạy thuật toán `UNION`; (3) Lọc từ dừng.

**Câu 15.** Trong chỉ mục $k$-gram (Bài tập 1, Slide 14), vì sao danh sách các từ (thẻ định vị) ứng với mỗi $k$-gram cần được **sắp xếp tăng dần** theo thứ tự từ điển?
   A. Để tiết kiệm không gian lưu trữ trên đĩa cứng đi một nửa.
   B. Để thực hiện nhanh phép lấy giao (`INTERSECT`) hay đếm số $k$-gram chung giữa nhiều danh sách thẻ định vị bằng thuật toán hai/nhiều con trỏ trong thời gian tuyến tính $O(n_1 + n_2)$.
   C. Vì nếu không sắp xếp thì không thể thêm ký tự `$` vào đầu từ.
   D. Vì thuật toán khoảng cách biên tập bắt buộc các từ phải xếp theo bảng chữ cái.

**Câu 16.** Khi sinh câu truy vấn Boole từ một câu truy vấn ký tự đại diện trên chỉ mục $k$-gram, điều gì xảy ra nếu giữa hai dấu `*` là một đoạn ký tự ngắn hơn $k$ (ví dụ có độ dài $1$ trong chỉ mục $2$-gram, hoặc độ dài $2$ trong chỉ mục $3$-gram)?
   A. Đoạn ngắn hơn $k$ đó không tạo được $k$-gram đầy đủ nào nên không sinh $k$-gram cho riêng đoạn đó (các $k$-gram chỉ sinh từ những đoạn liền kề không chứa `*` có độ dài $\ge k$, tính cả ký tự `$` ở hai đầu).
   B. Phải chèn ký tự `*` trực tiếp vào trong $k$-gram để đủ $k$ ký tự.
   C. Câu truy vấn ký tự đại diện đó bị báo lỗi cú pháp và từ chối xử lý.
   D. Phải tự động lặp lại ký tự đó cho đủ độ dài $k$.

**Câu 17.** Cho hai xâu ký tự có độ dài bằng nhau là $m$, trong đó xâu thứ nhất khác xâu thứ hai ở đúng $2$ vị trí. Giá trị khoảng cách biên tập (Levenshtein) giữa hai xâu này tối đa bằng bao nhiêu?
   A. $1$
   B. $2$ (tốn tối đa 2 phép thay thế ký tự)
   C. $4$
   D. $m$

**Câu 18.** Trong bước 2 của ví dụ tìm từ sửa lỗi trên chỉ mục 2-gram (Slide 12–13), hệ thống thường đặt ngưỡng "tìm các từ chứa **ít nhất** một số lượng $k$-gram nhất định" (thay vì bắt buộc chứa **tất cả** mọi $k$-gram của từ truy vấn) vì lý do gì?
   A. Vì từ gõ sai chính tả chắc chắn làm thay đổi một số $k$-gram tại vị trí bị sai, nên nếu bắt buộc khớp 100% mọi $k$-gram thì có thể không tìm thấy từ đúng nào.
   B. Vì chỉ mục 2-gram không thể thực hiện phép toán `AND`.
   C. Vì chỉ các từ dài hơn 10 ký tự mới có đủ 2-gram.
   D. Để danh sách kết quả chứa toàn bộ từ vựng.

**Câu 19.** Trong các tình huống sau, tình huống nào bắt buộc phải dùng đến kỹ thuật **sửa lỗi nhận biết ngữ cảnh** thay vì chỉ sửa cách ly?
   A. Người dùng gõ `"mispell"` thay vì `"misspell"`.
   B. Người dùng gõ `"algoritm"` thay vì `"algorithm"`.
   C. Người dùng gõ `"peace of cake"` thay vì `"piece of cake"` (trong đó `"peace"` là một từ tiếng Anh hợp lệ có trong từ điển).
   D. Người dùng gõ `"compter"` thay vì `"computer"`.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Tạo $k$-gram, chuyển đổi truy vấn ký tự đại diện & lọc bỏ từ vi phạm

**Câu 20.** Tập hợp tất cả các **3-gram** (tính cả ký tự đánh dấu đầu/cuối `$`) của từ `search` là gì?
   A. `$se, sea, ear, arc, rch, ch$`
   B. `sea, ear, arc, rch`
   C. `$s, se, ea, ar, rc, ch, h$`
   D. `$se, sea, ear, arc, ch$`

**Câu 21.** Tập hợp tất cả các **2-gram** (tính cả `$`) của từ `index` theo đúng thứ tự từ trái sang phải là gì?
   A. `$i, in, nd, de, ex, x$`
   B. `in, nd, de, ex`
   C. `$in, ind, nde, dex, ex$`
   D. `$i, in, nd, de, ex$`

**Câu 22.** Xét câu truy vấn ký tự đại diện `br*ke*ng` (tương tự dạng Bài tập 2, Slide 14 và Câu 3 đề minh họa). Nếu áp dụng chỉ mục **2-gram**, câu truy vấn Boole sinh ra là gì?
   A. `$b AND br AND ke AND ng AND g$`
   B. `$b AND br AND r* AND *k AND ke AND e* AND *n AND ng AND g$`
   C. `br AND ke AND ng`
   D. `$b AND br AND ke AND ng$`

**Câu 23.** Vẫn câu truy vấn ký tự đại diện `co*ut*ng`, nếu áp dụng chỉ mục **3-gram** (lưu ý đoạn giữa `ut` chỉ dài $2 < 3$), câu truy vấn Boole sinh ra là gì?
   A. `$co AND ng$`
   B. `$co AND *ut AND ng$`
   C. `$c AND co AND ut AND ng AND g$`
   D. `$co AND out AND ng$`

**Câu 24.** Xét câu truy vấn ký tự đại diện `pr*ing`. Nếu áp dụng chỉ mục **3-gram**, câu truy vấn Boole sinh ra là gì?
   A. `$pr AND ing AND ng$`
   B. `$pr AND ing$`
   C. `pr AND ing`
   D. `$p AND pr AND in AND ng AND g$`

**Dữ liệu cho Câu 25 – Câu 26 (tương tự Bài tập 3, Slide 14):**
Xét câu truy vấn ký tự đại diện `mon*d` sử dụng chỉ mục **2-gram**, và xét $3$ từ trong từ vựng: `monad`, `mooned`, `mound`.

**Câu 25.** Câu truy vấn Boole sinh ra từ `mon*d` trên chỉ mục 2-gram là gì, và những từ nào trong $3$ từ `{monad, mooned, mound}` khớp với câu truy vấn Boole này (khi **chưa** có bước lọc bỏ từ vi phạm)?
   A. Câu truy vấn Boole là `$m AND mo AND on AND d$`; các từ khớp là `monad` và `mooned`.
   B. Câu truy vấn Boole là `$m AND mo AND on AND d$`; chỉ có `monad` khớp.
   C. Câu truy vấn Boole là `mo AND on`; cả $3$ từ đều khớp.
   D. Câu truy vấn Boole là `$m AND mo AND on AND nd AND d$`; cả `monad` và `mound` khớp.

**Câu 26.** Trong hai từ khớp câu truy vấn Boole ở Câu 25, kết quả sau bước **lọc bỏ từ vi phạm** theo mẫu gốc `mon*d` là gì?
   A. Giữ lại `monad` (khớp `mon*d`); loại bỏ `mooned` (vì `mooned` bắt đầu bằng `moo`, không khớp `mon*d`).
   B. Giữ lại cả `monad` và `mooned`.
   C. Giữ lại `mooned`; loại bỏ `monad`.
   D. Loại bỏ cả hai từ vì không từ nào khớp `mon*d`.

---

### Dạng 2: Khoảng cách biên tập (Edit Distance) và Dãy con chung dài nhất (LCS)

**Câu 27.** Tính **khoảng cách biên tập** và **độ dài dãy con chung dài nhất (LCS)** giữa cặp từ `computer` và `commuter`:
   A. Khoảng cách biên tập $= 1$; LCS $= 7$
   B. Khoảng cách biên tập $= 2$; LCS $= 6$
   C. Khoảng cách biên tập $= 1$; LCS $= 6$
   D. Khoảng cách biên tập $= 2$; LCS $= 7$

**Câu 28.** Tính **khoảng cách biên tập** và **LCS** giữa cặp từ `computer` và `commute`:
   A. Khoảng cách biên tập $= 2$; LCS $= 6$
   B. Khoảng cách biên tập $= 1$; LCS $= 7$
   C. Khoảng cách biên tập $= 3$; LCS $= 5$
   D. Khoảng cách biên tập $= 2$; LCS $= 7$

**Câu 29.** Tính **khoảng cách biên tập** (chỉ dùng 3 phép: chèn, xóa, thay thế 1 ký tự) và **LCS** giữa từ viết đúng `network` và từ gõ nhầm đảo chữ `netwrok`:
   A. Khoảng cách biên tập $= 2$; LCS $= 6$
   B. Khoảng cách biên tập $= 1$; LCS $= 6$
   C. Khoảng cách biên tập $= 2$; LCS $= 5$
   D. Khoảng cách biên tập $= 4$; LCS $= 5$

**Câu 30.** Tính **khoảng cách biên tập** và **LCS** giữa hai từ `retrieval` và `retreive`:
   A. Khoảng cách biên tập $= 4$; LCS $= 6$
   B. Khoảng cách biên tập $= 2$; LCS $= 7$
   C. Khoảng cách biên tập $= 3$; LCS $= 6$
   D. Khoảng cách biên tập $= 4$; LCS $= 7$

**Câu 31.** Một người dùng gõ nhầm từ truy vấn `serch`. Trong từ vựng có hai từ ứng viên đều có khoảng cách biên tập gần nhất bằng $1$ tới `serch` là `search` (xuất hiện $12.000$ lần trong tập tài liệu) và `perch` (xuất hiện $80$ lần). Theo nguyên tắc sửa lỗi chính tả ở Slide 6, hệ thống sẽ ưu tiên chọn từ nào?
   A. Chọn `search` vì có cùng khoảng cách biên tập nhỏ nhất ($= 1$) nhưng phổ biến hơn nhiều so với `perch`.
   B. Chọn `perch` vì chữ cái `p` đứng trước `s` trong bảng chữ cái.
   C. Chọn `perch` vì có độ dài bằng đúng $5$ ký tự giống `serch`.
   D. Không chọn từ nào vì khoảng cách biên tập bằng nhau.

---

### Dạng 3: Tìm từ sửa lỗi chính tả bằng chỉ mục $k$-gram (tương tự Slides 12–13)

**Dữ liệu cho Câu 32 – Câu 35:**
Cho một phần chỉ mục 2-gram (chỉ xét $4$ mục từ bên dưới, danh sách các từ đã sắp xếp tăng dần):
- `se`: `research -> search -> server`
- `er`: `perch -> research -> server`
- `rc`: `arch -> perch -> research -> search`
- `ch`: `arch -> perch -> research -> search`

Người dùng gõ vào từ sai chính tả `serch` (các 2-gram bên trong của `serch` là `{se, er, rc, ch}`).

**Câu 32.** Nếu hệ thống tìm các từ ứng viên trên phần chỉ mục 2-gram trên sao cho mỗi từ chứa **ít nhất $3$ trong $4$** 2-gram `{se, er, rc, ch}`, tập các từ ứng viên tìm được là gì?
   A. `{perch, research, search}`
   B. `{arch, perch, search}`
   C. `{research, search, server}`
   D. `{research}`

**Câu 33.** Với các ứng viên thu được ở Câu 32 (`perch`, `research`, `search`), khoảng cách biên tập từ `serch` tới từng từ ứng viên lần lượt bằng bao nhiêu?
   A. `perch`: $1$; `research`: $3$; `search`: $1$
   B. `perch`: $2$; `research`: $2$; `search`: $1$
   C. `perch`: $1$; `research`: $2$; `search`: $2$
   D. `perch`: $1$; `research`: $3$; `search`: $2$

**Câu 34.** Từ kết quả Câu 32 và Câu 33, vì sao từ `research` khớp tới $4/4$ 2-gram (nhiều hơn cả `search` chỉ khớp $3/4$) nhưng lại bị loại khi xếp hạng sửa lỗi cho `serch`?
   A. Vì bước dùng chỉ mục 2-gram chỉ để lọc nhanh tập ứng viên; ở bước tính điểm cuối cùng, `research` có khoảng cách biên tập tới `serch` bằng $3$, kém xa `search` ($= 1$).
   B. Vì `research` không xuất hiện trong từ vựng chuẩn.
   C. Vì `research` chứa ký tự đại diện `*`.
   D. Vì từ dài hơn 6 ký tự không bao giờ được chọn để sửa lỗi chính tả.

**Câu 35.** Nếu ở Câu 32 ta yêu cầu chặt chẽ hơn là từ ứng viên phải chứa **tất cả $4/4$** 2-gram `{se, er, rc, ch}` (tương đương truy vấn `se AND er AND rc AND ch`), điều gì đáng tiếc sẽ xảy ra?
   A. Bỏ sót mất từ đúng `search` (vì trong `search` có chữ `a` chen vào thành `ea`, `ar` nên không có 2-gram `er`), chỉ còn lại từ kém phù hợp hơn là `research`.
   B. Tập ứng viên sẽ mở rộng ra toàn bộ từ vựng.
   C. Thuật toán tìm được thêm từ `server`.
   D. Không tìm được từ nào trong chỉ mục 2-gram.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | A | **19** | C | **28** | A |
| **2** | B | **11** | B | **20** | A | **29** | A |
| **3** | A | **12** | B | **21** | A | **30** | A |
| **4** | A | **13** | A | **22** | A | **31** | A |
| **5** | B | **14** | A | **23** | A | **32** | A |
| **6** | A | **15** | B | **24** | A | **33** | A |
| **7** | A | **16** | A | **25** | A | **34** | A |
| **8** | B | **17** | B | **26** | A | **35** | A |
| **9** | A | **18** | A | **27** | A | | |

### Giải thích từng câu

- **Câu 1 (B):** Dấu `*` biểu thị một xâu ký tự tùy ý, có thể là xâu rỗng (Slide 2).
- **Câu 2 (B):** `S*dney` tìm các tài liệu chứa từ bắt đầu bằng `S` và kết thúc bằng `dney` (như `Sydney`, `Sidney`) (Slide 2).
- **Câu 3 (A):** Ký tự `$` đánh dấu đầu/cuối từ; chỉ mục $k$-gram lưu từ vựng là các $k$-gram và mỗi $k$-gram trỏ tới danh sách các **từ** chứa nó (Slide 3).
- **Câu 4 (A):** Quy trình 4 bước: tách $k$-gram thành câu truy vấn Boole `AND` $\to$ tra cứu chỉ mục $k$-gram $\to$ lọc bỏ từ vi phạm không khớp mẫu gốc $\to$ tra cứu trên chỉ mục chuẩn và hợp (`OR`) các kết quả tài liệu (Slide 4–5).
- **Câu 5 (B):** Một từ có thể chứa đủ các $k$-gram rời rạc nhưng không khớp cấu trúc mẫu gốc (ví dụ `retired` chứa `$re` và `red` nhưng không khớp `red*`) (Slide 5).
- **Câu 6 (A):** Một tài liệu chỉ cần chứa ít nhất một từ hợp lệ là thỏa mãn câu truy vấn ký tự đại diện, nên ta lấy **hợp** các danh sách `docID` (Slide 4).
- **Câu 7 (A):** Hai nguyên tắc sửa lỗi: chọn cách gần nhất theo độ đo, và nếu gần như nhau thì chọn từ phổ biến hơn (Slide 6).
- **Câu 8 (B):** Slide 7 nêu các cách 2–4: chỉ kích hoạt sửa lỗi hoặc hiện gợi ý `"Did you mean ...?"` khi từ gốc không có trong từ vựng hoặc trả về quá ít tài liệu (ví dụ $< 5$).
- **Câu 9 (A):** Sửa cách ly xử lý từng từ độc lập nên không bắt được lỗi ngữ cảnh như `flew form Heathrow` (Slide 8).
- **Câu 10 (A):** Khoảng cách biên tập là số ít nhất các phép chèn, xóa hoặc thay thế 1 ký tự để biến xâu thứ nhất thành xâu thứ hai (Slide 9).
- **Câu 11 (B):** LCS là độ dài dãy con (không nhất thiết liên tiếp) dài nhất xuất hiện ở cả hai xâu (Slide 10).
- **Câu 12 (B):** Tính khoảng cách biên tập tuần tự với mọi từ trong từ vựng rất chậm do từ vựng lớn (Slide 11).
- **Câu 13 (A):** Lọc theo cùng chữ cái đầu giả sử chữ cái đầu không bị gõ sai nên có thể bỏ sót từ đúng gần nhất (Slide 11).
- **Câu 14 (A):** Quy trình 3 bước ở Slide 12: sinh $k$-gram $\to$ tra cứu ứng viên trên chỉ mục $k$-gram $\to$ tính khoảng cách biên tập/độ tương tự trên tập ứng viên thu gọn.
- **Câu 15 (B):** Sắp xếp tăng dần các từ trong danh sách thẻ định vị giúp thuật toán lấy giao hoặc đếm giao nhiều danh sách chạy tuyến tính hiệu quả (Bài tập 1, Slide 14).
- **Câu 16 (A):** Chỉ sinh $k$-gram trên các đoạn không chứa `*` có độ dài $\ge k$ (sau khi thêm `$` ở hai đầu từ), bỏ qua các đoạn ngắn hơn $k$ và không bao giờ đưa `*` vào trong $k$-gram.
- **Câu 17 (B):** Khác nhau ở $2$ vị trí trên cùng độ dài $m$ chỉ cần tối đa $2$ phép thay thế ký tự, nên khoảng cách biên tập $\le 2$.
- **Câu 18 (A):** Lỗi chính tả làm biến đổi một số $k$-gram tại vị trí lỗi, nên tìm các từ khớp ít nhất một ngưỡng $k$-gram (như $\ge 2/3$) thay vì bắt buộc khớp toàn bộ (Slide 12–13).
- **Câu 19 (C):** `"peace"` là từ đúng chính tả khi đứng riêng nhưng sai ngữ cảnh cụm từ `"piece of cake"`, tương tự ví dụ `flew form Heathrow` ở Slide 8.
- **Câu 20 (A):** Thêm `$` hai đầu thành `$search$`, lấy từng đoạn liên tiếp độ dài $3$: `$se`, `sea`, `ear`, `arc`, `rch`, `ch$`.
- **Câu 21 (A):** Thêm `$` hai đầu thành `$index$`, lấy từng đoạn độ dài $2$: `$i`, `in`, `nd`, `de`, `ex`, `x$`.
- **Câu 22 (A):** Với `$br*ke*ng$`, tách bởi `*` thành các đoạn `$br`, `ke`, `ng$`. Các 2-gram rút ra là: `$b, br`, `ke`, `ng, g$` $\Rightarrow$ `$b AND br AND ke AND ng AND g$`.
- **Câu 23 (A):** Với `$co*ut*ng$`, tách bởi `*` thành `$co`, `ut`, `ng$`. Đoạn `$co` dài $3$ cho 3-gram `$co`; đoạn `ut` dài $2 < 3$ không sinh được 3-gram nào; đoạn `ng$` dài $3$ cho 3-gram `ng$`. Kết quả là `$co AND ng$`.
- **Câu 24 (A):** Với `$pr*ing$`, tách thành `$pr` (độ dài 3 $\to$ `$pr`) và `ing$` (độ dài 4 $\to$ `ing, ng$`). Kết quả: `$pr AND ing AND ng$`.
- **Câu 25 (A):** Với `$mon*d$`, các 2-gram sinh ra từ `$mon` và `d$` là `$m, mo, on, d$`. Kiểm tra 3 từ:
  - `monad`: `$m, mo, on, na, ad, d$` $\to$ chứa đủ 4 gram $\to$ **khớp**.
  - `mooned`: `$m, mo, oo, on, ne, ed, d$` $\to$ chứa đủ `$m, mo, on, d$` $\to$ **khớp** câu truy vấn Boole.
  - `mound`: `$m, mo, ou, un, nd, d$` $\to$ thiếu `on` $\to$ không khớp.
- **Câu 26 (A):** `monad` bắt đầu bằng `mon` và kết thúc bằng `d` nên khớp `mon*d`; còn `mooned` bắt đầu bằng `moo` (không khớp `mon*d`) nên bị loại ở bước lọc bỏ từ vi phạm.
- **Câu 27 (A):** `computer` $\to$ `commuter` chỉ cần $1$ phép thay `p` thành `m` (khoảng cách biên tập $= 1$). Dãy con chung dài nhất là `comuter` (độ dài $7$).
- **Câu 28 (A):** `computer` $\to$ `commute` cần $2$ phép (thay `p` thành `m` và xóa `r`). Dãy con chung dài nhất là `comute` (độ dài $6$).
- **Câu 29 (A):** Theo định nghĩa chuẩn chỉ gồm chèn/xóa/thay 1 ký tự, để đổi `network` thành `netwrok` phải thay `o -> r` và `r -> o` (hoặc xóa `o` rồi chèn `o`), tốn $2$ phép. LCS là `netwrk` hoặc `netwok` (độ dài $6$).
- **Câu 30 (A):** Để biến `retrieval` ($9$ ký tự) thành `retreive` ($8$ ký tự), cần tối thiểu $4$ phép: `retrieval` $\to$ chèn `e` (`retreieval`) $\to$ xóa `e` (`retreival`) $\to$ xóa `a` (`retreivl`) $\to$ thay `l -> e` (`retreive`) (hoặc thay `i->e`, thay `e->i`, xóa `a`, thay `l->e`). Dãy con chung dài nhất là `retrev` hoặc `retriv` (độ dài $6$).
- **Câu 31 (A):** Theo nguyên tắc 2 ở Slide 6, khi hai ứng viên có cùng độ gần nhất, chọn từ phổ biến hơn (`search` phổ biến hơn nhiều so với `perch`).
- **Câu 32 (A):** Đếm số 2-gram khớp trong `{se, er, rc, ch}` của từng từ:
  - `arch`: `rc, ch` ($2$)
  - `perch`: `er, rc, ch` ($3$) $\checkmark$
  - `research`: `se, er, rc, ch` ($4$) $\checkmark$
  - `search`: `se, rc, ch` ($3$) $\checkmark$
  - `server`: `se, er` ($2$).
  Vậy tập ứng viên có ít nhất $3$ khớp là `{perch, research, search}`.
- **Câu 33 (A):**
  - `serch` $\to$ `perch`: thay `s -> p` ($1$).
  - `serch` $\to$ `search`: chèn `a` ($1$).
  - `serch` $\to$ `research`: chèn `r`, `e`, `a` ($3$).
- **Câu 34 (A):** Chỉ mục $k$-gram chỉ giúp sàng lọc nhanh các từ ứng viên (Bước 2); ở Bước 3, việc xếp hạng dựa vào khoảng cách biên tập nên `research` (khoảng cách $3$) bị xếp dưới `search` (khoảng cách $1$).
- **Câu 35 (A):** Do chữ `a` chèn vào giữa `e` và `r` trong `search`, từ đúng `search` không chứa 2-gram `er`, nên nếu bắt buộc khớp đủ $4/4$ sẽ làm sót mất từ đúng `search`.
