# Câu hỏi trắc nghiệm ôn tập: Phân loại văn bản (Phần 2 – Naive Bayes, Chọn đặc trưng & SVM)

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/09-Phan loai van ban (phan 2).pdf`
- **Tổng số câu:** 45 câu (25 câu lý thuyết & thuật toán; 20 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

### 1. Phân loại văn bản Naive Bayes (Slides 3–11)

**Câu 1.** Trong bộ phân loại **Naive Bayes**, vì sao mẫu số $P(d)$ được lược bỏ khi tính lớp dự đoán $c_{\text{map}} = \arg\max_{c \in \mathbb{C}} P(c \mid d)$ theo định lý Bayes?
   A. Vì $P(d)$ luôn bằng $1$.
   B. Vì $P(d)$ là chung cho mọi lớp $c \in \mathbb{C}$ nên không làm thay đổi thứ tự so sánh giữa các lớp.
   C. Vì $P(d)$ luôn bằng $0$.
   D. Vì $P(d)$ chỉ phụ thuộc vào kích thước từ vựng $B$.

**Câu 2.** Giả thiết **"ngây thơ" (naive)** trong mô hình Naive Bayes khi ước lượng $P(d \mid c) = P(t_1, t_2, \dots, t_{n_d} \mid c) = \prod_{k=1}^{n_d} P(t_k \mid c)$ là gì?
   A. Các từ trong tài liệu xuất hiện **độc lập có điều kiện** với nhau khi đã biết lớp $c$, và bỏ qua thông tin vị trí của từ.
   B. Tất cả các lớp đều có xác suất tiên nghiệm bằng nhau.
   C. Mọi tài liệu đều có đúng $n_d$ từ giống nhau.
   D. Xác suất của một từ chỉ phụ thuộc vào từ đứng ngay trước nó.

**Câu 3.** Trong thuật toán kiểm thử `APPLYMULTINOMIALNB`, vì sao người ta lấy $\log$ để chuyển phép nhân $\hat{P}(c)\prod_{k=1}^{n_d}\hat{P}(t_k \mid c)$ thành tổng $\log \hat{P}(c) + \sum_{k=1}^{n_d} \log \hat{P}(t_k \mid c)$?
   A. Để tăng tốc độ làm trơn Laplace.
   B. Để tránh hiện tượng tràn số dưới (underflow) do nhân nhiều giá trị xác suất rất nhỏ liên tiếp với nhau.
   C. Để biến xác suất thành khoảng cách Ơclít.
   D. Để ép tất cả các xác suất đều lớn hơn $1$.

**Câu 4.** Trong công thức ước lượng xác suất xuất hiện từ $t$ trong lớp $c$ kèm **làm trơn Laplace**:
$$\hat{P}(t \mid c) = \frac{T_{ct} + 1}{\left(\sum_{t' \in V} T_{ct'}\right) + B}$$
các ký hiệu $T_{ct}$ và $B$ biểu diễn đại lượng nào?
   A. $T_{ct}$ là số tài liệu thuộc lớp $c$ chứa từ $t$; $B$ là số lớp trong $\mathbb{C}$.
   B. $T_{ct}$ là tổng số lần xuất hiện của từ $t$ trong tất cả tài liệu thuộc lớp $c$ (tính cả lặp lại trong cùng một tài liệu); $B = |V|$ là kích thước từ vựng.
   C. $T_{ct}$ là tần số tài liệu nghịch đảo; $B$ là số từ dừng đã bị xóa.
   D. $T_{ct}$ là số lần xuất hiện của từ $t$ trong tài liệu kiểm thử; $B$ là tổng số tài liệu $N$.

**Câu 5.** Mục đích chính của **làm trơn Laplace** (cộng $1$ vào $T_{ct}$ và cộng $B = |V|$ ở mẫu số) trong Naive Bayes là gì?
   A. Tránh trường hợp một từ trong tài liệu kiểm thử không xuất hiện ở lớp $c$ ($T_{ct} = 0$) khiến $\hat{P}(t \mid c) = 0$ làm toàn bộ tích xác suất hậu nghiệm bị triệt tiêu về $0$.
   B. Giảm kích thước từ vựng $V$ xuống một nửa.
   C. Tăng trọng số cho các từ không nằm trong từ vựng $V$.
   D. Đảm bảo tất cả các lớp đều có xác suất tiên nghiệm $\hat{P}(c) = 1/|\mathbb{C}|$.

**Câu 6.** Trong thuật toán `APPLYMULTINOMIALNB(C, V, prior, condprob, d)`, bước đầu tiên `W <- EXTRACTTOKENSFROMDOC(V, d)` xử lý các từ trong tài liệu kiểm thử $d$ **không nằm trong từ vựng huấn luyện $V$** như thế nào?
   A. Thêm từ mới vào $V$ và huấn luyện lại từ đầu.
   B. Bỏ qua các từ không thuộc $V$ (chỉ trích xuất các thẻ của $d$ có mặt trong $V$).
   C. Gán xác suất điều kiện của từ đó bằng $0$ cho tất cả các lớp.
   D. Gán nhãn ngay tài liệu $d$ vào lớp có ít tài liệu nhất.

**Câu 7.** So với Rocchio, kNN và SVM, đặc điểm nổi bật nào của **Naive Bayes** được đề cập trong đề minh họa?
   A. Là thuật toán duy nhất trong nhóm trên **không** yêu cầu biến đổi mỗi tài liệu thành một véctơ các trọng số từ ($\text{tf-idf}$).
   B. Bắt buộc phải chuẩn hóa mỗi tài liệu thành véctơ đơn vị trong không gian Euclid.
   C. Luôn dùng hàm nhân RBF.
   D. Không sử dụng xác suất thống kê.

---

### 2. Chọn đặc trưng (Slides 12–19)

**Câu 8.** Hai lợi ích chính của kỹ thuật **chọn đặc trưng (feature selection)** trong phân loại văn bản là gì?
   A. Giúp huấn luyện và kiểm thử chạy nhanh hơn; đồng thời loại bỏ các từ nhiễu giúp tăng độ chính xác phân loại.
   B. Giúp tăng kích thước từ vựng lên tối đa và tránh dùng phép toán logarit.
   C. Giúp thay thế hoàn toàn tập kiểm thử.
   D. Bắt buộc phải thực hiện để tính được $\hat{P}(c)$.

**Câu 9.** Trong công thức **lượng tin tương hỗ (Mutual Information – MI)**:
$$I(U; C) = \sum_{e_t \in \{1, 0\}} \sum_{e_c \in \{1, 0\}} P(U = e_t, C = e_c)\log_2 \frac{P(U = e_t, C = e_c)}{P(U = e_t)P(C = e_c)}$$
đại lượng $I(U; C)$ đo lường điều gì?
   A. Chiều dài trung bình của các tài liệu thuộc lớp $c$.
   B. Một từ $t$ chứa bao nhiêu thông tin (theo nghĩa lý thuyết thông tin) về lớp $c$.
   C. Khoảng cách Ơclít giữa hai véctơ lớp.
   D. Số lần từ $t$ lặp lại trong một tài liệu cụ thể.

**Câu 10.** Trong kiểm định **khi bình phương ($\chi^2$)** cho chọn đặc trưng:
$$X^2(\mathbb{D}, t, c) = \sum_{e_t \in \{0, 1\}} \sum_{e_c \in \{0, 1\}} \frac{(N_{e_t e_c} - E_{e_t e_c})^2}{E_{e_t e_c}}$$
ý nghĩa của giá trị $\chi^2$ lớn là gì?
   A. Từ $t$ và lớp $c$ hoàn toàn độc lập với nhau, nên cần loại bỏ từ $t$.
   B. Lượng quan sát $N_{e_t e_c}$ lệch nhiều khỏi lượng kỳ vọng $E_{e_t e_c}$ (giả thiết độc lập không đúng) $\Rightarrow$ từ $t$ và lớp $c$ có mối liên hệ phụ thuộc mạnh, nên giữ từ $t$ làm đặc trưng tốt.
   C. Từ $t$ là từ dừng phổ biến ở mọi lớp.
   D. Tập huấn luyện có kích thước quá nhỏ.

**Câu 11.** Trong bảng so sánh thực nghiệm các phương pháp chọn đặc trưng trên tập Reuters-RCV1 với bộ phân loại Naive Bayes (Slide 19), khi giảm số lượng đặc trưng chọn lọc xuống khoảng vài trăm từ (thay vì giữ toàn bộ hàng chục nghìn từ), độ đo $F_1$ thể hiện xu hướng nào?
   A. Giảm mạnh về $0$ ngay khi loại bỏ bất kỳ từ nào.
   B. Chọn đặc trưng theo lượng tin tương hỗ (MI) hoặc $\chi^2$ ở mức vài trăm đặc trưng đạt giá trị $F_1$ **cao hơn đáng kể** (trên $0{,}6$) so với giữ toàn bộ đặc trưng (chỉ khoảng $0{,}4$).
   C. Luôn giữ nguyên một đường thẳng nằm ngang bất kể số đặc trưng.
   D. Chỉ tăng khi chọn đúng 1 đặc trưng duy nhất.

---

### 3. Phân loại văn bản SVM (Slides 20–43)

**Câu 12.** Trong bài toán phân loại tuyến tính nhị phân của **SVM**, siêu phẳng phân tách được xác định bởi $\vec{w}^T\vec{x} + b = 0$, và hai siêu phẳng hỗ trợ lớp $+1$ và $-1$ lần lượt là $\vec{w}^T\vec{x} + b = +1$ và $\vec{w}^T\vec{x} + b = -1$. Khoảng cách (độ rộng của lề $M$) giữa hai mặt phẳng hỗ trợ này bằng bao nhiêu?
   A. $M = \dfrac{1}{\|\vec{w}\|}$
   B. $M = \dfrac{2}{\|\vec{w}\|}$
   C. $M = \|\vec{w}\|^2$
   D. $M = \dfrac{2}{b}$

**Câu 13.** Việc **cực đại hóa lề** $M = \frac{2}{\|\vec{w}\|}$ trong bài toán tối ưu hóa SVM (trường hợp khả tách tuyến tính) tương đương với bài toán cực tiểu hóa hàm mục tiêu nào sau đây?
   A. Cực tiểu hóa $\dfrac{1}{2}\|\vec{w}\|^2$ với ràng buộc $y_i(\vec{w}^T\vec{x}_i + b) - 1 \ge 0\;\forall i$.
   B. Cực tiểu hóa $|b|$ với ràng buộc $\vec{w}^T\vec{x}_i + b = 0$.
   C. Cực đại hóa $\|\vec{w}\|^2$ với ràng buộc $y_i(\vec{w}^T\vec{x}_i + b) \le 1$.
   D. Cực tiểu hóa $\sum_i \vec{x}_i^2$.

**Câu 14.** Khi dữ liệu **không khả tách tuyến tính**, bài toán SVM lề mềm (soft-margin) đưa thêm các biến bù (slack variables) $\xi_i \ge 0$ và hằng số phạt $C$ vào hàm mục tiêu:
$$\min \frac{1}{2}\|\vec{w}\|^2 + C\sum_i \xi_i$$
Ý nghĩa của biến $\xi_i$ và hằng số $C$ là gì?
   A. $\xi_i$ đo mức độ điểm $\vec{x}_i$ vi phạm lề (vượt khỏi mặt phẳng hỗ trợ tương ứng), còn $C$ kiểm soát mức độ phạt đối với các vi phạm/lỗi huấn luyện.
   B. $\xi_i$ là xác suất tiên nghiệm của lớp, còn $C$ là số lượng lớp.
   C. $\xi_i$ là giá trị hàm nhân RBF, còn $C$ là kích thước từ vựng.
   D. $\xi_i$ luôn bằng $0$ với mọi điểm bị phân loại sai.

**Câu 15.** Khi chuyển sang bài toán **đối ngẫu Lagrange** của SVM lề mềm:
$$\max_{\alpha} \sum_i \alpha_i - \frac{1}{2}\sum_{i,j}\alpha_i\alpha_j y_i y_j \vec{x}_i^T\vec{x}_j \quad \text{sao cho } 0 \le \alpha_i \le C,\; \sum_i \alpha_i y_i = 0$$
các mẫu huấn luyện $\vec{x}_i$ có hệ số $\alpha_i > 0$ được gọi là gì?
   A. Các mẫu nhiễu bị loại bỏ khỏi mô hình.
   B. Các **véctơ hỗ trợ (support vectors)** — nằm gần mặt phẳng phân tách nhất và đóng vai trò quyết định trọng số $\vec{w} = \sum_i \alpha_i y_i \vec{x}_i$.
   C. Các từ dừng trong từ vựng.
   D. Các điểm không ảnh hưởng đến $\vec{w}$ và $b$.

**Câu 16.** Trong giải bài toán đối ngẫu Lagrange, ngưỡng $b$ được tính bằng $b = y_i - \vec{w}^T\vec{x}_i$ đối với một mẫu $\vec{x}_i$ có hệ số $\alpha_i$ thỏa mãn điều kiện nào?
   A. $\alpha_i = 0$
   B. $0 < \alpha_i < C$ (nằm đúng trên mặt phẳng hỗ trợ $\vec{w}^T\vec{x}_i + b = y_i$)
   C. $\alpha_i > C$
   D. $\alpha_i < 0$

**Câu 17.** Ý tưởng của **SVM phi tuyến** khi dữ liệu không khả tách tuyến tính trong không gian gốc (ví dụ các điểm nằm xen kẽ trên đường thẳng 1 chiều ở Slide 34–35) là gì?
   A. Ánh xạ không gian ban đầu sang một không gian mới có **số chiều cao hơn** thông qua phép biến đổi $\Phi: \vec{x} \to \Phi(\vec{x})$, trong đó dữ liệu trở thành khả tách tuyến tính.
   B. Giảm số chiều xuống $0$ bằng cách xóa toàn bộ thuộc tính.
   C. Chuyển nhãn từ $\{-1, +1\}$ sang $\{0, 1\}$.
   D. Loại bỏ hết các điểm nằm giữa hai cụm.

**Câu 18.** Vai trò của **hàm nhân (kernel function)** $K(\vec{x}_i, \vec{x}_j) = \Phi(\vec{x}_i)^T\Phi(\vec{x}_j)$ trong SVM phi tuyến là gì?
   A. Cho phép tính trực tiếp tích vô hướng trong không gian chiều cao mà **không cần biết hoặc tính tường minh** ánh xạ $\Phi(\vec{x})$.
   B. Dùng để tính xác suất hậu nghiệm cho Naive Bayes.
   C. Giúp loại bỏ hoàn toàn tham số $C$ và $\sigma$.
   D. Chuyển bài toán SVM thành thuật toán kNN.

**Câu 19.** Công thức của **hàm nhân Gaussian (RBF)** thường dùng trong SVM phi tuyến là gì?
   A. $K(\vec{x}_i, \vec{x}_j) = \vec{x}_i^T \vec{x}_j$
   B. $K(\vec{x}_i, \vec{x}_j) = (1 + \vec{x}_i^T \vec{x}_j)^p$
   C. $K(\vec{x}_i, \vec{x}_j) = \exp\!\left(-\dfrac{\|\vec{x}_i - \vec{x}_j\|^2}{2\sigma^2}\right)$
   D. $K(\vec{x}_i, \vec{x}_j) = \log(\vec{x}_i^T \vec{x}_j)$

**Câu 20.** Theo **lý thuyết học thống kê** (Slide 40), độ chính xác tổng quát của một máy học phụ thuộc vào hai yếu tố nào, và SVM tối ưu chúng như thế nào?
   A. Sai số huấn luyện và kích thước VC; SVM **cực tiểu hóa sai số huấn luyện** và **cực đại hóa lề** (vì lề càng lớn thì kích thước VC càng nhỏ).
   B. Kích thước từ vựng và số lần lặp; SVM cực đại hóa kích thước VC.
   C. Độ sâu cây quyết định và số từ dừng; SVM cực đại hóa sai số huấn luyện.
   D. Chỉ phụ thuộc vào số lượng mẫu kiểm thử.

**Câu 21.** Trong quy trình xây dựng bộ phân loại văn bản SVM (Slide 41), bước sử dụng **tập kiểm định (validation set)** (tách riêng khỏi tập huấn luyện) dùng để làm gì?
   A. Để tăng số lượng từ dừng trong từ vựng.
   B. Để thử nghiệm các giá trị tham số khác nhau (như $C$ cho SVM tuyến tính, hoặc $C$ và $\sigma$ cho nhân Gaussian) và ước lượng bộ tham số tối ưu trước khi đánh giá trên tập kiểm thử.
   C. Để tính lại chỉ mục vị trí của tập kiểm thử.
   D. Để gán nhãn cho các véctơ hỗ trợ có $\alpha_i = 0$.

**Câu 22.** Trong phân loại văn bản **SVM nhiều lớp** ($k > 2$ lớp) theo chiến lược ghép từng cặp lớp (one-vs-one) ở Slide 43, cần huấn luyện tất cả bao nhiêu bộ phân loại SVM nhị phân, và quyết định nhãn dự đoán như thế nào?
   A. Cần $k$ bộ phân loại; chọn lớp có điểm âm nhỏ nhất.
   B. Cần $\dfrac{k(k - 1)}{2}$ bộ phân loại; áp dụng tất cả lên tài liệu kiểm thử và chọn lớp có **số phiếu lớn nhất**.
   C. Cần $2^k$ bộ phân loại; lấy trung bình cộng điểm số.
   D. Cần $k^2$ bộ phân loại; chọn lớp đầu tiên đạt $+1$.

**Câu 23.** Trong quy trình chuẩn bị dữ liệu cho bộ phân loại văn bản SVM (Slide 41–42), các tài liệu sau khi biểu diễn dạng nhị phân hoặc $\text{tf-idf}$ thường được xử lý thêm bước nào?
   A. Chuẩn hóa các véctơ tài liệu về **chiều dài đơn vị**.
   B. Nhân mọi véctơ với hệ số $-1$.
   C. Bỏ hết mọi đặc trưng có $\text{tf-idf} > 0$.
   D. Sắp xếp các chiều của véctơ theo giá trị giảm dần cho riêng từng tài liệu.

**Câu 24.** Đối với hàm quyết định của SVM $f(\vec{x}) = \text{sgn}(\vec{w}^T\vec{x} + b)$ (trong đó $\text{sgn}(z) = +1$ nếu $z \ge 0$, ngược lại $-1$), một điểm nằm ở vùng lề có $-1 < \vec{w}^T\vec{x} + b < 1$ sẽ như thế nào theo hai cách hiểu trên Slide 26 và Slide 33?
   A. Trên Slide 26 (khi xét khoảng cách lề chặt) vùng $-1 < \vec{w}^T\vec{x} + b < 1$ được xem là vùng lề không xác định giữa hai mặt phẳng hỗ trợ; còn hàm dự đoán tổng quát $f(\vec{x}) = \text{sgn}(\vec{w}^T\vec{x} + b)$ phân tách tại ngưỡng $0$.
   B. Cả hai mặt phẳng hỗ trợ đều đi qua gốc tọa độ.
   C. Mọi điểm trong vùng đó đều có $\alpha_i = 0$.
   D. Hàm $f(\vec{x})$ trả về giá trị $0$ cho mọi điểm.

**Câu 25.** Công thức rút gọn tính số liệu kỳ vọng $E_{11}$ (số tài liệu kỳ vọng có chứa từ $t$ và thuộc lớp $c$ khi giả thiết $t$ và $c$ độc lập) trong kiểm định $\chi^2$ là gì?
   A. $E_{11} = N \times \dfrac{N_{11} + N_{10}}{N} \times \dfrac{N_{11} + N_{01}}{N}$
   B. $E_{11} = \dfrac{N_{11} + N_{00}}{N}$
   C. $E_{11} = \dfrac{N_{10} \times N_{01}}{N}$
   D. $E_{11} = N \times \dfrac{N_{00}}{N_{11}}$

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Tính xác suất và phân loại bằng Naive Bayes (tương tự Slide 11)

**Dữ liệu cho Câu 26 – Câu 30:**
Cho tập huấn luyện gồm $4$ tài liệu và $1$ tài liệu kiểm thử cho bài toán phân loại $c = \text{AI}$ (`yes` / `no`):

| Tập | `docID` | Nội dung tài liệu | Thuộc lớp `AI`? |
| :--- | :---: | :--- | :---: |
| Huấn luyện | `d1` | `neural network deep` | `yes` |
| Huấn luyện | `d2` | `neural deep learning` | `yes` |
| Huấn luyện | `d3` | `neural network` | `yes` |
| Huấn luyện | `d4` | `soccer football neural` | `no` |
| Kiểm thử | `d5` | `neural neural deep soccer` | `?` |

**Câu 26.** Xác suất tiên nghiệm $\hat{P}(c)$ (lớp `yes`), $\hat{P}(\bar{c})$ (lớp `no`) và kích thước từ vựng huấn luyện $B = |V|$ lần lượt bằng bao nhiêu?
   A. $\hat{P}(c) = \frac{3}{4}$; $\hat{P}(\bar{c}) = \frac{1}{4}$; $B = 6$
   B. $\hat{P}(c) = \frac{3}{4}$; $\hat{P}(\bar{c}) = \frac{1}{4}$; $B = 11$
   C. $\hat{P}(c) = \frac{1}{2}$; $\hat{P}(\bar{c}) = \frac{1}{2}$; $B = 6$
   D. $\hat{P}(c) = \frac{3}{5}$; $\hat{P}(\bar{c}) = \frac{2}{5}$; $B = 7$

**Câu 27.** Sử dụng phép làm trơn Laplace, hai xác suất điều kiện $\hat{P}(\text{neural} \mid c)$ và $\hat{P}(\text{soccer} \mid c)$ (với $c$ là lớp `yes`) lần lượt bằng bao nhiêu?
   A. $\hat{P}(\text{neural} \mid c) = \frac{4}{14} = \frac{2}{7}$ và $\hat{P}(\text{soccer} \mid c) = \frac{1}{14}$
   B. $\hat{P}(\text{neural} \mid c) = \frac{3}{8}$ và $\hat{P}(\text{soccer} \mid c) = 0$
   C. $\hat{P}(\text{neural} \mid c) = \frac{4}{11}$ và $\hat{P}(\text{soccer} \mid c) = \frac{1}{11}$
   D. $\hat{P}(\text{neural} \mid c) = \frac{5}{14}$ và $\hat{P}(\text{soccer} \mid c) = \frac{1}{14}$

**Câu 28.** Tương tự, với lớp `no` ($\bar{c}$), ba xác suất điều kiện $\hat{P}(\text{neural} \mid \bar{c})$, $\hat{P}(\text{deep} \mid \bar{c})$ và $\hat{P}(\text{soccer} \mid \bar{c})$ lần lượt bằng bao nhiêu?
   A. $\frac{2}{9}$, $\frac{1}{9}$, $\frac{2}{9}$
   B. $\frac{1}{3}$, $0$, $\frac{1}{3}$
   C. $\frac{2}{11}$, $\frac{1}{11}$, $\frac{2}{11}$
   D. $\frac{3}{9}$, $\frac{1}{9}$, $\frac{2}{9}$

**Câu 29.** Khi áp dụng `APPLYMULTINOMIALNB` cho tài liệu kiểm thử `d5 = "neural neural deep soccer"`, giá trị tỉ lệ với xác suất hậu nghiệm $\hat{P}(c \mid d_5)$ và $\hat{P}(\bar{c} \mid d_5)$ lần lượt xấp xỉ bao nhiêu, và `d5` được gán vào lớp nào?
   A. $\hat{P}(c \mid d_5) \propto 0{,}000937 > \hat{P}(\bar{c} \mid d_5) \propto 0{,}000305$ $\Rightarrow$ gán vào lớp **`yes` (`AI`)**.
   B. $\hat{P}(c \mid d_5) \propto 0{,}000305 < \hat{P}(\bar{c} \mid d_5) \propto 0{,}000937$ $\Rightarrow$ gán vào lớp **`no`**.
   C. $\hat{P}(c \mid d_5) = 0$ vì `soccer` không xuất hiện trong lớp `yes`.
   D. Hai giá trị bằng nhau đều xấp xỉ $0{,}000500$.

**Câu 30.** Giả sử trong tài liệu kiểm thử `d5` có xuất hiện thêm một từ mới chưa từng gặp trong $4$ tài liệu huấn luyện là `transformer` (`d5 = "neural neural deep soccer transformer"`). Theo thuật toán `APPLYMULTINOMIALNB` trên slide 10, xác suất $\hat{P}(c \mid d_5)$ sẽ thay đổi thế nào?
   A. Không thay đổi, vì từ `transformer` không thuộc từ vựng $V$ nên bị bỏ qua ở bước `EXTRACTTOKENSFROMDOC(V, d)`.
   B. Bị giảm xuống thành $0$.
   C. Kích thước $B$ tự động tăng lên $7$ ngay trong bước kiểm thử.
   D. Tài liệu bị từ chối phân loại.

---

### Dạng 2: Tính độ đo chọn đặc trưng $\chi^2$ và Lượng tin tương hỗ (tương tự Slides 14–18)

**Dữ liệu cho Câu 31 – Câu 34:**
Trong một tập gồm $N = 100$ tài liệu, xét sự xuất hiện của từ $t$ và lớp $c$, thu được bảng tần số quan sát:
- $N_{11} = 20$ (chứa $t$ và thuộc lớp $c$)
- $N_{10} = 5$ (chứa $t$ và không thuộc lớp $c$)
- $N_{01} = 5$ (không chứa $t$ và thuộc lớp $c$)
- $N_{00} = 70$ (không chứa $t$ và không thuộc lớp $c$)

**Câu 31.** Theo giả thiết từ $t$ và lớp $c$ độc lập với nhau, số tài liệu kỳ vọng chứa $t$ và thuộc lớp $c$ ($E_{11}$) bằng bao nhiêu?
   A. $6{,}25$
   B. $20{,}00$
   C. $25{,}00$
   D. $12{,}50$

**Câu 32.** Áp dụng công thức ước lượng $\chi^2$ ở Slide 18:
$$X^2(\mathbb{D}, t, c) = \frac{(N_{11} + N_{10} + N_{01} + N_{00}) \times (N_{11}N_{00} - N_{10}N_{01})^2}{(N_{11} + N_{01}) \times (N_{11} + N_{10}) \times (N_{10} + N_{00}) \times (N_{01} + N_{00})}$$
giá trị $X^2(\mathbb{D}, t, c)$ xấp xỉ bằng bao nhiêu?
   A. $53{,}78$
   B. $15{,}25$
   C. $6{,}25$
   D. $80{,}00$

**Câu 33.** Với đúng dữ liệu bảng trên, tính thành phần đầu tiên $\dfrac{N_{11}}{N}\log_2\dfrac{N\cdot N_{11}}{N_{1\cdot}N_{\cdot 1}}$ trong công thức lượng tin tương hỗ $I(U; C)$ (Slide 15):
   A. $0{,}2\times \log_2(3{,}2) \approx 0{,}3356$
   B. $0{,}2\times \log_2(0{,}2) \approx -0{,}4644$
   C. $0{,}25\times \log_2(4) = 0{,}5000$
   D. $0{,}7\times \log_2(1{,}4) \approx 0{,}3400$

**Câu 34.** Tổng giá trị lượng tin tương hỗ $I(U; C)$ (tổng cả 4 số hạng $(1,1), (0,1), (1,0), (0,0)$) cho từ $t$ và lớp $c$ ở trên xấp xỉ bằng bao nhiêu?
   A. $0{,}3658$
   B. $0{,}9950$
   C. $-0{,}3658$
   D. $0{,}0500$

---

### Dạng 3: Bài toán hình học, lề, hàm nhân và nhiều lớp trong SVM (tương tự Slides 26–43)

**Dữ liệu cho Câu 35 – Câu 39:**
Cho một bộ phân loại SVM tuyến tính trong không gian $2$ chiều có véctơ trọng số $\vec{w} = (3,\, 4)$ và hệ số tự do $b = -5$.

**Câu 35.** Chuẩn $\|\vec{w}\|$ và độ rộng của lề $M = \dfrac{2}{\|\vec{w}\|}$ giữa hai mặt phẳng hỗ trợ lần lượt bằng bao nhiêu?
   A. $\|\vec{w}\| = 5$ và $M = 0{,}4$
   B. $\|\vec{w}\| = 7$ và $M = 2/7$
   C. $\|\vec{w}\| = 5$ và $M = 0{,}2$
   D. $\|\vec{w}\| = 25$ và $M = 0{,}08$

**Câu 36.** Xét điểm kiểm thử $\vec{x}_1 = (2,\, 1)$. Giá trị $\vec{w}^T\vec{x}_1 + b$, nhãn dự đoán và khoảng cách từ $\vec{x}_1$ tới mặt phẳng phân tách $\vec{w}^T\vec{x} + b = 0$ lần lượt bằng bao nhiêu?
   A. $\vec{w}^T\vec{x}_1 + b = 5$; nhãn $+1$; khoảng cách $d = 1{,}0$
   B. $\vec{w}^T\vec{x}_1 + b = 5$; nhãn $+1$; khoảng cách $d = 5{,}0$
   C. $\vec{w}^T\vec{x}_1 + b = -5$; nhãn $-1$; khoảng cách $d = 1{,}0$
   D. $\vec{w}^T\vec{x}_1 + b = 0$; nằm đúng trên mặt phẳng phân tách

**Câu 37.** Xét một điểm huấn luyện thuộc lớp dương ($y_2 = +1$) có tọa độ $\vec{x}_2 = (1,\, 0)$. Khi kiểm tra ràng buộc của SVM lề mềm $\vec{w}^T\vec{x}_2 + b \ge 1 - \xi_2$, giá trị biến bù $\xi_2$ nhỏ nhất cần thiết là bao nhiêu, và điểm $\vec{x}_2$ này nằm ở đâu so với mặt phẳng phân tách?
   A. $\vec{w}^T\vec{x}_2 + b = -2 < 0$ (bị phân loại sai ở phía âm), cần $\xi_2 \ge 3$.
   B. $\vec{w}^T\vec{x}_2 + b = -2$, cần $\xi_2 = 0$.
   C. $\vec{w}^T\vec{x}_2 + b = 2$, cần $\xi_2 = 1$.
   D. $\vec{w}^T\vec{x}_2 + b = 0{,}5$, cần $\xi_2 = 0{,}5$.

**Câu 38.** Cho hai véctơ $\vec{x}_A = (1,\, 2)$ và $\vec{x}_B = (2,\, 1)$. Giá trị **hàm nhân đa thức** $K(\vec{x}_A, \vec{x}_B) = (1 + \vec{x}_A^T \vec{x}_B)^p$ với bậc $p = 2$ bằng bao nhiêu?
   A. $16$
   B. $25$
   C. $5$
   D. $36$

**Câu 39.** Vẫn với hai véctơ $\vec{x}_A = (1,\, 2)$ và $\vec{x}_B = (2,\, 1)$, giá trị **hàm nhân Gaussian (RBF)** $K(\vec{x}_A, \vec{x}_B) = \exp\!\left(-\dfrac{\|\vec{x}_A - \vec{x}_B\|^2}{2\sigma^2}\right)$ với $\sigma = 1$ xấp xỉ bằng bao nhiêu?
   A. $e^{-1} \approx 0{,}3679$
   B. $e^{-2} \approx 0{,}1353$
   C. $e^{-0{,}5} \approx 0{,}6065$
   D. $1{,}0000$

**Câu 40.** Trong một bài toán phân loại văn bản SVM có $k = 6$ lớp chủ đề khác nhau (`Kinh tế`, `Thể thao`, `Công nghệ`, `Giáo dục`, `Sức khỏe`, `Giải trí`). Nếu huấn luyện theo chiến lược ghép từng cặp lớp (one-vs-one ở Slide 43), cần huấn luyện tất cả bao nhiêu bộ phân loại SVM nhị phân?
   A. $6$
   B. $15$
   C. $30$
   D. $12$

---

### Dạng 4: Tính toán đối ngẫu Lagrange & Phân tích tổng hợp (tương tự Slides 32–42)

**Câu 41.** Trong bài toán đối ngẫu Lagrange của SVM (với $4$ mẫu huấn luyện), giả sử tìm được $\alpha_1 = 0{,}5$ ($y_1 = +1$, $\vec{x}_1 = (2, 1)$), $\alpha_2 = 0{,}5$ ($y_2 = -1$, $\vec{x}_2 = (0, 1)$), và $\alpha_3 = \alpha_4 = 0$. Biết $C = 2$. Kết luận nào sau đây **đúng**?
   A. $\vec{w} = \sum_i \alpha_i y_i \vec{x}_i = (1,\, 0)$; chỉ $\vec{x}_1$ và $\vec{x}_2$ là các véctơ hỗ trợ; $b = 1 - (1, 0)\cdot(2, 1) = -1$.
   B. $\vec{w} = (1,\, 1)$; cả 4 mẫu đều là véctơ hỗ trợ.
   C. $\vec{w} = (0,\, 1)$; $b = 0$.
   D. Bộ nghiệm không hợp lệ vì $\sum_i \alpha_i y_i \ne 0$.

**Câu 42.** Kiểm tra một điểm một chiều có nhãn đan xen: $\{-2, +2\}$ thuộc lớp `Đỏ` ($-1$), còn $\{-1, +1\}$ thuộc lớp `Xanh` ($+1$) (tương tự Slide 34–35). Nếu dùng ánh xạ phi tuyến $\Phi(x) = (x,\, x^2)$ đưa về không gian $2$ chiều $(x_1, x_2) = (x, x^2)$, vì sao tập điểm mới trở thành **khả tách tuyến tính**?
   A. Vì các điểm `Xanh` biến thành $(-1, 1)$ và $(1, 1)$ (có tung độ $x^2 = 1$), còn các điểm `Đỏ` biến thành $(-2, 4)$ và $(2, 4)$ (có tung độ $x^2 = 4$), dễ dàng tách bằng đường thẳng nằm ngang $x_2 = 2{,}5$.
   B. Vì mọi điểm đều dồn về gốc tọa độ $(0, 0)$.
   C. Vì phép ánh xạ biến $4$ điểm thành $1$ điểm duy nhất.
   D. Vì hai điểm `Đỏ` có $x^2 < 0$.

**Câu 43.** Cho hàm mục tiêu SVM lề mềm $\frac{1}{2}\|\vec{w}\|^2 + C\sum_i \xi_i$. Nếu tăng tham số $C$ lên rất lớn ($C \to +\infty$), bộ phân loại SVM sẽ có xu hướng thay đổi như thế nào?
   A. Phạt rất nặng mọi sai số huấn luyện (ép $\xi_i \to 0$), ưu tiên phân loại đúng tối đa trên tập huấn luyện dù có thể phải thu hẹp lề $M$ (dễ dẫn tới quá khớp nếu có nhiễu).
   B. Bỏ qua mọi sai số huấn luyện để tối đa hóa lề rộng nhất có thể.
   C. Luôn gán mọi $\alpha_i = 0$.
   D. Chuyển trực tiếp sang thuật toán Naive Bayes.

**Câu 44.** Khi đánh giá bộ phân loại văn bản SVM cho một lớp trên tập kiểm thử, thu được $TP = 40$ (dự đoán đúng vào lớp), $FP = 10$ (dự đoán nhầm vào lớp) và $FN = 10$ (bỏ sót tài liệu thuộc lớp). Giá trị Precision, Recall và độ đo $F_1$ trên lớp đó bằng bao nhiêu?
   A. $P = 0{,}80$; $R = 0{,}80$; $F_1 = 0{,}80$
   B. $P = 0{,}80$; $R = 0{,}67$; $F_1 = 0{,}73$
   C. $P = 0{,}75$; $R = 0{,}75$; $F_1 = 0{,}75$
   D. $P = 0{,}90$; $R = 0{,}80$; $F_1 = 0{,}85$

**Câu 45.** Phát biểu nào sau đây **sai** khi tổng kết các kiến thức trong bài giảng Phân loại văn bản (phần 2)?
   A. Naive Bayes giả thiết các từ xuất hiện độc lập có điều kiện khi biết lớp $c$.
   B. Cả lượng tin tương hỗ (MI) và kiểm định $\chi^2$ đều giúp chọn ra các từ đặc trưng tốt nhất cho từng lớp.
   C. Trong SVM, mọi điểm huấn luyện (kể cả các điểm nằm rất xa mặt phẳng phân tách có $\alpha_i = 0$) đều đóng góp trực tiếp vào véctơ trọng số $\vec{w}$.
   D. Phép làm trơn Laplace giúp tránh xác suất ước lượng bằng $0$ cho từ chưa xuất hiện trong một lớp ở tập huấn luyện.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | B | **19** | C | **28** | A | **37** | A |
| **2** | A | **11** | B | **20** | A | **29** | A | **38** | B |
| **3** | B | **12** | B | **21** | B | **30** | A | **39** | A |
| **4** | B | **13** | A | **22** | B | **31** | A | **40** | B |
| **5** | A | **14** | A | **23** | A | **32** | A | **41** | A |
| **6** | B | **15** | B | **24** | A | **33** | A | **42** | A |
| **7** | A | **16** | B | **25** | A | **34** | A | **43** | A |
| **8** | A | **17** | A | **26** | A | **35** | A | **44** | A |
| **9** | B | **18** | A | **27** | A | **36** | A | **45** | C |

### Giải thích từng câu

- **Câu 1 (B):** $P(d)$ là hằng số chung đối với mọi lớp $c \in \mathbb{C}$, nên có thể bỏ qua khi tìm $\arg\max_c$ (Slide 4).
- **Câu 2 (A):** Naive Bayes bỏ qua vị trí từ và giả thiết các từ độc lập có điều kiện khi biết lớp $c$ (Slide 5).
- **Câu 3 (B):** Lấy $\log$ chuyển tích các xác suất nhỏ thành tổng để tránh tràn số dưới (underflow) (Slide 6).
- **Câu 4 (B):** $T_{ct}$ đếm tổng số lần xuất hiện (tính cả lặp) của từ $t$ trong các tài liệu thuộc lớp $c$; $B = |V|$ là kích thước từ vựng (Slide 7–8).
- **Câu 5 (A):** Làm trơn Laplace cộng $1$ vào tử số và $B$ vào mẫu số để tránh $\hat{P}(t \mid c) = 0$ làm hỏng toàn bộ phép nhân xác suất (Slide 8).
- **Câu 6 (B):** `EXTRACTTOKENSFROMDOC(V, d)` chỉ giữ lại các từ trong $d$ có mặt trong từ vựng $V$ đã học (Slide 10).
- **Câu 7 (A):** Multinomial Naive Bayes làm việc trực tiếp trên chuỗi thẻ/tần số đếm của từng lớp chứ không cần biến đổi thành véctơ trọng số $\text{tf-idf}$ (đối chiếu Câu 7 đề minh họa).
- **Câu 8 (A):** Chọn đặc trưng giúp huấn luyện/kiểm thử nhanh hơn và loại từ nhiễu để tăng độ chính xác (Slide 13).
- **Câu 9 (B):** Lượng tin tương hỗ $I(U; C)$ đo lượng thông tin của một từ về một lớp theo lý thuyết thông tin (Slide 14).
- **Câu 10 (B):** Giá trị $\chi^2$ lớn chứng tỏ tần số quan sát lệch nhiều so với kỳ vọng độc lập, tức từ và lớp có liên hệ mạnh (Slide 17).
- **Câu 11 (B):** Theo đồ thị Slide 19 trên Reuters-RCV1, MI và $\chi^2$ đạt đỉnh $F_1$ quanh mốc $100\text{--}1000$ đặc trưng (cao hơn rõ rệt so với giữ toàn bộ đặc trưng).
- **Câu 12 (B):** Độ rộng của lề $M = \frac{2}{\|\vec{w}\|}$ (Slide 27–28).
- **Câu 13 (A):** Cực đại hóa $M = \frac{2}{\|\vec{w}\|}$ tương đương cực tiểu hóa $\frac{1}{2}\|\vec{w}\|^2$ với ràng buộc $y_i(\vec{w}^T\vec{x}_i + b) - 1 \ge 0$ (Slide 28–29).
- **Câu 14 (A):** $\xi_i \ge 0$ là lượng vượt khỏi mặt phẳng hỗ trợ tương ứng; $C$ là hệ số phạt các sai số/vi phạm lề (Slide 30–31).
- **Câu 15 (B):** Các mẫu ứng với $\alpha_i > 0$ là các véctơ hỗ trợ quyết định đường ranh giới $\vec{w} = \sum_i \alpha_i y_i \vec{x}_i$ (Slide 33).
- **Câu 16 (B):** Tính $b = y_i - \vec{w}^T\vec{x}_i$ từ một véctơ hỗ trợ nằm đúng trên mặt phẳng hỗ trợ, ứng với $0 < \alpha_i < C$ (Slide 33).
- **Câu 17 (A):** SVM phi tuyến ánh xạ dữ liệu sang không gian có số chiều cao hơn qua $\Phi$ để dữ liệu khả tách tuyến tính (Slide 36).
- **Câu 18 (A):** Hàm nhân $K(\vec{x}_i, \vec{x}_j) = \Phi(\vec{x}_i)^T\Phi(\vec{x}_j)$ tính trực tiếp tích vô hướng ở không gian chiều cao mà không cần biết tường minh $\Phi$ (Slide 38).
- **Câu 19 (C):** Hàm nhân Gaussian (RBF): $K(\vec{x}_i, \vec{x}_j) = \exp(-\|\vec{x}_i - \vec{x}_j\|^2 / (2\sigma^2))$ (Slide 39).
- **Câu 20 (A):** Lý thuyết học thống kê chỉ ra hiệu suất phụ thuộc vào sai số huấn luyện và kích thước VC; SVM tối ưu bằng cách cực tiểu hóa sai số huấn luyện và cực đại hóa lề (giảm kích thước VC) (Slide 40).
- **Câu 21 (B):** Tập kiểm định (validation set) tách từ tập huấn luyện dùng để chọn các siêu tham số tối ưu như $C$, $\sigma$ (Slide 41).
- **Câu 22 (B):** Với $k > 2$ lớp, ghép từng cặp cần $\frac{k(k-1)}{2}$ bộ phân loại SVM và chọn lớp có nhiều phiếu nhất (Slide 43).
- **Câu 23 (A):** Cả pha huấn luyện và kiểm thử SVM văn bản đều chuẩn hóa các véctơ tài liệu về chiều dài đơn vị (Slide 41–42).
- **Câu 24 (A):** Slide 26 nêu dải $-1 < \vec{w}^T\vec{x} + b < 1$ là vùng lề giữa hai mặt phẳng hỗ trợ; còn hàm dự đoán $f(\vec{x}) = \text{sgn}(\vec{w}^T\vec{x} + b)$ (Slide 33) gán $+1$ khi $\ge 0$ và $-1$ khi $< 0$.
- **Câu 25 (A):** $E_{11} = N \times P(t) \times P(c) = N \times \frac{N_{11} + N_{10}}{N} \times \frac{N_{11} + N_{01}}{N}$ (Slide 18).
- **Câu 26 (A):** Có $3$ tài liệu lớp `yes` và $1$ tài liệu lớp `no` trên tổng $4$ tài liệu $\Rightarrow \hat{P}(c) = 3/4,\; \hat{P}(\bar{c}) = 1/4$. Từ vựng $V = \{\text{deep}, \text{football}, \text{learning}, \text{network}, \text{neural}, \text{soccer}\}$ có $B = |V| = 6$ từ riêng biệt.
- **Câu 27 (A):** Tổng số lượt từ trong lớp `yes` là $3 + 3 + 2 = 8$. Trong đó `neural` xuất hiện $3$ lần và `soccer` xuất hiện $0$ lần:
  - $\hat{P}(\text{neural} \mid c) = \frac{3 + 1}{8 + 6} = \frac{4}{14} = \frac{2}{7}$.
  - $\hat{P}(\text{soccer} \mid c) = \frac{0 + 1}{8 + 6} = \frac{1}{14}$.
- **Câu 28 (A):** Tổng số lượt từ trong lớp `no` (`d4`) là $3$. Với $B = 6$, mẫu số chung là $3 + 6 = 9$:
  - $\hat{P}(\text{neural} \mid \bar{c}) = \frac{1 + 1}{9} = \frac{2}{9}$; $\hat{P}(\text{deep} \mid \bar{c}) = \frac{0 + 1}{9} = \frac{1}{9}$; $\hat{P}(\text{soccer} \mid \bar{c}) = \frac{1 + 1}{9} = \frac{2}{9}$.
- **Câu 29 (A):** Trong lớp `yes`, $\hat{P}(\text{deep} \mid c) = \frac{2 + 1}{14} = \frac{3}{14}$. Do đó:
  - $\hat{P}(c \mid d_5) \propto \frac{3}{4} \cdot \left(\frac{4}{14}\right)^2 \cdot \frac{3}{14} \cdot \frac{1}{14} \approx 0{,}000937$.
  - $\hat{P}(\bar{c} \mid d_5) \propto \frac{1}{4} \cdot \left(\frac{2}{9}\right)^2 \cdot \frac{1}{9} \cdot \frac{2}{9} \approx 0{,}000305$.
  Vì $0{,}000937 > 0{,}000305$ nên gán `d5` vào lớp `yes` (`AI`).
- **Câu 30 (A):** Theo bước 1 của `APPLYMULTINOMIALNB`, từ ngoài từ vựng $V$ bị bỏ qua nên không làm thay đổi xác suất tính được.
- **Câu 31 (A):** $N = 100$, $N_{1\cdot} = 20 + 5 = 25$, $N_{\cdot 1} = 20 + 5 = 25$. Vậy $E_{11} = 100 \times \frac{25}{100} \times \frac{25}{100} = 6{,}25$.
- **Câu 32 (A):**
  $$X^2 = \frac{100 \times (20\cdot 70 - 5\cdot 5)^2}{25 \times 25 \times 75 \times 75} = \frac{100 \times 1375^2}{625 \times 5625} = \frac{189.062.500}{3.515.625} \approx 53{,}7778 \approx 53{,}78$$
- **Câu 33 (A):** $\frac{20}{100}\log_2\frac{100 \times 20}{25 \times 25} = 0{,}2\log_2(3{,}2) \approx 0{,}3356$.
- **Câu 34 (A):** Cộng 4 số hạng của $I(U; C)$:
  - $(1,1)$: $0{,}2\log_2\frac{2000}{625} \approx 0{,}3356$
  - $(0,1)$: $0{,}05\log_2\frac{500}{1875} \approx -0{,}0953$
  - $(1,0)$: $0{,}05\log_2\frac{500}{1875} \approx -0{,}0953$
  - $(0,0)$: $0{,}7\log_2\frac{7000}{5625} \approx 0{,}2208$
  Tổng $I(U; C) \approx 0{,}3658$.
- **Câu 35 (A):** $\|\vec{w}\| = \sqrt{3^2 + 4^2} = 5 \Rightarrow M = \frac{2}{5} = 0{,}4$.
- **Câu 36 (A):** $\vec{w}^T\vec{x}_1 + b = 3(2) + 4(1) - 5 = 5 > 0 \Rightarrow$ nhãn $+1$; khoảng cách $d = \frac{|5|}{\|\vec{w}\|} = \frac{5}{5} = 1{,}0$.
- **Câu 37 (A):** $\vec{w}^T\vec{x}_2 + b = 3(1) + 4(0) - 5 = -2$. Theo ràng buộc $y_2(\vec{w}^T\vec{x}_2 + b) \ge 1 - \xi_2 \iff -2 \ge 1 - \xi_2 \iff \xi_2 \ge 3$. Điểm $\vec{x}_2$ nằm ở phía âm (bị phân sai).
- **Câu 38 (B):** $\vec{x}_A^T\vec{x}_B = 1\cdot 2 + 2\cdot 1 = 4 \Rightarrow K(\vec{x}_A, \vec{x}_B) = (1 + 4)^2 = 25$.
- **Câu 39 (A):** $\|\vec{x}_A - \vec{x}_B\|^2 = (1 - 2)^2 + (2 - 1)^2 = 2 \Rightarrow K(\vec{x}_A, \vec{x}_B) = \exp\!\left(-\frac{2}{2\cdot 1^2}\right) = e^{-1} \approx 0{,}3679$.
- **Câu 40 (B):** Số bộ phân loại SVM cặp đôi với $k = 6$ lớp là $\frac{6 \times 5}{2} = 15$.
- **Câu 41 (A):** Kiểm tra điều kiện $\sum \alpha_i y_i = 0{,}5(+1) + 0{,}5(-1) = 0$ (hợp lệ). Khi đó $\vec{w} = 0{,}5(1)(2, 1) + 0{,}5(-1)(0, 1) = (1, 0)$; vì $0 < \alpha_1 = 0{,}5 < C = 2$, nên $b = y_1 - \vec{w}^T\vec{x}_1 = 1 - (1\cdot 2 + 0\cdot 1) = -1$.
- **Câu 42 (A):** Với $\Phi(x) = (x, x^2)$, các điểm `Xanh` có tung độ $1$ còn các điểm `Đỏ` có tung độ $4$, nên đường thẳng $x_2 = 2{,}5$ tách hoàn toàn hai lớp (minh họa trực tiếp Slide 35).
- **Câu 43 (A):** $C$ rất lớn đồng nghĩa phạt rất nặng các vi phạm $\xi_i$, buộc mô hình cố phân đúng hết tập huấn luyện (lề hẹp hơn, dễ quá khớp với nhiễu).
- **Câu 44 (A):** $P = \frac{40}{40 + 10} = 0{,}80$; $R = \frac{40}{40 + 10} = 0{,}80$; $F_1 = \frac{2 \times 0{,}8 \times 0{,}8}{0{,}8 + 0{,}8} = 0{,}80$.
- **Câu 45 (C):** Sai vì chỉ các **véctơ hỗ trợ** ($\alpha_i > 0$) mới đóng góp vào $\vec{w} = \sum_i \alpha_i y_i \vec{x}_i$; các điểm có $\alpha_i = 0$ không ảnh hưởng đến $\vec{w}$.
