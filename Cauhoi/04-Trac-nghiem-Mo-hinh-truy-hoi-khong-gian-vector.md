# Câu hỏi trắc nghiệm ôn tập: Mô hình truy hồi Boole phân hạng & Mô hình truy hồi không gian véctơ

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/04-Mo hinh truy hoi khong gian vector.pdf`
- **Tổng số câu:** 45 câu (22 câu lý thuyết & thuật toán; 23 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Trong **chỉ mục trường (zone index)**, hai cách lưu trữ thông tin trường của một từ trong chỉ mục ngược là gì, và bài giảng lựa chọn cách nào?
   A. Cách 1 lưu trong từ vựng (dạng `từ.trường`); Cách 2 lưu ngay trong các thẻ định vị (dạng `docID.trường`); bài giảng dùng **Cách 2**.
   B. Cách 1 lưu trong từ vựng; Cách 2 lưu trong ma trận nhị phân; bài giảng dùng Cách 1.
   C. Cách 1 lưu trên đĩa; Cách 2 lưu trong bộ nhớ đệm CPU; bài giảng dùng Cách 1.
   D. Chỉ có duy nhất một cách là tạo một chỉ mục ngược độc lập cho mỗi trường.

**Câu 2.** Trong **mô hình truy hồi Boole phân hạng** với $l$ trường có trọng số $g_i$ ($\sum_{i=1}^l g_i = 1$) và điểm Boole trên từng trường là $s_i \in \{0, 1\}$, điểm số gán cho cặp $(q, d)$ luôn nằm trong đoạn nào?
   A. $(-\infty; +\infty)$
   B. $[0; l]$
   C. $[0; 1]$
   D. $[-1; 1]$

**Câu 3.** Xét thuật toán `ZONESCORE(q1, q2)` dùng để tính điểm Boole phân hạng cho cả tập tài liệu khi có câu truy vấn hội hai từ:
```text
while p1 != NIL and p2 != NIL
  do if docID(p1) = docID(p2)
       then scores[docID(p1)] <- WEIGHTEDZONE(p1, p2, g)
            p1 <- next(p1); p2 <- next(p2)
```
Hàm `WEIGHTEDZONE(p1, p2, g)` được gọi khi nào?
   A. Bất cứ khi nào ít nhất một trong hai từ xuất hiện trong tài liệu.
   B. Khi cùng một tài liệu `docID(p1) = docID(p2)` xuất hiện ở cả hai danh sách thẻ định vị, để tính tổng trọng số các trường chứa đồng thời cả `q1` và `q2`.
   C. Khi `docID(p1) < docID(p2)`.
   D. Chỉ khi cả hai từ xuất hiện trong trường tiêu đề (`title`).

**Câu 4.** Trong phương pháp **học trọng số trường** từ tập huấn luyện gồm các bộ ba $\Phi_j = (d_j, q_j, r(d_j, q_j))$ với 2 trường `title` (trọng số $g$) và `body` (trọng số $1 - g$), hàm sai số của mỗi mẫu được định nghĩa như thế nào?
   A. $\varepsilon(g, \Phi_j) = |r(d_j, q_j) + \text{score}(d_j, q_j)|$
   B. $\varepsilon(g, \Phi_j) = (r(d_j, q_j) - \text{score}(d_j, q_j))^2$
   C. $\varepsilon(g, \Phi_j) = r(d_j, q_j) \cdot \text{score}(d_j, q_j)$
   D. $\varepsilon(g, \Phi_j) = \log\frac{r(d_j, q_j)}{\text{score}(d_j, q_j)}$

**Câu 5.** Theo công thức học trọng số tối ưu cho 2 trường (`title` với $g$ và `body` với $1 - g$), giá trị tối ưu của $g$ thu được khi cho đạo hàm tổng sai số bằng $0$ là gì?
   A. $\dfrac{n_{10r} + n_{01n}}{n_{10r} + n_{10n} + n_{01r} + n_{01n}}$
   B. $\dfrac{n_{01r} + n_{10n}}{n_{10r} + n_{10n} + n_{01r} + n_{01n}}$
   C. $\dfrac{n_{11r} + n_{00n}}{n_{10r} + n_{10n} + n_{01r} + n_{01n}}$
   D. $\dfrac{n_{10r} + n_{10n}}{n_{01r} + n_{01n}}$

**Câu 6.** Nhược điểm cố hữu của **mô hình truy hồi Boole phân hạng** so với mô hình không gian véctơ là gì?
   A. Không tính được điểm số khi số lượng trường nhỏ hơn 3.
   B. Số điểm khác nhau mà một tài liệu có thể nhận là hữu hạn (phụ thuộc số trường), dẫn tới **phân hạng thô** (nhiều tài liệu nhận cùng một điểm số).
   C. Không thể kết hợp với chỉ mục ngược.
   D. Điểm số luôn lớn hơn 1 nên không chuẩn hóa được.

**Câu 7.** Trong **mô hình túi từ (bag of words)**, yếu tố nào của văn bản bị bỏ qua?
   A. Số lần xuất hiện của mỗi từ trong tài liệu.
   B. Thứ tự xuất hiện của các từ trong tài liệu.
   C. Tập hợp các từ riêng biệt có trong tài liệu.
   D. Độ dài tổng thể của tài liệu tính theo số từ.

**Câu 8.** Phát biểu nào sau đây **đúng** về mối quan hệ giữa tần số tài liệu $df_t$ và tầm quan trọng của từ $t$ trong tập tài liệu?
   A. $df_t$ càng lớn (từ xuất hiện ở càng nhiều tài liệu) thì từ càng có khả năng phân biệt nội dung tốt hơn.
   B. $df_t$ càng nhỏ (từ xuất hiện ở càng ít tài liệu) thì từ càng quan trọng và có khả năng phân biệt nội dung tốt hơn (quan hệ nghịch).
   C. $df_t$ là tổng số lần từ $t$ xuất hiện trong toàn bộ tập tài liệu, tính cả các lần lặp trong cùng một tài liệu.
   D. $df_t$ luôn lớn hơn tổng số tài liệu $N$.

**Câu 9.** Trong công thức trọng số $\text{tf-idf}_{t,d} = \text{tf}_{t,d} \times \text{idf}_t$ với $\text{idf}_t = \log\frac{N}{df_t}$, vai trò của hai thành phần $\text{tf}$ và $\text{idf}$ là gì?
   A. $\text{tf}$ mang thông tin toàn cục trên toàn tập tài liệu, còn $\text{idf}$ mang thông tin cục bộ trong tài liệu $d$.
   B. $\text{tf}$ mang thông tin cục bộ (mức độ xuất hiện của từ $t$ trong tài liệu $d$), còn $\text{idf}$ mang thông tin toàn cục (độ hiếm của từ $t$ trên toàn tập tài liệu).
   C. Cả $\text{tf}$ và $\text{idf}$ đều chỉ phụ thuộc vào một tài liệu duy nhất $d$.
   D. $\text{tf}$ luôn nằm trong $[0, 1]$, còn $\text{idf}$ luôn âm.

**Câu 10.** Trong mô hình không gian véctơ, vì sao người ta dùng **độ tương tự côsin** thay cho khoảng cách Ơclít trên các véctơ **chưa chuẩn hóa** chiều dài?
   A. Vì khoảng cách Ơclít không tính được trên các véctơ có thành phần bằng $0$.
   B. Vì hai tài liệu có phân phối/tỉ lệ các từ giống nhau nhưng độ dài khác hẳn nhau sẽ có khoảng cách Ơclít lớn (tức bị đánh giá ít tương tự), trong khi côsin không phụ thuộc vào chiều dài véctơ.
   C. Vì độ tương tự côsin luôn có giá trị lớn hơn khoảng cách Ơclít.
   D. Vì tính khoảng cách Ơclít tốn thời gian $O(N^2)$ cho mỗi cặp tài liệu.

**Câu 11.** Khi tất cả các tọa độ (trọng số từ) của hai véctơ tài liệu đều **không âm**, giá trị độ tương tự côsin $\cos(d_1, d_2)$ nằm trong đoạn nào?
   A. $[-1; 1]$
   B. $[0; 1]$
   C. $(0; +\infty)$
   D. $[-1; 0]$

**Câu 12.** Nếu ta chuẩn hóa hai véctơ tài liệu $V(d_1), V(d_2)$ thành các véctơ đơn vị $\vec{v}(d_1), \vec{v}(d_2)$ (chia mỗi tọa độ cho chiều dài Euclid của véctơ đó), thì độ tương tự côsin $\cos(d_1, d_2)$ được tính đơn giản bằng phép toán nào?
   A. Khoảng cách giữa $\vec{v}(d_1)$ và $\vec{v}(d_2)$.
   B. Tích vô hướng $\vec{v}(d_1) \cdot \vec{v}(d_2)$.
   C. Hiệu $\vec{v}(d_1) - \vec{v}(d_2)$.
   D. Tỉ lệ $|\vec{v}(d_1)| / |\vec{v}(d_2)|$.

**Câu 13.** Xét thuật toán `COSINESCORE(q)` trên slide 29:
```text
for each query term t
  do calculate w_{t,q} and fetch postings list for t
     for each pair(d, tf_{t,d}) in postings list
       do Scores[d] += wf_{t,d} * w_{t,q}
Read the array Length[d]
for each d
  do Scores[d] = Scores[d] / Length[d]
return Top K components of Scores[]
```
Nhận xét nào sau đây **đúng** về thuật toán trên?
   A. Thuật toán thực hiện chuẩn hóa độ dài cho cả véctơ tài liệu (chia `Length[d]`) lẫn véctơ câu truy vấn.
   B. Thuật toán chỉ chia cho độ dài của từng tài liệu (`Length[d]`), không cần chia cho độ dài véctơ câu truy vấn vì độ dài câu truy vấn là hằng số chung cho mọi tài liệu nên không làm thay đổi thứ hạng.
   C. Thuật toán bắt buộc phải duyệt qua cả những từ không nằm trong câu truy vấn $q$.
   D. `Scores[d]` thu được luôn nằm trong $[0; 1]$ sau bước chia `Length[d]`.

**Câu 14.** Vì sao trong ví dụ tính điểm côsin `cos(q, d) = V(q) · v(d)` (không chuẩn hóa véctơ câu truy vấn `V(q)`), giá trị tính được có thể lớn hơn $1$ (ví dụ $3{,}28$)?
   A. Do lỗi làm tròn khi tính căn bậc hai.
   B. Do chỉ có véctơ tài liệu $\vec{v}(d)$ được chuẩn hóa về độ dài đơn vị, còn véctơ câu truy vấn $\vec{V}(q)$ chưa được chia cho $|\vec{V}(q)|$.
   C. Do có trọng số `idf` mang giá trị âm.
   D. Do tài liệu chứa các từ ngoài từ vựng.

**Câu 15.** Mục đích của biến thể trọng số $\text{wf}_{t,d} = 1 + \log \text{tf}_{t,d}$ (khi $\text{tf}_{t,d} > 0$, ngược lại bằng $0$) là gì?
   A. Làm cho các từ xuất hiện 20 lần có trọng số gấp đúng 20 lần từ xuất hiện 1 lần.
   B. Giảm bớt tốc độ tăng trưởng tuyến tính của tần số từ $\text{tf}$, phản ánh rằng một từ lặp lại 20 lần không nhất thiết quan trọng gấp 20 lần từ xuất hiện 1 lần.
   C. Loại bỏ hoàn toàn ảnh hưởng của $\text{idf}$.
   D. Đưa giá trị $\text{tf}$ về số nguyên âm khi $\text{tf} = 1$.

**Câu 16.** Trong biến thể **chuẩn hóa $\text{tf}$ cực đại**:
$$\text{ntf}_{t,d} = a + (1 - a)\frac{\text{tf}_{t,d}}{\text{tf}_{\max}(d)}$$
vai trò của tham số $a$ (thường chọn $a = 0{,}4$) là gì, và phương pháp này có hạn chế nào?
   A. Hãm bớt số hạng tỉ lệ theo $\text{tf}$ (chỉ đóng góp tối đa $60\%$ khi $a=0{,}4$); hạn chế là không tốt khi tài liệu chứa một từ lặp lại nhiều bất thường so với các từ còn lại.
   B. Tăng mức đóng góp của từ xuất hiện nhiều nhất lên gấp đôi; hạn chế là tốn thêm bước tính đạo hàm.
   C. Ép mọi từ trong tài liệu đều có cùng trọng số bằng $a$.
   D. Khắc phục lỗi chính tả trong câu truy vấn.

**Câu 17.** Khi cả tài liệu và câu truy vấn đều được chuẩn hóa về **véctơ đơn vị** (chiều dài bằng $1$), mối liên hệ giữa bình phương khoảng cách Ơclít $|\vec{x} - \vec{y}|^2$ và độ tương tự côsin $\vec{x} \cdot \vec{y}$ là gì?
   A. $|\vec{x} - \vec{y}|^2 = 2(1 - \vec{x}\cdot\vec{y})$, nên thứ hạng theo khoảng cách Ơclít tăng dần **giống hệt** thứ hạng theo côsin giảm dần.
   B. $|\vec{x} - \vec{y}|^2 = 1 + \vec{x}\cdot\vec{y}$, nên hai thứ hạng **ngược nhau**.
   C. $|\vec{x} - \vec{y}|^2 = 2(1 + \vec{x}\cdot\vec{y})$, nên không liên quan đến côsin.
   D. Khoảng cách Ơclít luôn bằng $0$ với mọi cặp véctơ đơn vị.

**Câu 18.** Nếu một từ trong câu truy vấn **không có mặt** trong $M$ từ của chỉ mục ngược (từ ngoài từ vựng), khi biểu diễn véctơ để tính độ tương tự côsin trong mô hình không gian véctơ, ta xử lý thế nào?
   A. Mở rộng thêm chiều mới vào toàn bộ các véctơ tài liệu cũ rồi tính lại từ đầu.
   B. Bỏ qua từ đó (coi như không đóng góp vào tích vô hướng vì trọng số của nó trong mọi tài liệu đều bằng $0$).
   C. Gán cho từ đó trọng số $\text{idf} = +\infty$.
   D. Dừng truy vấn và báo lỗi hệ thống không tìm thấy.

**Câu 19.** Giả sử trong chỉ mục ta tách gốc hai từ `jealous` và `jealousy` về cùng một gốc chung `jealou`. Nhận xét nào sau đây về mối quan hệ giữa $\text{tf}$ và $\text{df}$ trước và sau khi gộp là **đúng**?
   A. $\text{tf}(\text{jealou}, d) = \text{tf}(\text{jealous}, d) + \text{tf}(\text{jealousy}, d)$, còn $\text{df}(\text{jealou})$ nằm trong đoạn $[\max(\text{df}_1, \text{df}_2),\, \min(N, \text{df}_1 + \text{df}_2)]$.
   B. $\text{tf}(\text{jealou}, d) = \max(\text{tf}(\text{jealous}, d), \text{tf}(\text{jealousy}, d))$ và $\text{df}(\text{jealou}) = \text{df}_1 + \text{df}_2$.
   C. Cả $\text{tf}$ và $\text{df}$ đều luôn bằng tích của hai từ ban đầu.
   D. $\text{df}(\text{jealou})$ luôn nhỏ hơn $\max(\text{df}_1, \text{df}_2)$.

**Câu 20.** Khi tính điểm Boole phân hạng cho một tài liệu gồm nhiều trường (`title`, `author`, `body`), có bắt buộc phải dùng cùng một quy tắc gán điểm Boole $s_i$ (ví dụ đều dùng `AND` hoặc đều dùng `OR` cho các từ truy vấn) ở tất cả các trường không?
   A. Bắt buộc phải dùng cùng một phép toán Boole cho tất cả các trường.
   B. Không nhất thiết; có thể dùng quy tắc khác nhau cho từng trường (ví dụ trường `title` đòi hỏi chứa cả hai từ truy vấn, còn trường `body` chỉ cần chứa ít nhất một từ).
   C. Chỉ được phép khác nhau khi trọng số các trường bằng nhau.
   D. Không được dùng phép `AND` trong trường `title`.

**Câu 21.** Khi đổi cơ số lôgarít của công thức $\text{idf}_t = \log\frac{N}{df_t}$ từ cơ số $b_1$ sang cơ số $b_2$ (với $b_1, b_2 > 1$), điểm số $\text{score}(q, d) = \sum_{t\in q} \text{tf}_{t,d}\cdot \text{idf}_t$ và **thứ tự phân hạng** các tài liệu thay đổi như thế nào?
   A. Điểm số nhân thêm một hằng số dương $\frac{1}{\log_{b_1} b_2}$, nên thứ tự phân hạng của các tài liệu **vẫn giữ nguyên**.
   B. Điểm số cộng thêm một hằng số, nên thứ tự phân hạng bị đảo ngược.
   C. Chỉ những tài liệu có $\text{tf} > 10$ mới bị đổi thứ tự phân hạng.
   D. Thứ tự phân hạng thay đổi ngẫu nhiên tùy thuộc vào độ dài truy vấn.

**Câu 22.** Với công thức $\text{idf}_t = \log_{10}\frac{N}{df_t}$ trên tập tài liệu có $N \ge 1$ tài liệu (chỉ xét các từ có mặt trong tập tài liệu, tức $1 \le df_t \le N$), miền giá trị của $\text{idf}_t$ là đoạn nào?
   A. $[0;\, \log_{10} N]$
   B. $(-\infty;\, 0]$
   C. $[1;\, N]$
   D. $[0;\, 1]$

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Mô hình Boole phân hạng & Học trọng số trường (tương tự Slide 5, 11–13)

**Câu 23.** Xét một hệ tìm kiếm tài liệu gồm $3$ trường: `author` ($g_1 = 0{,}15$), `title` ($g_2 = 0{,}35$) và `body` ($g_3 = 0{,}50$). Với câu truy vấn một từ `retrieval`, điểm Boole của mỗi trường bằng $1$ nếu từ xuất hiện trong trường đó và bằng $0$ nếu ngược lại. Số lượng các giá trị điểm số **phân biệt** khác nhau mà một tài liệu có thể nhận được là bao nhiêu?
   A. $6$ giá trị
   B. $7$ giá trị
   C. $8$ giá trị
   D. $3$ giá trị

**Dữ liệu cho Câu 24 – Câu 25:**
Cho tập huấn luyện gồm $7$ mẫu $\Phi_1, \dots, \Phi_7$ cho hai trường `title` ($s_T$, trọng số $g$) và `body` ($s_B$, trọng số $1 - g$):

| Mẫu | $s_T$ | $s_B$ | Đánh giá ($r$) |
| :---: | :---: | :---: | :--- |
| $\Phi_1$ | $1$ | $1$ | Phù hợp ($1$) |
| $\Phi_2$ | $1$ | $0$ | Phù hợp ($1$) |
| $\Phi_3$ | $1$ | $0$ | Phù hợp ($1$) |
| $\Phi_4$ | $1$ | $0$ | Không phù hợp ($0$) |
| $\Phi_5$ | $0$ | $1$ | Không phù hợp ($0$) |
| $\Phi_6$ | $0$ | $0$ | Không phù hợp ($0$) |
| $\Phi_7$ | $0$ | $0$ | Không phù hợp ($0$) |

**Câu 24.** Áp dụng công thức tìm trọng số tối ưu $g^* = \dfrac{n_{10r} + n_{01n}}{n_{10r} + n_{10n} + n_{01r} + n_{01n}}$, giá trị tối ưu của $g$ (trọng số trường `title`) và $1 - g$ (trọng số trường `body`) là bao nhiêu?
   A. $g = 0{,}75$ và $1 - g = 0{,}25$
   B. $g = 0{,}50$ và $1 - g = 0{,}50$
   C. $g = 0{,}60$ và $1 - g = 0{,}40$
   D. $g = 0{,}25$ và $1 - g = 0{,}75$

**Câu 25.** Với trọng số $g$ vừa tìm được ở Câu 24, điểm số mô hình tính cho mẫu $\Phi_2$ ($s_T = 1, s_B = 0$) và sai số bình phương $\varepsilon(g, \Phi_2)$ của mẫu đó lần lượt là bao nhiêu?
   A. $\text{score} = 0{,}75$ và $\varepsilon = 0{,}0625$
   B. $\text{score} = 0{,}25$ và $\varepsilon = 0{,}5625$
   C. $\text{score} = 0{,}75$ và $\varepsilon = 0{,}25$
   D. $\text{score} = 1{,}00$ và $\varepsilon = 0$

---

### Dạng 2: Tính toán `tf`, `idf`, `tf-idf` và Biến thể `wf`, `ntf` (tương tự Slide 17–20, 31–32)

**Dữ liệu cho Câu 26 – Câu 31:**
Xét một tập dữ liệu gồm $N = 10.000$ tài liệu (sử dụng $\log$ cơ số $10$). Bảng tần số tài liệu (`df`) và bảng tần số từ (`tf`) của 4 từ `cloud`, `edge`, `ai`, `data` trong 3 tài liệu `D1`, `D2`, `D3` như sau:

| Từ ($t$) | `df` | `D1` (`tf`) | `D2` (`tf`) | `D3` (`tf`) |
| :--- | :---: | :---: | :---: | :---: |
| `cloud` | $100$ | $3$ | $0$ | $4$ |
| `edge` | $1.000$ | $2$ | $4$ | $0$ |
| `ai` | $10$ | $0$ | $2$ | $1$ |
| `data` | $10.000$ | $5$ | $1$ | $3$ |

**Câu 26.** Giá trị $\text{idf}_t = \log_{10}\frac{N}{df_t}$ của 4 từ `cloud`, `edge`, `ai`, `data` lần lượt là gì?
   A. `2`, `1`, `3`, `0`
   B. `2`, `3`, `1`, `0`
   C. `1`, `2`, `3`, `1`
   D. `100`, `10`, `1000`, `1`

**Câu 27.** Vì sao trọng số `tf-idf` của từ `data` trong cả 3 tài liệu `D1`, `D2`, `D3` đều bằng $0$ dù tần số từ `tf` của nó ở `D1` lên tới $5$?
   A. Vì $5$ là số lẻ.
   B. Vì từ `data` xuất hiện trong toàn bộ $N = 10.000$ tài liệu ($df = N$), dẫn đến $\text{idf} = \log_{10}(1) = 0$, không có giá trị phân biệt giữa các tài liệu.
   C. Vì từ `data` xuất hiện ở cả `D1`, `D2`, `D3` nên bị loại bỏ khỏi từ vựng.
   D. Vì mô hình không gian véctơ luôn gán $0$ cho từ nằm ở hàng cuối bảng.

**Câu 28.** Trọng số `tf-idf` (theo thứ tự `(cloud, edge, ai, data)`) của tài liệu `D1` và `D2` lần lượt là gì?
   A. `D1`: $(6,\, 2,\, 0,\, 0)$; `D2`: $(0,\, 4,\, 6,\, 0)$
   B. `D1`: $(3,\, 2,\, 0,\, 5)$; `D2`: $(0,\, 4,\, 2,\, 1)$
   C. `D1`: $(6,\, 2,\, 0,\, 5)$; `D2`: $(0,\, 4,\, 6,\, 1)$
   D. `D1`: $(1{,}5;\, 2,\, 0,\, 0)$; `D2`: $(0,\, 4,\, 0{,}2;\, 0)$

**Câu 29.** Khi xét câu truy vấn `q = "cloud ai"` và tính điểm bằng tổng trọng số `tf-idf` ($\text{score}(q, d) = \sum_{t\in q} \text{tf-idf}(t, d)$), điểm số của `D1`, `D2`, `D3` và thứ tự xếp hạng đúng là gì?
   A. `D3` ($11$) > `D1` ($6$) = `D2` ($6$)
   B. `D1` ($8$) > `D3` ($11$) > `D2` ($6$)
   C. `D2` ($6$) > `D3` ($5$) > `D1` ($3$)
   D. `D3` ($11$) > `D2` ($8$) > `D1` ($6$)

**Câu 30.** Nếu dùng biến thể trọng số logarit $\text{wf}_{t,d} = 1 + \log_{10}(\text{tf}_{t,d})$ (với $\text{tf} > 0$) cho một từ có $\text{tf}_{t,d} = 100$ và $\text{idf}_t = 2$, thì giá trị $\text{wf-idf}_{t,d}$ thu được bằng bao nhiêu?
   A. $200$
   B. $6$
   C. $4$
   D. $3$

**Câu 31.** Một tài liệu $d$ có tần số từ lớn nhất là $\text{tf}_{\max}(d) = 20$. Áp dụng công thức chuẩn hóa $\text{tf}$ cực đại với $a = 0{,}4$:
$$\text{ntf}_{t,d} = a + (1 - a)\frac{\text{tf}_{t,d}}{\text{tf}_{\max}(d)}$$
hỏi một từ $t$ xuất hiện $\text{tf}_{t,d} = 10$ lần trong $d$ có giá trị $\text{ntf}_{t,d}$ bằng bao nhiêu?
   A. $0{,}5$
   B. $0{,}7$
   C. $0{,}8$
   D. $0{,}4$

---

### Dạng 3: Chuẩn hóa véctơ & Độ tương tự côsin (tương tự Slide 24–28, Bài tập 2–5 trang 33–34)

**Dữ liệu cho Câu 32 – Câu 36:**
Cho 3 véctơ tài liệu biểu diễn theo tần số từ `tf` trên không gian 3 từ `(t1, t2, t3)`:
- $\vec{V}(D_A) = (3,\, 4,\, 0)$
- $\vec{V}(D_B) = (0,\, 6,\, 8)$
- $\vec{V}(D_C) = (5,\, 12,\, 0)$

**Câu 32.** Sau khi chuẩn hóa về véctơ đơn vị, hai véctơ $\vec{v}(D_A)$ và $\vec{v}(D_B)$ lần lượt là gì?
   A. $\vec{v}(D_A) = (0{,}6;\, 0{,}8;\, 0)$ và $\vec{v}(D_B) = (0;\, 0{,}6;\, 0{,}8)$
   B. $\vec{v}(D_A) = (0{,}3;\, 0{,}4;\, 0)$ và $\vec{v}(D_B) = (0;\, 0{,}6;\, 0{,}8)$
   C. $\vec{v}(D_A) = (0{,}43;\, 0{,}57;\, 0)$ và $\vec{v}(D_B) = (0;\, 0{,}43;\, 0{,}57)$
   D. $\vec{v}(D_A) = (0{,}6;\, 0{,}8;\, 0)$ và $\vec{v}(D_B) = (0;\, 0{,}8;\, 0{,}6)$

**Câu 33.** Độ tương tự côsin giữa hai tài liệu $D_A$ và $D_B$, tức $\cos(D_A, D_B)$, bằng bao nhiêu?
   A. $0{,}48$
   B. $0{,}64$
   C. $0{,}36$
   D. $0{,}50$

**Câu 34.** Tính độ tương tự côsin $\cos(D_A, D_C)$ và kết luận xem tài liệu $D_A$ giống với $D_B$ hay $D_C$ hơn?
   A. $\cos(D_A, D_C) = \frac{63}{65} \approx 0{,}9692$; $D_A$ giống với $D_C$ hơn nhiều so với $D_B$.
   B. $\cos(D_A, D_C) = 0{,}42$; $D_A$ giống với $D_B$ hơn so với $D_C$.
   C. $\cos(D_A, D_C) = 1{,}00$; $D_A$ trùng hoàn toàn về hướng với $D_C$.
   D. $\cos(D_A, D_C) = 0{,}63$; $D_A$ giống với $D_C$ hơn so với $D_B$.

**Câu 35.** Xét câu truy vấn có véctơ chưa chuẩn hóa $\vec{V}(q) = (1,\, 1,\, 0)$. Nếu tính điểm số theo công thức không chuẩn hóa truy vấn $\text{score}(q, d) = \vec{V}(q) \cdot \vec{v}(d)$ (như Slide 28), điểm số của $D_A$, $D_B$, $D_C$ lần lượt là bao nhiêu?
   A. $D_A$: $1{,}40$; $D_B$: $0{,}60$; $D_C$: $\frac{17}{13} \approx 1{,}3077$
   B. $D_A$: $0{,}99$; $D_B$: $0{,}42$; $D_C$: $0{,}92$
   C. $D_A$: $7{,}00$; $D_B$: $6{,}00$; $D_C$: $17{,}00$
   D. $D_A$: $0{,}80$; $D_B$: $0{,}60$; $D_C$: $0{,}92$

**Câu 36.** Nếu trong Câu 35 ta chuẩn hóa cả $\vec{V}(q) = (1,\, 1,\, 0)$ thành véctơ đơn vị $\vec{v}(q) = \left(\frac{1}{\sqrt{2}},\, \frac{1}{\sqrt{2}},\, 0\right)$ rồi mới tính $\vec{v}(q) \cdot \vec{v}(d)$, thứ tự xếp hạng của 3 tài liệu sẽ thay đổi thế nào so với Câu 35?
   A. Thứ tự vẫn giữ nguyên: $D_A > D_C > D_B$.
   B. Đảo ngược thành: $D_B > D_C > D_A$.
   C. Đổi thành: $D_C > D_A > D_B$.
   D. Không so sánh được vì $\vec{v}(q)$ có tọa độ bằng $0$.

---

**Dữ liệu cho Câu 37 – Câu 41 (Chuẩn hóa véctơ tf-idf & Ảnh hưởng của cách đánh trọng số truy vấn):**
Tiếp tục dữ liệu bảng `tf-idf` của `D1` và `D2` ở Câu 28:
- $\vec{V}(D_1) = (6,\, 2,\, 0,\, 0)$
- $\vec{V}(D_2) = (0,\, 4,\, 6,\, 0)$
- $\vec{V}(D_3) = (8,\, 0,\, 3,\, 0)$

**Câu 37.** Chiều dài Euclid $|\vec{V}(D_1)|$ và véctơ đơn vị $\vec{v}(D_1)$ (làm tròn 4 chữ số thập phân) là gì?
   A. $|\vec{V}(D_1)| = \sqrt{40} \approx 6{,}3246$; $\vec{v}(D_1) \approx (0{,}9487;\, 0{,}3162;\, 0;\, 0)$
   B. $|\vec{V}(D_1)| = 8$; $\vec{v}(D_1) = (0{,}75;\, 0{,}25;\, 0;\, 0)$
   C. $|\vec{V}(D_1)| = \sqrt{52} \approx 7{,}2111$; $\vec{v}(D_1) \approx (0{,}8321;\, 0{,}2774;\, 0;\, 0)$
   D. $|\vec{V}(D_1)| = 40$; $\vec{v}(D_1) = (0{,}15;\, 0{,}05;\, 0;\, 0)$

**Câu 38.** Với hai véctơ đơn vị $\vec{v}(D_1) = \left(\frac{6}{\sqrt{40}},\, \frac{2}{\sqrt{40}},\, 0,\, 0\right)$ và $\vec{v}(D_2) = \left(0,\, \frac{4}{\sqrt{52}},\, \frac{6}{\sqrt{52}},\, 0\right)$, phép kiểm chứng nào sau đây khẳng định việc chuẩn hóa véctơ là chính xác?
   A. Tổng các phần tử của mỗi véctơ đơn vị phải bằng $1$.
   B. Tổng bình phương các phần tử của mỗi véctơ đơn vị phải bằng $1$ (trong sai số làm tròn).
   C. Phần tử lớn nhất trong mỗi véctơ đơn vị phải bằng $1$.
   D. Tích của các phần tử khác $0$ phải bằng $1$.

**Câu 39.** Cho câu truy vấn `q = "cloud edge"` (mỗi từ xuất hiện 1 lần trong `q`, không chuẩn hóa véctơ câu truy vấn). Nếu gán trọng số từ trong câu truy vấn bằng **`tf`** (tức $\vec{V}(q) = (1,\, 1,\, 0,\, 0)$), điểm số $\vec{V}(q)\cdot\vec{v}(D_1)$ và $\vec{V}(q)\cdot\vec{v}(D_3)$ lần lượt xấp xỉ bao nhiêu?
   A. `D1`: $1{,}2649$; `D3`: $0{,}9363$
   B. `D1`: $0{,}9487$; `D3`: $0{,}9363$
   C. `D1`: $2{,}2136$; `D3`: $1{,}8726$
   D. `D1`: $0{,}8944$; `D3`: $0{,}6620$

**Câu 40.** Vẫn câu truy vấn `q = "cloud edge"`, nếu gán trọng số từ trong câu truy vấn bằng **`idf`** ($\text{idf}_{\text{cloud}} = 2$, $\text{idf}_{\text{edge}} = 1$, tức $\vec{V}(q) = (2,\, 1,\, 0,\, 0)$) và có chuẩn hóa véctơ câu truy vấn về đơn vị $\vec{v}(q)$, thì véctơ đơn vị $\vec{v}(q)$ là gì?
   A. $\left(\frac{2}{\sqrt{5}},\, \frac{1}{\sqrt{5}},\, 0,\, 0\right) \approx (0{,}8944;\, 0{,}4472;\, 0;\, 0)$
   B. $\left(\frac{2}{3},\, \frac{1}{3},\, 0,\, 0\right) \approx (0{,}6667;\, 0{,}3333;\, 0;\, 0)$
   C. $(2,\, 1,\, 0,\, 0)$
   D. $\left(\frac{1}{\sqrt{2}},\, \frac{1}{\sqrt{2}},\, 0,\, 0\right) \approx (0{,}7071;\, 0{,}7071;\, 0;\, 0)$

**Câu 41.** Khi đổi câu truy vấn từ `"t1"` (ứng với $\vec{v}(q_1) = (1, 0, 0)$) sang `"t2 t3"` (ứng với $\vec{v}(q_2) = (0, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}})$) trên 3 véctơ $D_A, D_B, D_C$ ở Câu 32, thứ tự phân hạng thay đổi thế nào?
   A. Với $q_1$: $D_A > D_C > D_B$; với $q_2$: $D_B > D_C > D_A$ (thứ hạng đảo ngược hoàn toàn).
   B. Thứ hạng không thay đổi với cả hai câu truy vấn.
   C. Với $q_1$: $D_B > D_A > D_C$; với $q_2$: $D_A > D_B > D_C$.
   D. Với $q_2$, cả ba tài liệu có điểm số bằng nhau.

---

### Dạng 4: Kiểm chứng quy đổi & Tối ưu hóa tổng hợp (tương tự Slide 20 & Slide 35)

**Câu 42.** Cho ba tài liệu chuẩn hóa về véctơ đơn vị $\vec{v}_1, \vec{v}_2, \vec{v}_3$ và một véctơ truy vấn đơn vị $\vec{v}_q$. Biết khoảng cách Ơclít từ $\vec{v}_q$ tới ba tài liệu lần lượt là:
- $|\vec{v}_q - \vec{v}_1| = 0{,}40$
- $|\vec{v}_q - \vec{v}_2| = 0{,}85$
- $|\vec{v}_q - \vec{v}_3| = 0{,}60$

Không cần biết tọa độ cụ thể của các véctơ, hãy suy ra giá trị độ tương tự côsin của $\vec{v}_q$ với tài liệu đứng hạng $1$ (cao nhất) và hạng $2$ lần lượt là bao nhiêu?
   A. Hạng 1 (`d1`): $0{,}9200$; Hạng 2 (`d3`): $0{,}8200$
   B. Hạng 1 (`d2`): $0{,}6388$; Hạng 2 (`d3`): $0{,}8200$
   C. Hạng 1 (`d1`): $0{,}8000$; Hạng 2 (`d3`): $0{,}7000$
   D. Hạng 1 (`d1`): $0{,}6000$; Hạng 2 (`d3`): $0{,}4000$

**Câu 43.** Một câu truy vấn `q = "quantum vector space"` được gửi tới hệ tìm kiếm dùng không gian véctơ. Từ `quantum` không xuất hiện trong $M$ từ của từ vựng, còn `vector` và `space` có mặt trong từ vựng. Véctơ truy vấn hợp lệ được tạo ra trong không gian $M$ chiều sẽ như thế nào?
   A. Chỉ lấy trọng số trên các chiều tương ứng với `vector` và `space`, còn `quantum` được bỏ qua (không ảnh hưởng tới phép tính côsin).
   B. Mở rộng không gian lên $M+1$ chiều và đặt giá trị của `quantum` trong tất cả tài liệu bằng $1$.
   C. Gán trọng số của `vector` và `space` bằng $0$.
   D. Không thể biểu diễn được véctơ cho câu truy vấn này.

**Câu 44.** Giả sử khi đổi cơ số lôgarít của $\text{idf}$ từ cơ số $10$ sang cơ số $2$, điểm số $\text{score}_{10}(q, d_1) = 4{,}5$ và $\text{score}_{10}(q, d_2) = 3{,}0$. Biết $\log_2 10 \approx 3{,}3219$, giá trị điểm số mới $\text{score}_2(q, d_1)$ và $\text{score}_2(q, d_2)$ gần nhất với cặp nào sau đây?
   A. $14{,}95$ và $9{,}97$ (tỉ lệ giữa hai tài liệu vẫn giữ nguyên $1{,}5$ lần).
   B. $1{,}35$ và $0{,}90$.
   C. $7{,}82$ và $6{,}32$.
   D. $4{,}5$ và $3{,}0$ (giá trị tuyệt đối không hề thay đổi).

**Câu 45.** Trong một tài liệu $d$, từ `neural` có $\text{tf} = 4$ và từ `network` có $\text{tf} = 2$. Sau khi tách gốc/gộp cụm hoặc chuẩn hóa về cùng một mục từ đại diện `neuralnet`, biết rằng trong $d$ hai từ này không bao giờ nằm đè lên nhau, tần số từ của `neuralnet` trong $d$ bằng bao nhiêu; và nếu trên toàn tập chỉ có `doc1` chứa riêng `neural`, `doc2` chứa cả hai, `doc3` chứa riêng `network`, thì `df(neuralnet)` bằng bao nhiêu?
   A. $\text{tf}(\text{neuralnet}, d) = 6$; $\text{df}(\text{neuralnet}) = 3$.
   B. $\text{tf}(\text{neuralnet}, d) = 6$; $\text{df}(\text{neuralnet}) = 4$.
   C. $\text{tf}(\text{neuralnet}, d) = 4$; $\text{df}(\text{neuralnet}) = 2$.
   D. $\text{tf}(\text{neuralnet}, d) = 8$; $\text{df}(\text{neuralnet}) = 3$.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | A | **10** | B | **19** | A | **28** | A | **37** | A |
| **2** | C | **11** | B | **20** | B | **29** | A | **38** | B |
| **3** | B | **12** | B | **21** | A | **30** | B | **39** | A |
| **4** | B | **13** | B | **22** | A | **31** | B | **40** | A |
| **5** | A | **14** | B | **23** | B | **32** | A | **41** | A |
| **6** | B | **15** | B | **24** | A | **33** | A | **42** | A |
| **7** | B | **16** | A | **25** | A | **34** | A | **43** | A |
| **8** | B | **17** | A | **26** | A | **35** | A | **44** | A |
| **9** | B | **18** | B | **27** | B | **36** | A | **45** | A |

### Giải thích từng câu

- **Câu 1 (A):** Slide 3 minh họa Cách 1 lưu trong từ vựng (`william.abstract`, `william.title`, `william.author`) và Cách 2 lưu trong các thẻ định vị (`2.author,2.title`, `3.author`, ...) và nêu rõ dùng Cách 2.
- **Câu 2 (C):** Vì $\sum g_i = 1$ và $s_i \in \{0, 1\}$ nên $\sum g_i s_i \in [0; 1]$ (Slide 4).
- **Câu 3 (B):** `ZONESCORE` duyệt đồng thời hai danh sách thẻ định vị như thuật toán giao; khi `docID(p1) = docID(p2)` thì gọi `WEIGHTEDZONE(p1, p2, g)` để tính điểm cho tài liệu đó (Slide 7).
- **Câu 4 (B):** Sai số bình phương $\varepsilon(g, \Phi_j) = (r(d_j, q_j) - \text{score}(d_j, q_j))^2$ (Slide 10).
- **Câu 5 (A):** Lấy đạo hàm tổng sai số $(n_{01r} + n_{10n})g^2 + (n_{10r} + n_{01n})(1-g)^2 + n_{00r} + n_{11n}$ rồi cho bằng $0$ cho $g^* = \frac{n_{10r} + n_{01n}}{n_{10r} + n_{10n} + n_{01r} + n_{01n}}$ (Slide 11).
- **Câu 6 (B):** Điểm số chỉ lấy hữu hạn tổ hợp từ các trọng số trường, dẫn đến nhiều tài liệu trùng điểm số (phân hạng thô) (Slide 21).
- **Câu 7 (B):** Mô hình túi từ bỏ qua thứ tự xuất hiện của các từ, chỉ quan tâm tần số xuất hiện (Slide 15).
- **Câu 8 (B):** Từ xuất hiện ở càng ít tài liệu ($df_t$ nhỏ) thì khả năng phân biệt nội dung giữa các tài liệu càng cao (Slide 16).
- **Câu 9 (B):** `tf` phản ánh thông tin cục bộ trong tài liệu $d$; `idf` phản ánh thông tin toàn cục trên toàn tập tài liệu (Slide 18).
- **Câu 10 (B):** Khoảng cách giữa hai véctơ chưa chuẩn hóa chịu ảnh hưởng mạnh bởi độ dài tài liệu; độ tương tự côsin khắc phục nhược điểm này (Slide 22).
- **Câu 11 (B):** Khi mọi tọa độ không âm, góc giữa hai véctơ nằm trong $[0^\circ; 90^\circ]$ nên côsin nằm trong $[0; 1]$ (Slide 23).
- **Câu 12 (B):** Với các véctơ đơn vị (độ dài bằng 1), $\cos(d_1, d_2) = \vec{v}(d_1) \cdot \vec{v}(d_2)$ (Slide 24).
- **Câu 13 (B):** `COSINESCORE(q)` chỉ chia `Scores[d]` cho `Length[d]`, không chia cho độ dài câu truy vấn vì mẫu số $|\vec{V}(q)|$ giống nhau với mọi tài liệu, không làm thay đổi thứ hạng (Slide 28–29).
- **Câu 14 (B):** Do $\vec{V}(q)$ không chia cho $|\vec{V}(q)|$, tích vô hướng $\vec{V}(q) \cdot \vec{v}(d)$ có thể vượt quá $1$ (Slide 28).
- **Câu 15 (B):** Hàm logarit tăng chậm hơn hàm tuyến tính nên giúp hãm mức tăng trưởng của $\text{tf}$ (Slide 31).
- **Câu 16 (A):** Tham số $a = 0{,}4$ hãm bớt phần tỉ lệ theo $\text{tf}/\text{tf}_{\max}(d)$ (tối đa $60\%$); phương pháp này kém hiệu quả nếu tài liệu có một từ xuất hiện nhiều bất thường làm $\text{tf}_{\max}(d)$ quá lớn (Slide 32).
- **Câu 17 (A):** Với $|\vec{x}| = |\vec{y}| = 1$, ta có $|\vec{x} - \vec{y}|^2 = |\vec{x}|^2 + |\vec{y}|^2 - 2\vec{x}\cdot\vec{y} = 2(1 - \vec{x}\cdot\vec{y})$. Do đó khoảng cách Ơclít càng nhỏ thì côsin càng lớn, cho cùng thứ hạng (Bài tập 7, Slide 35).
- **Câu 18 (B):** Trong mọi véctơ tài liệu, trọng số của từ ngoài từ vựng xem như bằng $0$, nên khi tính tích vô hướng từ này không đóng góp gì và có thể bỏ qua (Bài tập 6, Slide 35).
- **Câu 19 (A):** Tần số trong một tài liệu cộng dồn: $\text{tf}(\text{gốc}, d) = \text{tf}_1 + \text{tf}_2$. Còn $\text{df}$ là số tài liệu chứa ít nhất một trong hai từ, nên $\max(\text{df}_1, \text{df}_2) \le \text{df} \le \min(N, \text{df}_1 + \text{df}_2)$ (Bài tập 1, Slide 33).
- **Câu 20 (B):** Mỗi trường có thể áp dụng cách tính điểm Boole $s_i$ riêng phù hợp với đặc điểm trường đó (Bài tập 1, Slide 12).
- **Câu 21 (A):** Theo công thức đổi cơ số lôgarít $\log_{b_2}(x) = \frac{\log_{b_1}(x)}{\log_{b_1}(b_2)}$, mọi $\text{idf}$ và do đó mọi $\text{score}(q, d)$ đều nhân cùng một hằng số dương $\frac{1}{\log_{b_1} b_2}$, nên thứ tự phân hạng không đổi (Bài tập 4, Slide 20).
- **Câu 22 (A):** Với $1 \le df_t \le N$, tỉ số $\frac{N}{df_t} \in [1; N]$, suy ra $\text{idf}_t = \log_{10}\frac{N}{df_t} \in [0; \log_{10} N]$ (Bài tập 1, Slide 19).
- **Câu 23 (B):** Có 3 trường nên có $2^3 = 8$ tổ hợp $(s_1, s_2, s_3) \in \{0, 1\}^3$, nhưng hai tổ hợp $(1, 1, 0)$ và $(0, 0, 1)$ đều cho cùng giá trị $0{,}15 + 0{,}35 = 0{,}50$. Do đó chỉ có $7$ giá trị điểm số phân biệt là: $0;\, 0{,}15;\, 0{,}35;\, 0{,}50;\, 0{,}65;\, 0{,}85;\, 1{,}00$.
- **Câu 24 (A):** Đếm từ bảng: $n_{10r} = 2$ ($\Phi_2, \Phi_3$), $n_{10n} = 1$ ($\Phi_4$), $n_{01r} = 0$, $n_{01n} = 1$ ($\Phi_5$). Suy ra $g^* = \frac{2 + 1}{2 + 1 + 0 + 1} = \frac{3}{4} = 0{,}75$ và $1 - g^* = 0{,}25$.
- **Câu 25 (A):** Với $\Phi_2$: $\text{score} = 0{,}75 \times 1 + 0{,}25 \times 0 = 0{,}75$. Sai số $\varepsilon = (1 - 0{,}75)^2 = 0{,}25^2 = 0{,}0625$.
- **Câu 26 (A):** $\text{idf}_{\text{cloud}} = \log_{10}(10000/100) = 2$; $\text{idf}_{\text{edge}} = \log_{10}(10000/1000) = 1$; $\text{idf}_{\text{ai}} = \log_{10}(10000/10) = 3$; $\text{idf}_{\text{data}} = \log_{10}(10000/10000) = 0$.
- **Câu 27 (B):** Từ xuất hiện trong mọi tài liệu ($df = N$) có $\text{idf} = \log(1) = 0$, tương tự các từ dừng vì không giúp phân biệt tài liệu nào với tài liệu nào (Bài tập 2, Slide 19).
- **Câu 28 (A):** Nhân từng `tf` với `idf = (2, 1, 3, 0)`:
  - `D1`: $(3\times 2,\, 2\times 1,\, 0\times 3,\, 5\times 0) = (6,\, 2,\, 0,\, 0)$.
  - `D2`: $(0\times 2,\, 4\times 1,\, 2\times 3,\, 1\times 0) = (0,\, 4,\, 6,\, 0)$.
- **Câu 29 (A):** Tổng `tf-idf` của `cloud` và `ai`:
  - `D1`: $6 + 0 = 6$.
  - `D2`: $0 + 6 = 6$.
  - `D3`: $4\times 2 + 1\times 3 = 8 + 3 = 11$.
  Vậy `D3` ($11$) > `D1` ($6$) = `D2` ($6$).
- **Câu 30 (B):** $\text{wf} = 1 + \log_{10}(100) = 1 + 2 = 3$. Do đó $\text{wf-idf} = 3 \times 2 = 6$.
- **Câu 31 (B):** $\text{ntf}_{t,d} = 0{,}4 + (1 - 0{,}4) \times \frac{10}{20} = 0{,}4 + 0{,}6 \times 0{,}5 = 0{,}4 + 0{,}3 = 0{,}7$.
- **Câu 32 (A):** $|\vec{V}(D_A)| = \sqrt{3^2 + 4^2} = 5 \Rightarrow \vec{v}(D_A) = (0{,}6;\, 0{,}8;\, 0)$. $|\vec{V}(D_B)| = \sqrt{6^2 + 8^2} = 10 \Rightarrow \vec{v}(D_B) = (0;\, 0{,}6;\, 0{,}8)$.
- **Câu 33 (A):** $\cos(D_A, D_B) = 0{,}6 \times 0 + 0{,}8 \times 0{,}6 + 0 \times 0{,}8 = 0{,}48$.
- **Câu 34 (A):** $|\vec{V}(D_C)| = \sqrt{5^2 + 12^2} = 13 \Rightarrow \vec{v}(D_C) = \left(\frac{5}{13},\, \frac{12}{13},\, 0\right)$. Khi đó $\cos(D_A, D_C) = 0{,}6 \times \frac{5}{13} + 0{,}8 \times \frac{12}{13} = \frac{3 + 9{,}6}{13} = \frac{63}{65} \approx 0{,}9692 > 0{,}48$.
- **Câu 35 (A):** Tính $\vec{V}(q) \cdot \vec{v}(d) = v_{d,1} + v_{d,2}$:
  - $D_A$: $0{,}6 + 0{,}8 = 1{,}40$.
  - $D_B$: $0 + 0{,}6 = 0{,}60$.
  - $D_C$: $\frac{5}{13} + \frac{12}{13} = \frac{17}{13} \approx 1{,}3077$.
- **Câu 36 (A):** Chia cho $|\vec{V}(q)| = \sqrt{2}$ chỉ là nhân mọi điểm số với hằng số dương $\frac{1}{\sqrt{2}}$, nên thứ tự xếp hạng $D_A > D_C > D_B$ không thay đổi.
- **Câu 37 (A):** $|\vec{V}(D_1)| = \sqrt{6^2 + 2^2} = \sqrt{40} \approx 6{,}3246$; chia cho $\sqrt{40}$ được $(0{,}9487;\, 0{,}3162;\, 0;\, 0)$.
- **Câu 38 (B):** Véctơ đơn vị có chuẩn $L_2$ bằng $1$, tức tổng bình phương các thành phần bằng $1$ (Bài tập 3, Slide 33).
- **Câu 39 (A):**
  - $\vec{v}(D_1) \approx (0{,}9487;\, 0{,}3162;\, 0;\, 0) \Rightarrow \vec{V}(q)\cdot\vec{v}(D_1) \approx 0{,}9487 + 0{,}3162 = 1{,}2649$.
  - $|\vec{V}(D_3)| = \sqrt{8^2 + 3^2} = \sqrt{73} \approx 8{,}5440 \Rightarrow \vec{v}(D_3) = \left(\frac{8}{\sqrt{73}},\, 0,\, \frac{3}{\sqrt{73}},\, 0\right) \approx (0{,}9363;\, 0;\, 0{,}3511;\, 0)$. Do `edge` bằng $0$ trong `D3` nên điểm là $0{,}9363$.
- **Câu 40 (A):** Chiều dài của $\vec{V}(q) = (2,\, 1,\, 0,\, 0)$ là $\sqrt{2^2 + 1^2} = \sqrt{5}$, nên $\vec{v}(q) = \left(\frac{2}{\sqrt{5}},\, \frac{1}{\sqrt{5}},\, 0,\, 0\right) \approx (0{,}8944;\, 0{,}4472;\, 0;\, 0)$.
- **Câu 41 (A):**
  - Với $q_1 = (1, 0, 0)$: điểm của $D_A, D_C, D_B$ lần lượt là $0{,}6 > \frac{5}{13} \approx 0{,}3846 > 0 \Rightarrow D_A > D_C > D_B$.
  - Với $q_2 = (0, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}})$: điểm của $D_B$ là $\frac{1{,}4}{\sqrt{2}} \approx 0{,}9899$, của $D_C$ là $\frac{12}{13\sqrt{2}} \approx 0{,}6527$, của $D_A$ là $\frac{0{,}8}{\sqrt{2}} \approx 0{,}5657 \Rightarrow D_B > D_C > D_A$.
- **Câu 42 (A):** Áp dụng $|\vec{v}_q - \vec{v}_i|^2 = 2(1 - \cos_i) \Rightarrow \cos_i = 1 - \frac{|\vec{v}_q - \vec{v}_i|^2}{2}$:
  - Hạng 1 (`d1`): $1 - \frac{0{,}40^2}{2} = 1 - 0{,}08 = 0{,}9200$.
  - Hạng 2 (`d3`): $1 - \frac{0{,}60^2}{2} = 1 - 0{,}18 = 0{,}8200$.
- **Câu 43 (A):** Từ ngoài từ vựng không xuất hiện trong bất kỳ tài liệu nào của tập chỉ mục (tức thành phần tương ứng trên mọi tài liệu bằng $0$), nên bỏ qua từ này khi lập véctơ truy vấn trong không gian $M$ chiều.
- **Câu 44 (A):** Đổi từ $\log_{10}$ sang $\log_2$ tương ứng nhân thêm $\log_2 10 \approx 3{,}3219$: $4{,}5 \times 3{,}3219 \approx 14{,}95$ và $3{,}0 \times 3{,}3219 \approx 9{,}97$; tỉ số $\frac{14{,}95}{9{,}97} = 1{,}5$ không đổi.
- **Câu 45 (A):** Trong tài liệu $d$, $\text{tf}$ cộng dồn: $4 + 2 = 6$. Trên toàn tập, các tài liệu chứa `neural` hoặc `network` là `{doc1, doc2, doc3}` ($3$ tài liệu phân biệt, `doc2` chỉ tính 1 lần) $\Rightarrow \text{df} = 3$.
