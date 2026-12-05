# Câu hỏi trắc nghiệm ôn tập: Từ vựng và các danh sách thẻ định vị

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/02-Tu vung va cac danh sach the dinh vi.pdf`
- **Tổng số câu:** 45 câu (22 câu lý thuyết & thuật toán; 23 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Trong quy trình xây dựng từ vựng cho chỉ mục ngược, 4 thao tác xử lý chính được nêu trong bài giảng gồm những thao tác nào?
   A. Tách từ, mã hóa nhị phân, nén danh sách và sắp xếp bảng chữ cái.
   B. Tách từ (tokenization), xóa bỏ các từ dừng (stop word), chuẩn hóa từ (normalization) và tách gốc từ (stemming).
   C. Xây dựng ma trận từ–tài liệu, tính tần số từ, lọc nhiễu và phân cụm văn bản.
   D. Tách câu, phân loại từ loại, dịch máy và sinh tóm tắt văn bản.

**Câu 2.** Vì sao trong giai đoạn tách từ (tokenization), khái niệm **thẻ (token)** được dùng chính xác hơn khái niệm "từ" thông thường?
   A. Vì mỗi thẻ luôn đại diện cho một câu hoàn chỉnh trong tài liệu.
   B. Vì khi tách chuỗi ký tự theo dấu trắng và dấu câu, không phải dãy ký tự tách ra nào cũng là một từ (ví dụ: số điện thoại, địa chỉ email, địa chỉ IP, URL).
   C. Vì chỉ các từ tiếng Anh mới được coi là thẻ, còn tiếng Việt thì không.
   D. Vì mỗi thẻ bắt buộc phải có độ dài đúng 6 ký tự.

**Câu 3.** Hạn chế nào xảy ra nếu chỉ tách từ đơn giản dựa vào các dấu trắng (cách, tab, xuống dòng) và dấu câu?
   A. Không tách được các số nguyên đứng riêng lẻ.
   B. Không tách giữ nguyên được các cụm từ cố định có chứa dấu trắng hoặc dấu câu (như `"New York"`), cũng như các thẻ đặc biệt như email hoặc URL.
   C. Làm mất hoàn toàn thứ tự xuất hiện của các tài liệu trong tập dữ liệu.
   D. Không thể chuyển các chữ cái hoa thành chữ cái thường.

**Câu 4.** Lợi ích chính của việc **xóa bỏ các từ dừng** (stop word — các từ cực kỳ phổ biến như *a, an, the, of, in, is...*) khi xây dựng chỉ mục ngược là gì?
   A. Giúp thuật toán tìm được nhiều tài liệu hơn cho mọi câu truy vấn cụm từ.
   B. Giúp giảm đáng kể số lượng thẻ định vị phải lưu trữ trong chỉ mục ngược vì các từ này mang rất ít thông tin phân biệt.
   C. Giúp tăng độ chính xác cho câu truy vấn có chứa giới từ liên kết.
   D. Bắt buộc phải thực hiện thì thuật toán `INTERSECT` mới chạy đúng.

**Câu 5.** Trong tình huống nào việc **giữ lại** các từ dừng (không xóa bỏ) lại tỏ ra hữu ích hơn?
   A. Khi xử lý các câu truy vấn chỉ gồm một danh từ riêng duy nhất.
   B. Khi muốn tiết kiệm tối đa dung lượng bộ nhớ và ổ đĩa cho danh sách thẻ định vị.
   C. Khi người dùng thực hiện truy vấn cụm từ chính xác có chứa từ dừng, ví dụ `"President of the United States"` sẽ chính xác hơn `President AND "United States"`.
   D. Khi cần rút gọn mọi từ đồng nghĩa về cùng một từ đại diện.

**Câu 6.** Thao tác **chuẩn hóa từ (normalization)** trong xây dựng từ vựng thực hiện công việc gì?
   A. Sắp xếp các `docID` trong danh sách thẻ định vị theo thứ tự giảm dần.
   B. Ánh xạ các dạng từ khác nhau nhưng cùng nghĩa sang một dạng chuẩn duy nhất (ví dụ: bỏ dấu gạch ngang, gộp từ đồng nghĩa, chuyển về chữ thường).
   C. Cắt bỏ hoàn toàn mọi hậu tố ngữ pháp của từ để giữ lại phần gốc ngắn nhất.
   D. Thay thế mọi từ trong tài liệu bằng mã số nguyên duy nhất.

**Câu 7.** Nhược điểm hoặc vấn đề tiềm ẩn nào có thể phát sinh khi áp dụng **chuẩn hóa từ** (cụ thể là chuyển toàn bộ về chữ thường)?
   A. Làm tăng gấp đôi kích thước của từng danh sách thẻ định vị.
   B. Làm mất sự phân biệt về nghĩa giữa hai từ khác nhau chỉ khác ở chữ hoa/thường, ví dụ `"Windows"` (hệ điều hành) và `"windows"` (cửa sổ).
   C. Khiến thuật toán lấy giao không thể dùng con trỏ nhảy được nữa.
   D. Làm không thể xây dựng được chỉ mục hai từ.

**Câu 8.** Phát biểu nào sau đây mô tả đúng về **thuật toán Porter** dùng để tách gốc từ (stemming) trong tiếng Anh?
   A. Gồm $3$ pha độc lập, chạy song song để xóa toàn bộ tiền tố của từ.
   B. Gồm $5$ pha rút gọn từ được áp dụng tuần tự; ở pha đầu tiên, xác định hậu tố dài nhất khớp luật rồi áp dụng luật biến đổi tương ứng.
   C. Chỉ áp dụng được cho danh từ số nhiều tận cùng bằng `-s` hoặc `-es`.
   D. Sử dụng từ điển đồng nghĩa để ánh xạ các từ khác mặt chữ về cùng một mục từ.

**Câu 9.** Giả sử cả tập tài liệu đã được áp dụng **tách gốc từ (stemming)** khi xây dựng chỉ mục ngược. Khi người dùng nhập vào một câu truy vấn mới, hệ thống xử lý như thế nào?
   A. Không cần tách gốc từ cho câu truy vấn vì người dùng luôn nhập đúng dạng gốc.
   B. Bắt buộc cũng phải áp dụng cùng phép tách gốc từ cho các từ trong câu truy vấn trước khi tra cứu trong từ vựng.
   C. Chỉ tách gốc từ cho câu truy vấn nếu câu truy vấn có ít nhất 3 từ.
   D. Tách gốc từ cho câu truy vấn bằng thuật toán khác với thuật toán đã dùng lúc lập chỉ mục.

**Câu 10.** Kích thước từ vựng của chỉ mục ngược thay đổi như thế nào khi áp dụng phép tách gốc từ (stemming)?
   A. Tăng lên vì mỗi từ sinh thêm nhiều gốc từ mới.
   B. Giảm xuống vì nhiều biến thể hình thái của cùng một từ được gom về chung một gốc từ.
   C. Không thay đổi vì số lượng tài liệu trong tập dữ liệu giữ nguyên.
   D. Luôn tăng gấp đôi nếu tập tài liệu dùng tiếng Anh.

**Câu 11.** Khi áp dụng tách gốc từ (như thuật toán Porter), hiện tượng nào dưới đây là một nhược điểm cần lưu ý?
   A. Không thể gom hai dạng số ít và số nhiều của một danh từ thông thường về cùng gốc.
   B. Có thể tách gốc quá mức (over-stemming), hợp nhất nhầm các từ khác hẳn nhau về nghĩa (ví dụ `university` và `universe`) về cùng một gốc.
   C. Làm kích thước danh sách thẻ định vị của các từ dừng tăng lên đột biến.
   D. Khiến chỉ mục vị trí không thể lưu được vị trí của từ trong tài liệu.

**Câu 12.** Xét thuật toán lấy giao hai danh sách thẻ định vị có sử dụng **con trỏ nhảy** `INTERSECTWITHSKIPS(p1, p2)`. Giả sử tại một bước ta có `docID(p1) < docID(p2)`. Khi nào thuật toán quyết định nhảy theo con trỏ nhảy `skip(p1)`?
   A. Bất cứ khi nào `hasSkip(p1)` đúng, không cần kiểm tra giá trị tại `skip(p1)`.
   B. Khi `hasSkip(p1)` đúng và `docID(skip(p1)) > docID(p2)`.
   C. Khi `hasSkip(p1)` đúng và `docID(skip(p1)) <= docID(p2)`.
   D. Khi `hasSkip(p1)` sai và `docID(next(p1)) <= docID(p2)`.

**Câu 13.** Trong mã giả thuật toán `INTERSECTWITHSKIPS(p1, p2)`:
```text
if hasSkip(p1) and (docID(skip(p1)) <= docID(p2))
  then while hasSkip(p1) and (docID(skip(p1)) <= docID(p2))
         do p1 <- skip(p1)
```
Ý nghĩa của vòng lặp `while` lồng bên trong là gì?
   A. Cho phép con trỏ `p1` nhảy liên tiếp nhiều bước nhảy nếu các đích nhảy tiếp theo vẫn nhỏ hơn hoặc bằng `docID(p2)`.
   B. Quay ngược con trỏ `p1` về đầu danh sách nếu nhảy quá đích.
   C. Nhảy đồng thời cả hai con trỏ `p1` và `p2` ở mỗi lần lặp.
   D. Dừng thuật toán ngay lập tức khi thực hiện xong 1 lần nhảy.

**Câu 14.** Phát biểu nào sau đây **đúng** về việc xây dựng và bảo trì con trỏ nhảy?
   A. Con trỏ nhảy được tạo sẵn cho mọi danh sách thẻ định vị trung gian sinh ra trong lúc chạy câu truy vấn.
   B. Con trỏ nhảy được tạo ra ở thời điểm xây dựng chỉ mục ngược; các danh sách trung gian không có con trỏ nhảy và việc dùng con trỏ nhảy không hiệu quả nếu phải cập nhật danh sách thường xuyên.
   C. Con trỏ nhảy giúp tăng tốc độ cập nhật (thêm/xóa `docID`) vào danh sách thẻ định vị.
   D. Con trỏ nhảy chỉ được đặt ở phần tử đầu tiên và phần tử cuối cùng của danh sách.

**Câu 15.** Khi thiết kế mật độ con trỏ nhảy cho danh sách thẻ định vị có chiều dài $P$, phát biểu nào sau đây mô tả đúng sự đánh đổi và kinh nghiệm thực tế?
   A. Đặt càng mau thì càng ít phải kiểm tra con trỏ nhảy và ít tốn không gian lưu trữ hơn.
   B. Đặt càng thưa thì càng có nhiều cơ hội nhảy xa hơn và tăng tốc tối đa.
   C. Đặt mau hơn thì phải kiểm tra con trỏ nhảy thường xuyên hơn và tốn không gian lưu trữ hơn; đặt thưa hơn thì ít cơ hội nhảy hơn; kinh nghiệm thực tế đặt $\sqrt{P}$ con trỏ nhảy cách đều nhau.
   D. Kinh nghiệm thực tế là đặt đúng $P/2$ con trỏ nhảy ở nửa đầu danh sách.

**Câu 16.** Vì sao **con trỏ nhảy không hữu ích** khi xử lý câu truy vấn tuyển dạng `x OR y`?
   A. Vì phép `OR` yêu cầu danh sách kết quả phải sắp xếp giảm dần theo `docID`.
   B. Vì phép `OR` phải thu thập toàn bộ phần tử có mặt ở danh sách của `x` hoặc của `y`, nên không thể nhảy bỏ qua bất kỳ phần tử nào.
   C. Vì hai danh sách trong phép `OR` không bao giờ có phần tử chung.
   D. Vì khi chạy phép `OR`, các danh sách thẻ định vị không nằm trên đĩa.

**Câu 17.** Ý tưởng cơ bản của **chỉ mục hai từ (biword index)** nhằm hỗ trợ câu truy vấn cụm từ là gì?
   A. Chỉ lưu hai tài liệu đầu tiên chứa mỗi từ trong từ vựng.
   B. Tách mọi cặp hai từ liên tiếp trong tài liệu và xem mỗi cặp hai từ đó như một mục từ trong từ vựng của chỉ mục ngược.
   C. Lưu khoảng cách byte giữa hai từ bất kỳ trong toàn bộ tài liệu.
   D. Loại bỏ toàn bộ các từ đơn có độ dài lớn hơn 2 ký tự.

**Câu 18.** Khi dùng **chỉ mục hai từ (biword index)** để xử lý câu truy vấn cụm từ gồm $4$ từ như `"w1 w2 w3 w4"` bằng cách tách thành `"w1 w2" AND "w2 w3" AND "w3 w4"`, vấn đề nào có thể xảy ra?
   A. Có thể bỏ sót tài liệu thực sự chứa cụm `"w1 w2 w3 w4"` (âm tính giả).
   B. Không đảm bảo chỉ trả về các tài liệu chứa đúng cụm 4 từ liên tiếp ban đầu; có thể trả về nhầm tài liệu chứa 3 cụm hai từ đó ở các vị trí rời nhau (dương tính giả).
   C. Thuật toán không thể chạy với phép `AND` trên danh sách thẻ định vị của các cặp hai từ.
   D. Kết quả luôn rỗng nếu tài liệu có nhiều hơn 1 câu.

**Câu 19.** So với chỉ mục hai từ (biword index), ưu điểm vượt trội của **chỉ mục vị trí (positional index)** là gì?
   A. Không cần lưu `docID` trong danh sách thẻ định vị.
   B. Có kích thước nhỏ hơn nhiều so với chỉ mục ngược thông thường không lưu vị trí.
   C. Hỗ trợ chính xác câu truy vấn cụm từ độ dài bất kỳ (không bị dương tính giả) và hỗ trợ được **câu truy vấn lân cận** (như `w1 /k w2`).
   D. Không cần phải tách từ và chuẩn hóa từ trước khi lập chỉ mục.

**Câu 20.** Trong một **chỉ mục vị trí**, mỗi thẻ định vị ứng với một từ trong một tài liệu lưu trữ những thông tin nào?
   A. Chỉ lưu `docID` và số lượng con trỏ nhảy của tài liệu đó.
   B. Lưu `docID` (kèm tần số xuất hiện của từ trong tài liệu) và danh sách các vị trí `<position1, position2, ...>` nơi từ đó xuất hiện trong tài liệu.
   C. Lưu `docID` và cặp từ đứng ngay sau từ đó.
   D. Lưu danh sách các câu truy vấn đã từng tìm thấy từ đó.

**Câu 21.** Khi xử lý câu truy vấn cụm từ 2 từ `"A B"` bằng chỉ mục vị trí, sau khi tìm được tài liệu chung chứa cả `A` và `B`, điều kiện về vị trí để xác nhận cụm `"A B"` xuất hiện trong tài liệu đó là gì?
   A. Tồn tại vị trí $p_A$ của `A` và $p_B$ của `B` sao cho $p_A = p_B$.
   B. Tồn tại vị trí $p_A$ của `A` và $p_B$ của `B` sao cho $p_B - p_A = 1$ (tức `A` đứng ngay trước `B`).
   C. Tồn tại vị trí $p_A$ của `A` và $p_B$ của `B` sao cho $|p_A - p_B| \le 2$.
   D. Tổng các vị trí của `A` phải nhỏ hơn tổng các vị trí của `B`.

**Câu 22.** Có thể kết hợp chỉ mục cụm từ (hoặc chỉ mục hai từ) với chỉ mục vị trí trong cùng một hệ tìm kiếm hay không?
   A. Không, vì hai cấu trúc này xung đột hoàn toàn về định dạng `docID`.
   B. Có; có thể dùng chỉ mục cụm từ cho các cụm từ phổ biến hay được truy vấn để tăng tốc, và dùng chỉ mục vị trí cho các cụm từ còn lại hoặc truy vấn lân cận.
   C. Chỉ kết hợp được nếu tập tài liệu chỉ có tiếng Việt.
   D. Có, nhưng chỉ thực hiện được khi tắt hoàn toàn chức năng tách từ.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Xây dựng từ vựng, tách gốc từ Porter & Chỉ mục hai từ

**Câu 23.** Áp dụng các luật ở **pha đầu tiên** của thuật toán Porter (`SSES -> SS`, `IES -> I`, `SS -> SS`, `S -> rỗng`, chọn hậu tố dài nhất khớp trước) lên 4 từ sau: `dresses`, `cities`, `glass`, `books`. Kết quả lần lượt thu được là gì?
   A. `dress`, `citi`, `glass`, `book`
   B. `dresse`, `citie`, `glas`, `book`
   C. `dress`, `city`, `glas`, `book`
   D. `dress`, `cities`, `glass`, `books`

**Câu 24.** Trong các cặp từ tiếng Anh dưới đây (giả sử cùng được thuật toán tách gốc quy về một gốc chung), cặp từ nào **không nên** hợp nhất khi tìm kiếm vì mang ý nghĩa hoàn toàn khác nhau?
   A. `organize / organizes`
   B. `volume / volumes`
   C. `policy / police`
   D. `compute / computing`

**Câu 25.** Xét một tài liệu nhỏ có nội dung: `"The fast car is faster than the automobile."` Sau khi tách từ, chuyển chữ thường, xóa bỏ các từ dừng `{the, is, than}` và chuẩn hóa đồng nghĩa `automobile -> car`, danh sách các từ còn lại (theo đúng thứ tự xuất hiện) là gì?
   A. `fast, car, faster, automobile`
   B. `fast, car, faster, car`
   C. `the, fast, car, is, faster, than, car`
   D. `fast, car, fast, car`

**Câu 26.** Cho câu văn đã tách từ và chuẩn hóa: `"open source search engine indexing"`. Nếu xây dựng **chỉ mục hai từ (biword index)** cho câu này, tập các mục từ hai từ sinh ra là gì?
   A. `open source`, `search engine`
   B. `open source`, `source search`, `search engine`, `engine indexing`
   C. `open`, `source`, `search`, `engine`, `indexing`
   D. `open search`, `source engine`, `search indexing`

**Câu 27.** Với câu truy vấn cụm 4 từ `"open source search engine"`, nếu hệ thống sử dụng chỉ mục hai từ (biword index), câu truy vấn này sẽ được viết lại thành biểu thức Boole nào sau đây?
   A. `"open source" AND "search engine"`
   B. `"open source" AND "source search" AND "search engine"`
   C. `"open source" OR "source search" OR "search engine"`
   D. `"open search" AND "source engine"`

**Câu 28.** Với biểu thức viết lại ở Câu 27 trên chỉ mục hai từ, tài liệu nào dưới đây sẽ bị trả về **nhầm (dương tính giả)** dù không hề chứa nguyên vẹn cụm từ `"open source search engine"`?
   A. `"Many teams build an open source search engine for docs."`
   B. `"We use an open source tool, test a source search module, and run a search engine."`
   C. `"An open source database powers our search portal."`
   D. `"The search engine is closed source and not open."`

---

### Dạng 2: Con trỏ nhảy — Tính bước nhảy, chạy tay thuật toán & Đếm so sánh

**Dữ liệu cho Câu 29 – Câu 32:**
Cho hai danh sách thẻ định vị đã sắp xếp tăng dần theo `docID`:
- `p1` có $P = 16$ phần tử: `{2, 5, 8, 11, 14, 17, 21, 25, 30, 36, 42, 50, 58, 65, 72, 80}`
  - Với bước nhảy $\sqrt{P} = \sqrt{16} = 4$, các con trỏ nhảy trên `p1` được đặt tại các nút: `2 -> 14`, `14 -> 30`, `30 -> 58` (phần tử thứ $1, 5, 9, 13$ theo thứ tự 1-based).
- `p2` chỉ có $1$ phần tử: `{50}`.

**Câu 29.** Khi lấy giao `p1` và `p2` bằng thuật toán `INTERSECT(p1, p2)` chuẩn (**không** dùng con trỏ nhảy), có bao nhiêu cặp phần tử (mỗi cặp gồm 1 phần tử của `p1` và 1 phần tử của `p2`) phải so sánh với nhau cho đến khi thuật toán kết thúc?
   A. $11$ cặp
   B. $12$ cặp
   C. $16$ cặp
   D. $5$ cặp

**Câu 30.** Khi chạy thuật toán `INTERSECTWITHSKIPS(p1, p2)` (**có** dùng con trỏ nhảy) trên hai danh sách trên, tổng số lần nhảy theo con trỏ nhảy và danh sách các phần tử bị nhảy qua là gì?
   A. $3$ lần nhảy (`2 -> 14 -> 30 -> 58`); nhảy qua `5, 8, 11, 17, 21, 25, 36, 42, 50`.
   B. $2$ lần nhảy (`2 -> 14` và `14 -> 30`); nhảy qua $6$ phần tử là `5, 8, 11, 17, 21, 25`.
   C. $1$ lần nhảy (`2 -> 14`); nhảy qua $3$ phần tử là `5, 8, 11`.
   D. $2$ lần nhảy (`14 -> 30` và `30 -> 58`); nhảy qua `17, 21, 25, 36, 42, 50`.

**Câu 31.** Ở bước đang xét `p1` trỏ tới `30` và `p2` trỏ tới `50` trong quá trình chạy `INTERSECTWITHSKIPS(p1, p2)` ở Câu 30, vì sao con trỏ `p1` **không** nhảy từ `30` tới `58`?
   A. Vì nút `30` không có con trỏ nhảy.
   B. Vì `docID(skip(30)) = 58 > 50 = docID(p2)` (vi phạm điều kiện `<= docID(p2)`), nên phải đi tuần tự `p1 <- next(p1)` sang `36`.
   C. Vì `58` không có trong danh sách `p2`.
   D. Vì thuật toán chỉ cho phép nhảy tối đa 1 lần trong suốt quá trình chạy.

**Câu 32.** Với `p1` và `p2` như trên, giả sử ta lấy giá trị `50` bằng thuật toán `INTERSECTWITHSKIPS(p1, p2)` theo đúng mã giả trên slide. Vòng lặp `while p1 != NIL and p2 != NIL` ở ngoài cùng thực hiện tổng cộng bao nhiêu lần lặp?
   A. $4$ lần lặp
   B. $5$ lần lặp
   C. $7$ lần lặp
   D. $12$ lần lặp

---

**Dữ liệu cho Câu 33 – Câu 36:**
Cho một danh sách thẻ định vị `p1` (có con trỏ nhảy) gồm $17$ phần tử:
- `p1`: `[1, 4, 7, 12, 18, 25, 33, 40, 48, 55, 62, 70, 77, 85, 91, 98, 105]`
- Các con trỏ nhảy trên `p1`: `1 -> 18`, `18 -> 48`, `48 -> 77`, `77 -> 105`.
Và một danh sách thẻ định vị trung gian `p2` (**không** có con trỏ nhảy):
- `p2`: `[1, 4, 80, 85, 91, 102, 105]`

**Câu 33.** Kết quả giao của `p1` và `p2` là danh sách nào?
   A. `[1, 4, 85, 91, 105]`
   B. `[1, 4, 80, 85, 91, 105]`
   C. `[1, 4, 77, 85, 91, 105]`
   D. `[1, 4, 85, 105]`

**Câu 34.** Khi chạy thuật toán lấy giao `INTERSECT(p1, p2)` **không** dùng con trỏ nhảy, có bao nhiêu cặp phần tử (`docID(p1)` với `docID(p2)`) phải so sánh với nhau?
   A. $17$ cặp
   B. $19$ cặp
   C. $21$ cặp
   D. $24$ cặp

**Câu 35.** Khi chạy thuật toán `INTERSECTWITHSKIPS(p1, p2)` (**có** dùng con trỏ nhảy), có bao nhiêu lần nhảy theo con trỏ nhảy xảy ra và những phần tử nào của `p1` được nhảy qua?
   A. $1$ lần nhảy (`18 -> 48`), bỏ qua `25, 33, 40`.
   B. $2$ lần nhảy (`18 -> 48` và `48 -> 77`), bỏ qua $6$ phần tử `25, 33, 40, 55, 62, 70`.
   C. $3$ lần nhảy (`1 -> 18 -> 48 -> 77`), bỏ qua `4, 7, 12, 25, 33, 40, 55, 62, 70`.
   D. $3$ lần nhảy (`18 -> 48 -> 77 -> 105`), bỏ qua `25, 33, 40, 55, 62, 70, 85, 91, 98`.

**Câu 36.** Trong quá trình chạy `INTERSECTWITHSKIPS(p1, p2)` ở Câu 35, tại thời điểm `p1` đang ở `7` và `p2` đang ở `80`, vì sao thuật toán **không** thực hiện được bước nhảy ngay mà vẫn phải đi tuần tự qua `7 -> 12 -> 18`?
   A. Vì `7 < 80` nhưng tại nút `7` và nút `12` không có con trỏ nhảy (`hasSkip` là sai), nên phải tiến tuần tự bằng `next` tới `18` rồi mới kiểm tra nhảy được.
   B. Vì `80` không nằm trong `p1`.
   C. Vì `p2` không có con trỏ nhảy nên `p1` cũng bị vô hiệu hóa con trỏ nhảy.
   D. Vì bước nhảy tại `1` đã bỏ qua `7` từ trước đó.

---

### Dạng 3: Chỉ mục vị trí — Truy vấn cụm từ & Truy vấn lân cận

**Dữ liệu cho Câu 37 – Câu 41 (Chỉ mục vị trí cho truy vấn cụm từ):**
Cho một phần chỉ mục vị trí (định dạng `docID: <vị trí 1, vị trí 2, ...>`) như sau:
- `smart`: `2: <4, 21, 55>; 5: <10, 42, 88>; 8: <15, 70>`
- `data`: `2: <5, 22, 60>; 5: <11, 45, 90>; 8: <14, 72>`
- `systems`: `2: <7, 25, 61>; 5: <12, 46, 95>; 8: <13, 75>`
- `machine`: `2: <30, 80>; 5: <20, 60>; 8: <40, 100>`
- `learning`: `2: <31, 82>; 5: <21, 61>; 8: <41, 102>`
- `models`: `2: <32, 85>; 5: <22, 65>; 8: <42, 105>`

**Câu 37.** Tài liệu nào thỏa mãn câu truy vấn cụm từ `"smart data systems"`?
   A. `{2, 5}`
   B. `{5}`
   C. `{5, 8}`
   D. `{2, 5, 8}`

**Câu 38.** Vì sao tài liệu `8` **không** thỏa mãn câu truy vấn cụm từ `"smart data systems"` dù chứa cả 3 từ ở các vị trí liên tiếp `13, 14, 15`?
   A. Vì các vị trí `13, 14, 15` tạo thành cụm đảo ngược `"systems data smart"`, không đúng thứ tự `"smart data systems"`.
   B. Vì vị trí `13` nằm quá gần đầu tài liệu.
   C. Vì tài liệu `8` có chứa cụm `"machine learning models"` làm nhiễu.
   D. Vì từ `smart` chỉ xuất hiện 2 lần trong tài liệu `8`.

**Câu 39.** Tài liệu nào thỏa mãn câu truy vấn kết hợp `"smart data systems" AND "machine learning models"`?
   A. Tập rỗng ($\emptyset$)
   B. `{2, 5}`
   C. `{5}`
   D. `{2, 5, 8}`

**Câu 40.** Trên tài liệu `2`, cụm từ 2 từ `"smart data"` xuất hiện bao nhiêu lần và tại các cặp vị trí nào?
   A. $1$ lần tại `<4, 5>`.
   B. $2$ lần tại `<4, 5>` và `<21, 22>`.
   C. $3$ lần tại `<4, 5>`, `<21, 22>` và `<55, 60>`.
   D. Không xuất hiện lần nào.

**Câu 41.** Cụm từ `"machine learning"` xuất hiện trên tất cả những tài liệu nào trong chỉ mục trên?
   A. Chỉ `{5}`
   B. `{2, 5}`
   C. `{2, 5, 8}`
   D. `{2, 8}`

---

**Dữ liệu cho Câu 42 – Câu 45 (Chỉ mục vị trí cho truy vấn lân cận):**
Cho chỉ mục vị trí của 3 từ trên tập $6$ tài liệu như sau:
- `python`: `1: <4>; 2: <8>; 3: <2, 19>; 4: <10>; 5: <3, 25>`
- `java`: `1: <2>; 2: <3, 20>; 3: <1>; 4: <14>; 6: <7, 12>`
- `rust`: `2: <10>; 4: <11>; 5: <26>`

(Lưu ý quy ước chuẩn của câu truy vấn lân cận `w1 /k w2`: tìm các tài liệu chứa cả `w1` và `w2` ở các vị trí $p_1, p_2$ thỏa mãn $|p_1 - p_2| \le k$, không phân biệt từ nào đứng trước).

**Câu 42.** Tập tài liệu thỏa mãn câu truy vấn lân cận `python /1 java` ($k = 1$) là gì?
   A. `{1, 3}`
   B. `{3}`
   C. `{1, 2, 3}`
   D. Tập rỗng ($\emptyset$)

**Câu 43.** Tập tài liệu thỏa mãn câu truy vấn lân cận `python /2 java` ($k = 2$) là gì?
   A. `{1, 3}`
   B. `{1, 3, 4}`
   C. `{3}`
   D. `{1, 2, 3}`

**Câu 44.** Tập tài liệu thỏa mãn câu truy vấn lân cận `python /5 java` ($k = 5$) là gì?
   A. `{1, 3, 4}`
   B. `{1, 2, 3, 4}`
   C. `{1, 2, 3, 4, 5}`
   D. `{2, 4}`

**Câu 45.** So sánh hai câu truy vấn `python /2 rust` và `"python rust"` (cụm từ chính xác) trên chỉ mục trên, phát biểu nào sau đây **đúng**?
   A. `python /2 rust` trả về `{2, 4, 5}`, còn `"python rust"` trả về `{4, 5}`.
   B. `python /2 rust` trả về `{4, 5}`, còn `"python rust"` trả về `{4}`.
   C. Cả hai câu truy vấn đều trả về `{2, 4, 5}`.
   D. `python /2 rust` trả về `{2, 4, 5}`, còn `"python rust"` trả về tập rỗng ($\emptyset$).

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | B | **19** | C | **28** | B | **37** | B |
| **2** | B | **11** | B | **20** | B | **29** | B | **38** | A |
| **3** | B | **12** | C | **21** | B | **30** | B | **39** | C |
| **4** | B | **13** | A | **22** | B | **31** | B | **40** | B |
| **5** | C | **14** | B | **23** | A | **32** | B | **41** | C |
| **6** | B | **15** | C | **24** | C | **33** | A | **42** | B |
| **7** | B | **16** | B | **25** | B | **34** | B | **43** | A |
| **8** | B | **17** | B | **26** | B | **35** | B | **44** | B |
| **9** | B | **18** | B | **27** | B | **36** | A | **45** | A |

### Giải thích từng câu

- **Câu 1 (B):** 4 thao tác chính để xây dựng từ vựng là tách từ, xóa bỏ các từ dừng, chuẩn hóa từ và tách gốc từ (Slide 3).
- **Câu 2 (B):** Không phải mọi dãy ký tự tách ra theo khoảng trắng/dấu câu đều là từ (ví dụ SĐT, email, IP, URL), nên gọi chính xác là thẻ (`token`) (Slide 4).
- **Câu 3 (B):** Tách theo dấu trắng và dấu câu không giữ nguyên được các cụm như `"New York"` và cắt vụn các thẻ như email, URL, SĐT (Slide 4).
- **Câu 4 (B):** Từ dừng quá phổ biến và mang rất ít thông tin; xóa bỏ giúp giảm đáng kể số thẻ định vị phải lưu (Slide 5).
- **Câu 5 (C):** Truy vấn cụm từ `"President of the United States"` cần giữ từ dừng để chính xác hơn `President AND "United States"` (Slide 5).
- **Câu 6 (B):** Chuẩn hóa từ ánh xạ các từ khác nhau nhưng cùng nghĩa sang một từ duy nhất (bỏ gạch ngang, đồng nghĩa, chuyển chữ thường) (Slide 6).
- **Câu 7 (B):** Chuẩn hóa chữ hoa/thường có thể gộp nhầm các từ mang nghĩa khác nhau như `"Windows"` (HĐH) và `"windows"` (cửa sổ) (Slide 6).
- **Câu 8 (B):** Thuật toán Porter gồm 5 pha rút gọn tuần tự; pha đầu tiên chọn hậu tố dài nhất rồi áp dụng luật tương ứng (Slide 7).
- **Câu 9 (B):** Nếu chỉ mục lưu các gốc từ, câu truy vấn cũng bắt buộc phải tách gốc từ theo cùng quy trình mới khớp được với từ vựng (Bài tập 2, Slide 18).
- **Câu 10 (B):** Tách gốc từ gộp nhiều biến thể (ví dụ `organize, organizes, organizing -> organiz`) về cùng một mục từ nên làm kích thước từ vựng giảm xuống (Bài tập 1, Slide 18; đối chiếu Câu 2 đề minh họa).
- **Câu 11 (B):** Tách gốc từ có thể hợp nhất nhầm các từ khác nghĩa (như `university / universe` ở Bài tập 3, Slide 18).
- **Câu 12 (C):** Theo mã giả `INTERSECTWITHSKIPS(p1, p2)` (Slide 10), khi `docID(p1) < docID(p2)` thì kiểm tra `hasSkip(p1) and (docID(skip(p1)) <= docID(p2))`.
- **Câu 13 (A):** Vòng `while` cho phép con trỏ nhảy liên tiếp nhiều lần miễn là vẫn thỏa mãn `hasSkip` và đích nhảy $\le$ `docID` của danh sách kia (Slide 10).
- **Câu 14 (B):** Con trỏ nhảy được tạo lúc lập chỉ mục; danh sách trung gian khi truy vấn không có con trỏ nhảy; việc cập nhật danh sách thường xuyên sẽ làm bảo trì con trỏ nhảy tốn kém (Slide 11).
- **Câu 15 (C):** Slide 11 phân tích sự đánh đổi giữa mật độ mau/thưa của con trỏ nhảy và nêu kinh nghiệm đặt $\sqrt{P}$ con trỏ nhảy cách đều với $P$ là chiều dài danh sách.
- **Câu 16 (B):** Phép `OR` đòi hỏi trả về tất cả các `docID` xuất hiện ở một trong hai danh sách, không được phép bỏ qua phần tử nào nên con trỏ nhảy vô tác dụng (Bài tập 4, Slide 19).
- **Câu 17 (B):** Chỉ mục hai từ xem mỗi cặp 2 từ liên tiếp trong tài liệu như một từ thông thường trong từ vựng (Slide 12).
- **Câu 18 (B):** Tách cụm dài thành các cụm hai từ nối bằng `AND` không đảm bảo tài liệu chứa liền mạch cụm gốc, dễ gây dương tính giả (Slide 12).
- **Câu 19 (C):** Chỉ mục vị trí phổ biến hơn để xử lý truy vấn cụm từ chính xác và hỗ trợ thêm truy vấn lân cận (Slide 14–17).
- **Câu 20 (B):** Mỗi thẻ định vị trong chỉ mục vị trí có dạng `docID (, tf): <pos1, pos2, ...>` (Slide 14).
- **Câu 21 (B):** Cụm `"A B"` yêu cầu `A` xuất hiện ngay trước `B`, tức vị trí của `B` lớn hơn vị trí của `A` đúng $1$ đơn vị ($p_B - p_A = 1$) (Slide 15–16).
- **Câu 22 (B):** Có thể kết hợp chỉ mục cụm từ (cho các cụm phổ biến) với chỉ mục vị trí (cho cụm bất kỳ và lân cận) (Slide 17).
- **Câu 23 (A):** Áp dụng pha 1 Porter: `dresses` khớp `SSES -> SS` $\Rightarrow$ `dress`; `cities` khớp `IES -> I` $\Rightarrow$ `citi`; `glass` khớp `SS -> SS` $\Rightarrow$ `glass`; `books` khớp `S -> rỗng` $\Rightarrow$ `book`.
- **Câu 24 (C):** `policy` (chính sách) và `police` (cảnh sát) hoàn toàn khác nghĩa, không nên hợp nhất; các cặp còn lại cùng gốc nghĩa.
- **Câu 25 (B):** Chuyển chữ thường và bỏ dấu câu: `the fast car is faster than the automobile`. Xóa từ dừng `{the, is, than}` còn `fast, car, faster, automobile`. Chuẩn hóa `automobile -> car` cho `fast, car, faster, car`.
- **Câu 26 (B):** Các cặp 2 từ liên tiếp theo thứ tự: `open source`, `source search`, `search engine`, `engine indexing`.
- **Câu 27 (B):** Cụm 4 từ `"open source search engine"` tách thành giao của 3 cụm hai từ gối đầu nhau: `"open source" AND "source search" AND "search engine"`.
- **Câu 28 (B):** Câu B chứa cả 3 cụm hai từ `"open source"`, `"source search"` và `"search engine"` ở các đoạn rời nhau nên khớp biểu thức `AND` dù không có cụm 4 từ liền nhau.
- **Câu 29 (B):** Với `INTERSECT` chuẩn không nhảy, con trỏ `p1` duyệt lần lượt `2, 5, 8, 11, 14, 17, 21, 25, 30, 36, 42, 50` (12 phần tử) so sánh với `50` ở `p2`. Khi gặp `50 == 50`, `p2` tiến tới `NIL` và vòng lặp dừng. Tổng cộng: $12$ cặp so sánh.
- **Câu 30 (B):**
  - Tại `(p1=2, p2=50)`: `skip(2) = 14 <= 50` $\Rightarrow$ **nhảy lần 1** sang `14` (bỏ qua `5, 8, 11`).
  - Vẫn trong vòng `while` lồng: `skip(14) = 30 <= 50` $\Rightarrow$ **nhảy lần 2** sang `30` (bỏ qua `17, 21, 25`).
  - Kiểm tra tiếp: `skip(30) = 58 > 50` $\Rightarrow$ không nhảy nữa.
  Tổng cộng $2$ lần nhảy, bỏ qua $6$ phần tử: `5, 8, 11, 17, 21, 25`.
- **Câu 31 (B):** Điều kiện nhảy là `docID(skip(p1)) <= docID(p2)`. Vì $58 > 50$ nên không được nhảy tới `58` (sẽ bỏ lỡ `50`), buộc phải đi tiếp bằng `next(30) -> 36`.
- **Câu 32 (B):** Theo dõi vòng `while` ngoài của `INTERSECTWITHSKIPS`:
  1. `(p1=2, p2=50)` $\rightarrow$ nhảy `2 -> 14 -> 30`, thoát `while` trong.
  2. `(p1=30, p2=50)` $\rightarrow$ kiểm tra `skip(30)=58 > 50`, tiến `next` sang `36`.
  3. `(p1=36, p2=50)` $\rightarrow$ tiến `next` sang `42`.
  4. `(p1=42, p2=50)` $\rightarrow$ tiến `next` sang `50`.
  5. `(p1=50, p2=50)` $\rightarrow$ khớp `50`, tiến `p2` thành `NIL`, dừng.
  Tổng cộng: $5$ lần lặp của vòng `while` ngoài.
- **Câu 33 (A):** Các phần tử xuất hiện ở cả `p1` và `p2` là `1, 4, 85, 91, 105`.
- **Câu 34 (B):** Chạy `INTERSECT(p1, p2)` chuẩn không nhảy:
  - `(1,1)` khớp; `(4,4)` khớp;
  - `7, 12, 18, 25, 33, 40, 48, 55, 62, 70, 77` lần lượt so với `80` (11 lần);
  - `(85, 80)` tăng `p2 -> 85`; `(85, 85)` khớp; `(91, 91)` khớp;
  - `(98, 102)` tăng `p1 -> 105`; `(105, 102)` tăng `p2 -> 105`; `(105, 105)` khớp và dừng.
  Tổng cộng: $2 + 11 + 1 + 2 + 3 = 19$ cặp so sánh.
- **Câu 35 (B):** Sau khi khớp `1` và `4`, `p1` tiến tuần tự `7 -> 12 -> 18` (so với `p2 = 80`). Tại `18`: `skip(18) = 48 <= 80` (**nhảy lần 1** sang `48`, bỏ qua `25, 33, 40`); `skip(48) = 77 <= 80` (**nhảy lần 2** sang `77`, bỏ qua `55, 62, 70`); `skip(77) = 105 > 80` (dừng nhảy). Sau đó không còn bước nhảy nào khác. Tổng cộng $2$ lần nhảy, bỏ qua $6$ phần tử.
- **Câu 36 (A):** Chỉ một số nút (đặt cách đều) mới mang con trỏ nhảy. Các nút `7` và `12` không có con trỏ nhảy nên phải đi `next` từng bước tới `18` mới có con trỏ nhảy để kiểm tra.
- **Câu 37 (B):** Kiểm tra cụm `"smart data systems"` (3 vị trí liên tiếp $p, p+1, p+2$):
  - `doc 2`: `smart` ở `4, 21, 55`; `data` ở `5, 22, 60`; `systems` ở `7, 25, 61` $\Rightarrow$ không có bộ 3 liên tiếp.
  - `doc 5`: `smart` ở `10`, `data` ở `11`, `systems` ở `12` $\Rightarrow$ khớp!
  - `doc 8`: `smart` ở `15`, `data` ở `14`, `systems` ở `13` $\Rightarrow$ ngược thứ tự, không khớp.
  Vậy chỉ có `{5}`.
- **Câu 38 (A):** Trong `doc 8`, các vị trí `13, 14, 15` tương ứng với `systems` (13) – `data` (14) – `smart` (15), sai thứ tự cụm từ cần tìm.
- **Câu 39 (C):** `"smart data systems"` khớp `{5}`; `"machine learning models"` khớp `{2, 5, 8}` (`doc 2: 30-31-32`; `doc 5: 20-21-22`; `doc 8: 40-41-42`). Giao lại thu được `{5}`.
- **Câu 40 (B):** Trên `doc 2`, `smart` ở `<4, 21, 55>` và `data` ở `<5, 22, 60>`. Có $2$ cặp vị trí liên tiếp $p_{\text{data}} - p_{\text{smart}} = 1$ là `<4, 5>` và `<21, 22>` (còn `55` và `60` cách nhau $5$ vị trí).
- **Câu 41 (C):** Cụm `"machine learning"` xuất hiện ở `doc 2` (`30-31`), `doc 5` (`20-21`) và `doc 8` (`40-41`), tức cả 3 tài liệu `{2, 5, 8}`.
- **Câu 42 (B):** Tính $|p_{\text{python}} - p_{\text{java}}|$ trên các tài liệu chứa cả hai từ:
  - `doc 1`: $|4 - 2| = 2$
  - `doc 2`: $|8 - 3| = 5$, $|8 - 20| = 12$
  - `doc 3`: $|2 - 1| = 1$, $|19 - 1| = 18$
  - `doc 4`: $|10 - 14| = 4$
  Với $k = 1$, chỉ có `doc 3` thỏa mãn ($|2 - 1| = 1 \le 1$).
- **Câu 43 (A):** Với $k = 2$, các tài liệu có khoảng cách $\le 2$ là `doc 1` ($2 \le 2$) và `doc 3` ($1 \le 2$) $\Rightarrow$ `{1, 3}`.
- **Câu 44 (B):** Với $k = 5$, tất cả các tài liệu `1` (kc $2$), `2` (kc $5$), `3` (kc $1$), `4` (kc $4$) đều thỏa mãn $\Rightarrow$ `{1, 2, 3, 4}`. (`doc 5` thiếu `java`, `doc 6` thiếu `python`).
- **Câu 45 (A):**
  - Với `python /2 rust`: `doc 2` có $|8 - 10| = 2 \le 2$; `doc 4` có $|10 - 11| = 1 \le 2$; `doc 5` có $|25 - 26| = 1 \le 2$ $\Rightarrow$ `{2, 4, 5}`.
  - Với cụm từ `"python rust"` (bắt buộc $p_{\text{rust}} - p_{\text{python}} = 1$): `doc 4` có `10 -> 11` và `doc 5` có `25 -> 26` (còn `doc 2` cách 2 vị trí nên loại) $\Rightarrow$ `{4, 5}`.
