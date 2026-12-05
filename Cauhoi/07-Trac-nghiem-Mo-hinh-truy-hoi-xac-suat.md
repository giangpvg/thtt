# Câu hỏi trắc nghiệm ôn tập: Mô hình truy hồi xác suất (BIM & BM25)

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/07-Mo hinh truy hoi xac suat.pptx`
- **Tổng số câu:** 40 câu (22 câu lý thuyết & công thức; 18 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Công thức

**Câu 1.** Trong bài toán truy hồi xác suất, mục tiêu cơ bản là tính đại lượng nào để phân hạng các tài liệu trả về cho một câu truy vấn?
   A. $p(R = 1 \mid \vec{x})$ — xác suất tài liệu $\vec{x}$ phù hợp với câu truy vấn đang xét, rồi xếp hạng theo thứ tự giảm dần.
   B. $p(\vec{x})$ — xác suất xuất hiện của tài liệu $\vec{x}$ trong ngôn ngữ tự nhiên.
   C. Tổng số từ trong tài liệu $\vec{x}$.
   D. Khoảng cách Ơclít giữa $\vec{x}$ và tài liệu đầu tiên.

**Câu 2.** Theo công thức nhắc lại trong bài giảng, **Odds** của một sự kiện $A$, ký hiệu $O(A)$, được định nghĩa như thế nào?
   A. $O(A) = p(A) \cdot (1 - p(A))$
   B. $O(A) = \dfrac{p(A)}{p(\bar{A})} = \dfrac{p(A)}{1 - p(A)}$
   C. $O(A) = \dfrac{1 - p(A)}{p(A)}$
   D. $O(A) = \log p(A)$

**Câu 3.** Hai từ khóa **"Nhị phân"** và **"Độc lập"** trong tên gọi **Mô hình độc lập nhị phân (Binary Independence Model – BIM)** có ý nghĩa gì?
   A. Các tài liệu chỉ được phân làm 2 cụm; các cụm độc lập về mặt thời gian.
   B. Tài liệu được biểu diễn bằng véctơ nhị phân $x_i \in \{0, 1\}$ (từ $i$ có mặt hay vắng mặt), và giả thiết các từ xuất hiện/vắng mặt trong tài liệu **độc lập** với nhau.
   C. Điểm số của tài liệu chỉ nhận giá trị $0$ hoặc $1$.
   D. Mỗi câu truy vấn chỉ được chứa tối đa $2$ từ độc lập nhau.

**Câu 4.** Trong mô hình BIM, với điều kiện dựa trên Odds $O(R \mid q, \vec{x}) = \dfrac{p(R=1 \mid q, \vec{x})}{p(R=0 \mid q, \vec{x})}$, khi nào một tài liệu $\vec{x}$ được xem là phù hợp với câu truy vấn $q$?
   A. Khi $O(R \mid q, \vec{x}) < 0$
   B. Khi $O(R \mid q, \vec{x}) = 0$
   C. Khi $O(R \mid q, \vec{x}) > 1$
   D. Khi $O(R \mid q, \vec{x}) < 1$

**Câu 5.** Khi biến đổi $O(R \mid q, \vec{x})$ bằng định lý Bayes và giả thiết độc lập giữa các từ:
$$O(R \mid q, \vec{x}) = \frac{p(R=1 \mid q)}{p(R=0 \mid q)} \cdot \prod_{i=1}^n \frac{p(x_i \mid R=1, q)}{p(x_i \mid R=0, q)}$$
thành phần thứ nhất $\dfrac{p(R=1 \mid q)}{p(R=0 \mid q)} = O(R \mid q)$ đóng vai trò gì khi xếp hạng các tài liệu cho một câu truy vấn $q$?
   A. Phụ thuộc trực tiếp vào độ dài từng tài liệu $d$.
   B. Là **hằng số** đối với câu truy vấn $q$ đang xét (không phụ thuộc vào tài liệu $\vec{x}$), nên không ảnh hưởng đến thứ tự xếp hạng các tài liệu.
   C. Là trọng số $\text{tf-idf}$ của từng từ trong câu truy vấn.
   D. Là đại lượng duy nhất cần ước lượng cho mỗi cặp $(q, \vec{x})$.

**Câu 6.** Trong mô hình BIM, ta đặt $p_i = p(x_i = 1 \mid R=1, q)$ và $r_i = p(x_i = 1 \mid R=0, q)$. Với những từ **không xuất hiện** trong câu truy vấn ($q_i = 0$), mô hình BIM đặt giả thiết gì để rút gọn tích?
   A. $p_i = 1$ và $r_i = 0$
   B. $p_i = r_i$ (tỉ số đóng góp bằng $1$, nên có thể loại khỏi tích)
   C. $p_i + r_i = 1$
   D. $p_i = 0$ và $r_i = 1$

**Câu 7.** Sau khi biến đổi và tách riêng phần phụ thuộc vào $\vec{x}$, biểu thức của $O(R \mid q, \vec{x})$ trở thành:
$$O(R \mid q, \vec{x}) = O(R \mid q) \cdot \prod_{x_i = q_i = 1} \frac{p_i(1 - r_i)}{r_i(1 - p_i)} \cdot \prod_{q_i = 1} \frac{1 - p_i}{1 - r_i}$$
Trong 3 thừa số ở vế phải, thừa số nào là **lượng duy nhất** thay đổi theo từng tài liệu và cần ước lượng để phân hạng?
   A. $O(R \mid q)$
   B. $\displaystyle \prod_{x_i = q_i = 1} \frac{p_i(1 - r_i)}{r_i(1 - p_i)}$ (tức tích trên các từ truy vấn có mặt trong tài liệu)
   C. $\displaystyle \prod_{q_i = 1} \frac{1 - p_i}{1 - r_i}$
   D. Cả $O(R \mid q)$ và $\displaystyle \prod_{q_i = 1} \frac{1 - p_i}{1 - r_i}$

**Câu 8.** **Giá trị trạng thái truy hồi (Retrieval Status Value – RSV)** trong mô hình BIM được định nghĩa như thế nào?
   A. $RSV = \sum_{x_i = q_i = 1} c_i$, với $c_i = \log \dfrac{p_i(1 - r_i)}{r_i(1 - p_i)}$ đóng vai trò trọng số từ.
   B. $RSV = \sum_{q_i = 1} (p_i - r_i)$.
   C. $RSV = \prod_{x_i = 1} p_i r_i$.
   D. $RSV = \sum_{i=1}^n x_i$.

**Câu 9.** Trong bảng đếm số lượng tài liệu đối với từ $i$ (Slide 13): tổng số tài liệu là $N$, có $n$ tài liệu chứa từ $i$, có $S$ tài liệu phù hợp, và có $s$ tài liệu **vừa phù hợp vừa chứa từ $i$**. Số lượng tài liệu **không chứa từ $i$ và không phù hợp** ($x_i = 0,\, R = 0$) là bao nhiêu?
   A. $n - s$
   B. $S - s$
   C. $N - n - S + s$
   D. $N - S$

**Câu 10.** Theo ước lượng lý thuyết từ bảng đếm (Câu 9), công thức ước lượng $p_i$ và $r_i$ lần lượt là gì?
   A. $p_i \approx \dfrac{s}{S}$ và $r_i \approx \dfrac{n - s}{N - S}$
   B. $p_i \approx \dfrac{s}{n}$ và $r_i \approx \dfrac{S - s}{N - n}$
   C. $p_i \approx \dfrac{n}{N}$ và $r_i \approx \dfrac{s}{N}$
   D. $p_i \approx \dfrac{S}{N}$ và $r_i \approx \dfrac{n}{N}$

**Câu 11.** Khi chuyển sang **ước lượng thực tế** bằng cách xấp xỉ số tài liệu không phù hợp $N - S \approx N$ (vì đa số tài liệu trong tập là không phù hợp), ta có $r_i \approx \dfrac{n}{N}$ và $\log \dfrac{1 - r_i}{r_i}$ xấp xỉ đại lượng quen thuộc nào?
   A. Tần số từ $\text{tf}_{t,d}$
   B. $\log \dfrac{N}{n}$ — chính là trọng số **IDF** (tần số tài liệu nghịch đảo)
   C. Độ đo $F$
   D. Điểm số Boole phân hạng

**Câu 12.** Ở ước lượng thực tế cho $p_i$ (xác suất từ $i$ xuất hiện trong tài liệu phù hợp), hai cách được trình bày trong Slide 14 là gì?
   A. Cách 1 (ước lượng yếu): đặt $p_i = 0{,}5$, khi đó $RSV = \sum_{x_i = q_i = 1} \log\frac{N}{n_i}$ (tổng IDF); Cách 2 (hợp lý hơn): $p_i = \frac{1}{3} + \frac{2}{3}\frac{df_i}{N}$ (tăng theo $df_i$).
   B. Cách 1: đặt $p_i = 0$; Cách 2: đặt $p_i = 1$.
   C. Cách 1: đặt $p_i = \frac{df_i}{N}$; Cách 2: đặt $p_i = 0{,}5$.
   D. Cách 1: đặt $p_i = \log(N)$; Cách 2: đặt $p_i = \frac{1}{N}$.

**Câu 13.** Hạn chế lớn nhất của mô hình độc lập nhị phân (BIM) khiến người ta phải cải tiến lên **mô hình BM25** là gì?
   A. BIM không hỗ trợ tập tài liệu có từ 2 văn bản trở lên.
   B. BIM không sử dụng thông tin **tần số từ** ($\text{tf}_{td}$) và **chiều dài tài liệu** ($L_d$).
   C. BIM không thể tính được nếu câu truy vấn có nhiều hơn 1 từ.
   D. BIM không dùng đến IDF.

**Câu 14.** Công thức cơ bản của **mô hình BM25** (cho câu truy vấn ngắn) là:
$$RSV_d = \sum_{t \in q} \log\left[\frac{N}{df_t}\right] \cdot \frac{(k_1 + 1)\text{tf}_{td}}{k_1\big((1 - b) + b \times (L_d / L_{\text{ave}})\big) + \text{tf}_{td}}$$
Trong đó, $L_d$ và $L_{\text{ave}}$ lần lượt là gì?
   A. Chiều dài tài liệu $d$ và chiều dài trung bình của tất cả các tài liệu trong tập dữ liệu.
   B. Số từ trong câu truy vấn và số từ tối đa của từ vựng.
   C. Tần số tài liệu của từ $t$ và tổng số tài liệu $N$.
   D. Số lần nhảy con trỏ và bước nhảy $\sqrt{P}$.

**Câu 15.** Trong công thức BM25 ở Câu 14, khi đặt tham số $k_1 = 0$ (và xét $\text{tf}_{td} > 0$), mô hình BM25 trở thành mô hình nào?
   A. Mô hình Boole có phép `NOT`.
   B. Mô hình độc lập nhị phân **BIM** đơn giản nhất (chỉ còn tổng $\log\frac{N}{df_t}$ của các từ truy vấn xuất hiện trong tài liệu, không dùng $\text{tf}_{td}$ và $L_d$).
   C. Mô hình không gian véctơ dùng khoảng cách Ơclít.
   D. Mô hình BM25 với tần số từ thô chưa bão hòa.

**Câu 16.** Trong công thức BM25, tham số $b \in [0, 1]$ điều khiển yếu tố nào, và hai giá trị biên $b = 0$ với $b = 1$ có ý nghĩa gì?
   A. Điều khiển mức độ chuẩn hóa theo chiều dài tài liệu: $b = 1$ là chuẩn hóa đầy đủ theo chiều dài tài liệu, còn $b = 0$ là không chuẩn hóa theo chiều dài tài liệu.
   B. Điều khiển trọng số của câu truy vấn: $b = 1$ dùng IDF, còn $b = 0$ bỏ IDF.
   C. Điều khiển cơ số logarit: $b = 1$ dùng $\log_{10}$, còn $b = 0$ dùng $\ln$.
   D. Điều khiển ngưỡng cắt top $K$ kết quả trả về.

**Câu 17.** Khi tham số $k_1$ trong BM25 được chọn rất lớn ($k_1 \to \infty$, với $b = 0$), phân số $\dfrac{(k_1 + 1)\text{tf}_{td}}{k_1 + \text{tf}_{td}}$ tiệm cận về giá trị nào?
   A. Tiến về $1$ (mô hình nhị phân).
   B. Tiến về $\text{tf}_{td}$ (tần số từ thô).
   C. Tiến về $0$.
   D. Tiến về $\log(N / df_t)$.

**Câu 18.** Đối với **câu truy vấn dài** (cỡ một đoạn văn), mô hình BM25 mở rộng nhân thêm nhân tử nào vào mỗi số hạng $t \in q$?
   A. $\dfrac{(k_3 + 1)\text{tf}_{tq}}{k_3 + \text{tf}_{tq}}$
   B. $\dfrac{(k_3 + 1)\text{tf}_{tq}}{k_3\big((1 - b) + b \times (L_q / L_{\text{ave}})\big) + \text{tf}_{tq}}$
   C. $\dfrac{\text{tf}_{tq}}{k_3}$
   D. $\log\dfrac{L_q}{\text{tf}_{tq}}$

**Câu 19.** Trong công thức BM25 cho câu truy vấn dài (Câu 18), vì sao **không** cần chuẩn hóa theo chiều dài câu truy vấn (giống như đặt $b = 0$ cho truy vấn)?
   A. Vì mọi câu truy vấn đều có đúng 10 từ.
   B. Vì câu truy vấn $q$ là **cố định** khi biến thiên qua các tài liệu $d$ để phân hạng.
   C. Vì chiều dài câu truy vấn luôn bằng $L_{\text{ave}}$.
   D. Vì không đếm được $\text{tf}_{tq}$.

**Câu 20.** Theo kinh nghiệm thực tế nêu trong bài giảng (Slide 17), bộ giá trị tham số hợp lý thường dùng cho BM25 là bao nhiêu?
   A. $k_1 = 0,\; k_3 = 0,\; b = 0$
   B. $k_1$ và $k_3$ từ $1{,}2$ đến $2$, còn $b = 0{,}75$
   C. $k_1 = 10,\; k_3 = 10,\; b = 1{,}0$
   D. $k_1 = 0{,}1,\; k_3 = 0{,}1,\; b = 0{,}1$

**Câu 21.** Trong công thức BM25, nếu hai tài liệu $d_1$ và $d_2$ có cùng tần số từ $\text{tf}_{td_1} = \text{tf}_{td_2} > 0$ cho các từ truy vấn, nhưng $d_1$ ngắn hơn $d_2$ ($L_{d_1} < L_{d_2}$) và $b > 0, k_1 > 0$, tài liệu nào đạt điểm $RSV$ cao hơn?
   A. $d_1$ (tài liệu ngắn hơn) đạt điểm cao hơn vì ít bị phạt bởi tỉ lệ $L_d / L_{\text{ave}}$.
   B. $d_2$ (tài liệu dài hơn) đạt điểm cao hơn.
   C. Điểm số của $d_1$ và $d_2$ luôn bằng nhau.
   D. Không xác định được nếu không biết $k_3$.

**Câu 22.** Với công thức $p_i = \frac{1}{3} + \frac{2}{3}\frac{df_i}{N}$ (Cách 2 ước lượng thực tế trong BIM), khi $df_i$ tăng dần từ $0$ lên $N$, giá trị của $p_i$ biến thiên trong khoảng nào?
   A. Từ $0$ đến $1$
   B. Từ $1/3$ đến $1$
   C. Từ $0{,}5$ đến $1$
   D. Từ $2/3$ đến $1$

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Xác suất, Odds và Mô hình BIM (tương tự Slides 3, 6, 13–14)

**Câu 23.** Cho xác suất một tài liệu $\vec{x}$ phù hợp với câu truy vấn $q$ là $p(R=1 \mid q, \vec{x}) = 0{,}75$. Giá trị Odds $O(R \mid q, \vec{x})$ bằng bao nhiêu và tài liệu có được xem là phù hợp theo ngưỡng $O > 1$ không?
   A. $O = 3{,}0$; Có (vì $3{,}0 > 1$).
   B. $O = 0{,}75$; Không (vì $0{,}75 < 1$).
   C. $O = 0{,}33$; Không.
   D. $O = 4{,}0$; Có.

**Câu 24.** Ngược lại với Câu 23, nếu tính được $O(R \mid q, \vec{x}) = 4$, thì xác suất hậu nghiệm $p(R=1 \mid q, \vec{x})$ bằng bao nhiêu?
   A. $0{,}25$
   B. $0{,}75$
   C. $0{,}80$
   D. $0{,}90$

**Dữ liệu cho Câu 25 – Câu 27:**
Xét một tập dữ liệu gồm $N = 1.000$ tài liệu. Đối với câu truy vấn $q$, có $S = 50$ tài liệu phù hợp. Xét từ $i$ trong câu truy vấn: từ này xuất hiện trong $n = 110$ tài liệu trên toàn tập, trong đó có $s = 30$ tài liệu phù hợp.

**Câu 25.** Lập bảng phân phối số lượng tài liệu (tương tự Slide 13), số tài liệu **chứa từ $i$ nhưng không phù hợp** ($x_i = 1, R = 0$) và số tài liệu **không chứa từ $i$ và không phù hợp** ($x_i = 0, R = 0$) lần lượt là bao nhiêu?
   A. $80$ và $870$
   B. $20$ và $870$
   C. $80$ và $890$
   D. $30$ và $840$

**Câu 26.** Áp dụng ước lượng lý thuyết $p_i \approx \frac{s}{S}$ và $r_i \approx \frac{n-s}{N-S}$ cho dữ liệu trên, giá trị $p_i$ và $r_i$ lần lượt xấp xỉ bằng bao nhiêu?
   A. $p_i = 0{,}60$; $r_i \approx 0{,}0842$
   B. $p_i = 0{,}30$; $r_i \approx 0{,}1100$
   C. $p_i = 0{,}50$; $r_i \approx 0{,}0800$
   D. $p_i = 0{,}60$; $r_i \approx 0{,}1158$

**Câu 27.** Tính trọng số $c_i \approx K(N, n, S, s) = \log_{10} \dfrac{s / (S - s)}{(n - s) / (N - n - S + s)}$ trên dữ liệu trên (biết $\log_{10}(16{,}3125) \approx 1{,}2125$):
   A. $c_i \approx 1{,}2125$
   B. $c_i \approx 0{,}1761$
   C. $c_i \approx 2{,}0000$
   D. $c_i \approx -1{,}2125$

**Câu 28.** Xét một tập dữ liệu lớn gồm $N = 10.000$ tài liệu (dùng $\log_{10}$). Câu truy vấn $q$ gồm $3$ từ: `t1` ($df = 100$), `t2` ($df = 1.000$), `t3` ($df = 10$). Sử dụng mô hình BIM với ước lượng yếu $p_i = 0{,}5$ (nên $RSV_d = \sum_{x_i = q_i = 1} \log_{10}\frac{N}{df_i}$), nếu tài liệu $d_A$ chứa `{t1, t2}` và tài liệu $d_B$ chứa `{t3}`, thì điểm $RSV$ của $d_A$ và $d_B$ bằng bao nhiêu?
   A. $RSV(d_A) = 3{,}0$; $RSV(d_B) = 3{,}0$ (bằng nhau)
   B. $RSV(d_A) = 2{,}0$; $RSV(d_B) = 3{,}0$
   C. $RSV(d_A) = 3{,}0$; $RSV(d_B) = 1{,}0$
   D. $RSV(d_A) = 2{,}0$; $RSV(d_B) = 1{,}0$

**Câu 29.** Sử dụng **Cách 2** ước lượng thực tế $p_i = \frac{1}{3} + \frac{2}{3}\frac{df_i}{N}$ cho một từ có $df_i = 3.000$ trong tập $N = 10.000$ tài liệu, giá trị $p_i$ thu được là bao nhiêu?
   A. $0{,}5000$
   B. $0{,}5333$
   C. $0{,}6333$
   D. $0{,}4333$

---

### Dạng 2: Tính điểm và phân tích tham số mô hình BM25 (tương tự Slides 15–17)

**Dữ liệu cho Câu 30 – Câu 36:**
Xét tập gồm $N = 1.000$ tài liệu có chiều dài trung bình $L_{\text{ave}} = 100$ từ. Câu truy vấn ngắn $q$ chỉ gồm $1$ từ $t$ có tần số tài liệu $df_t = 10$ (dùng $\log_{10}$, nên $\text{idf}_t = \log_{10}(1000/10) = 2{,}0$). Cho hai tài liệu:
- Tài liệu $d_1$: chiều dài $L_{d_1} = 100$ từ, chứa từ $t$ với $\text{tf}_{t,d_1} = 3$.
- Tài liệu $d_2$: chiều dài $L_{d_2} = 200$ từ, chứa từ $t$ với $\text{tf}_{t,d_2} = 3$.

Áp dụng công thức BM25:
$$RSV_d = \sum_{t \in q} \log_{10}\left[\frac{N}{df_t}\right] \cdot \frac{(k_1 + 1)\text{tf}_{td}}{k_1\big((1 - b) + b \times (L_d / L_{\text{ave}})\big) + \text{tf}_{td}}$$

**Câu 30.** Với bộ tham số tiêu chuẩn $k_1 = 1{,}5$ và $b = 0{,}75$, điểm số $RSV_{d_1}$ của tài liệu $d_1$ bằng bao nhiêu?
   A. $\dfrac{10}{3} \approx 3{,}3333$
   B. $\dfrac{8}{3} \approx 2{,}6667$
   C. $2{,}0000$
   D. $6{,}0000$

**Câu 31.** Vẫn với $k_1 = 1{,}5$ và $b = 0{,}75$, điểm số $RSV_{d_2}$ của tài liệu $d_2$ (dài gấp đôi trung bình) bằng bao nhiêu?
   A. $\dfrac{10}{3} \approx 3{,}3333$
   B. $\dfrac{8}{3} \approx 2{,}6667$
   C. $\dfrac{5}{3} \approx 1{,}6667$
   D. $2{,}0000$

**Câu 32.** Nếu đặt $b = 0$ (giữ nguyên $k_1 = 1{,}5$) trên hai tài liệu $d_1$ và $d_2$ ở trên, điểm số $RSV_{d_1}$ và $RSV_{d_2}$ sẽ trở thành bao nhiêu?
   A. $RSV_{d_1} = RSV_{d_2} = \dfrac{10}{3} \approx 3{,}3333$ (do không chuẩn hóa theo chiều dài tài liệu).
   B. $RSV_{d_1} = 3{,}3333$ và $RSV_{d_2} = 2{,}6667$.
   C. $RSV_{d_1} = RSV_{d_2} = 2{,}0000$.
   D. $RSV_{d_1} = 2{,}0000$ và $RSV_{d_2} = 1{,}0000$.

**Câu 33.** Nếu đặt $b = 1{,}0$ (chuẩn hóa hoàn toàn theo chiều dài, giữ $k_1 = 1{,}5$) cho tài liệu $d_2$ ($L_{d_2} = 200$, $\text{tf} = 3$), mẫu số của phần $\text{tf}$ trong công thức BM25 lúc này bằng bao nhiêu, và $RSV_{d_2}$ bằng bao nhiêu?
   A. Mẫu số $= 6{,}0$; $RSV_{d_2} = 2{,}5000$
   B. Mẫu số $= 5{,}625$; $RSV_{d_2} \approx 2{,}6667$
   C. Mẫu số $= 4{,}5$; $RSV_{d_2} \approx 3{,}3333$
   D. Mẫu số $= 3{,}0$; $RSV_{d_2} = 5{,}0000$

**Câu 34.** Xét tài liệu $d_3$ có $L_{d_3} = 200$ và $\text{tf}_{t, d_3} = 5$. Nếu đặt $k_1 = 0$ (giữ $b = 0{,}75$), điểm số $RSV_{d_3}$ theo BM25 bằng bao nhiêu?
   A. $10{,}0$
   B. $2{,}0$ (chỉ còn đúng giá trị $\text{idf}_t$)
   C. $5{,}0$
   D. $1{,}0$

**Câu 35.** Cho thêm tài liệu $d_4$ có $L_{d_4} = 150$, $\text{tf}_{t, d_4} = 2$, với bộ tham số $k_1 = 1{,}0$ và $b = 0{,}5$ (các thông số khác giữ nguyên: $L_{\text{ave}} = 100, \text{idf}_t = 2{,}0$). Giá trị $RSV_{d_4}$ xấp xỉ bằng bao nhiêu?
   A. $2{,}4615$
   B. $3{,}3333$
   C. $1{,}2308$
   D. $2{,}0000$

**Câu 36.** Giả sử câu truy vấn $q$ bây giờ là một **câu truy vấn dài**, trong đó từ $t$ xuất hiện $\text{tf}_{tq} = 4$ lần, và ta dùng tham số $k_3 = 2$. Theo công thức BM25 mở rộng cho truy vấn dài (Slide 17), nhân tử trọng số truy vấn $\dfrac{(k_3 + 1)\text{tf}_{tq}}{k_3 + \text{tf}_{tq}}$ có giá trị bằng bao nhiêu?
   A. $1{,}5$
   B. $2{,}0$
   C. $3{,}0$
   D. $4{,}0$

---

### Dạng 3: So sánh và phân tích tình huống tổng hợp

**Câu 37.** Xét một câu truy vấn gồm $2$ từ `t1` ($\text{idf} = 2{,}0$) và `t2` ($\text{idf} = 1{,}0$). Hai tài liệu đều có chiều dài $L = L_{\text{ave}} = 100$: tài liệu $d_X$ chứa `t1` 1 lần và `t2` 0 lần; tài liệu $d_Y$ chứa `t1` 0 lần và `t2` 10 lần. Nếu dùng **BIM** (tổng IDF) so với **BM25** ($k_1 = 1{,}5, b = 0{,}75$), kết quả xếp hạng giữa $d_X$ và $d_Y$ như thế nào?
   A. BIM xếp $d_X$ ($2{,}0$) > $d_Y$ ($1{,}0$); còn BM25 cho $d_X = 2{,}0$ và $d_Y = 1 \times \frac{25}{11{,}5} \approx 2{,}1739$, tức BM25 xếp $d_Y > d_X$ (vì BM25 tính đến `tf` cao của `t2`).
   B. Cả BIM lẫn BM25 đều xếp $d_X > d_Y$.
   C. Cả BIM lẫn BM25 đều xếp $d_Y > d_X$.
   D. BIM không tính được điểm cho $d_Y$ vì thiếu `t1`.

**Câu 38.** Một tài liệu có độ dài $L_d = 100 = L_{\text{ave}}$. Khi đó biểu thức chuẩn hóa độ dài $(1 - b) + b \times (L_d / L_{\text{ave}})$ trong BM25 có giá trị bằng bao nhiêu với mọi $b \in [0, 1]$?
   A. Luôn bằng $1$, nghĩa là tài liệu có chiều dài đúng bằng trung bình không bị thưởng hay phạt độ dài bất kể giá trị $b$.
   B. Luôn bằng $b$.
   C. Luôn bằng $1 - b$.
   D. Luôn bằng $0$.

**Câu 39.** Nếu $k_3 = 0$ trong công thức BM25 mở rộng cho câu truy vấn dài, nhân tử $\dfrac{(k_3 + 1)\text{tf}_{tq}}{k_3 + \text{tf}_{tq}}$ (với $\text{tf}_{tq} > 0$) nhận giá trị bằng bao nhiêu, và điều này tương ứng với cách xử lý nào?
   A. Bằng $1$, tức bỏ qua tần số xuất hiện $\text{tf}_{tq}$ của từ trong câu truy vấn (mỗi từ truy vấn chỉ tính như xuất hiện nhị phân).
   B. Bằng $\text{tf}_{tq}$, tức giữ nguyên tần số thô trong truy vấn.
   C. Bằng $0$, tức loại bỏ toàn bộ các từ khỏi truy vấn.
   D. Bằng $k_1 + 1$.

**Câu 40.** Phát biểu nào sau đây **sai** khi tổng kết về hai mô hình BIM và BM25?
   A. Trong mô hình BIM, $O(R \mid q, \vec{x})$ giả thiết sự xuất hiện của các từ là độc lập có điều kiện khi biết $R = 1$ hoặc $R = 0$.
   B. Trong ước lượng thực tế của BIM với $p_i = 0{,}5$, hàm xếp hạng quy về tổng trọng số IDF của các từ truy vấn xuất hiện trong tài liệu.
   C. Trong công thức BM25, tham số $k_1$ điều chỉnh mức độ bão hòa của tần số từ $\text{tf}_{td}$, còn $b$ điều chỉnh mức độ chuẩn hóa chiều dài tài liệu $L_d$.
   D. Khi sử dụng BM25 cho câu truy vấn dài, bắt buộc phải chia cho chiều dài câu truy vấn $L_q$ tương tự như chuẩn hóa chiều dài tài liệu $L_d$.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | A | **11** | B | **21** | A | **31** | B |
| **2** | B | **12** | A | **22** | B | **32** | A |
| **3** | B | **13** | B | **23** | A | **33** | A |
| **4** | C | **14** | A | **24** | C | **34** | B |
| **5** | B | **15** | B | **25** | A | **35** | A |
| **6** | B | **16** | A | **26** | A | **36** | B |
| **7** | B | **17** | B | **27** | A | **37** | A |
| **8** | A | **18** | A | **28** | A | **38** | A |
| **9** | C | **19** | B | **29** | B | **39** | A |
| **10** | A | **20** | B | **30** | A | **40** | D |

### Giải thích từng câu

- **Câu 1 (A):** Mô hình truy hồi xác suất tính $p(R=1 \mid \vec{x})$ (hoặc xếp hạng tương đương qua Odds) rồi sắp xếp các tài liệu theo thứ tự giảm dần (Slide 4).
- **Câu 2 (B):** $O(A) = \frac{p(A)}{p(\bar{A})} = \frac{p(A)}{1 - p(A)}$ (Slide 3).
- **Câu 3 (B):** "Nhị phân" chỉ biểu diễn tài liệu dạng véctơ nhị phân $\{0, 1\}$; "Độc lập" chỉ giả thiết các từ xuất hiện/vắng mặt độc lập với nhau (Slide 5).
- **Câu 4 (C):** Nếu $O(R \mid q, \vec{x}) > 1$ (tức $p(R=1 \mid q, \vec{x}) > p(R=0 \mid q, \vec{x})$) thì tài liệu phù hợp với câu truy vấn (Slide 6).
- **Câu 5 (B):** $O(R \mid q) = \frac{p(R=1 \mid q)}{p(R=0 \mid q)}$ là hằng số đối với câu truy vấn đang xét (Slide 7).
- **Câu 6 (B):** Giả thiết với mọi từ không có trong truy vấn ($q_i = 0$) thì $p_i = r_i$, nên tỉ số của chúng bằng $1$ (Slide 8).
- **Câu 7 (B):** Cả $O(R \mid q)$ và $\prod_{q_i = 1} \frac{1-p_i}{1-r_i}$ đều không phụ thuộc tài liệu $\vec{x}$ (hằng đối với mỗi câu truy vấn); chỉ $\prod_{x_i = q_i = 1} \frac{p_i(1-r_i)}{r_i(1-p_i)}$ là lượng cần ước lượng để phân hạng (Slide 11).
- **Câu 8 (A):** Lấy log của tích trên các từ có $x_i = q_i = 1$ thu được $RSV = \sum_{x_i = q_i = 1} c_i$ với $c_i = \log \frac{p_i(1-r_i)}{r_i(1-p_i)}$ (Slide 11–12).
- **Câu 9 (C):** Số tài liệu không chứa từ $i$ là $N - n$; trong đó số tài liệu phù hợp là $S - s$, suy ra số tài liệu vừa không chứa từ $i$ vừa không phù hợp là $(N - n) - (S - s) = N - n - S + s$ (Slide 13).
- **Câu 10 (A):** $p_i \approx s/S$ và $r_i \approx (n - s)/(N - S)$ (Slide 13).
- **Câu 11 (B):** Khi $N - S \approx N$, ta có $r_i \approx n/N$ và $\log \frac{1 - r_i}{r_i} \approx \log \frac{N}{n} = \text{IDF}$ (Slide 14).
- **Câu 12 (A):** Cách 1 đặt $p_i = 0{,}5 \Rightarrow \log\frac{p_i}{1-p_i} = 0 \Rightarrow RSV = \sum \log(N/n_i)$; Cách 2 dùng $p_i = \frac{1}{3} + \frac{2}{3}\frac{df_i}{N}$ (Slide 14).
- **Câu 13 (B):** BIM không xem xét tần số từ ($\text{tf}$) và chiều dài tài liệu ($L_d$), là lý do BM25 ra đời (Slide 15).
- **Câu 14 (A):** $L_d$ là chiều dài tài liệu $d$, còn $L_{\text{ave}}$ là chiều dài trung bình của tất cả các tài liệu (Slide 16).
- **Câu 15 (B):** Khi $k_1 = 0$, phân số $\frac{(0 + 1)\text{tf}_{td}}{0 + \text{tf}_{td}} = 1$, nên $RSV_d$ trở về tổng $\log(N/df_t)$ của mô hình BIM (Slide 15–16).
- **Câu 16 (A):** $b \in [0, 1]$ điều chỉnh mức chuẩn hóa chiều dài tài liệu: $b = 1$ là chuẩn hóa đầy đủ, $b = 0$ là không chuẩn hóa (Slide 16).
- **Câu 17 (B):** Chia cả tử và mẫu cho $k_1$: khi $k_1 \to \infty$ (và $b = 0$), $\frac{(1 + 1/k_1)\text{tf}_{td}}{1 + \text{tf}_{td}/k_1} \to \text{tf}_{td}$ (tần số từ thô) (Slide 16).
- **Câu 18 (A):** Với câu truy vấn dài, BM25 nhân thêm trọng số từ truy vấn $\frac{(k_3 + 1)\text{tf}_{tq}}{k_3 + \text{tf}_{tq}}$ (Slide 17).
- **Câu 19 (B):** Không chuẩn hóa theo chiều dài câu truy vấn vì $q$ là cố định khi thay đổi các tài liệu $d$ để phân hạng (Slide 17).
- **Câu 20 (B):** Giá trị tham số hợp lý gợi ý trên Slide 17 là $k_1, k_3 \in [1{,}2;\, 2]$ và $b = 0{,}75$.
- **Câu 21 (A):** Khi $b > 0, k_1 > 0$ và $L_{d_1} < L_{d_2}$, mẫu số của BM25 ứng với $d_1$ nhỏ hơn nên điểm $RSV_{d_1}$ lớn hơn.
- **Câu 22 (B):** Khi $df_i / N$ chạy từ $0$ đến $1$, $p_i = \frac{1}{3} + \frac{2}{3}\frac{df_i}{N}$ tăng từ $\frac{1}{3}$ đến $1$.
- **Câu 23 (A):** $O(R \mid q, \vec{x}) = \frac{0{,}75}{1 - 0{,}75} = \frac{0{,}75}{0{,}25} = 3{,}0 > 1$ $\Rightarrow$ tài liệu phù hợp.
- **Câu 24 (C):** Từ $\frac{p}{1 - p} = 4 \Rightarrow p = 4(1 - p) \Rightarrow 5p = 4 \Rightarrow p = 0{,}80$.
- **Câu 25 (A):**
  - Chứa từ $i$ nhưng không phù hợp: $n - s = 110 - 30 = 80$.
  - Không chứa từ $i$ và không phù hợp: $N - n - S + s = 1000 - 110 - 50 + 30 = 870$ (kiểm tra tổng không phù hợp: $80 + 870 = 950 = N - S$).
- **Câu 26 (A):** $p_i \approx \frac{30}{50} = 0{,}60$; $r_i \approx \frac{110 - 30}{1000 - 50} = \frac{80}{950} \approx 0{,}0842$.
- **Câu 27 (A):** Tính tỉ số trong lôgarít:
  $$\frac{s / (S - s)}{(n - s) / (N - n - S + s)} = \frac{30 / 20}{80 / 870} = 1{,}5 \times 10{,}875 = 16{,}3125$$
  Suy ra $c_i \approx \log_{10}(16{,}3125) \approx 1{,}2125$.
- **Câu 28 (A):** $RSV(d_A) = \log_{10}\frac{10000}{100} + \log_{10}\frac{10000}{1000} = 2 + 1 = 3{,}0$; $RSV(d_B) = \log_{10}\frac{10000}{10} = 3{,}0$.
- **Câu 29 (B):** $p_i = \frac{1}{3} + \frac{2}{3}\cdot\frac{3000}{10000} = \frac{1}{3} + 0{,}2 = \frac{8}{15} \approx 0{,}5333$.
- **Câu 30 (A):** Với $L_{d_1} / L_{\text{ave}} = 100/100 = 1$:
  $$RSV_{d_1} = 2{,}0 \times \frac{(1{,}5 + 1)\times 3}{1{,}5(0{,}25 + 0{,}75\times 1) + 3} = 2{,}0 \times \frac{7{,}5}{4{,}5} = \frac{10}{3} \approx 3{,}3333$$
- **Câu 31 (B):** Với $L_{d_2} / L_{\text{ave}} = 200/100 = 2$:
  $$RSV_{d_2} = 2{,}0 \times \frac{7{,}5}{1{,}5(0{,}25 + 0{,}75\times 2) + 3} = 2{,}0 \times \frac{7{,}5}{2{,}625 + 3} = 2{,}0 \times \frac{7{,}5}{5{,}625} = \frac{8}{3} \approx 2{,}6667$$
- **Câu 32 (A):** Khi $b = 0$, biểu thức $(1 - b) + b(L_d / L_{\text{ave}}) = 1$ với mọi $L_d$, nên cả hai tài liệu đều cho $RSV = 2{,}0 \times \frac{7{,}5}{1{,}5 + 3} = \frac{10}{3} \approx 3{,}3333$.
- **Câu 33 (A):** Khi $b = 1{,}0$, phần $(1-b) + b(L_{d_2}/L_{\text{ave}}) = 2{,}0$. Mẫu số $= 1{,}5\times 2{,}0 + 3 = 6{,}0$. Do đó $RSV_{d_2} = 2{,}0 \times \frac{7{,}5}{6{,}0} = 2{,}5000$.
- **Câu 34 (B):** Khi $k_1 = 0$, phân số trở thành $\frac{(0+1)\times 5}{0 + 5} = 1$, nên $RSV_{d_3} = 2{,}0 \times 1 = 2{,}0$.
- **Câu 35 (A):** Với $k_1 = 1{,}0, b = 0{,}5, L_{d_4}/L_{\text{ave}} = 1{,}5, \text{tf} = 2$:
  - $(1 - b) + b(1{,}5) = 0{,}5 + 0{,}75 = 1{,}25$.
  - Mẫu số $= 1{,}0 \times 1{,}25 + 2 = 3{,}25$.
  - $RSV_{d_4} = 2{,}0 \times \frac{(1{,}0 + 1)\times 2}{3{,}25} = 2{,}0 \times \frac{4}{3{,}25} = \frac{8}{3{,}25} \approx 2{,}4615$.
- **Câu 36 (B):** $\frac{(k_3 + 1)\text{tf}_{tq}}{k_3 + \text{tf}_{tq}} = \frac{(2 + 1)\times 4}{2 + 4} = \frac{12}{6} = 2{,}0$.
- **Câu 37 (A):**
  - Theo BIM: $RSV(d_X) = 2{,}0 > RSV(d_Y) = 1{,}0$.
  - Theo BM25 ($L_d = L_{\text{ave}}$): $RSV(d_X) = 2{,}0 \times \frac{2{,}5\times 1}{1{,}5 + 1} = 2{,}0$; $RSV(d_Y) = 1{,}0 \times \frac{2{,}5\times 10}{1{,}5 + 10} = \frac{25}{11{,}5} \approx 2{,}1739 > 2{,}0$.
- **Câu 38 (A):** Khi $L_d = L_{\text{ave}}$ thì $L_d / L_{\text{ave}} = 1$, nên $(1 - b) + b \times 1 = 1$ với mọi $b \in [0, 1]$.
- **Câu 39 (A):** Khi $k_3 = 0$, $\frac{(0+1)\text{tf}_{tq}}{0+\text{tf}_{tq}} = 1$, tức bỏ qua tần số từ trong câu truy vấn.
- **Câu 40 (D):** Sai vì Slide 17 nêu rõ **không** chuẩn hóa theo chiều dài câu truy vấn do $q$ cố định khi biến thiên tài liệu $d$.
