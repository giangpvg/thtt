# Câu hỏi trắc nghiệm ôn tập: Hệ khuyến nghị (Phần 1 – Lọc cộng tác)

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/14-He khuyen nghi (phan 1).pdf`
- **Tổng số câu:** 35 câu (20 câu lý thuyết & công thức; 15 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Mục đích của **hệ khuyến nghị (recommender system)** là gì, và hai cách tiếp cận chính để xây dựng hệ khuyến nghị được giới thiệu trong bài giảng là gì?
   A. Gợi ý các đối tượng (sản phẩm, sách, tin tức, video...) cho người dùng dựa trên các ví dụ về sở thích của họ; hai cách tiếp cận chính là **lọc cộng tác** và **khuyến nghị dựa trên nội dung**.
   B. Phân cụm các trang web theo số lượng liên kết ngoài; hai cách tiếp cận là HITS và PageRank.
   C. Sắp xếp tài liệu theo từ khóa Boole; hai cách tiếp cận là `AND` và `OR`.
   D. Tóm tắt chuỗi email; hai cách tiếp cận là trích rút và trừu tượng.

**Câu 2.** Vì sao phương pháp **lọc cộng tác (collaborative filtering)** được sử dụng rất rộng rãi trên web (Slide 4)?
   A. Vì nó không cần bất kỳ dữ liệu đánh giá nào của người dùng.
   B. Vì nó **độc lập với kiểu hay nội dung** của các đối tượng cần gợi ý (chỉ cần dữ liệu đánh giá của người dùng về các đối tượng).
   C. Vì nó luôn biết trước nhãn phân loại nhị phân của mọi sản phẩm mới.
   D. Vì nó không bao giờ gặp vấn đề thưa dữ liệu.

**Câu 3.** Quy trình tổng quát của **lọc cộng tác dựa trên láng giềng người dùng (user-based collaborative filtering)** gồm các bước nào theo đúng thứ tự (Slide 6)?
   A. Gán trọng số độ tương tự cho các người dùng với người dùng đang xét $a$ $\rightarrow$ Chọn tập con người dùng láng giềng $\rightarrow$ Tính giá trị dự đoán kết hợp có trọng số $\rightarrow$ Gợi ý các đối tượng có giá trị dự đoán cao nhất.
   B. Tính trọng số $\text{tf-idf}$ cho mô tả sản phẩm $\rightarrow$ Lập chỉ mục ngược $\rightarrow$ Chạy thuật toán `INTERSECT`.
   C. Chọn ngẫu nhiên $k$ sản phẩm làm hạt giống $\rightarrow$ Chạy $k$-means $\rightarrow$ Gợi ý toàn bộ sản phẩm trong cụm.
   D. Chỉ gợi ý các sản phẩm mà người dùng $a$ đã đánh giá rồi.

**Câu 4.** Trong lọc cộng tác dựa trên người dùng, **hệ số tương quan Pearson** $c_{a,u}$ giữa người dùng $a$ và người dùng $u$ được tính theo công thức nào (với $m$ đối tượng chung)?
   A. $c_{a,u} = \dfrac{\text{covar}(r_a, r_u)}{\sigma_{r_a}\,\sigma_{r_u}}$, trong đó $\text{covar}(r_a, r_u) = \dfrac{\sum_{i=1}^m (r_{a,i} - \bar{r}_a)(r_{u,i} - \bar{r}_u)}{m}$
   B. $c_{a,u} = \sum_{i=1}^m |r_{a,i} - r_{u,i}|$
   C. $c_{a,u} = \dfrac{\sum_{i=1}^m r_{a,i}}{\sum_{i=1}^m r_{u,i}}$
   D. $c_{a,u} = \sigma_{r_a} \cdot \sigma_{r_u}$

**Câu 5.** Vì sao khi tính trọng số tương tự giữa hai người dùng $a$ và $u$, người ta thường bổ sung thêm **trọng số ý nghĩa (significance weighting)** $s_{a,u}$ vào $w_{a,u} = s_{a,u}\, c_{a,u}$?
   A. Vì không nên tin tưởng hoàn toàn vào giá trị tương quan cao tính được trên **quá ít** đối tượng cùng đánh giá $m$.
   B. Vì hệ số Pearson luôn lớn hơn $1$ nếu $m > 50$.
   C. Vì khi $m = 0$ thì $s_{a,u} = 1$.
   D. Để ép tất cả các trọng số trở thành số nguyên.

**Câu 6.** Theo công thức trọng số ý nghĩa ở Slide 9:
$$s_{a,u} = \begin{cases} 1 & \text{nếu } m > 50 \\ \dfrac{m}{50} & \text{nếu } m \le 50 \end{cases}$$
nếu người dùng $a$ và người dùng $u$ chỉ cùng đánh giá $m = 10$ đối tượng thì độ tin cậy $s_{a,u}$ giảm xuống còn bao nhiêu?
   A. $0{,}20$
   B. $0{,}50$
   C. $0{,}10$
   D. $1{,}00$

**Câu 7.** Hai cách phổ biến để **chọn tập láng giềng** cho người dùng $a$ (Slide 10) là gì?
   A. Chọn $n$ người dùng $u$ giống $a$ nhất dựa trên $w_{a,u}$, hoặc chọn tất cả người dùng có $w_{a,u}$ cao hơn một ngưỡng cho trước.
   B. Chọn toàn bộ người dùng có $c_{a,u} = -1$.
   C. Chọn ngẫu nhiên $5$ người dùng mới đăng ký tài khoản gần nhất.
   D. Chỉ chọn các người dùng chưa từng đánh giá đối tượng nào.

**Câu 8.** Trong công thức dự đoán đánh giá $p_{a,i}$ của lọc cộng tác dựa trên người dùng (Slide 11):
$$p_{a,i} = \bar{r}_a + \frac{\sum_{u=1}^n w_{a,u}(r_{u,i} - \bar{r}_u)}{\sum_{u=1}^n w_{a,u}}$$
vì sao ta phải trừ đi đánh giá trung bình $\bar{r}_u$ rồi cộng thêm $\bar{r}_a$ thay vì lấy trung bình có trọng số trực tiếp trên $r_{u,i}$?
   A. Vì mức độ **"khắt khe" (thang chấm điểm cao/thấp)** khi đánh giá của mỗi người dùng là khác nhau, nên tính dựa trên độ lệch so với trung bình cá nhân giúp công bằng và chính xác hơn.
   B. Vì nếu không trừ $\bar{r}_u$ thì mẫu số luôn bằng $0$.
   C. Vì $r_{u,i}$ không phải là giá trị số.
   D. Để kết quả dự đoán luôn nằm trong đoạn $[-1; 1]$.

**Câu 9.** Điểm khác biệt cốt lõi về đối tượng so sánh giữa **lọc cộng tác dựa trên đối tượng (item-based)** (Slide 12–13) và **lọc cộng tác dựa trên người dùng (user-based)** là gì?
   A. Item-based tìm $k$ **đối tượng $j$ tương tự** với đối tượng $i$ cần dự đoán (thay vì tìm những người dùng tương tự với $a$), rồi dự đoán dựa trên đánh giá của chính người dùng $u$ đối với các đối tượng $j$ đó.
   B. Item-based không cần dữ liệu đánh giá nào của người dùng $u$.
   C. Item-based luôn dùng thuật toán Naive Bayes trên mô tả văn bản.
   D. User-based chỉ gợi ý được tối đa 1 đối tượng.

**Câu 10.** Trong lọc cộng tác dựa trên đối tượng (Slide 12), khi biểu diễn mỗi đối tượng $j$ bằng véctơ các đánh giá của tất cả người dùng $U$ để tính độ tương tự côsin điều chỉnh (adjusted cosine):
$$\text{sim}(i, j) = \frac{\sum_{u \in U}(r_{u,i} - \bar{r}_u)(r_{u,j} - \bar{r}_u)}{\sqrt{\sum_{u \in U}(r_{u,i} - \bar{r}_u)^2}\sqrt{\sum_{u \in U}(r_{u,j} - \bar{r}_u)^2}}$$
mỗi giá trị đánh giá $r_{u,j}$ được chuẩn hóa bằng cách nào?
   A. Trừ đi đánh giá trung bình $\bar{r}_u$ của chính người dùng $u$.
   B. Trừ đi đánh giá trung bình của đối tượng $j$.
   C. Chia cho tổng số đối tượng trên hệ thống.
   D. Cộng thêm $1$ vào mọi đánh giá.

**Câu 11.** Công thức dự đoán đánh giá $p(u, i)$ trong lọc cộng tác dựa trên đối tượng (với $J$ là tập $k$ đối tượng giống $i$ nhất) ở Slide 13 là gì?
   A. $p(u, i) = \dfrac{\sum_{j \in J} r_{u,j} \times \text{sim}(i, j)}{\sum_{j \in J} \text{sim}(i, j)}$
   B. $p(u, i) = \dfrac{\sum_{j \in J} \text{sim}(i, j)}{|J|}$
   C. $p(u, i) = \bar{r}_i + \sum_{j \in J} r_{u,j}$
   D. $p(u, i) = \max_{j \in J} r_{u,j}$

**Câu 12.** Vấn đề **khởi động nguội (cold start)** trong lọc cộng tác (Slide 14) là gì?
   A. Không tìm được người dùng láng giềng vì khi mới đưa hệ thống vào vận hành có quá ít người dùng (chưa đủ dữ liệu để tìm người dùng tương quan cao).
   B. Máy chủ bị quá nhiệt khi chạy công thức Pearson.
   C. Các người dùng đồng loạt xóa tài khoản.
   D. Hệ thống chỉ gợi ý được các đối tượng miễn phí.

**Câu 13.** Vấn đề **người đánh giá đầu tiên (first rater)** trong lọc cộng tác (Slide 14) mô tả tình huống nào?
   A. Không thể gợi ý một **đối tượng mới** chưa từng được ai đánh giá trước đây (ví dụ một sản phẩm vừa mới tung lên cửa hàng trực tuyến).
   B. Người dùng đầu tiên đăng ký luôn nhận được mọi sản phẩm miễn phí.
   C. Chỉ người dùng đánh giá đầu tiên mới xem được gợi ý.
   D. Hệ thống chỉ lấy đánh giá của người dùng đầu tiên và bỏ qua tất cả người khác.

**Câu 14.** Vấn đề **ma trận thưa (sparsity)** trong lọc cộng tác xảy ra khi nào và gây hệ quả gì?
   A. Khi hệ thống có quá nhiều đối tượng mà mỗi người dùng chỉ đánh giá rất ít trong số đó, khiến ma trận người dùng–đối tượng có quá ít giá trị khác $0$, dẫn đến **khó tìm được những người dùng đã cùng đánh giá** một tập đối tượng chung.
   B. Khi toàn bộ người dùng đánh giá đầy đủ $100\%$ các đối tượng.
   C. Khi ma trận có số hàng nhiều hơn $10$.
   D. Khi sử dụng công thức Pearson thay cho côsin.

**Câu 15.** Vấn đề **thiên kiến phổ biến (popularity bias)** trong lọc cộng tác (Slide 14) là gì?
   A. Có khuynh hướng chỉ gợi ý những đối tượng **phổ biến** (được nhiều người đánh giá cao) và **không gợi ý tốt cho những người có sở thích riêng biệt** (độc đáo).
   B. Luôn ẩn các sản phẩm bán chạy nhất khỏi trang chủ.
   C. Chỉ gợi ý các đối tượng chưa có ai mua.
   D. Chỉ hoạt động khi có ít hơn 5 người dùng.

**Câu 16.** Trong hệ số tương quan Pearson $c_{a,u} = \frac{\text{covar}(r_a, r_u)}{\sigma_{r_a}\sigma_{r_u}}$, giá trị của $c_{a,u}$ nằm trong đoạn nào (khi $\sigma_{r_a}, \sigma_{r_u} > 0$)?
   A. $[0;\, 1]$
   B. $[-1;\, 1]$
   C. $[0;\, +\infty)$
   D. $[-50;\, 50]$

**Câu 17.** Nếu người dùng $u$ luôn chấm điểm theo quy luật **ngược hẳn** với người dùng $a$ (những thứ $a$ thích thì $u$ ghét và ngược lại), thì hệ số tương quan Pearson $c_{a,u}$ giữa họ sẽ như thế nào?
   A. Dương và gần $+1$
   B. Bằng $0$
   C. Âm và gần $-1$
   D. Lớn hơn $1$

**Câu 18.** Giả sử người dùng $a$ thường chấm điểm trong dải $1\text{--}3$ (khắt khe), còn người dùng $u$ luôn chấm cao hơn đúng $2$ điểm cho mọi đối tượng (trong dải $3\text{--}5$). Khi tính hệ số tương quan Pearson $c_{a,u}$ trên các đối tượng chung, kết quả bằng bao nhiêu?
   A. $c_{a,u} = +1$ (tương quan tuyến tính thuận hoàn toàn vì biến thiên cùng chiều y hệt nhau sau khi trừ trung bình cá nhân).
   B. $c_{a,u} = 0$ (vì điểm số tuyệt đối không giống nhau).
   C. $c_{a,u} = -1$.
   D. $c_{a,u} = +2$.

**Câu 19.** Trong ví dụ minh họa lọc cộng tác ở Slide 5, cơ sở dữ liệu lưu điểm của các người dùng cho các mục `A, B, C, ..., Z`. Khi người dùng đang xét đã đánh giá `A: 9`, `B: 3`, `Z: 5` (chưa đánh giá `C`) và hệ thống khớp được láng giềng tương quan cao có `A: 10, B: 4, C: 8, Z: 1`, đối tượng nào được trích xuất để gợi ý?
   A. `A`
   B. `B`
   C. `C` (vì người dùng đang xét chưa đánh giá `C`, còn láng giềng tương tự đánh giá `C` rất cao)
   D. `Z`

**Câu 20.** Vì sao lọc cộng tác gặp bất lợi hơn **khuyến nghị dựa trên nội dung** khi hệ thống mới ra mắt một cuốn sách hoàn toàn mới chưa có lượt đánh giá nào?
   A. Vì lọc cộng tác không thể gợi ý đối tượng chưa từng được đánh giá (lỗi *first rater*), trong khi khuyến nghị dựa trên nội dung vẫn có thể khai thác văn bản/thông tin mô tả của cuốn sách đó.
   B. Vì lọc cộng tác không lưu được tên sách.
   C. Vì sách mới không có trọng số $\text{tf-idf}$.
   D. Vì công thức Pearson chỉ áp dụng cho video.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Tính trung bình, hiệp phương sai, độ lệch chuẩn và hệ số tương quan Pearson

**Dữ liệu cho Câu 21 – Câu 25:**
Trên $m = 4$ đối tượng chung (`Item 1` đến `Item 4`), bảng điểm đánh giá (thang $1\text{--}6$) của người dùng đang xét $a$ và $3$ người dùng $u_1, u_2, u_3$ như sau:

| Người dùng | `Item 1` | `Item 2` | `Item 3` | `Item 4` |
| :--- | :---: | :---: | :---: | :---: |
| **$a$** | $4$ | $2$ | $5$ | $1$ |
| **$u_1$** | $5$ | $3$ | $6$ | $2$ |
| **$u_2$** | $2$ | $4$ | $1$ | $5$ |
| **$u_3$** | $3$ | $1$ | $5$ | $3$ |

**Câu 21.** Đánh giá trung bình $\bar{r}_a$, $\bar{r}_{u_1}$ và $\bar{r}_{u_2}$ lần lượt bằng bao nhiêu?
   A. $\bar{r}_a = 3{,}0$; $\bar{r}_{u_1} = 4{,}0$; $\bar{r}_{u_2} = 3{,}0$
   B. $\bar{r}_a = 3{,}0$; $\bar{r}_{u_1} = 3{,}0$; $\bar{r}_{u_2} = 3{,}0$
   C. $\bar{r}_a = 4{,}0$; $\bar{r}_{u_1} = 4{,}0$; $\bar{r}_{u_2} = 3{,}0$
   D. $\bar{r}_a = 2{,}5$; $\bar{r}_{u_1} = 4{,}0$; $\bar{r}_{u_2} = 3{,}5$

**Câu 22.** Tính hiệp phương sai $\text{covar}(r_a, r_{u_1})$ và độ lệch chuẩn $\sigma_{r_a}$, $\sigma_{r_{u_1}}$ theo đúng công thức Slide 8 (chia cho $m = 4$):
   A. $\text{covar}(r_a, r_{u_1}) = 2{,}5$; $\sigma_{r_a} = \sigma_{r_{u_1}} = \sqrt{2{,}5} \approx 1{,}5811$
   B. $\text{covar}(r_a, r_{u_1}) = 10{,}0$; $\sigma_{r_a} = \sigma_{r_{u_1}} = \sqrt{10} \approx 3{,}1623$
   C. $\text{covar}(r_a, r_{u_1}) = 2{,}5$; $\sigma_{r_a} = 1{,}5$; $\sigma_{r_{u_1}} = 2{,}0$
   D. $\text{covar}(r_a, r_{u_1}) = 1{,}5$; $\sigma_{r_a} = \sigma_{r_{u_1}} = \sqrt{2{,}5}$

**Câu 23.** Giá trị hệ số tương quan Pearson $c_{a, u_1}$ và $c_{a, u_2}$ lần lượt bằng bao nhiêu?
   A. $c_{a, u_1} = +1{,}0$ và $c_{a, u_2} = -1{,}0$
   B. $c_{a, u_1} = +0{,}8$ và $c_{a, u_2} = -0{,}8$
   C. $c_{a, u_1} = +1{,}0$ và $c_{a, u_2} = 0{,}0$
   D. $c_{a, u_1} = +0{,}5$ và $c_{a, u_2} = -1{,}0$

**Câu 24.** Tính hệ số tương quan Pearson $c_{a, u_3}$ giữa người dùng $a$ và người dùng $u_3$:
   A. $c_{a, u_3} = \dfrac{1{,}5}{\sqrt{2{,}5}\cdot\sqrt{2}} = \dfrac{3}{\sqrt{20}} \approx 0{,}6708$
   B. $c_{a, u_3} = 1{,}0000$
   C. $c_{a, u_3} = \dfrac{1{,}5}{2{,}5} = 0{,}6000$
   D. $c_{a, u_3} = -0{,}6708$

**Câu 25.** Nếu có áp dụng thêm **trọng số ý nghĩa** $s_{a, u}$ (Slide 9, ngưỡng $50$) cho $m = 4$ đối tượng chung này, trọng số sau hiệu chỉnh $w_{a, u_1}$ và $w_{a, u_3}$ lần lượt bằng bao nhiêu?
   A. $w_{a, u_1} = 0{,}08$ và $w_{a, u_3} \approx 0{,}0537$
   B. $w_{a, u_1} = 1{,}00$ và $w_{a, u_3} \approx 0{,}6708$
   C. $w_{a, u_1} = 0{,}20$ và $w_{a, u_3} \approx 0{,}1342$
   D. $w_{a, u_1} = 0{,}50$ và $w_{a, u_3} \approx 0{,}3354$

---

### Dạng 2: Dự đoán đánh giá theo Lọc cộng tác dựa trên người dùng (User-based)

**Dữ liệu cho Câu 26 – Câu 28:**
Cần dự đoán điểm đánh giá $p_{a, i}$ của người dùng $a$ đối với đối tượng $i$. Biết đánh giá trung bình của $a$ là $\bar{r}_a = 3{,}5$. Ta chọn được $2$ người dùng láng giềng có trọng số tương tự cao nhất là $u_1$ và $u_2$:
- Người dùng $u_1$: $w_{a, u_1} = 0{,}8$, $\bar{r}_{u_1} = 4{,}0$, đánh giá cho đối tượng $i$ là $r_{u_1, i} = 5$.
- Người dùng $u_2$: $w_{a, u_2} = 0{,}2$, $\bar{r}_{u_2} = 3{,}0$, đánh giá cho đối tượng $i$ là $r_{u_2, i} = 2$.

**Câu 26.** Theo công thức dự đoán ở Slide 11:
$$p_{a, i} = \bar{r}_a + \frac{\sum_{u=1}^n w_{a, u}(r_{u, i} - \bar{r}_u)}{\sum_{u=1}^n w_{a, u}}$$
giá trị $p_{a, i}$ dự đoán bằng bao nhiêu?
   A. $4{,}1$
   B. $4{,}4$
   C. $3{,}5$
   D. $3{,}9$

**Câu 27.** Nếu người ta **quên** trừ trung bình cá nhân (tính sai bằng $\frac{\sum w_{a,u} r_{u,i}}{\sum w_{a,u}}$) trên dữ liệu ở Câu 26, kết quả dự đoán sai lệch thành bao nhiêu?
   A. $4{,}4$ (lệch $+0{,}3$ so với $4{,}1$ vì $u_1$ vốn là người chấm hào phóng $\bar{r}_{u_1} = 4{,}0 > \bar{r}_a = 3{,}5$).
   B. $4{,}1$ (không đổi).
   C. $3{,}5$.
   D. $3{,}8$.

**Câu 28.** Giả sử cả $u_1$ và $u_2$ đều đánh giá đối tượng $i$ đúng bằng mức trung bình cá nhân của họ ($r_{u_1, i} = \bar{r}_{u_1} = 4{,}0$ và $r_{u_2, i} = \bar{r}_{u_2} = 3{,}0$). Khi đó công thức ở Câu 26 sẽ dự đoán $p_{a, i}$ bằng bao nhiêu?
   A. Đúng bằng $\bar{r}_a = 3{,}5$
   B. Bằng $3{,}8$
   C. Bằng $3{,}5 + 0{,}8 = 4{,}3$
   D. Bằng $0$

---

### Dạng 3: Lọc cộng tác dựa trên đối tượng (Item-based) (tương tự Slides 12–13)

**Dữ liệu cho Câu 29 – Câu 32:**
Cho bảng điểm đánh giá của $2$ người dùng $u_1$ (có trung bình $\bar{r}_{u_1} = 3{,}0$) và $u_2$ (có trung bình $\bar{r}_{u_2} = 4{,}0$) đối với hai đối tượng $i$ và $j$:
- Người dùng $u_1$: $r_{u_1, i} = 5$, $r_{u_1, j} = 4$
- Người dùng $u_2$: $r_{u_2, i} = 3$, $r_{u_2, j} = 2$

**Câu 29.** Sau khi chuẩn hóa bằng cách trừ đi đánh giá trung bình của từng người dùng ($r_{u, \cdot} - \bar{r}_u$), véctơ biểu diễn của đối tượng $i$ và đối tượng $j$ (theo thứ tự $(u_1, u_2)$) lần lượt là gì?
   A. Đối tượng $i$: $(+2,\, -1)$; Đối tượng $j$: $(+1,\, -2)$
   B. Đối tượng $i$: $(5,\, 3)$; Đối tượng $j$: $(4,\, 2)$
   C. Đối tượng $i$: $(+1,\, -1)$; Đối tượng $j$: $(+1,\, -1)$
   D. Đối tượng $i$: $(+2,\, +1)$; Đối tượng $j$: $(-1,\, -2)$

**Câu 30.** Tính độ tương tự côsin điều chỉnh $\text{sim}(i, j)$ giữa hai đối tượng $i$ và $j$ theo công thức Slide 12:
   A. $0{,}80$
   B. $0{,}60$
   C. $0{,}96$
   D. $0{,}40$

**Câu 31.** Bây giờ xét người dùng $u$ đã đánh giá $2$ đối tượng tương tự nhất với đối tượng $i$ là $J = \{j_1, j_2\}$:
- $\text{sim}(i, j_1) = 0{,}80$, $r_{u, j_1} = 5$
- $\text{sim}(i, j_2) = 0{,}20$, $r_{u, j_2} = 2$

Áp dụng công thức dự đoán ở Slide 13: $p(u, i) = \dfrac{\sum_{j \in J} r_{u,j}\times\text{sim}(i, j)}{\sum_{j \in J}\text{sim}(i, j)}$, giá trị dự đoán $p(u, i)$ bằng bao nhiêu?
   A. $4{,}4$
   B. $3{,}5$
   C. $4{,}0$
   D. $4{,}2$

**Câu 32.** Trong hệ thống thương mại điện tử có $10.000$ người dùng và $100.000$ sản phẩm, nhưng trung bình mỗi người dùng chỉ mới đánh giá khoảng $5$ sản phẩm. Ma trận đánh giá người dùng–đối tượng có bao nhiêu ô, và tỉ lệ phần trăm các ô **đã có đánh giá** xấp xỉ bao nhiêu (minh họa vấn đề ma trận thưa)?
   A. $1$ tỉ ô; chỉ có khoảng $50.000 / 1.000.000.000 = 0{,}005\%$ ô có giá trị đánh giá (cực kỳ thưa).
   B. $1$ triệu ô; khoảng $50\%$ ô có giá trị.
   C. $1$ tỉ ô; khoảng $5\%$ ô có giá trị.
   D. $110.000$ ô; khoảng $0{,}5\%$ ô có giá trị.

---

### Dạng 4: Nhận diện các vấn đề thực tế của Lọc cộng tác (Slide 14)

**Câu 33.** Một cửa hàng trực tuyến vừa đăng bán một mẫu tai nghe hoàn toàn mới chưa có bất kỳ lượt mua hay đánh giá nào từ người dùng. Do đó, hệ thống lọc cộng tác không thể đưa mẫu tai nghe này vào danh sách gợi ý cho khách hàng. Hiện tượng này minh họa cho vấn đề nào?
   A. Người đánh giá đầu tiên (first rater)
   B. Thiên kiến phổ biến (popularity bias)
   C. Trọng số ý nghĩa vượt ngưỡng $50$
   D. Mức độ khắt khe khi chấm điểm

**Câu 34.** Một nền tảng xem phim mới xây dựng chỉ mới thu hút được $15$ người dùng đăng ký và chấm điểm vài bộ phim, nên khi người dùng thứ $16$ tham gia, hệ thống hầu như không tìm được láng giềng nào có tương quan tin cậy để gợi ý. Hiện tượng này thuộc về vấn đề nào theo đúng phân loại ở Slide 14?
   A. Khởi động nguội (cold start)
   B. Người đánh giá đầu tiên (first rater)
   C. Thiên kiến phổ biến (popularity bias)
   D. Quá tải tính toán Pearson

**Câu 35.** Một người dùng có gu âm nhạc rất kén chọn (chỉ thích các bản nhạc cổ điển hiếm gặp), nhưng hệ thống lọc cộng tác liên tục đề xuất cho người này các bản hit nhạc pop đại chúng đứng đầu bảng xếp hạng. Hiện tượng này phản ánh vấn đề nào của lọc cộng tác?
   A. Thiên kiến phổ biến (popularity bias)
   B. Người đánh giá đầu tiên (first rater)
   C. Khởi động nguội (cold start)
   D. Sai số làm tròn độ lệch chuẩn

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | A | **10** | A | **19** | C | **28** | A |
| **2** | B | **11** | A | **20** | A | **29** | A |
| **3** | A | **12** | A | **21** | A | **30** | A |
| **4** | A | **13** | A | **22** | A | **31** | A |
| **5** | A | **14** | A | **23** | A | **32** | A |
| **6** | A | **15** | A | **24** | A | **33** | A |
| **7** | A | **16** | B | **25** | A | **34** | A |
| **8** | A | **17** | C | **26** | A | **35** | A |
| **9** | A | **18** | A | **27** | A | | |

### Giải thích từng câu

- **Câu 1 (A):** Hệ khuyến nghị gợi ý đối tượng phù hợp sở thích người dùng; hai hướng chính là lọc cộng tác và khuyến nghị dựa trên nội dung (Slide 2).
- **Câu 2 (B):** Lọc cộng tác độc lập với kiểu hoặc nội dung của đối tượng (Slide 4).
- **Câu 3 (A):** Quy trình 4 bước của lọc cộng tác dựa trên láng giềng: gán trọng số $\to$ chọn tập láng giềng $\to$ dự đoán kết hợp có trọng số $\to$ gợi ý điểm dự đoán cao nhất (Slide 6).
- **Câu 4 (A):** Công thức hệ số tương quan Pearson $c_{a,u} = \frac{\text{covar}(r_a, r_u)}{\sigma_{r_a}\sigma_{r_u}}$ (Slide 7–8).
- **Câu 5 (A):** Tránh tin cậy quá mức vào tương quan tính trên quá ít đối tượng đánh giá chung $m$ (Slide 9).
- **Câu 6 (A):** Với $m = 10 \le 50$, $s_{a,u} = \frac{10}{50} = 0{,}20$ (Slide 9).
- **Câu 7 (A):** Chọn $n$ người dùng giống $a$ nhất theo $w_{a,u}$, hoặc chọn tất cả người dùng có trọng số vượt ngưỡng (Slide 10).
- **Câu 8 (A):** Trừ trung bình cá nhân giúp chuẩn hóa sự khác biệt về độ "khắt khe" khi chấm điểm giữa các người dùng (Slide 11).
- **Câu 9 (A):** Item-based tìm $k$ đối tượng giống $i$ nhất rồi dựa trên đánh giá của chính người dùng $u$ cho các đối tượng đó (Slide 12–13).
- **Câu 10 (A):** Chuẩn hóa mỗi đánh giá $r_{u,j}$ bằng cách trừ đi đánh giá trung bình $\bar{r}_u$ của người dùng $u$ (Slide 12).
- **Câu 11 (A):** $p(u, i) = \frac{\sum_{j \in J} r_{u,j}\times\text{sim}(i, j)}{\sum_{j \in J}\text{sim}(i, j)}$ (Slide 13).
- **Câu 12 (A):** Khởi động nguội là khi hệ thống mới vận hành có ít người dùng nên khó tìm người dùng tương quan cao (Slide 14).
- **Câu 13 (A):** Người đánh giá đầu tiên (first rater) là không gợi ý được đối tượng mới chưa từng có ai đánh giá (Slide 14).
- **Câu 14 (A):** Ma trận thưa là khi có quá nhiều đối tượng khiến ma trận đánh giá rất thưa, khó tìm người dùng cùng đánh giá đối tượng (Slide 14).
- **Câu 15 (A):** Thiên kiến phổ biến là khuynh hướng gợi ý các đối tượng phổ biến và không phục vụ tốt người có sở thích riêng biệt (Slide 14).
- **Câu 16 (B):** Hệ số tương quan Pearson luôn nằm trong $[-1;\, 1]$.
- **Câu 17 (C):** Tương quan nghịch hoàn toàn cho $c_{a,u}$ âm, tiến gần $-1$.
- **Câu 18 (A):** Khi trừ trung bình cá nhân, hiệu $r_{u,i} - \bar{r}_u$ bằng đúng $r_{a,i} - \bar{r}_a$, nên tương quan Pearson $c_{a,u} = +1$.
- **Câu 19 (C):** Gợi ý mục `C` vì người dùng đang xét chưa đánh giá `C` trong khi láng giềng tương quan cao chấm `C: 8` (Slide 5).
- **Câu 20 (A):** Lọc cộng tác bị kẹt lỗi *first rater* với sản phẩm mới chưa có đánh giá, còn khuyến nghị dựa trên nội dung vẫn dùng được đặc trưng mô tả của sản phẩm.
- **Câu 21 (A):**
  - $\bar{r}_a = (4+2+5+1)/4 = 12/4 = 3{,}0$.
  - $\bar{r}_{u_1} = (5+3+6+2)/4 = 16/4 = 4{,}0$.
  - $\bar{r}_{u_2} = (2+4+1+5)/4 = 12/4 = 3{,}0$.
- **Câu 22 (A):** Véctơ độ lệch của $a$ và $u_1$ đều là $(+1, -1, +2, -2)$:
  - $\text{covar}(r_a, r_{u_1}) = \frac{1\cdot 1 + (-1)(-1) + 2\cdot 2 + (-2)(-2)}{4} = \frac{10}{4} = 2{,}5$.
  - $\sigma_{r_a} = \sigma_{r_{u_1}} = \sqrt{\frac{1 + 1 + 4 + 4}{4}} = \sqrt{2{,}5} \approx 1{,}5811$.
- **Câu 23 (A):**
  - $c_{a, u_1} = \frac{2{,}5}{\sqrt{2{,}5}\cdot\sqrt{2{,}5}} = +1{,}0$.
  - Độ lệch của $u_2$ là $(-1, +1, -2, +2)$ (đối dấu hoàn toàn với $a$), nên $\text{covar}(r_a, r_{u_2}) = -2{,}5 \Rightarrow c_{a, u_2} = -1{,}0$.
- **Câu 24 (A):** Với $u_3$: $\bar{r}_{u_3} = (3+1+5+3)/4 = 3{,}0$, độ lệch $(0, -2, +2, 0)$.
  - $\text{covar}(r_a, r_{u_3}) = \frac{1(0) + (-1)(-2) + 2(2) + (-2)(0)}{4} = \frac{6}{4} = 1{,}5$.
  - $\sigma_{r_{u_3}} = \sqrt{\frac{0 + 4 + 4 + 0}{4}} = \sqrt{2}$.
  - $c_{a, u_3} = \frac{1{,}5}{\sqrt{2{,}5}\cdot\sqrt{2}} = \frac{1{,}5}{\sqrt{5}} = \frac{3}{\sqrt{20}} \approx 0{,}6708$.
- **Câu 25 (A):** Vì $m = 4 \le 50 \Rightarrow s_{a,u} = 4/50 = 0{,}08$. Vậy $w_{a,u_1} = 0{,}08 \times 1{,}0 = 0{,}08$; $w_{a,u_3} \approx 0{,}08 \times 0{,}6708 \approx 0{,}0537$.
- **Câu 26 (A):** $p_{a, i} = 3{,}5 + \frac{0{,}8(5 - 4{,}0) + 0{,}2(2 - 3{,}0)}{0{,}8 + 0{,}2} = 3{,}5 + \frac{0{,}8 - 0{,}2}{1{,}0} = 4{,}1$.
- **Câu 27 (A):** Nếu quên trừ trung bình cá nhân: $\frac{0{,}8(5) + 0{,}2(2)}{0{,}8 + 0{,}2} = 4{,}0 + 0{,}4 = 4{,}4$.
- **Câu 28 (A):** Khi $r_{u,i} = \bar{r}_u$, mọi số hạng $(r_{u,i} - \bar{r}_u) = 0$, nên $p_{a,i} = \bar{r}_a + 0 = 3{,}5$.
- **Câu 29 (A):**
  - Đối tượng $i$: $(r_{u_1, i} - \bar{r}_{u_1},\, r_{u_2, i} - \bar{r}_{u_2}) = (5 - 3,\, 3 - 4) = (+2,\, -1)$.
  - Đối tượng $j$: $(r_{u_1, j} - \bar{r}_{u_1},\, r_{u_2, j} - \bar{r}_{u_2}) = (4 - 3,\, 2 - 4) = (+1,\, -2)$.
- **Câu 30 (A):** $\text{sim}(i, j) = \frac{2\cdot 1 + (-1)(-2)}{\sqrt{2^2 + (-1)^2}\sqrt{1^2 + (-2)^2}} = \frac{2 + 2}{\sqrt{5}\cdot\sqrt{5}} = \frac{4}{5} = 0{,}80$.
- **Câu 31 (A):** $p(u, i) = \frac{5\times 0{,}80 + 2\times 0{,}20}{0{,}80 + 0{,}20} = \frac{4{,}0 + 0{,}4}{1{,}0} = 4{,}4$.
- **Câu 32 (A):** Tổng số ô là $10.000 \times 100.000 = 1$ tỉ ô; tổng số đánh giá là $10.000 \times 5 = 50.000$, chiếm $\frac{50.000}{1.000.000.000} = 0{,}005\%$.
- **Câu 33 (A):** Sản phẩm mới chưa từng có đánh giá là tình huống *người đánh giá đầu tiên (first rater)* (Slide 14).
- **Câu 34 (A):** Hệ thống mới triển khai có quá ít người dùng để tìm láng giềng tương quan là vấn đề *khởi động nguội (cold start)* (Slide 14).
- **Câu 35 (A):** Gợi ý theo số đông, bỏ qua sở thích riêng biệt là vấn đề *thiên kiến phổ biến (popularity bias)* (Slide 14).
