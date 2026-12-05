# Câu hỏi trắc nghiệm ôn tập: Tổng quan về Truy hồi thông tin & Mô hình truy hồi Boole

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/01-Mo hinh truy hoi Boole.pdf`
- **Tổng số câu:** 45 câu (20 câu lý thuyết & thuật toán; 25 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Mô hình truy hồi Boole

**Câu 1.** Trong tác vụ truy hồi thông tin (Information Retrieval), đầu ra mong muốn của hệ thống đối với một tập tài liệu $D$ và câu truy vấn $q$ là gì?
   A. Toàn bộ tập $D$ được sắp xếp theo thứ tự bảng chữ cái.
   B. Tập con $D_1 \subset D$ gồm các tài liệu phù hợp (relevant) với nhu cầu thông tin được diễn tả qua $q$, thường được phân hạng theo độ phù hợp giảm dần.
   C. Một câu trả lời ngắn duy nhất được tổng hợp từ tất cả các tài liệu trong $D$.
   D. Danh sách các từ khóa xuất hiện nhiều nhất trong tập tài liệu $D$.

**Câu 2.** Phát biểu nào sau đây là đúng khi nói về dữ liệu mà hệ truy hồi thông tin truyền thống tập trung xử lý?
   A. Chủ yếu là dữ liệu có cấu trúc chặt chẽ như các bảng trong cơ sở dữ liệu quan hệ.
   B. Chủ yếu là dữ liệu số thực thu thập từ cảm biến thời gian thực.
   C. Chủ yếu là dữ liệu phi cấu trúc (như văn bản), đồng thời có thể hỗ trợ tìm kiếm bán cấu trúc (ví dụ tìm theo phần tiêu đề và phần thân).
   D. Chỉ xử lý được dữ liệu thuần văn bản hoàn toàn không có bất kỳ cấu trúc phân đoạn nào.

**Câu 3.** Ví dụ tìm kiếm "các tài liệu có phần tiêu đề chứa từ *Java* và phần thân chứa từ *threading*" thuộc loại hình tìm kiếm nào?
   A. Tìm kiếm dữ liệu có cấu trúc hoàn toàn.
   B. Tìm kiếm bán cấu trúc (semi-structured).
   C. Tìm kiếm tuần tự trên cơ sở dữ liệu quan hệ.
   D. Tìm kiếm ngữ nghĩa sâu dựa trên đồ thị tri thức.

**Câu 4.** Vấn đề nào sau đây là đặc thù riêng của bài toán **tìm kiếm web (cỡ lớn)** so với tìm kiếm cá nhân?
   A. Phải khởi động thật nhanh và tiêu thụ ít không gian đĩa trên máy người dùng.
   B. Chỉ cần hỗ trợ các định dạng văn phòng như `.docx`, `.xlsx`, `.pptx`.
   C. Phải thu thập trang web bằng nhện (crawler), xử lý hiệu quả trên quy mô hàng tỉ trang, khai thác thông tin liên kết và chống các thủ thuật bẩy thứ hạng web.
   D. Toàn bộ dữ liệu luôn được lưu tập trung sẵn trong một cơ sở dữ liệu quan hệ duy nhất.

**Câu 5.** Yêu cầu đặc thù nào sau đây gắn liền với **tìm kiếm cá nhân (cỡ nhỏ)** (ví dụ tìm tài liệu trên hệ điều hành hoặc tìm email)?
   A. Khai thác cấu trúc siêu liên kết (hyperlinks) giữa hàng triệu máy chủ.
   B. Chống spam và các thủ thuật SEO bẩy thứ hạng của chủ trang web.
   C. Xử lý nhiều kiểu tài liệu cá nhân (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.txt`, ...) và hệ thống phải gọn nhẹ về khởi động, xử lý, không gian đĩa.
   D. Bắt buộc phải triển khai trên cụm hàng nghìn máy chủ phân tán.

**Câu 6.** Vì sao phương pháp **quét tuần tự** (linear scan) toàn bộ tập tài liệu không đáp ứng tốt trong các hệ truy hồi thông tin thực tế quy mô lớn?
   A. Vì quét tuần tự không thể kiểm tra được phép toán `AND NOT`.
   B. Vì với tập tài liệu chứa hàng tỉ đến hàng ngàn tỉ từ, việc quét lặp đi lặp lại quá chậm; đồng thời thực tế còn cần so khớp linh hoạt (như `NEAR`) và phân hạng kết quả.
   C. Vì quét tuần tự chỉ áp dụng được cho văn bản tiếng Anh, không áp dụng được cho tiếng Việt.
   D. Vì quét tuần tự cho kết quả sai lệch so với biểu thức Boole.

**Câu 7.** Trong **ma trận từ–tài liệu** (term-document incidence matrix), mỗi hàng biểu diễn thông tin gì?
   A. Toàn bộ các từ xuất hiện trong một tài liệu cụ thể.
   B. Một véctơ nhị phân ứng với một từ, cho biết từ đó xuất hiện hay vắng mặt trong từng tài liệu.
   C. Tần số xuất hiện của một từ trong từng tài liệu.
   D. Thứ tự vị trí các từ trong một câu truy vấn.

**Câu 8.** Giả sử một tập gồm $6$ tài liệu có véctơ nhị phân trong ma trận từ–tài liệu ứng với ba từ như sau:
- `network`: `101101`
- `protocol`: `110100`
- `security`: `011001`

Theo mô hình truy hồi Boole, véctơ kết quả của câu truy vấn `(network AND NOT protocol) OR security` là gì?
   A. `011001`
   B. `011101`
   C. `001001`
   D. `111001`

**Câu 9.** Vì sao không thể lưu trực tiếp ma trận từ–tài liệu vào bộ nhớ máy tính khi làm việc với tập dữ liệu cỡ lớn (ví dụ hàng trăm nghìn từ và hàng triệu tài liệu)?
   A. Vì các phần tử trong ma trận là số thực dấu phẩy động chiếm quá nhiều dung lượng.
   B. Vì ma trận có kích thước hàng trăm tỉ ô nhưng cực thưa (hầu hết các ô bằng $0$), gây lãng phí bộ nhớ nghiêm trọng.
   C. Vì ma trận không thể biểu diễn được câu truy vấn có phép toán `OR`.
   D. Vì ma trận bắt buộc phải sắp xếp các tài liệu theo thời gian tạo.

**Câu 10.** Ý tưởng cốt lõi của **chỉ mục ngược** (inverted index) nhằm khắc phục nhược điểm của ma trận từ–tài liệu là gì?
   A. Nén toàn bộ văn bản gốc bằng thuật toán zip rồi quét tuần tự.
   B. Chỉ lưu trữ vị trí của các số $1$ trong ma trận thưa: mỗi từ trỏ tới một danh sách các tài liệu chứa từ đó.
   C. Lưu trữ ma trận các cặp tài liệu–tài liệu thay vì từ–tài liệu.
   D. Loại bỏ hoàn toàn các từ chỉ xuất hiện ở một tài liệu.

**Câu 11.** Trong cấu trúc của một **chỉ mục ngược** cơ bản, phát biểu nào sau đây mô tả đúng về nơi lưu trữ và thành phần dữ liệu?
   A. Từ vựng (vocabulary) thường lớn nên lưu trên đĩa; danh sách thẻ định vị (postings) nhỏ gọn nên lưu trong bộ nhớ chính.
   B. Từ vựng thường nhỏ gọn thì lưu trong bộ nhớ chính (RAM); các danh sách thẻ định vị thường lớn thì lưu trên đĩa, mỗi thẻ định vị chứa mã tài liệu (`docID`) có chứa từ đó.
   C. Cả từ vựng lẫn danh sách thẻ định vị bắt buộc phải nạp toàn bộ vào bộ nhớ chính thì mới truy vấn được.
   D. Mỗi thẻ định vị chỉ lưu số lần xuất hiện của từ mà không cần lưu `docID`.

**Câu 12.** Trình tự đúng của 4 bước xây dựng chỉ mục ngược được trình bày trong bài giảng là gì?
   A. Tách từ $\rightarrow$ Thu thập tài liệu $\rightarrow$ Xây dựng chỉ mục ngược $\rightarrow$ Chuẩn hóa từ.
   B. Thu thập tập tài liệu $\rightarrow$ Chuẩn hóa từ $\rightarrow$ Tách từ $\rightarrow$ Xây dựng từ vựng và danh sách thẻ định vị.
   C. Thu thập tập tài liệu $\rightarrow$ Tách từ (biến mỗi tài liệu thành danh sách từ) $\rightarrow$ Chuẩn hóa các từ $\rightarrow$ Xây dựng chỉ mục ngược gồm từ vựng và các danh sách thẻ định vị.
   D. Xây dựng ma trận từ–tài liệu $\rightarrow$ Tách từ $\rightarrow$ Chuẩn hóa $\rightarrow$ Nén danh sách.

**Câu 13.** Trong bước xây dựng chỉ mục ngược từ các cặp `(term, docID)` (sau khi đã sắp xếp tăng dần theo `term` và `docID`), nếu một từ xuất hiện nhiều lần trong **cùng một tài liệu** thì khi tạo danh sách thẻ định vị (ở mô hình Boole cơ bản), ta xử lý thế nào?
   A. Giữ lại toàn bộ các cặp trùng nhau trong danh sách thẻ định vị và tăng `doc. freq.` lên tương ứng với số lần xuất hiện.
   B. Gộp các lần xuất hiện trong cùng tài liệu thành một `docID` duy nhất trong danh sách thẻ định vị, và `doc. freq.` đếm số tài liệu riêng biệt chứa từ đó.
   C. Loại bỏ từ đó khỏi từ vựng vì bị xem là nhiễu.
   D. Tạo một mục từ riêng biệt trong từ vựng cho mỗi lần xuất hiện.

**Câu 14.** Điều kiện tiên quyết để thuật toán lấy giao hai danh sách thẻ định vị `INTERSECT(p1, p2)` hoạt động đúng với thời gian tuyến tính là gì?
   A. Hai danh sách phải có chiều dài bằng nhau.
   B. Cả hai danh sách phải được sắp xếp theo thứ tự `docID` tăng dần (hoặc cùng một thứ tự cố định).
   C. Các `docID` trong mỗi danh sách phải là các số nguyên liên tiếp không bị ngắt quãng.
   D. Danh sách `p1` phải ngắn hơn danh sách `p2`.

**Câu 15.** Xét thuật toán `INTERSECT(p1, p2)` lấy giao hai danh sách thẻ định vị có chiều dài lần lượt là $n_1$ và $n_2$. Độ phức tạp thời gian của thuật toán này là bao nhiêu?
   A. $O(n_1 \cdot n_2)$
   B. $O(\min(n_1, n_2))$
   C. $O(n_1 + n_2)$
   D. $O(n_1 \log n_2)$

**Câu 16.** Trong thuật toán `INTERSECT(p1, p2)`, khi duyệt đến hai phần tử tại `p1` và `p2` mà `docID(p1) = docID(p2)`, bước xử lý tiếp theo là gì?
   A. Thêm `docID(p1)` vào `answer`, chỉ dịch chuyển `p1 <- next(p1)` và giữ nguyên `p2`.
   B. Thêm `docID(p1)` vào `answer`, sau đó dịch chuyển đồng thời cả `p1 <- next(p1)` và `p2 <- next(p2)`.
   C. Không thêm vào `answer`, chỉ dịch chuyển cả `p1` và `p2` sang phần tử kế tiếp.
   D. Thêm cả `docID(p1)` và `docID(p2)` thành hai phần tử vào `answer`.

**Câu 17.** Để tối ưu hóa việc xử lý câu truy vấn hội nhiều từ dạng $t_1 \text{ AND } t_2 \text{ AND } \dots \text{ AND } t_n$, nguyên tắc chuẩn được sử dụng là gì?
   A. Xử lý các từ theo thứ tự giảm dần của tần số tài liệu (`df`) để loại nhanh các tài liệu không phù hợp.
   B. Xử lý các từ theo đúng thứ tự người dùng nhập vào câu truy vấn.
   C. Xử lý các từ theo thứ tự tăng dần của tần số tài liệu (`df`), bắt đầu bằng cách lấy giao của hai danh sách ngắn nhất.
   D. Lấy hợp tất cả các danh sách trước rồi mới lọc lại các phần tử chung.

**Câu 18.** Trong thuật toán xử lý câu truy vấn hội `INTERSECT(<t1, ..., tn>)`:
```text
terms <- SortByIncreasingFrequency(<t1, ..., tn>)
result <- postings(first(terms))
terms <- rest(terms)
while terms != NIL and result != NIL
  do result <- INTERSECT(result, postings(first(terms)))
     terms <- rest(terms)
return result
```
Phát biểu nào sau đây là **đúng** về thuật toán trên?
   A. Biến `result` được lưu trữ trên đĩa, còn `postings(first(terms))` luôn nằm sẵn trong bộ nhớ chính.
   B. Vòng lặp chỉ dừng khi đã duyệt hết tất cả các từ trong `terms`, ngay cả khi `result` đã rỗng.
   C. Danh sách trung gian `result` nằm trong bộ nhớ, còn `postings(first(terms))` được đọc từ đĩa vào bộ nhớ trước khi giao; vòng lặp có thể dừng sớm nếu `result = NIL`.
   D. Lần giao đầu tiên thực hiện giữa hai từ có tần số tài liệu lớn nhất trong `terms`.

**Câu 19.** Để tối ưu hóa câu truy vấn tổng quát có dạng `(A OR B) AND (C OR D) AND (E OR F)`, ta ước lượng kích cỡ của mỗi phép `OR` như thế nào trước khi sắp xếp thứ tự thực hiện phép `AND`?
   A. Bằng tích tần số tài liệu của các từ trong phép `OR` đó.
   B. Bằng tần số tài liệu nhỏ nhất trong các từ của phép `OR` đó.
   C. Bằng tổng tần số tài liệu của các từ trong phép `OR` đó, rồi xử lý các phép `AND` theo thứ tự tăng dần của kích cỡ ước lượng.
   D. Bằng hiệu tần số tài liệu của hai từ trong phép `OR` đó.

**Câu 20.** Hạn chế nào sau đây thuộc về **những yêu cầu vượt khỏi mô hình Boole chuẩn** (không được giải quyết trực tiếp bởi mô hình Boole thuần túy)?
   A. Không tìm được tài liệu thỏa mãn biểu thức kết hợp `AND`, `OR`, `NOT`.
   B. Không chịu được lỗi chính tả, không hỗ trợ tốt câu truy vấn cụm từ/lân cận (nếu chỉ lưu `docID`), không phản ánh tần số từ (`tf`) và không phân hạng kết quả trả về.
   C. Không thể xây dựng được trên tập tài liệu có ít hơn 1 triệu văn bản.
   D. Không thể biểu diễn được dưới dạng ma trận từ–tài liệu nhị phân.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Ma trận từ–tài liệu, chỉ mục ngược và xử lý truy vấn Boole

**Dữ liệu cho Câu 21 – Câu 24 (Tập tài liệu A):**
Xét tập gồm $4$ tài liệu sau (chưa loại bỏ hư từ, giữ nguyên các từ sau khi tách):
- `doc1`: `deep learning models train fast`
- `doc2`: `fast models use gpu and models scale`
- `doc3`: `gpu computing helps deep learning`
- `doc4`: `scale deep neural models fast`

**Câu 21.** Khi xây dựng chỉ mục ngược cho Tập tài liệu A, từ `models` có tần số tài liệu (`df`) và danh sách thẻ định vị nào sau đây?
   A. `df = 4`, danh sách thẻ định vị `[1, 2, 2, 4]`
   B. `df = 3`, danh sách thẻ định vị `[1, 2, 4]`
   C. `df = 4`, danh sách thẻ định vị `[1, 2, 4]`
   D. `df = 3`, danh sách thẻ định vị `[1, 2, 2, 4]`

**Câu 22.** Kích thước từ vựng (số từ riêng biệt) của Tập tài liệu A là bao nhiêu và nhóm các từ nào có `df = 3`?
   A. $12$ từ riêng biệt; các từ có `df = 3` là `deep`, `fast`, `models`.
   B. $13$ từ riêng biệt; các từ có `df = 3` là `deep`, `fast`, `models`, `gpu`.
   C. $12$ từ riêng biệt; các từ có `df = 3` là `deep`, `learning`, `models`.
   D. $11$ từ riêng biệt; các từ có `df = 3` là `deep`, `fast`.

**Câu 23.** Kết quả trả về của câu truy vấn `deep AND models AND NOT gpu` trên Tập tài liệu A là tập tài liệu nào?
   A. `{doc1}`
   B. `{doc1, doc4}`
   C. `{doc1, doc3, doc4}`
   D. `{doc4}`

**Câu 24.** Kết quả trả về của câu truy vấn `(fast OR computing) AND NOT scale` trên Tập tài liệu A là tập tài liệu nào?
   A. `{doc1, doc2, doc3}`
   B. `{doc1}`
   C. `{doc1, doc3}`
   D. `{doc3}`

---

**Dữ liệu cho Câu 25 – Câu 28 (Tập tài liệu B):**
Xét tập gồm $5$ tài liệu về tìm kiếm web sau:
- `doc1`: `web search engine crawls pages`
- `doc2`: `search engine ranks web pages`
- `doc3`: `web crawler indexes fresh pages`
- `doc4`: `spam links hurt search ranks`
- `doc5`: `fresh pages boost search engine`

**Câu 25.** Trong ma trận từ–tài liệu của Tập tài liệu B (các cột theo thứ tự `doc1, doc2, doc3, doc4, doc5`), véctơ nhị phân của từ `pages` và từ `engine` lần lượt là gì?
   A. `pages`: `11101`, `engine`: `11001`
   B. `pages`: `11110`, `engine`: `11001`
   C. `pages`: `11101`, `engine`: `11011`
   D. `pages`: `10101`, `engine`: `11010`

**Câu 26.** Kết quả trả về của câu truy vấn `search AND engine AND NOT ranks` trên Tập tài liệu B là gì?
   A. `{doc1, doc2, doc5}`
   B. `{doc1, doc5}`
   C. `{doc1}`
   D. `{doc5}`

**Câu 27.** Kết quả trả về của câu truy vấn `(ranks OR spam) AND search` trên Tập tài liệu B là gì?
   A. `{doc2, doc4}`
   B. `{doc4}`
   C. `{doc1, doc2, doc4}`
   D. `{doc2, doc4, doc5}`

**Câu 28.** Kết quả trả về của câu truy vấn `pages AND NOT (ranks OR crawler)` trên Tập tài liệu B là gì?
   A. `{doc1, doc3, doc5}`
   B. `{doc1, doc2, doc5}`
   C. `{doc1, doc5}`
   D. `{doc5}`

---

### Dạng 2: Bài toán kích thước & độ thưa của ma trận từ–tài liệu

**Dữ liệu cho Câu 29 – Câu 30:**
Giả sử một hệ truy hồi thông tin lưu trữ $2$ triệu tài liệu ($2\text{M}$). Mỗi tài liệu dài trung bình $500$ từ, và toàn bộ tập tài liệu có $400$ nghìn từ riêng biệt ($400\text{K}$).

**Câu 29.** Nếu biểu diễn tập tài liệu này bằng ma trận từ–tài liệu nhị phân, tổng số ô trong ma trận và số lượng số $1$ tối đa có thể xuất hiện trong ma trận là bao nhiêu?
   A. $800$ tỉ ô; tối đa $1$ tỉ số $1$.
   B. $800$ triệu ô; tối đa $1$ triệu số $1$.
   C. $200$ tỉ ô; tối đa $500$ triệu số $1$.
   D. $800$ tỉ ô; tối đa $400$ tỉ số $1$.

**Câu 30.** Với các thông số ở Câu 29, tỉ lệ phần trăm các ô bằng $0$ trong ma trận từ–tài liệu ít nhất là bao nhiêu?
   A. Ít nhất $99{,}125\%$
   B. Ít nhất $99{,}800\%$
   C. Ít nhất $99{,}875\%$
   D. Ít nhất $99{,}950\%$

---

### Dạng 3: Tối ưu hóa câu truy vấn Boole

**Dữ liệu cho Câu 31 – Câu 34:**
Cho chiều dài của các danh sách thẻ định vị (tần số tài liệu `df`) trong chỉ mục ngược như sau:

| Từ | Chiều dài danh sách thẻ định vị (`df`) |
| :--- | :---: |
| `alpha` | $18.500$ |
| `beta` | $420.000$ |
| `delta` | $160.300$ |
| `epsilon` | $72.400$ |
| `gamma` | $95.200$ |
| `zeta` | $250.100$ |

**Câu 31.** Để tối ưu hóa câu truy vấn hội thuần túy `beta AND delta AND alpha AND epsilon`, trình tự xử lý chuẩn theo tần số tài liệu tăng dần là trình tự nào?
   A. `(((beta AND delta) AND epsilon) AND alpha)`
   B. `(((alpha AND epsilon) AND delta) AND beta)`
   C. `(((alpha AND delta) AND epsilon) AND beta)`
   D. `(((epsilon AND alpha) AND beta) AND delta)`

**Câu 32.** Với bảng `df` trên, trình tự xử lý tối ưu cho câu truy vấn tổng quát `(alpha OR beta) AND (gamma OR delta) AND (epsilon OR zeta)` là trình tự nào?
   A. `((alpha OR beta) AND (gamma OR delta)) AND (epsilon OR zeta)`
   B. `((epsilon OR zeta) AND (gamma OR delta)) AND (alpha OR beta)`
   C. `((gamma OR delta) AND (epsilon OR zeta)) AND (alpha OR beta)`
   D. `((gamma OR delta) AND (alpha OR beta)) AND (epsilon OR zeta)`

**Câu 33.** Vì sao cụm `(alpha OR beta)` bị xếp sau cùng ở Câu 32 mặc dù `alpha` là từ hiếm nhất toàn bảng ($18.500$)?
   A. Vì kích cỡ ước lượng của một phép `OR` được tính bằng **tổng** `df` các từ trong phép `OR`, nên `alpha OR beta` có ước lượng $438.500$, lớn hơn cả `gamma OR delta` ($255.500$) và `epsilon OR zeta` ($322.500$).
   B. Vì kích cỡ ước lượng của một phép `OR` được tính bằng `df` của từ lớn nhất nhân $2$.
   C. Vì `alpha` và `beta` có khả năng giao nhau rỗng nên không cần ưu tiên.
   D. Vì hệ thống luôn ưu tiên xử lý các từ nằm ở giữa câu truy vấn trước.

**Câu 34.** Xét câu truy vấn `(alpha OR gamma OR epsilon) AND (delta OR zeta)`. Cặp kích cỡ ước lượng (trước khi giao) của vế trái và vế phải lần lượt là bao nhiêu, và vế nào được đánh giá trước khi đưa vào bước giao?
   A. Vế trái: $186.100$; vế phải: $410.400$; đánh giá vế trái trước (làm `result` ban đầu) hoặc dùng kích cỡ nhỏ hơn để giao.
   B. Vế trái: $95.200$; vế phải: $250.100$; đánh giá vế trái trước.
   C. Vế trái: $186.100$; vế phải: $410.400$; bắt buộc phải đánh giá vế phải trước.
   D. Vế trái: $167.600$; vế phải: $410.400$; đánh giá vế trái trước.

---

### Dạng 4: Phân tích tính tối ưu & Phản ví dụ (tương tự Bài tập 4)

**Câu 35.** Xét một câu truy vấn hội nhiều từ. Phát biểu nào sau đây đúng nhất khi đánh giá chiến lược "xử lý các danh sách thẻ định vị theo thứ tự tăng dần của chiều dài danh sách"?
   A. Chiến lược này luôn cho số bước so sánh ít nhất có thể với mọi phân bố `docID`.
   B. Chiến lược này chỉ là một phương pháp phỏng đoán (heuristic) dựa trên cận trên kích thước giao, nên **không đảm bảo tối ưu tuyệt đối** trong mọi trường hợp.
   C. Chiến lược này chỉ sai khi có hơn 10 từ trong câu truy vấn.
   D. Chiến lược này không đúng nếu một từ có `df` là số lẻ.

**Câu 36.** Cho câu truy vấn hội `X AND Y AND Z` với độ dài $|X| = 50$, $|Y| = 80$, $|Z| = 90$. Giả sử $X = \{1, 2, \dots, 50\}$, $Y = \{1, 2, \dots, 80\}$, và $Z = \{81, 82, \dots, 170\}$. Nếu dùng thuật toán `INTERSECT(<...>)` có điều kiện dừng sớm `result != NIL`, nhận xét nào sau đây **đúng**?
   A. Thứ tự chuẩn `(X AND Y) AND Z` đọc ít danh sách từ đĩa hơn so với `(Y AND Z) AND X`.
   B. Thứ tự `(Y AND Z) AND X` thực hiện phép giao `Y AND Z` ra $\emptyset$ ngay ở bước đầu (tốn $80$ lần lặp `while`) và **dừng ngay không cần đọc danh sách `X` từ đĩa**; trong khi `(X AND Y) AND Z` tốn $50 + 50 = 100$ lần lặp và phải đọc cả $3$ danh sách.
   C. Thứ tự `(Y AND Z) AND X` tốn $80 + 90 + 50 = 220$ lần lặp, nhiều hơn hẳn `(X AND Y) AND Z`.
   D. Cả hai thứ tự đều đọc đúng $3$ danh sách từ đĩa và thực hiện số lần lặp `while` bằng nhau.

---

### Dạng 5: Chạy tay & Thiết kế thuật toán `INTERSECT`, `UNION`, `AND_NOT` (tương tự Bài tập 5 & 6)

**Dữ liệu cho Câu 37 – Câu 41:**
Cho hai danh sách thẻ định vị đã sắp xếp tăng dần theo `docID` ứng với hai từ `x` và `y`:
- `p1` (của `x`): `[2, 5, 9, 14, 20, 25]`
- `p2` (của `y`): `[1, 5, 8, 9, 15, 20, 30]`

**Câu 37.** Khi chạy thuật toán `INTERSECT(p1, p2)` trên hai danh sách trên, kết quả trả về và số lần kiểm tra điều kiện trong vòng lặp `while p1 != NIL and p2 != NIL` là bao nhiêu?
   A. Kết quả `[5, 9, 20]`; vòng `while` thực hiện đúng $9$ lần lặp.
   B. Kết quả `[5, 9, 20]`; vòng `while` thực hiện đúng $13$ lần lặp.
   C. Kết quả `[5, 9, 20]`; vòng `while` thực hiện đúng $6$ lần lặp.
   D. Kết quả `[5, 9, 15, 20]`; vòng `while` thực hiện đúng $10$ lần lặp.

**Câu 38.** Kết quả trả về của câu truy vấn `x OR y` (thuật toán `UNION(p1, p2)`) trên hai danh sách trên là gì?
   A. `[1, 2, 5, 5, 8, 9, 9, 14, 15, 20, 20, 25, 30]`
   B. `[1, 2, 5, 8, 9, 14, 15, 20, 25, 30]`
   C. `[1, 2, 5, 8, 9, 14, 15, 20, 25]`
   D. `[2, 5, 8, 9, 14, 15, 20, 25, 30]`

**Câu 39.** Kết quả trả về của câu truy vấn `x AND NOT y` trên hai danh sách trên là gì?
   A. `[1, 8, 15, 30]`
   B. `[2, 14, 25, 30]`
   C. `[2, 14, 25]`
   D. `[1, 2, 8, 14, 15, 25, 30]`

**Câu 40.** Kết quả trả về của câu truy vấn `y AND NOT x` trên hai danh sách trên là gì?
   A. `[1, 8, 15, 30]`
   B. `[1, 8, 15]`
   C. `[2, 14, 25]`
   D. `[1, 5, 8, 9, 15, 20, 30]`

**Câu 41.** Ở bước cuối cùng của quá trình chạy `AND_NOT(p1, p2)` cho `x AND NOT y` trên hai danh sách trên, khi `p1` đang trỏ tới `25` và `p2` đang trỏ tới `30`, điều gì xảy ra tiếp theo?
   A. Vì `25 < 30`, thêm `25` vào `answer`, `p1` chuyển thành `NIL`, vòng lặp `while` kết thúc và thuật toán trả về `answer` (bỏ qua `30` ở `p2`).
   B. Vì `25 < 30`, bỏ qua `25`, dịch `p1` thành `NIL`, rồi thêm `30` vào `answer`.
   C. Vì `25 < 30`, dịch `p2` thành `NIL`, rồi thêm `25` ở phần xử lý sau vòng `while`.
   D. Thêm cả `25` và `30` vào `answer` rồi kết thúc.

---

**Câu 42 – Câu 45 (Thiết kế thuật toán cho `x OR y` và `x AND NOT y`):**

**Câu 42.** Khi viết thuật toán `UNION(p1, p2)` để xử lý `x OR y` dựa theo thuật toán hai con trỏ, khi `docID(p1) = docID(p2)`, ta cần làm gì?
   A. Thêm `docID(p1)` vào `answer` một lần, rồi tăng đồng thời `p1 <- next(p1)` và `p2 <- next(p2)`.
   B. Thêm cả `docID(p1)` và `docID(p2)` vào `answer` rồi tăng cả hai con trỏ.
   C. Chỉ tăng `p1 <- next(p1)` mà không thêm vào `answer`.
   D. Chỉ thêm `docID(p1)` khi `p1` có kích thước nhỏ hơn `p2`.

**Câu 43.** Nếu quên mất hai vòng lặp xử lý phần dư (`while p1 != NIL ...` và `while p2 != NIL ...`) sau vòng `while` chính trong thuật toán `UNION(p1, p2)`, lỗi nào sẽ xảy ra?
   A. Kết quả sẽ bị trùng lặp các phần tử chung giữa `x` và `y`.
   B. Kết quả bị thiếu các tài liệu có `docID` lớn hơn phần tử cuối cùng của danh sách kết thúc trước.
   C. Thuật toán bị lặp vô hạn.
   D. Thuật toán trả về giao của `x` và `y` thay vì hợp.

**Câu 44.** Trong thuật toán `AND_NOT(p1, p2)` xử lý `x AND NOT y` (với `p1` của `x`, `p2` của `y`), giả sử tại một bước ta gặp `docID(p1) > docID(p2)`. Ta phải xử lý như thế nào?
   A. Thêm `docID(p2)` vào `answer` và dịch `p2 <- next(p2)`.
   B. Thêm `docID(p1)` vào `answer` và dịch `p1 <- next(p1)`.
   C. Không thêm gì vào `answer`, chỉ dịch `p2 <- next(p2)`.
   D. Không thêm gì vào `answer`, dịch đồng thời cả `p1` và `p2`.

**Câu 45.** Độ phức tạp thời gian của thuật toán `UNION(p1, p2)` và `AND_NOT(p1, p2)` (với hai danh sách thẻ định vị có độ dài $n_1, n_2$) là bao nhiêu?
   A. Đều là $O(n_1 \cdot n_2)$.
   B. `UNION` là $O(n_1 + n_2)$, còn `AND_NOT` là $O(N)$ với $N$ là tổng số tài liệu toàn tập dữ liệu.
   C. Đều là $O(n_1 + n_2)$.
   D. `UNION` là $O(\max(n_1, n_2))$, còn `AND_NOT` là $O(\min(n_1, n_2))$.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | B | **19** | C | **28** | C | **37** | A |
| **2** | C | **11** | B | **20** | B | **29** | A | **38** | B |
| **3** | B | **12** | C | **21** | B | **30** | C | **39** | C |
| **4** | C | **13** | B | **22** | A | **31** | B | **40** | A |
| **5** | C | **14** | B | **23** | B | **32** | C | **41** | A |
| **6** | B | **15** | C | **24** | C | **33** | A | **42** | A |
| **7** | B | **16** | B | **25** | A | **34** | A | **43** | B |
| **8** | A | **17** | C | **26** | B | **35** | B | **44** | C |
| **9** | B | **18** | C | **27** | A | **36** | B | **45** | C |

### Giải thích từng câu

- **Câu 1 (B):** Tác vụ truy hồi thông tin tìm tập con $D_1 \subset D$ gồm các tài liệu phù hợp với nhu cầu thông tin diễn tả qua câu truy vấn $q$, thường được phân hạng theo độ phù hợp giảm dần (Slide 2).
- **Câu 2 (C):** Hệ THTT làm việc với dữ liệu phi cấu trúc (chủ yếu là văn bản trong môn học này) và có thể hỗ trợ tìm kiếm bán cấu trúc (Slide 6–7).
- **Câu 3 (B):** Tài liệu có phần tiêu đề, phần thân... nên tìm theo các vùng văn bản như vậy gọi là tìm kiếm bán cấu trúc (Slide 7).
- **Câu 4 (C):** Tìm kiếm web cỡ lớn trên hàng tỉ trang có các bài toán đặc thù: thu thập trang bằng nhện (crawler), hiệu quả quy mô lớn, khai thác liên kết và chống thủ thuật bẩy thứ hạng web (Slide 8).
- **Câu 5 (C):** Tìm kiếm cá nhân (cỡ nhỏ) xử lý nhiều định dạng file cá nhân và phải gọn nhẹ về khởi động, xử lý, không gian đĩa (Slide 9).
- **Câu 6 (B):** Quét tuần tự không đáp ứng được tập lớn hàng tỉ–ngàn tỉ từ và không hỗ trợ tốt so khớp linh hoạt (`NEAR`) hay phân hạng (Slide 11–12).
- **Câu 7 (B):** Mỗi hàng của ma trận từ–tài liệu là một véctơ nhị phân ứng với một từ, cho biết từ đó xuất hiện ở những tài liệu nào (Slide 13).
- **Câu 8 (A):** `NOT protocol = 001011`. Khi đó `network AND NOT protocol = 101101 AND 001011 = 001001`. Lấy `OR` với `security = 011001` thu được `001001 OR 011001 = 011001`.
- **Câu 9 (B):** Ma trận từ–tài liệu có kích thước khổng lồ nhưng cực thưa (hầu hết ô là $0$), nên không lưu trực tiếp trong bộ nhớ (Slide 16–17).
- **Câu 10 (B):** Chỉ mục ngược chỉ lưu vị trí các số $1$ trong ma trận thưa: mỗi từ trỏ tới danh sách các tài liệu chứa từ đó (Slide 17–18).
- **Câu 11 (B):** Từ vựng nhỏ gọn lưu trong bộ nhớ (RAM); danh sách thẻ định vị lớn lưu trên đĩa, mỗi thẻ định vị chứa `docID` (Slide 18).
- **Câu 12 (C):** 4 bước: Thu thập tập tài liệu $\rightarrow$ Tách từ $\rightarrow$ Chuẩn hóa từ $\rightarrow$ Xây dựng chỉ mục ngược gồm từ vựng và danh sách thẻ định vị (Slide 19).
- **Câu 13 (B):** Khi một từ xuất hiện nhiều lần trong cùng một tài liệu (như `caesar` trong doc 2 ở Slide 20), các cặp trùng `(term, docID)` được gộp lại thành một `docID` duy nhất trong danh sách thẻ định vị và `doc. freq.` đếm số tài liệu riêng biệt chứa từ đó.
- **Câu 14 (B):** `INTERSECT(p1, p2)` yêu cầu hai danh sách thẻ định vị phải được sắp xếp theo thứ tự `docID` tăng dần (Slide 21–22).
- **Câu 15 (C):** Mỗi vòng lặp tiến ít nhất một con trỏ nên độ phức tạp là $O(n_1 + n_2)$ (Slide 22).
- **Câu 16 (B):** Khi `docID(p1) = docID(p2)`, thêm `docID(p1)` vào `answer` và tăng đồng thời `p1` và `p2` (Slide 22).
- **Câu 17 (C):** Sắp xếp các từ theo `df` tăng dần để giao hai danh sách ngắn nhất trước, giữ kết quả trung gian nhỏ nhất (Slide 23–24).
- **Câu 18 (C):** Theo Slide 26, `result` nằm trong bộ nhớ, `postings(first(terms))` đọc từ đĩa vào bộ nhớ, và vòng lặp dừng ngay khi `terms = NIL` hoặc `result = NIL`.
- **Câu 19 (C):** Ước lượng kích cỡ mỗi cụm `OR` bằng tổng `df` của các từ trong cụm `OR`, rồi thực hiện phép `AND` theo thứ tự tăng dần của kích cỡ ước lượng (Slide 25).
- **Câu 20 (B):** Slide 27 liệt kê các yêu cầu vượt khỏi mô hình Boole: lỗi chính tả, cụm từ, lân cận (`NEAR`), trọng số theo tần số từ (`tf`) và phân hạng kết quả.
- **Câu 21 (B):** `models` xuất hiện trong `doc1`, `doc2` (2 lần), `doc4`. Vì thẻ định vị chỉ lưu các `docID` phân biệt nên danh sách là `[1, 2, 4]` và `df = 3`.
- **Câu 22 (A):** Tập 12 từ riêng biệt: `and` [2], `computing` [3], `deep` [1,3,4], `fast` [1,2,4], `gpu` [2,3], `helps` [3], `learning` [1,3], `models` [1,2,4], `neural` [4], `scale` [2,4], `train` [1], `use` [2]. Các từ có `df = 3` là `deep`, `fast`, `models`.
- **Câu 23 (B):** `deep` = `{1, 3, 4}`, `models` = `{1, 2, 4}`, `gpu` = `{2, 3}` $\Rightarrow$ `NOT gpu` = `{1, 4}`. Giao lại được `{doc1, doc4}`.
- **Câu 24 (C):** `fast` = `{1, 2, 4}`, `computing` = `{3}` $\Rightarrow$ `fast OR computing` = `{1, 2, 3, 4}`. `scale` = `{2, 4}` $\Rightarrow$ `NOT scale` = `{1, 3}`. Kết quả `{doc1, doc3}`.
- **Câu 25 (A):** `pages` xuất hiện ở `doc1, doc2, doc3, doc5` $\Rightarrow$ `11101`; `engine` xuất hiện ở `doc1, doc2, doc5` $\Rightarrow$ `11001`.
- **Câu 26 (B):** `search` = `{1, 2, 4, 5}`, `engine` = `{1, 2, 5}`, `ranks` = `{2, 4}` $\Rightarrow$ `NOT ranks` = `{1, 3, 5}`. Giao cả ba thu được `{doc1, doc5}`.
- **Câu 27 (A):** `ranks` = `{2, 4}`, `spam` = `{4}` $\Rightarrow$ `ranks OR spam` = `{2, 4}`. Giao với `search` = `{1, 2, 4, 5}` thu được `{doc2, doc4}`.
- **Câu 28 (C):** `ranks OR crawler` = `{2, 4} OR {3}` = `{2, 3, 4}` $\Rightarrow$ `NOT (ranks OR crawler)` = `{1, 5}`. Giao với `pages` = `{1, 2, 3, 5}` cho `{doc1, doc5}`.
- **Câu 29 (A):** Ma trận có $400\text{K} \times 2\text{M} = 800$ tỉ ô. Mỗi tài liệu tối đa $500$ từ khác nhau nên mỗi cột có tối đa $500$ số $1$ $\Rightarrow$ tối đa $2\text{M} \times 500 = 1$ tỉ số $1$.
- **Câu 30 (C):** Tỉ lệ ô bằng $1$ tối đa là $1 / 800 = 0{,}00125 = 0{,}125\%$, nên tỉ lệ ô bằng $0$ ít nhất là $100\% - 0{,}125\% = 99{,}875\%$.
- **Câu 31 (B):** Sắp xếp tăng dần theo `df`: `alpha` ($18.500$) $\rightarrow$ `epsilon` ($72.400$) $\rightarrow$ `delta` ($160.300$) $\rightarrow$ `beta` ($420.000$).
- **Câu 32 (C):** Kích cỡ ước lượng:
  - `gamma OR delta`: $95.200 + 160.300 = 255.500$
  - `epsilon OR zeta`: $72.400 + 250.100 = 322.500$
  - `alpha OR beta`: $18.500 + 420.000 = 438.500$
  Sắp xếp tăng dần: `((gamma OR delta) AND (epsilon OR zeta)) AND (alpha OR beta)`.
- **Câu 33 (A):** Cụm `(alpha OR beta)` phải ước lượng bằng tổng $18.500 + 420.000 = 438.500$, là cụm lớn nhất trong ba cụm.
- **Câu 34 (A):** Vế trái có tổng `df`: $18.500 + 95.200 + 72.400 = 186.100$. Vế phải có tổng `df`: $160.300 + 250.100 = 410.400$. Vế trái nhỏ hơn nên được đánh giá trước.
- **Câu 35 (B):** Thứ tự tăng dần `df` chỉ là heuristic vì chưa biết kích thước giao thực tế giữa từng cặp trước khi duyệt; vẫn có những phân bố dữ liệu mà thứ tự khác tốn ít công hơn.
- **Câu 36 (B):** Với `(X AND Y) AND Z`: `X AND Y` mất $50$ bước ra $[1..50]$, sau đó giao $[1..50]$ với $Z = [81..170]$ mất thêm $50$ bước (tổng $100$ bước và đọc đủ $3$ danh sách từ đĩa). Với `(Y AND Z) AND X`: `Y AND Z` duyệt hết `Y` ($80$ bước vì mọi phần tử của `Y` đều $< 81$) và trả về $\emptyset$; điều kiện `result != NIL` khiến thuật toán dừng ngay mà không phải đọc `X` từ đĩa.
- **Câu 37 (A):** Theo dõi từng lần lặp `while`:
  1. $(2, 1) \rightarrow$ tăng $p_2$
  2. $(2, 5) \rightarrow$ tăng $p_1$
  3. $(5, 5) \rightarrow$ thêm $5$, tăng $p_1, p_2$
  4. $(9, 8) \rightarrow$ tăng $p_2$
  5. $(9, 9) \rightarrow$ thêm $9$, tăng $p_1, p_2$
  6. $(14, 15) \rightarrow$ tăng $p_1$
  7. $(20, 15) \rightarrow$ tăng $p_2$
  8. $(20, 20) \rightarrow$ thêm $20$, tăng $p_1, p_2$
  9. $(25, 30) \rightarrow$ tăng $p_1$ thành `NIL`, vòng lặp dừng.
  Tổng cộng: $9$ lần lặp, kết quả `[5, 9, 20]`.
- **Câu 38 (B):** Hợp hai tập loại bỏ phần tử trùng thu được `[1, 2, 5, 8, 9, 14, 15, 20, 25, 30]`.
- **Câu 39 (C):** Các phần tử thuộc `x` mà không thuộc `y`: loại bỏ `5, 9, 20`, còn lại `[2, 14, 25]`.
- **Câu 40 (A):** Các phần tử thuộc `y` mà không thuộc `x`: loại bỏ `5, 9, 20`, còn lại `[1, 8, 15, 30]`.
- **Câu 41 (A):** Khi đang ở $(25, 30)$, vì $25 < 30$ (chắc chắn $25$ không có trong `p2` đã sắp xếp tăng dần), thêm $25$ vào `answer` và dịch $p_1$ sang `NIL`. Lúc này vòng `while` kết thúc; vì $p_1$ đã là `NIL` nên phần còn lại của $p_2$ (`30`) bị bỏ qua.
- **Câu 42 (A):** Để danh sách hợp không bị trùng `docID`, khi `docID(p1) = docID(p2)` chỉ thêm vào `answer` một lần và tăng cả hai con trỏ.
- **Câu 43 (B):** Khi một danh sách chạm `NIL`, mọi phần tử còn lại của danh sách kia đều lớn hơn và không trùng với phần tử nào trước đó, nếu không nối nốt vào `answer` sẽ bị sót các `docID` ở cuối.
- **Câu 44 (C):** Khi `docID(p1) > docID(p2)`, `docID(p2)` thuộc `y` (phần cần loại) và nhỏ hơn giá trị hiện tại ở `p1`, nên ta chỉ dịch `p2 <- next(p2)` mà không thêm gì vào `answer`.
- **Câu 45 (C):** Cả `UNION(p1, p2)` và `AND_NOT(p1, p2)` đều dùng 2 con trỏ duyệt một lượt qua hai danh sách đã sắp xếp (kèm duyệt nốt phần dư tuyến tính), nên đều có độ phức tạp $O(n_1 + n_2)$.
