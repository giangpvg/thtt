# Câu hỏi trắc nghiệm ôn tập: Phân loại văn bản (Phần 1 – Rocchio & kNN)

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/08-Phan loai van ban (phan 1).pdf`
- **Tổng số câu:** 35 câu (20 câu lý thuyết & thuật toán; 15 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Bài toán **phân loại (classification)** được phát biểu chính xác là gì?
   A. Chia tập dữ liệu $X$ thành các nhóm ngẫu nhiên mà không có nhãn lớp định trước.
   B. Cho mẫu dữ liệu $x \in X$ và tập lớp định trước $C = \{c_1, c_2, \dots, c_n\}$; cần xác định lớp $c(x) \in C$ của mẫu $x$.
   C. Sắp xếp các tài liệu theo thứ tự bảng chữ cái của tiêu đề.
   D. Rút gọn mỗi tài liệu thành một câu tóm tắt ngắn gọn.

**Câu 2.** Trong bài toán **học phân loại (learning to classify)**, mục tiêu của quá trình huấn luyện trên tập huấn luyện $D = \{\langle x, c(x) \rangle\}$ là gì?
   A. Tìm hàm giả thuyết $h(x)$ sao cho $h(x)$ khớp với $c(x)$ nhiều nhất có thể (sai số huấn luyện nhỏ), sau đó đánh giá độ chính xác của $h(x)$ trên một **tập kiểm thử (test set) riêng biệt**.
   B. Đánh giá độ chính xác trực tiếp trên tập huấn luyện $D$ và dùng ngay kết quả đó làm độ chính xác thực tế.
   C. Bắt buộc hàm $h(x)$ phải có sai số huấn luyện bằng $0$ tuyệt đối trong mọi bài toán, kể cả khi dữ liệu có nhiễu.
   D. Loại bỏ hết các mẫu huấn luyện khỏi bộ nhớ sau khi chỉ mới đọc mẫu đầu tiên.

**Câu 3.** Phát biểu nào sau đây **đúng** về **thuật toán phân loại văn bản Rocchio**?
   A. Biểu diễn tài liệu bằng véctơ trọng số $\text{tf-idf}$; tính véctơ nguyên mẫu (prototype) cho mỗi lớp và gán tài liệu kiểm thử cho lớp có nguyên mẫu gần nhất theo độ tương tự côsin.
   B. Chỉ dùng xác suất tiên nghiệm của các từ, không cần biến đổi văn bản thành véctơ trọng số.
   C. Lưu toàn bộ từng tài liệu huấn luyện riêng lẻ và không tạo véctơ đại diện cho mỗi lớp.
   D. Chỉ áp dụng được khi số lượng lớp $n = 2$.

**Câu 4.** Trong phần huấn luyện của **thuật toán Rocchio**, vì sao ta chỉ cần **cộng** tất cả các véctơ tài liệu huấn luyện trong cùng một lớp $c_i$ để tạo véctơ nguyên mẫu $p_i$ mà **không cần chia lấy trung bình**?
   A. Vì phép chia không thể thực hiện trên các số thực.
   B. Vì ở bước kiểm thử ta đo độ tương tự côsin (góc giữa các véctơ), mà góc giữa hai véctơ không phụ thuộc vào chiều dài (hệ số nhân dương) của chúng.
   C. Vì mọi lớp luôn có đúng $1$ tài liệu huấn luyện.
   D. Vì nếu chia lấy trung bình thì tổng các thành phần của véctơ nguyên mẫu sẽ âm.

**Câu 5.** Xét mã giả phần kiểm thử của thuật toán **Rocchio**:
```text
m = -1
for i = 1 to n:
  s = cos(d, p_i)
  if s > m:
    m = s; r = c_i
return r
```
Vì sao biến điểm số khởi đầu `m` được gán bằng `-1`?
   A. Vì độ tương tự côsin giữa hai véctơ bất kỳ luôn $\ge -1$ (với trọng số $\text{tf-idf}$ không âm thì $\ge 0$), nên `m = -1` đảm bảo lớp đầu tiên luôn thắng phép so sánh `s > m` để cập nhật giá trị hợp lệ.
   B. Vì độ tương tự côsin của hai tài liệu luôn bằng $-1$.
   C. Vì lớp đầu tiên `c_1` luôn bị bỏ qua ở vòng lặp đầu.
   D. Vì `m` biểu diễn số lượng tài liệu trong tập kiểm thử.

**Câu 6.** Vì sao thuật toán **láng giềng gần nhất (Nearest Neighbor / kNN)** còn được gọi là **"học lười" (lazy learning)**, "học theo tình huống" (case-based), hay "học bằng cách ghi nhớ" (memory-based)?
   A. Vì thuật toán này không cần chạy bước kiểm thử.
   B. Vì trong pha huấn luyện, thuật toán chỉ đơn giản lưu trữ lại các mẫu huấn luyện (không xây dựng mô hình/nguyên mẫu tóm tắt trước), mọi tính toán so sánh dồn sang pha kiểm thử.
   C. Vì thuật toán luôn bỏ qua $90\%$ dữ liệu huấn luyện.
   D. Vì độ chính xác của thuật toán luôn thấp hơn phân loại ngẫu nhiên.

**Câu 7.** Khi dùng $k = 1$ (chỉ dựa vào $1$ láng giềng gần nhất) để phân loại, thuật toán dễ mắc lỗi trong trường hợp nào?
   A. Khi tất cả các mẫu của cùng một lớp tập trung rất khít nhau.
   B. Khi tồn tại **mẫu không điển hình** (nằm xa lớp của nó nhưng lại gần lớp khác) hoặc **nhiễu trong nhãn lớp** của mẫu huấn luyện (gắn nhầm nhãn).
   C. Khi số lượng lớp lớn hơn $2$.
   D. Khi các mẫu có cùng độ dài.

**Câu 8.** Trong bài toán phân loại chỉ có **hai lớp** (binary classification), giá trị $k$ trong thuật toán **kNN** nên được chọn như thế nào và vì sao?
   A. Nên chọn $k$ là số **chẵn** (như $2, 4$) để chia đều phiếu bầu.
   B. Nên chọn $k$ là số **lẻ** (như $3, 5$) để tránh tình trạng số phiếu bầu giữa hai lớp bằng nhau (hòa phiếu).
   C. Luôn chọn $k$ bằng tổng số mẫu huấn luyện $N$.
   D. Luôn chọn $k = 0$.

**Câu 9.** Tương ứng với từng kiểu dữ liệu dưới đây, độ đo tương tự / khoảng cách nào được bài giảng khuyến nghị là phù hợp và hiệu quả nhất cho kNN?
   A. Liên tục: Côsin; Nhị phân: Ơclít; Văn bản: Hamming.
   B. Liên tục: Ơclít; Nhị phân: Hamming (số bit khác nhau); Văn bản ($\text{tf-idf}$): Độ tương tự côsin.
   C. Liên tục: Hamming; Nhị phân: Côsin; Văn bản: Ơclít.
   D. Mọi loại dữ liệu đều chỉ được dùng khoảng cách Hamming.

**Câu 10.** Xét thuật toán **kNN cho dữ liệu văn bản** (Slide 14):
```text
Kiểm thử:
1. Tính véctơ trọng số từ tf-idf d cho tài liệu kiểm thử y
2. Với mỗi mẫu huấn luyện <x, c(x)> in D:
3.   Tính sx = cos(d, dx)
4. Sắp xếp các mẫu x trong D theo thứ tự ... của sx
5. Gọi N là tập k mẫu đầu tiên
6. Trả về lớp đa số trong tập N
```
Ở bước $4$, danh sách các mẫu $x$ được sắp xếp theo thứ tự nào của $s_x = \cos(d, d_x)$?
   A. Tăng dần (giá trị nhỏ nhất lên đầu).
   B. Giảm dần (giá trị lớn nhất, tức tương tự nhất, lên đầu).
   C. Ngẫu nhiên.
   D. Theo thứ tự chữ cái của `docID`.

**Câu 11.** Hạn chế cố hữu của **thuật toán Rocchio** (được minh họa ở Slide 15) xảy ra khi nào?
   A. Khi mỗi lớp chỉ tạo thành một cụm duy nhất tập trung chặt chẽ quanh tâm.
   B. Khi **một lớp có nhiều cụm nằm rải rác** (không tập trung một chỗ), làm véctơ nguyên mẫu tổng/trung bình của lớp đó có thể rơi vào vùng của lớp khác, gây phân loại sai.
   C. Khi kích thước từ vựng vượt quá 100 từ.
   D. Khi tất cả các tài liệu đều có độ dài bằng nhau.

**Câu 12.** So với Rocchio trong trường hợp một lớp phân bố thành nhiều cụm rải rác (Câu 11), thuật toán **kNN** giải quyết được vấn đề đó nhờ đâu?
   A. Nhờ kNN cộng tất cả véctơ thành 1 nguyên mẫu duy nhất cho toàn bộ lớp.
   B. Nhờ kNN chỉ xét cục bộ $k$ mẫu huấn luyện gần mẫu kiểm thử nhất, không phụ thuộc vào việc một lớp có bị tách thành nhiều cụm rải rác hay không.
   C. Nhờ kNN loại bỏ toàn bộ các cụm nhỏ khi huấn luyện.
   D. Nhờ kNN chỉ dùng khoảng cách Hamming cho văn bản.

**Câu 13.** Thuật toán phân loại văn bản nào **không** bắt buộc phải tính các véctơ nguyên mẫu trong bước huấn luyện, mà chỉ tính véctơ $\text{tf-idf}$ cho từng tài liệu huấn luyện?
   A. Rocchio
   B. kNN (k láng giềng gần nhất)
   C. Cả Rocchio và kNN đều phải tính véctơ nguyên mẫu của lớp.
   D. Không thuật toán nào trong hai thuật toán trên.

**Câu 14.** Ở pha **kiểm thử** trên tập huấn luyện có $|D|$ tài liệu và $|C|$ lớp, chi phí so sánh độ tương tự của **Rocchio** và **kNN** khác nhau như thế nào?
   A. Rocchio chỉ tính độ tương tự với $|C|$ véctơ nguyên mẫu (nhanh hơn nhiều khi kiểm thử); còn kNN phải tính độ tương tự với toàn bộ $|D|$ mẫu huấn luyện.
   B. kNN chỉ so sánh với $|C|$ nguyên mẫu; còn Rocchio phải so sánh với $|D|$ mẫu.
   C. Cả hai đều phải tính đúng $|D| \times |C|$ độ tương tự côsin cho mỗi tài liệu kiểm thử.
   D. Cả hai chỉ cần tính đúng $1$ phép côsin cho mỗi tài liệu kiểm thử.

**Câu 15.** Trong ví dụ tập dữ liệu huấn luyện (Slide 4) gồm các thuộc tính `size`, `color`, `shape` và lớp $C = \{\text{positive}, \text{negative}\}$, mẫu $\langle \text{small}, \text{red}, \text{triangle} \rangle$ được gán nhãn `negative` cho thấy điều gì về khái niệm hàm phân loại?
   A. Chỉ có thuộc tính `color` quyết định nhãn lớp.
   B. Nhãn lớp $c(x)$ là một ánh xạ từ tổ hợp các thuộc tính mô tả mẫu dữ liệu $x \in X$ vào tập lớp $C$.
   C. Mọi mẫu có `color = red` đều thuộc lớp `positive`.
   D. Tập huấn luyện luôn phải có ít nhất 100 mẫu.

**Câu 16.** Khi dùng **khoảng cách Hamming** trong kNN cho hai véctơ nhị phân $m$ chiều, đại lượng được tính là gì?
   A. Góc giữa hai véctơ.
   B. Số vị trí (bit) có giá trị khác nhau giữa hai véctơ.
   C. Tổng số bit $1$ trong cả hai véctơ.
   D. Căn bậc hai của tổng các hiệu bình phương.

**Câu 17.** Giả sử khi chạy Rocchio trên tập huấn luyện $D$, có một tài liệu huấn luyện $x$ bị hàm $h(x)$ phân loại sai nhãn ($h(x) \ne c(x)$). Hiện tượng này được gọi là gì?
   A. Sai số huấn luyện (training error).
   B. Lỗi tràn bộ nhớ.
   C. Hòa phiếu trong kNN.
   D. Nhiễu không gian mẫu tuyệt đối.

**Câu 18.** Điều kiện nào sau đây khiến độ tương tự côsin giữa hai véctơ $\text{tf-idf}$ của tài liệu kiểm thử và một nguyên mẫu lớp bằng $0$?
   A. Hai véctơ hoàn toàn trùng nhau về hướng.
   B. Tài liệu kiểm thử và nguyên mẫu lớp **không có chung bất kỳ từ nào** (hai véctơ vuông góc nhau).
   C. Tài liệu kiểm thử ngắn hơn các tài liệu huấn luyện.
   D. Cả hai véctơ đều có tất cả các tọa độ bằng $1$.

**Câu 19.** Trong thuật toán kNN, nếu tăng $k$ lên quá lớn (ví dụ $k = |D|$, bằng toàn bộ số mẫu huấn luyện) trong một tập dữ liệu mất cân bằng (lớp A có 90 mẫu, lớp B có 10 mẫu), điều gì sẽ xảy ra?
   A. Mọi mẫu kiểm thử mới đều sẽ bị dự đoán là lớp **A** (lớp chiếm đa số toàn tập), bất kể vị trí của nó ở đâu.
   B. Độ chính xác phân loại luôn đạt $100\%$.
   C. Thuật toán chuyển thành thuật toán Rocchio.
   D. Thuật toán luôn dự đoán lớp B.

**Câu 20.** Phát biểu nào sau đây **không đúng** khi so sánh Rocchio và kNN trong phân loại văn bản?
   A. Cả Rocchio và kNN đều biểu diễn văn bản bằng véctơ trọng số $\text{tf-idf}$ và thường dùng độ tương tự côsin.
   B. Rocchio tạo một véctơ nguyên mẫu đại diện cho mỗi lớp ở pha huấn luyện; kNN lưu toàn bộ mẫu huấn luyện.
   C. Rocchio hoạt động tốt nhất khi các lớp tạo thành các cụm tập trung và tách biệt theo góc; kNN xử lý tốt cả trường hợp lớp gồm nhiều cụm rải rác.
   D. kNN luôn có thời gian huấn luyện chậm hơn nhiều nhưng thời gian kiểm thử nhanh hơn hẳn so với Rocchio.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Chạy tay thuật toán phân loại Rocchio

**Dữ liệu cho Câu 21 – Câu 24:**
Trong không gian 3 từ `(cpu, gpu, soccer)` với trọng số $\text{tf-idf}$ giả định, cho tập huấn luyện gồm $4$ tài liệu thuộc $2$ lớp `Tech` và `Sport`:
- Lớp `Tech`: $d_1 = (4,\, 1,\, 0)$, $d_2 = (2,\, 3,\, 0)$
- Lớp `Sport`: $d_3 = (0,\, 2,\, 4)$, $d_4 = (1,\, 0,\, 5)$

**Câu 21.** Theo bước huấn luyện của thuật toán Rocchio (cộng các véctơ cùng lớp), hai véctơ nguyên mẫu $p_{\text{Tech}}$ và $p_{\text{Sport}}$ thu được là gì?
   A. $p_{\text{Tech}} = (6,\, 4,\, 0)$; $p_{\text{Sport}} = (1,\, 2,\, 9)$
   B. $p_{\text{Tech}} = (3,\, 2,\, 0)$; $p_{\text{Sport}} = (0{,}5;\, 1;\, 4{,}5)$
   C. $p_{\text{Tech}} = (2,\, 3,\, 0)$; $p_{\text{Sport}} = (1,\, 2,\, 5)$
   D. $p_{\text{Tech}} = (6,\, 4,\, 0)$; $p_{\text{Sport}} = (1,\, 2,\, 20)$

**Câu 22.** Cho tài liệu kiểm thử $x = (3,\, 1,\, 1)$. Độ tương tự côsin $\cos(x, p_{\text{Tech}})$ và $\cos(x, p_{\text{Sport}})$ lần lượt xấp xỉ bao nhiêu, và thuật toán Rocchio gán $x$ vào lớp nào?
   A. $\cos(x, p_{\text{Tech}}) \approx 0{,}9199$; $\cos(x, p_{\text{Sport}}) \approx 0{,}4552$ $\Rightarrow$ lớp **`Tech`**.
   B. $\cos(x, p_{\text{Tech}}) \approx 0{,}4552$; $\cos(x, p_{\text{Sport}}) \approx 0{,}9199$ $\Rightarrow$ lớp **`Sport`**.
   C. $\cos(x, p_{\text{Tech}}) \approx 0{,}8500$; $\cos(x, p_{\text{Sport}}) \approx 0{,}8500$ $\Rightarrow$ hòa nhau.
   D. $\cos(x, p_{\text{Tech}}) = 1{,}0000$; $\cos(x, p_{\text{Sport}}) = 0{,}0000$ $\Rightarrow$ lớp **`Tech`**.

**Câu 23.** Nếu trong bước huấn luyện, ta chia $p_{\text{Tech}}$ và $p_{\text{Sport}}$ cho $2$ (tính véctơ trung bình) thành $\bar{p}_{\text{Tech}} = (3,\, 2,\, 0)$ và $\bar{p}_{\text{Sport}} = (0{,}5;\, 1;\, 4{,}5)$, thì giá trị $\cos(x, \bar{p}_{\text{Tech}})$ và quyết định phân lớp cho $x = (3,\, 1,\, 1)$ thay đổi như thế nào?
   A. Cả giá trị côsin ($\approx 0{,}9199$) lẫn quyết định phân lớp (`Tech`) đều **không đổi**.
   B. Giá trị côsin giảm đi một nửa nhưng quyết định phân lớp không đổi.
   C. Quyết định phân lớp đổi từ `Tech` sang `Sport`.
   D. Giá trị côsin tăng gấp đôi lên thành $1{,}8398$.

**Câu 24.** Giả sử sau đó hệ thống bổ sung thêm một tài liệu kiểm thử mới $y = (0,\, 0,\, 4)$. Giá trị $\cos(y, p_{\text{Tech}})$ và $\cos(y, p_{\text{Sport}})$ lần lượt bằng bao nhiêu?
   A. $\cos(y, p_{\text{Tech}}) = 0$ và $\cos(y, p_{\text{Sport}}) = \frac{9}{\sqrt{86}} \approx 0{,}9705$ $\Rightarrow$ lớp **`Sport`**.
   B. $\cos(y, p_{\text{Tech}}) = 0$ và $\cos(y, p_{\text{Sport}}) = 1{,}0000$ $\Rightarrow$ lớp **`Sport`**.
   C. $\cos(y, p_{\text{Tech}}) = 0{,}5$ và $\cos(y, p_{\text{Sport}}) = 0{,}9705$ $\Rightarrow$ lớp **`Sport`**.
   D. Không tính được vì $y$ có thành phần bằng $0$.

---

### Dạng 2: Thuật toán kNN với khoảng cách Ơclít, Hamming và Côsin

**Dữ liệu cho Câu 25 – Câu 27 (kNN dùng khoảng cách Ơclít trong không gian 2 chiều):**
Cho $5$ mẫu huấn luyện trong không gian liên tục $\mathbb{R}^2$ với 2 lớp `Pos` và `Neg`:
- $P_1 = (1,\, 1)$ — `Pos`
- $P_2 = (2,\, 2)$ — `Pos`
- $P_3 = (5,\, 3)$ — `Neg`
- $P_4 = (3,\, 0)$ — `Neg`
- $P_5 = (4,\, 1)$ — `Neg`

Cần phân loại mẫu kiểm thử $Q = (3,\, 2)$.

**Câu 25.** Khoảng cách Ơclít từ $Q = (3,\, 2)$ tới lần lượt $3$ điểm gần nhất là những điểm nào?
   A. $P_2$ ($d = 1$), $P_5$ ($d = \sqrt{2} \approx 1{,}414$), $P_4$ ($d = 2$)
   B. $P_2$ ($d = 1$), $P_1$ ($d = \sqrt{5}$), $P_3$ ($d = \sqrt{5}$)
   C. $P_4$ ($d = 2$), $P_5$ ($d = \sqrt{2}$), $P_3$ ($d = \sqrt{5}$)
   D. $P_1$ ($d = 1$), $P_2$ ($d = 1{,}414$), $P_5$ ($d = 2$)

**Câu 26.** Nếu chọn $k = 1$ (1-NN) và nếu chọn $k = 3$ (3-NN), kết quả phân loại cho $Q = (3,\, 2)$ lần lượt là gì?
   A. $k = 1$: **`Pos`**; $k = 3$: **`Neg`**
   B. $k = 1$: **`Pos`**; $k = 3$: **`Pos`**
   C. $k = 1$: **`Neg`**; $k = 3$: **`Neg`**
   D. $k = 1$: **`Neg`**; $k = 3$: **`Pos`**

**Câu 27.** Tình huống ở Câu 26 (khi $k = 1$ cho `Pos` nhưng $k = 3$ cho `Neg`) minh họa trực tiếp lợi ích nào của $k > 1$ trong thực tế?
   A. Giúp tránh bị đánh lừa khi có một mẫu đơn lẻ không điển hình hoặc bị nhiễu nhãn (ở đây là $P_2$) nằm lấn sang vùng của lớp kia.
   B. Giúp giảm số phép tính khoảng cách đi $3$ lần.
   C. Giúp chuyển không gian Ơclít thành không gian nhị phân.
   D. Luôn ép kết quả phải thuộc lớp `Pos`.

---

**Dữ liệu cho Câu 28 – Câu 29 (kNN dùng khoảng cách Hamming trên véctơ nhị phân):**
Cho $5$ mẫu huấn luyện là các véctơ nhị phân 5 bit:
- $B_1 = 11010$ — lớp `A`
- $B_2 = 10100$ — lớp `B`
- $B_3 = 11101$ — lớp `A`
- $B_4 = 00111$ — lớp `B`
- $B_5 = 11000$ — lớp `A`

**Câu 28.** Khoảng cách Hamming từ mẫu kiểm thử $Y = 11100$ tới $5$ mẫu $B_1, B_2, B_3, B_4, B_5$ lần lượt bằng bao nhiêu?
   A. $2,\, 1,\, 1,\, 4,\, 1$
   B. $1,\, 2,\, 1,\, 3,\, 1$
   C. $2,\, 1,\, 2,\, 4,\, 1$
   D. $3,\, 4,\, 4,\, 1,\, 4$

**Câu 29.** Sử dụng thuật toán **3-NN** ($k = 3$) với khoảng cách Hamming ở Câu 28, mẫu $Y = 11100$ được phân vào lớp nào?
   A. Lớp **`A`** (vì 3 láng giềng gần nhất là $B_2$ [`B`], $B_3$ [`A`], $B_5$ [`A`], lớp `A` chiếm đa số $2/3$).
   B. Lớp **`B`** (vì lớp `B` chiếm đa số $2/3$).
   C. Hòa phiếu giữa `A` và `B`.
   D. Không tìm đủ 3 láng giềng vì có 3 mẫu cùng khoảng cách bằng $1$.

---

**Dữ liệu cho Câu 30 – Câu 32 (kNN dùng độ tương tự côsin cho dữ liệu văn bản):**
Cho $5$ tài liệu huấn luyện biểu diễn theo véctơ $\text{tf-idf}$ 3 chiều thuộc 2 lớp `C1` và `C2`:
- $D_1 = (4,\, 0,\, 1)$ — `C1`
- $D_2 = (3,\, 1,\, 0)$ — `C1`
- $D_3 = (0,\, 4,\, 2)$ — `C2`
- $D_4 = (1,\, 3,\, 3)$ — `C2`
- $D_5 = (2,\, 2,\, 0)$ — `C2`

Cho tài liệu kiểm thử $T = (3,\, 0,\, 1)$.

**Câu 30.** Ba tài liệu huấn luyện nào có độ tương tự côsin lớn nhất với $T = (3,\, 0,\, 1)$ (theo thứ tự giảm dần)?
   A. $D_1$ ($\approx 0{,}9971$), $D_2$ ($= 0{,}9000$), $D_5$ ($\approx 0{,}6708$)
   B. $D_1$ ($\approx 0{,}9971$), $D_2$ ($= 0{,}9000$), $D_4$ ($\approx 0{,}4353$)
   C. $D_2$ ($= 0{,}9000$), $D_5$ ($\approx 0{,}6708$), $D_3$ ($\approx 0{,}1414$)
   D. $D_3$ ($\approx 0{,}1414$), $D_4$ ($\approx 0{,}4353$), $D_5$ ($\approx 0{,}6708$)

**Câu 31.** Theo thuật toán **3-NN** dùng độ tương tự côsin cho văn bản ở Câu 30, tài liệu kiểm thử $T$ được gán vào lớp nào và với tỉ lệ phiếu bầu là bao nhiêu?
   A. Lớp **`C1`** với tỉ lệ $2/3$ phiếu (`D1`, `D2` thuộc `C1`; `D5` thuộc `C2`).
   B. Lớp **`C2`** với tỉ lệ $2/3$ phiếu.
   C. Lớp **`C1`** với tỉ lệ $3/3$ phiếu.
   D. Hòa phiếu $1,5$ – $1,5$.

**Câu 32.** Nếu chọn $k = 5$ trên tập dữ liệu ở Câu 30 (chứa $2$ mẫu `C1` và $3$ mẫu `C2`), kết quả phân loại cho $T = (3,\, 0,\, 1)$ sẽ bị biến đổi như thế nào?
   A. Bị đổi thành lớp **`C2`** (3 phiếu `C2` thắng 2 phiếu `C1`), dù $T$ gần như trùng hướng với $D_1 \in \text{C1}$ ($\cos \approx 0{,}9971$).
   B. Vẫn giữ nguyên là lớp `C1`.
   C. Không tính được côsin cho $D_3$ và $D_4$.
   D. Kết quả hòa nhau.

---

### Dạng 3: Phân tích tình huống Rocchio thất bại vs kNN (tương tự Slide 15–16)

**Dữ liệu cho Câu 33 – Câu 35:**
Xét không gian 2 chiều với $2$ lớp `Red` và `Blue`:
- Lớp `Red` gồm $2$ cụm nằm tách biệt ở hai phía trục tọa độ: $R_1 = (10,\, 0)$ và $R_2 = (0,\, 10)$.
- Lớp `Blue` tập trung ở giữa góc phần tư thứ nhất: $B_1 = (5,\, 5)$ và $B_2 = (6,\, 4)$.

Cần phân loại mẫu kiểm thử mới $x = (5,\, 5)$.

**Câu 33.** Khi chạy bước huấn luyện của **Rocchio**, hai véctơ nguyên mẫu $p_{\text{Red}}$ và $p_{\text{Blue}}$ thu được là gì?
   A. $p_{\text{Red}} = (10,\, 10)$ và $p_{\text{Blue}} = (11,\, 9)$
   B. $p_{\text{Red}} = (10,\, 0)$ và $p_{\text{Blue}} = (5,\, 5)$
   C. $p_{\text{Red}} = (5,\, 5)$ và $p_{\text{Blue}} = (11,\, 9)$
   D. $p_{\text{Red}} = (10,\, 10)$ và $p_{\text{Blue}} = (30,\, 20)$

**Câu 34.** Khi kiểm thử mẫu $x = (5,\, 5)$ (thực tế trùng khít vị trí với mẫu $B_1$ của lớp `Blue`), thuật toán **Rocchio** cho kết quả như thế nào và vì sao?
   A. Rocchio tính được $\cos(x, p_{\text{Red}}) = 1{,}0000 > \cos(x, p_{\text{Blue}}) \approx 0{,}9950$, nên phân loại **sai** $x$ thành **`Red`** do lớp `Red` có 2 cụm rải rác kéo tâm nguyên mẫu đè lên vùng của `Blue`.
   B. Rocchio phân loại đúng $x$ thành `Blue` vì $x = B_1$.
   C. Rocchio cho hai độ tương tự côsin bằng nhau đều bằng $0{,}5$.
   D. Rocchio báo lỗi không thể cộng hai cụm tách biệt.

**Câu 35.** Nếu thay thế Rocchio bằng thuật toán **1-NN** (hoặc **3-NN** dùng độ tương tự côsin hoặc khoảng cách Ơclít) trên đúng dữ liệu ở Câu 33–34, kết quả phân loại cho $x = (5,\, 5)$ sẽ là gì?
   A. Phân loại **đúng** thành lớp **`Blue`** (vì $x$ trùng với $B_1$ có côsin $= 1{,}0$ / khoảng cách $= 0$, và gần $B_2 = (6, 4)$ hơn hẳn $R_1, R_2$).
   B. Vẫn phân loại sai thành lớp **`Red`** giống Rocchio.
   C. Hòa phiếu giữa `Red` và `Blue` với 3-NN.
   D. Cả 1-NN và 3-NN đều cho kết quả khác nhau.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | B | **19** | A | **28** | A |
| **2** | A | **11** | B | **20** | D | **29** | A |
| **3** | A | **12** | B | **21** | A | **30** | A |
| **4** | B | **13** | B | **22** | A | **31** | A |
| **5** | A | **14** | A | **23** | A | **32** | A |
| **6** | B | **15** | B | **24** | A | **33** | A |
| **7** | B | **16** | B | **25** | A | **34** | A |
| **8** | B | **17** | A | **26** | A | **35** | A |
| **9** | B | **18** | B | **27** | A | | |

### Giải thích từng câu

- **Câu 1 (B):** Bài toán phân loại gán mỗi mẫu $x \in X$ vào một lớp $c(x)$ thuộc tập lớp định trước $C$ (Slide 2).
- **Câu 2 (A):** Học phân loại tìm hàm giả thuyết $h(x)$ với sai số huấn luyện nhỏ trên $D$ và đánh giá trên một tập kiểm thử riêng biệt (Slide 3).
- **Câu 3 (A):** Rocchio biểu diễn văn bản bằng véctơ $\text{tf-idf}$, dựng véctơ nguyên mẫu cho mỗi lớp và gán nhãn theo lớp có nguyên mẫu giống nhất theo độ tương tự côsin (Slide 5).
- **Câu 4 (B):** Góc giữa hai véctơ không đổi khi nhân/chia cho một hằng số dương (số tài liệu trong lớp), nên chỉ cần cộng véctơ mà không cần chia lấy trung bình (Slide 5, 7).
- **Câu 5 (A):** Khởi tạo $m = -1$ đảm bảo bất kỳ độ tương tự côsin hợp lệ nào ($\in [-1, 1]$, hoặc $[0, 1]$ với $\text{tf-idf} \ge 0$) đều lớn hơn $m$ để cập nhật lớp tốt nhất ngay từ lớp đầu tiên (Slide 8).
- **Câu 6 (B):** kNN chỉ lưu trữ dữ liệu trong bước huấn luyện, không xây dựng mô hình tóm tắt trước nên được gọi là học lười (lazy learning) (Slide 9).
- **Câu 7 (B):** 1-NN nhạy cảm với mẫu ngoại lai (không điển hình) và mẫu bị gắn nhầm nhãn (nhiễu) (Slide 10).
- **Câu 8 (B):** Với 2 lớp, chọn $k$ lẻ (ví dụ 3 hoặc 5) để tránh hòa phiếu (Slide 10).
- **Câu 9 (B):** Không gian liên tục dùng Ơclít; nhị phân dùng Hamming; văn bản dùng độ tương tự côsin trên véctơ $\text{tf-idf}$ (Slide 11).
- **Câu 10 (B):** Sắp xếp giảm dần theo $s_x = \cos(d, d_x)$ để lấy $k$ mẫu giống nhất ở đầu danh sách (Slide 14).
- **Câu 11 (B):** Khi một lớp phân tán thành nhiều cụm rải rác, véctơ nguyên mẫu của lớp đó có thể rơi vào vùng của lớp khác (Slide 15).
- **Câu 12 (B):** kNN xét $k$ láng giềng cục bộ quanh điểm kiểm thử nên không bị ảnh hưởng bởi cấu trúc đa cụm rải rác của một lớp (Slide 16).
- **Câu 13 (B):** kNN chỉ tính và lưu véctơ $\text{tf-idf}$ của từng tài liệu huấn luyện chứ không gộp thành nguyên mẫu lớp (Slide 14).
- **Câu 14 (A):** Khi kiểm thử 1 tài liệu mới, Rocchio chỉ tính $|C|$ phép đo côsin (với $|C|$ nguyên mẫu), trong khi kNN phải tính $|D|$ phép đo côsin (với mọi mẫu huấn luyện).
- **Câu 15 (B):** Nhãn lớp phụ thuộc vào ánh xạ từ không gian thuộc tính $X$ vào tập lớp $C$ (Slide 2, 4).
- **Câu 16 (B):** Khoảng cách Hamming giữa hai chuỗi/véctơ nhị phân là số vị trí bit khác nhau giữa chúng (Slide 11).
- **Câu 17 (A):** Trường hợp $h(x) \ne c(x)$ trên mẫu thuộc tập huấn luyện $D$ gọi là sai số huấn luyện (Slide 3).
- **Câu 18 (B):** Côsin bằng $0$ khi tích vô hướng bằng $0$, tức không có chung từ nào khác không giữa tài liệu và nguyên mẫu.
- **Câu 19 (A):** Nếu $k = |D|$, tập $k$ láng giềng chính là toàn bộ tập huấn luyện, nên lớp nào chiếm đa số toàn tập (lớp A) sẽ luôn thắng.
- **Câu 20 (D):** Ngược lại mới đúng: kNN gần như không tốn thời gian huấn luyện (chỉ lưu dữ liệu/tính véctơ), nhưng thời gian kiểm thử chậm hơn Rocchio vì phải so sánh với tất cả $|D|$ mẫu.
- **Câu 21 (A):**
  - $p_{\text{Tech}} = (4, 1, 0) + (2, 3, 0) = (6, 4, 0)$.
  - $p_{\text{Sport}} = (0, 2, 4) + (1, 0, 5) = (1, 2, 9)$.
- **Câu 22 (A):** Với $x = (3, 1, 1)$ ($|x| = \sqrt{11}$):
  - $\cos(x, p_{\text{Tech}}) = \frac{3\cdot 6 + 1\cdot 4 + 1\cdot 0}{\sqrt{11}\cdot\sqrt{52}} = \frac{22}{\sqrt{572}} \approx 0{,}9199$.
  - $\cos(x, p_{\text{Sport}}) = \frac{3\cdot 1 + 1\cdot 2 + 1\cdot 9}{\sqrt{11}\cdot\sqrt{86}} = \frac{14}{\sqrt{946}} \approx 0{,}4552$.
  Vì $0{,}9199 > 0{,}4552$ nên phân vào lớp `Tech`.
- **Câu 23 (A):** Chia $p_{\text{Tech}}$ và $p_{\text{Sport}}$ cho hằng số dương $2$ không làm đổi hướng véctơ, nên giá trị côsin và kết quả phân loại giữ nguyên hoàn toàn.
- **Câu 24 (A):** Với $y = (0, 0, 4)$ ($|y| = 4$):
  - $\cos(y, p_{\text{Tech}}) = \frac{0}{\dots} = 0$.
  - $\cos(y, p_{\text{Sport}}) = \frac{4\cdot 9}{4\sqrt{1^2 + 2^2 + 9^2}} = \frac{9}{\sqrt{86}} \approx 0{,}9705$.
- **Câu 25 (A):** Tính khoảng cách Ơclít tới $Q = (3, 2)$:
  - $d(Q, P_2) = \sqrt{(3-2)^2 + (2-2)^2} = 1$
  - $d(Q, P_5) = \sqrt{(3-4)^2 + (2-1)^2} = \sqrt{2} \approx 1{,}414$
  - $d(Q, P_4) = \sqrt{(3-3)^2 + (2-0)^2} = 2$
  - $d(Q, P_1) = d(Q, P_3) = \sqrt{5} \approx 2{,}236$.
- **Câu 26 (A):** Với $k = 1$, gần nhất là $P_2$ (`Pos`) $\Rightarrow$ `Pos`. Với $k = 3$, 3 điểm gần nhất là $\{P_2\text{ (Pos)}, P_5\text{ (Neg)}, P_4\text{ (Neg)}\}$, lớp `Neg` thắng $2/3$ $\Rightarrow$ `Neg`.
- **Câu 27 (A):** $k > 1$ giúp mô hình chống nhiễu tốt hơn trước một mẫu không điển hình hoặc gắn nhầm nhãn đơn lẻ như $P_2$.
- **Câu 28 (A):** So từng bit với $Y = 11100$:
  - $B_1 = 11010$: khác bit 3, 4 $\Rightarrow 2$
  - $B_2 = 10100$: khác bit 2 $\Rightarrow 1$
  - $B_3 = 11101$: khác bit 5 $\Rightarrow 1$
  - $B_4 = 00111$: khác bit 1, 2, 4, 5 $\Rightarrow 4$
  - $B_5 = 11000$: khác bit 3 $\Rightarrow 1$.
- **Câu 29 (A):** 3 láng giềng có khoảng cách Hamming nhỏ nhất (đều bằng $1$) là $B_2$ (`B`), $B_3$ (`A`), $B_5$ (`A`). Lớp `A` chiếm $2/3$ phiếu nên dự đoán `A`.
- **Câu 30 (A):** Với $T = (3, 0, 1)$ ($|T| = \sqrt{10}$):
  - $\cos(T, D_1) = \frac{12 + 0 + 1}{\sqrt{10}\sqrt{17}} = \frac{13}{\sqrt{170}} \approx 0{,}9971$
  - $\cos(T, D_2) = \frac{9}{\sqrt{10}\sqrt{10}} = 0{,}9000$
  - $\cos(T, D_5) = \frac{6}{\sqrt{10}\sqrt{8}} \approx 0{,}6708$
  - $\cos(T, D_4) = \frac{6}{\sqrt{10}\sqrt{19}} \approx 0{,}4353$
  - $\cos(T, D_3) = \frac{2}{\sqrt{10}\sqrt{20}} \approx 0{,}1414$.
- **Câu 31 (A):** 3 láng giềng gần nhất là $D_1$ (`C1`), $D_2$ (`C1`), $D_5$ (`C2`), nên lớp `C1` thắng với tỉ lệ $2/3$ phiếu.
- **Câu 32 (A):** Với $k = 5$ (lấy toàn bộ 5 mẫu huấn luyện), tập `C2` có 3 mẫu nên thắng 3–2 trước `C1`, khiến $T$ bị phân sai dù gần như trùng với $D_1$.
- **Câu 33 (A):** $p_{\text{Red}} = (10, 0) + (0, 10) = (10, 10)$; $p_{\text{Blue}} = (5, 5) + (6, 4) = (11, 9)$.
- **Câu 34 (A):** $x = (5, 5)$ cùng hướng hoàn toàn với $p_{\text{Red}} = (10, 10)$ nên $\cos(x, p_{\text{Red}}) = 1{,}0$, trong khi $\cos(x, p_{\text{Blue}}) = \frac{55 + 45}{\sqrt{50}\sqrt{202}} = \frac{100}{\sqrt{10100}} \approx 0{,}9950 < 1{,}0$. Vì vậy Rocchio phân loại nhầm sang `Red`.
- **Câu 35 (A):** Với 1-NN hay 3-NN, các láng giềng gần $x = (5, 5)$ nhất là $B_1 = (5, 5)$ ($\cos = 1{,}0$, khoảng cách $0$) và $B_2 = (6, 4)$ ($\cos \approx 0{,}9806$, khoảng cách $\sqrt{2}$), hoàn toàn vượt trội $R_1, R_2$ ($\cos \approx 0{,}7071$, khoảng cách $5\sqrt{2}$), nên đều phân loại đúng vào `Blue`.
