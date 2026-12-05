# Câu hỏi trắc nghiệm ôn tập: Phân cụm văn bản

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/10-Phan cum van ban.pdf`
- **Tổng số câu:** 35 câu (20 câu lý thuyết & thuật toán; 15 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Phát biểu nào sau đây định nghĩa đúng nhất về bài toán **phân cụm (clustering)**?
   A. Gán các mẫu dữ liệu vào các lớp đã có nhãn định trước dựa trên tập huấn luyện.
   B. Chia các mẫu dữ liệu **không nhãn** thành các tập con rời nhau (các cụm) sao cho các mẫu trong cùng một cụm rất giống nhau và các mẫu khác cụm rất khác nhau (học không giám sát).
   C. Sắp xếp toàn bộ tài liệu theo thứ tự tăng dần của `docID`.
   D. Loại bỏ các từ dừng ra khỏi văn bản.

**Câu 2.** Vì sao phân cụm được xếp vào nhóm học **không giám sát (unsupervised)**?
   A. Vì thuật toán chỉ sử dụng các mẫu không có nhãn lớp định sẵn (khác với phân loại vốn cần mẫu huấn luyện đã gắn nhãn).
   B. Vì con người không cần thiết kế thuật toán mà máy tính tự sinh thuật toán.
   C. Vì kết quả phân cụm không cần kiểm tra chất lượng.
   D. Vì thuật toán không cần bất kỳ độ đo tương tự hoặc khoảng cách nào.

**Câu 3.** Kết quả đầu ra của thuật toán **phân cụm phân cấp (hierarchical clustering)** là gì?
   A. Một tập hợp gồm đúng $k$ cụm phẳng tách rời, không có cấu trúc cha–con.
   B. Một **cây phân cụm (dendrogram)** thể hiện sự phân cấp lồng nhau của các cụm từ các mẫu đơn lẻ tới toàn bộ tập dữ liệu.
   C. Một danh sách các véctơ hỗ trợ.
   D. Một ma trận kết hợp giữa các từ khóa.

**Câu 4.** Sự khác biệt cơ bản giữa **phân cụm tích tụ (agglomerative)** và **phân cụm phân chia (divisive)** là gì?
   A. Tích tụ đi **từ dưới lên** (khởi đầu mỗi mẫu là một cụm rồi lặp lại việc hợp nhất hai cụm giống nhau nhất); phân chia đi **từ trên xuống** (khởi đầu tất cả mẫu là một cụm rồi lặp lại việc tách một cụm thành hai cụm rời nhau).
   B. Tích tụ đi từ trên xuống; phân chia đi từ dưới lên.
   C. Tích tụ chỉ áp dụng cho văn bản tiếng Anh; phân chia chỉ áp dụng cho ảnh.
   D. Phân cụm phân chia không tạo ra cây phân cụm.

**Câu 5.** Trong thuật toán **Phân cụm tích tụ phân cấp (HAC)**, giả sử tập ban đầu có $n$ mẫu dữ liệu. Thuật toán thực hiện bao nhiêu lần hợp nhất để đi từ $n$ cụm ban đầu tới khi còn lại đúng $1$ cụm duy nhất?
   A. $n$ lần hợp nhất
   B. $n - 1$ lần hợp nhất
   C. $n^2$ lần hợp nhất
   D. $\log_2 n$ lần hợp nhất

**Câu 6.** Trong thuật toán HAC, cấu trúc cây thu được sau khi hợp nhất các cụm từ dưới lên có dạng cây gì?
   A. Cây nhị phân biểu diễn lịch sử hợp nhất từng cặp cụm.
   B. Cây $k$-phân cân bằng hoàn toàn.
   C. Đồ thị có chu trình.
   D. Danh sách liên kết đơn.

**Câu 7.** Trong phân cụm HAC, ba cách tính độ tương tự giữa hai cụm $c_i$ và $c_j$ gồm **liên kết đơn (single link)**, **liên kết đầy đủ (complete link)** và **liên kết trung bình (average link)** được định nghĩa lần lượt là gì?
   A. Liên kết đơn: độ tương tự của cặp mẫu **giống nhau nhất** ($\max_{x\in c_i, y\in c_j} \text{sim}(x, y)$); Liên kết đầy đủ: cặp mẫu **khác nhau nhất** ($\min_{x\in c_i, y\in c_j} \text{sim}(x, y)$); Liên kết trung bình: độ tương tự trung bình giữa các cặp mẫu thuộc hai cụm.
   B. Liên kết đơn: lấy $\min$; Liên kết đầy đủ: lấy $\max$; Liên kết trung bình: lấy tổng.
   C. Liên kết đơn: tính khoảng cách tới trọng tâm; Liên kết đầy đủ: luôn bằng $1$.
   D. Cả ba cách luôn cho ra cùng một cây phân cụm giống hệt nhau.

**Câu 8.** Đặc điểm hình dạng cụm điển hình do **liên kết đơn (single link)** tạo ra là gì, và khi nào nó hữu ích?
   A. Luôn tạo ra các cụm tròn chặt, kích thước đồng đều nhau.
   B. Có thể tạo ra các **cụm mảnh và trải dài** (hiệu ứng chuỗi); phù hợp trong một số bài toán đặc thù như phân cụm các chuỗi hòn đảo ngoài biển.
   C. Không bao giờ hợp nhất được các cụm có kích thước khác nhau.
   D. Chỉ tạo được tối đa $2$ cụm.

**Câu 9.** So với liên kết đơn, đặc điểm của **liên kết đầy đủ (complete link)** là gì?
   A. Tạo ra những cụm **chặt hơn và có hình cầu** (thường được ưa thích hơn trong nhiều bài toán phân cụm văn bản).
   B. Luôn tạo ra các cụm mảnh và kéo dài thành chuỗi.
   C. Chỉ xét 1 cặp điểm gần nhất giữa hai cụm.
   D. Có độ phức tạp luôn nhỏ hơn $k$-means.

**Câu 10.** Sau khi hợp nhất hai cụm $c_i$ và $c_j$ thành $c_i \cup c_j$, công thức cập nhật nhanh độ tương tự với một cụm $c_k$ khác cho **liên kết đơn** và **liên kết đầy đủ** lần lượt là gì?
   A. Liên kết đơn: $\max(\text{sim}(c_i, c_k),\, \text{sim}(c_j, c_k))$; Liên kết đầy đủ: $\min(\text{sim}(c_i, c_k),\, \text{sim}(c_j, c_k))$.
   B. Liên kết đơn: $\min(\text{sim}(c_i, c_k),\, \text{sim}(c_j, c_k))$; Liên kết đầy đủ: $\max(\text{sim}(c_i, c_k),\, \text{sim}(c_j, c_k))$.
   C. Cả hai đều lấy trung bình cộng $\frac{1}{2}(\text{sim}(c_i, c_k) + \text{sim}(c_j, c_k))$.
   D. Cả hai đều lấy tích $\text{sim}(c_i, c_k) \cdot \text{sim}(c_j, c_k)$.

**Câu 11.** Điểm khác biệt quan trọng về đầu vào của **phân cụm phẳng (flat clustering)** (như $k$-means) so với phân cụm phân cấp HAC là gì?
   A. Phân cụm phẳng thường yêu cầu người dùng **cung cấp trước số cụm $k$** mong muốn.
   B. Phân cụm phẳng không cần bất kỳ độ đo khoảng cách nào.
   C. Phân cụm phẳng luôn chạy hết mọi giá trị $k$ từ $1$ đến $n$ trong một lần chạy.
   D. Phân cụm phẳng chỉ dùng cho dữ liệu có nhãn.

**Câu 12.** Trong thuật toán phân cụm phẳng **$k$-means**, **trọng tâm (centroid)** $\vec{\mu}(c)$ của mỗi cụm $c$ được định nghĩa như thế nào?
   A. Là điểm có khoảng cách lớn nhất tới mọi điểm khác trong cụm.
   B. Là trung bình cộng các véctơ mẫu trong cụm: $\vec{\mu}(c) = \dfrac{1}{|c|}\sum_{\vec{x} \in c} \vec{x}$.
   C. Là điểm đầu tiên được chọn làm hạt giống ban đầu và không bao giờ thay đổi.
   D. Là tích vô hướng của tất cả các mẫu trong cụm.

**Câu 13.** Trong mỗi vòng lặp của thuật toán **$k$-means**, hai bước chính được lặp đi lặp lại tuần tự là gì?
   A. (1) Gán mỗi mẫu $\vec{x}_i$ vào cụm có trọng tâm gần nhất; (2) Cập nhật lại trọng tâm $s_j = \vec{\mu}(c_j)$ cho từng cụm.
   B. (1) Hợp nhất hai cụm có khoảng cách nhỏ nhất; (2) Tách đôi cụm lớn nhất.
   C. (1) Tính ma trận $\chi^2$; (2) Sắp xếp các mẫu theo `docID`.
   D. (1) Chỉ chọn hạt giống một lần; (2) Kết thúc ngay lập tức không lặp.

**Câu 14.** Hai điều kiện dừng phổ biến của thuật toán phân cụm phẳng **$k$-means** là gì?
   A. Khi kích thước từ vựng giảm về $0$ hoặc không còn từ dừng.
   B. Khi phân cụm **hội tụ** (các cụm/trọng tâm không thay đổi nữa) hoặc **đạt đến số lần lặp tối đa** định trước.
   C. Khi chỉ còn lại đúng $1$ cụm duy nhất chứa toàn bộ dữ liệu.
   D. Khi tất cả trọng tâm trùng với gốc tọa độ.

**Câu 15.** Khi sử dụng độ tương tự côsin trong thuật toán **$k$-means** (vốn dùng phép toán tìm **khoảng cách nhỏ nhất** $d(\vec{x}_i, s_j)$), ta biến đổi độ tương tự côsin thành khoảng cách như thế nào?
   A. Lấy $1 - \dfrac{\vec{x}\cdot\vec{y}}{|\vec{x}|\cdot|\vec{y}|}$ (bằng $1$ trừ đi độ tương tự côsin).
   B. Lấy $\dfrac{\vec{x}\cdot\vec{y}}{|\vec{x}|\cdot|\vec{y}|} - 1$.
   C. Lấy $\log(\cos(\vec{x}, \vec{y}))$.
   D. Lấy bình phương độ tương tự côsin.

**Câu 16.** Công thức khoảng cách **chuẩn $L_1$** (Manhattan) giữa hai véctơ $\vec{x}, \vec{y} \in \mathbb{R}^m$ là gì?
   A. $L_1(\vec{x}, \vec{y}) = \sqrt{\sum_{i=1}^m (x_i - y_i)^2}$
   B. $L_1(\vec{x}, \vec{y}) = \sum_{i=1}^m |x_i - y_i|$
   C. $L_1(\vec{x}, \vec{y}) = \max_{1 \le i \le m} |x_i - y_i|$
   D. $L_1(\vec{x}, \vec{y}) = 1 - \frac{\vec{x}\cdot\vec{y}}{|\vec{x}||\vec{y}|}$

**Câu 17.** Trong bài toán **phân cụm văn bản**, biểu diễn và độ đo nào thường được sử dụng để đưa văn bản vào thuật toán HAC hoặc $k$-means?
   A. Biểu diễn tài liệu bằng véctơ trọng số **$\text{tf-idf}$** và dùng **độ tương tự côsin**.
   B. Chỉ dùng độ dài byte của file văn bản.
   C. Chỉ dùng số lượng dấu câu trong văn bản.
   D. Biểu diễn bằng cây nhị phân cú pháp và dùng khoảng cách Hamming.

**Câu 18.** Phát biểu nào sau đây **không** phải là ứng dụng của phân cụm văn bản trong hệ truy hồi thông tin (Slide 18)?
   A. Phân cụm các tài liệu trả về để kết quả tìm kiếm có tính tổ chức tốt hơn.
   B. Tìm theo các trọng tâm cụm trước tiên, sau đó mới tìm các tài liệu cụ thể trong những cụm có trọng tâm gần nhất (tăng tốc tìm kiếm).
   C. Tạo cây phân cụm tài liệu để tiện cho việc duyệt tài liệu theo chủ đề.
   D. Thay thế hoàn toàn bộ phân tách từ (tokenizer) và chỉ mục ngược trong mọi hệ thống.

**Câu 19.** Trên cùng một tập dữ liệu gồm các cặp điểm xếp thành 2 hàng ngang sát nhau theo từng cặp (như ví dụ Slide 10 và Slide 12), lý do khiến liên kết đơn và liên kết đầy đủ cho ra hai cấu trúc 2 cụm khác nhau (ngang vs dọc) là gì?
   A. Vì liên kết đơn chỉ xét khoảng cách **ngắn nhất** giữa hai cụm (nối hai cặp gần nhau theo chiều ngang tạo cụm thuôn dài), còn liên kết đầy đủ xét khoảng cách **xa nhất** giữa hai cụm (tránh nối hai cặp ngang có khoảng cách hai đầu xa nhau, nên gộp theo chiều dọc tạo cụm gọn hình vuông/cầu).
   B. Vì liên kết đơn bắt đầu từ trên xuống, còn liên kết đầy đủ bắt đầu từ dưới lên.
   C. Vì liên kết đầy đủ xóa bớt một nửa số điểm trước khi chạy.
   D. Vì hai thuật toán dùng hai công thức tính trọng tâm khác nhau.

**Câu 20.** Vì sao khi chọn ngẫu nhiên $k$ hạt giống ban đầu khác nhau trong thuật toán $k$-means, kết quả phân cụm hội tụ cuối cùng có thể khác nhau?
   A. Vì $k$-means phụ thuộc vào vị trí hạt giống khởi tạo (dễ hội tụ về cực tiểu địa phương khác nhau nếu chọn hạt giống ban đầu không tốt).
   B. Vì số lượng mẫu $N$ thay đổi ngẫu nhiên sau mỗi lần lặp.
   C. Vì công thức trọng tâm $\vec{\mu}(c)$ có yếu tố ngẫu nhiên bên trong.
   D. Vì chuẩn $L_2$ không đối xứng.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Chạy tay Phân cụm tích tụ phân cấp (HAC) — Liên kết đơn, đầy đủ, trung bình

**Dữ liệu cho Câu 21 – Câu 25:**
Cho $4$ tài liệu `D1, D2, D3, D4` với bảng độ tương tự côsin giữa từng cặp như sau:

| | `D1` | `D2` | `D3` | `D4` |
| :--- | :---: | :---: | :---: | :---: |
| `D1` | $1{,}00$ | $0{,}90$ | $0{,}50$ | $0{,}20$ |
| `D2` | $0{,}90$ | $1{,}00$ | $0{,}70$ | $0{,}30$ |
| `D3` | $0{,}50$ | $0{,}70$ | $1{,}00$ | $0{,}65$ |
| `D4` | $0{,}20$ | $0{,}30$ | $0{,}65$ | $1{,}00$ |

**Câu 21.** Ở bước hợp nhất **đầu tiên** của thuật toán HAC (với cả 3 phương pháp liên kết đơn, đầy đủ và trung bình), hai cụm nào được hợp nhất với nhau?
   A. `{D1}` và `{D2}` (vì $\text{sim}(D_1, D_2) = 0{,}90$ lớn nhất).
   B. `{D2}` và `{D3}` (vì $\text{sim}(D_2, D_3) = 0{,}70$).
   C. `{D3}` và `{D4}` (vì $\text{sim}(D_3, D_4) = 0{,}65$).
   D. `{D1}` và `{D4}` (vì $\text{sim}(D_1, D_4) = 0{,}20$ nhỏ nhất).

**Câu 22.** Sau khi hợp nhất được cụm `{D1, D2}`, nếu dùng **liên kết đơn (single link)**, độ tương tự $\text{sim}(\{D_1, D_2\}, \{D_3\})$ và $\text{sim}(\{D_1, D_2\}, \{D_4\})$ lần lượt bằng bao nhiêu, và ở bước thứ $2$ ta hợp nhất hai cụm nào?
   A. $\text{sim}(\{D_1, D_2\}, \{D_3\}) = 0{,}70$; $\text{sim}(\{D_1, D_2\}, \{D_4\}) = 0{,}30$ $\Rightarrow$ hợp nhất `{D1, D2}` với `{D3}` thành `{D1, D2, D3}`.
   B. $\text{sim}(\{D_1, D_2\}, \{D_3\}) = 0{,}50$; $\text{sim}(\{D_1, D_2\}, \{D_4\}) = 0{,}20$ $\Rightarrow$ hợp nhất `{D3}` với `{D4}`.
   C. $\text{sim}(\{D_1, D_2\}, \{D_3\}) = 0{,}60$; $\text{sim}(\{D_1, D_2\}, \{D_4\}) = 0{,}25$ $\Rightarrow$ hợp nhất `{D3}` với `{D4}`.
   D. $\text{sim}(\{D_1, D_2\}, \{D_3\}) = 0{,}90$; $\text{sim}(\{D_1, D_2\}, \{D_4\}) = 0{,}65$ $\Rightarrow$ hợp nhất `{D1, D_2}` với `{D3}`.

**Câu 23.** Vẫn sau khi có cụm `{D1, D2}`, nếu dùng **liên kết đầy đủ (complete link)**, độ tương tự $\text{sim}(\{D_1, D_2\}, \{D_3\})$ bằng bao nhiêu và bước hợp nhất thứ $2$ cho kết quả gì?
   A. $0{,}50$ $\Rightarrow$ nhỏ hơn $\text{sim}(D_3, D_4) = 0{,}65$, nên hợp nhất `{D3}` với `{D4}` thành hai cụm `{D1, D_2}` và `{D3, D_4}`.
   B. $0{,}70$ $\Rightarrow$ hợp nhất `{D1, D_2}` với `{D3}`.
   C. $0{,}60$ $\Rightarrow$ hợp nhất `{D3}` với `{D4}`.
   D. $0{,}20$ $\Rightarrow$ hợp nhất `{D1, D_2}` với `{D4}`.

**Câu 24.** Nếu dùng **liên kết trung bình (average link)** cho bảng dữ liệu trên, giá trị $\text{sim}(\{D_1, D_2\}, \{D_3\})$ bằng bao nhiêu và bước hợp nhất thứ $2$ sẽ gộp cặp cụm nào?
   A. $\frac{0{,}50 + 0{,}70}{2} = 0{,}60$ $\Rightarrow$ hợp nhất `{D3}` với `{D4}` (vì $0{,}65 > 0{,}60$).
   B. $\frac{0{,}50 + 0{,}70}{2} = 0{,}60$ $\Rightarrow$ hợp nhất `{D1, D_2}` với `{D3}`.
   C. $\frac{0{,}90 + 0{,}70}{2} = 0{,}80$ $\Rightarrow$ hợp nhất `{D1, D_2}` với `{D3}`.
   D. $\frac{0{,}20 + 0{,}30}{2} = 0{,}25$ $\Rightarrow$ hợp nhất `{D3}` với `{D4}`.

**Câu 25.** Nếu ta muốn cắt cây phân cụm HAC ở mức còn đúng **$2$ cụm** từ bảng dữ liệu trên, sự khác biệt giữa **liên kết đơn** và **liên kết đầy đủ** là gì?
   A. Liên kết đơn cho 2 cụm `{D1, D_2, D_3}` và `{D4}` (hiện tượng kéo dài chuỗi qua $D_2$–$D_3$); liên kết đầy đủ cho 2 cụm cân đối hơn là `{D1, D_2}` và `{D3, D_4}`.
   B. Cả hai đều cho cùng 2 cụm `{D1, D_2}` và `{D3, D_4}`.
   C. Liên kết đơn cho `{D1, D_2}` và `{D3, D_4}`; liên kết đầy đủ cho `{D1, D_2, D_3}` và `{D4}`.
   D. Cả hai đều cho `{D1}` và `{D2, D_3, D_4}`.

---

### Dạng 2: Độ đo khoảng cách ($L_2$, $L_1$, $1 - \text{côsin}$) & Thuật toán $k$-means

**Câu 26.** Cho hai véctơ $\vec{x} = (3,\, 4)$ và $\vec{y} = (0,\, 5)$. Ba giá trị khoảng cách gồm chuẩn $L_2$ (Euclide), chuẩn $L_1$ (Manhattan) và khoảng cách côsin ($1 - \cos(\vec{x}, \vec{y})$) lần lượt bằng bao nhiêu?
   A. $L_2 = \sqrt{10} \approx 3{,}162$; $L_1 = 4$; $1 - \cos = 0{,}20$
   B. $L_2 = 4$; $L_1 = \sqrt{10}$; $1 - \cos = 0{,}80$
   C. $L_2 = \sqrt{10} \approx 3{,}162$; $L_1 = 5$; $1 - \cos = 0{,}20$
   D. $L_2 = 10$; $L_1 = 4$; $1 - \cos = 0{,}80$

**Dữ liệu cho Câu 27 – Câu 31 (Chạy tay thuật toán $k$-means):**
Cho $6$ mẫu dữ liệu trong mặt phẳng tọa độ $2$ chiều $\mathbb{R}^2$ (dùng khoảng cách Euclide $L_2$):
- $A = (1,\, 1)$, $B = (1,\, 3)$, $C = (4,\, 2)$
- $D = (6,\, 5)$, $E = (7,\, 6)$, $F = (8,\, 4)$

Chạy thuật toán $k$-means với $k = 2$ và chọn hai hạt giống khởi đầu là $s_1 = A = (1,\, 1)$ và $s_2 = D = (6,\, 5)$.

**Câu 27.** Ở **vòng lặp thứ nhất** (bước gán cụm dựa trên $s_1 = (1, 1)$ và $s_2 = (6, 5)$), hai cụm $c_1$ và $c_2$ thu được lần lượt là gì?
   A. $c_1 = \{A, B, C\}$ và $c_2 = \{D, E, F\}$
   B. $c_1 = \{A, B\}$ và $c_2 = \{C, D, E, F\}$
   C. $c_1 = \{A, B, C, D\}$ và $c_2 = \{E, F\}$
   D. $c_1 = \{A, C\}$ và $c_2 = \{B, D, E, F\}$

**Câu 28.** Sau khi có $c_1$ và $c_2$ ở Câu 27, hai **trọng tâm mới** $s_1' = \vec{\mu}(c_1)$ và $s_2' = \vec{\mu}(c_2)$ được cập nhật thành tọa độ nào?
   A. $s_1' = (2,\, 2)$ và $s_2' = (7,\, 5)$
   B. $s_1' = (1,\, 2)$ và $s_2' = (7,\, 5)$
   C. $s_1' = (2,\, 2)$ và $s_2' = (6,\, 5)$
   D. $s_1' = (3,\, 3)$ và $s_2' = (7,\, 5)$

**Câu 29.** Khi bước sang **vòng lặp thứ hai** sử dụng $s_1' = (2, 2)$ và $s_2' = (7, 5)$ để tính lại khoảng cách và gán cụm cho $6$ điểm $A, B, C, D, E, F$, điều gì xảy ra?
   A. Tất cả $6$ điểm giữ nguyên cụm cũ ($c_1 = \{A, B, C\}$, $c_2 = \{D, E, F\}$), các trọng tâm không đổi nên thuật toán **hội tụ và dừng**.
   B. Điểm $C = (4, 2)$ chuyển từ cụm $c_1$ sang cụm $c_2$.
   C. Điểm $D = (6, 5)$ chuyển từ cụm $c_2$ sang cụm $c_1$.
   D. Trọng tâm $s_1'$ nhảy về $(0, 0)$.

**Câu 30.** Giả sử điểm $C = (4, 2)$ ở Câu 27 được thay bằng điểm $C^* = (4, 4)$. Khi kiểm tra ở vòng lặp 1 với $s_1 = (1, 1)$ và $s_2 = (6, 5)$, điểm $C^*$ sẽ được gán vào cụm nào?
   A. Cụm $c_2$ vì $L_2(C^*, s_2) = \sqrt{(4-6)^2 + (4-5)^2} = \sqrt{5} \approx 2{,}24 < L_2(C^*, s_1) = \sqrt{18} \approx 4{,}24$.
   B. Cụm $c_1$ vì $C^*$ nằm gần $(1, 1)$ hơn.
   C. Không thuộc cụm nào vì khoảng cách đều lớn hơn $2$.
   D. Khoảng cách tới hai hạt giống bằng nhau.

**Câu 31.** Nếu trong thuật toán $k$-means trên mặt phẳng có $100$ điểm phân thành $4$ cụm tự nhiên rõ rệt nhưng ta thiết lập tham số $k = 3$ hoặc $k = 5$, hạn chế nào của $k$-means sẽ bộc lộ?
   A. $k$-means bắt buộc ép dữ liệu thành đúng số cụm $k$ đã cho trước (gộp nhầm 2 cụm tự nhiên nếu $k=3$, hoặc xé lẻ 1 cụm tự nhiên nếu $k=5$).
   B. $k$-means sẽ tự động điều chỉnh $k$ về $4$ trong lúc chạy.
   C. $k$-means không thể tính được trọng tâm cụm.
   D. Thuật toán dừng ngay ở vòng lặp $0$.

---

### Dạng 3: Phân cụm văn bản & Ứng dụng trong THTT (tương tự Slide 18)

**Câu 32.** Một công cụ tìm kiếm văn bản áp dụng phân cụm $k$-means với độ đo khoảng cách côsin ($1 - \cos(\vec{x}, \vec{y})$) trên các véctơ $\text{tf-idf}$ đã chuẩn hóa đơn vị. Giả sử trọng tâm một cụm là $\vec{\mu} = (0{,}6;\, 0{,}8;\, 0)$ (đã chuẩn hóa đơn vị) và hai tài liệu có véctơ đơn vị là $\vec{d}_1 = (0{,}8;\, 0{,}6;\, 0)$ và $\vec{d}_2 = (0;\, 0;\, 1)$. Khoảng cách côsin $1 - \cos(\vec{d}_i, \vec{\mu})$ của hai tài liệu tới trọng tâm này lần lượt là bao nhiêu?
   A. $0{,}04$ và $1{,}00$
   B. $0{,}96$ và $0{,}00$
   C. $0{,}48$ và $1{,}00$
   D. $0{,}04$ và $0{,}00$

**Câu 33.** Khi dùng chiến lược **tìm kiếm dựa trên cụm (cluster-based retrieval)** như gợi ý ở Slide 18 (tìm các trọng tâm cụm gần câu truy vấn nhất trước, rồi mới duyệt các tài liệu trong những cụm đó), lợi ích chính về hiệu năng là gì?
   A. Giảm đáng kể số lượng tài liệu phải so sánh độ tương tự với câu truy vấn (không cần duyệt qua toàn bộ $N$ tài liệu của hệ thống).
   B. Luôn đảm bảo độ thu hồi $100\%$ cho mọi câu truy vấn dù chỉ xét $1$ cụm.
   C. Loại bỏ nhu cầu xây dựng từ vựng và trọng số $\text{tf-idf}$.
   D. Tự động sửa lỗi chính tả cho câu truy vấn.

**Câu 34.** Cho $3$ tài liệu văn bản đã được biểu diễn theo véctơ $\text{tf-idf}$:
- $d_1 = (1,\, 0,\, 2)$
- $d_2 = (3,\, 2,\, 0)$
- $d_3 = (2,\, 4,\, 1)$

Nếu gom cả $3$ tài liệu này vào cùng một cụm $c$, véctơ trọng tâm $\vec{\mu}(c)$ dùng trong $k$-means bằng bao nhiêu?
   A. $(2,\, 2,\, 1)$
   B. $(6,\, 6,\, 3)$
   C. $(3,\, 3,\, 1{,}5)$
   D. $(2,\, 4,\, 2)$

**Câu 35.** Phát biểu nào sau đây **sai** về phân cụm văn bản?
   A. Có thể áp dụng cả HAC và $k$-means cho dữ liệu văn bản sau khi biểu diễn văn bản thành véctơ số (như $\text{tf-idf}$).
   B. Công thức cập nhật nhanh liên kết đơn $\text{sim}(c_i \cup c_j, c_k) = \max(\text{sim}(c_i, c_k), \text{sim}(c_j, c_k))$ giúp không cần quét lại từng cặp phần tử bên trong hai cụm sau khi gộp.
   C. Phân cụm phẳng $k$-means tạo ra một cây phân cấp dendrogram đầy đủ ở đầu ra giống như HAC.
   D. Trong bài toán phân cụm, không có sẵn nhãn lớp cho các mẫu dữ liệu.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | A | **19** | A | **28** | A |
| **2** | A | **11** | A | **20** | A | **29** | A |
| **3** | B | **12** | B | **21** | A | **30** | A |
| **4** | A | **13** | A | **22** | A | **31** | A |
| **5** | B | **14** | B | **23** | A | **32** | A |
| **6** | A | **15** | A | **24** | A | **33** | A |
| **7** | A | **16** | B | **25** | A | **34** | A |
| **8** | B | **17** | A | **26** | A | **35** | C |
| **9** | A | **18** | D | **27** | A | | |

### Giải thích từng câu

- **Câu 1 (B):** Phân cụm chia các mẫu không nhãn thành các cụm rời nhau sao cho cùng cụm thì giống nhau, khác cụm thì khác nhau (Slide 2).
- **Câu 2 (A):** Phân cụm là học không giám sát vì dữ liệu đầu vào chưa có nhãn lớp (Slide 2).
- **Câu 3 (B):** Phân cụm phân cấp xây dựng cây phân cụm (dendrogram) từ tập mẫu không nhãn (Slide 4).
- **Câu 4 (A):** Tích tụ đi từ dưới lên (gộp dần các cụm nhỏ), phân chia đi từ trên xuống (tách dần cụm lớn) (Slide 5).
- **Câu 5 (B):** Bắt đầu với $n$ cụm đơn lẻ, mỗi bước hợp nhất $2$ cụm làm giảm số cụm đi $1$, nên sau $n - 1$ bước sẽ còn đúng $1$ cụm.
- **Câu 6 (A):** Lịch sử hợp nhất từng cặp cụm của HAC lập thành một cây nhị phân (Slide 6).
- **Câu 7 (A):** Định nghĩa ba phép liên kết đơn ($\max$), liên kết đầy đủ ($\min$) và liên kết trung bình (trung bình các cặp) (Slide 8–11).
- **Câu 8 (B):** Liên kết đơn có thể tạo các cụm mảnh và trải dài, phù hợp ví dụ phân cụm các hòn đảo ngoài biển (Slide 9).
- **Câu 9 (A):** Liên kết đầy đủ tạo các cụm chặt chẽ và có hình cầu hơn, thường được ưa thích hơn (Slide 11).
- **Câu 10 (A):** Công thức cập nhật nhanh ở Slide 13: liên kết đơn dùng $\max$, liên kết đầy đủ dùng $\min$.
- **Câu 11 (A):** Phân cụm phẳng yêu cầu chỉ định trước số cụm $k$ (Slide 14).
- **Câu 12 (B):** Trọng tâm $\vec{\mu}(c) = \frac{1}{|c|}\sum_{\vec{x}\in c}\vec{x}$ (Slide 15).
- **Câu 13 (A):** Vòng lặp $k$-means luân phiên: gán mỗi mẫu vào cụm có trọng tâm gần nhất, rồi tính lại trọng tâm mới của từng cụm (Slide 17).
- **Câu 14 (B):** Dừng khi hội tụ (các cụm không đổi nữa) hoặc đạt số lần lặp tối đa định trước (Slide 14, 17).
- **Câu 15 (A):** Chuyển độ tương tự côsin sang khoảng cách bằng $1 - \frac{\vec{x}\cdot\vec{y}}{|\vec{x}||\vec{y}|}$ (Slide 16).
- **Câu 16 (B):** Chuẩn $L_1$ là tổng trị tuyệt đối hiệu từng tọa độ $\sum_{i=1}^m |x_i - y_i|$ (Slide 16).
- **Câu 17 (A):** Phân cụm văn bản thường biểu diễn văn bản bằng $\text{tf-idf}$ và đo bằng độ tương tự côsin (Slide 18).
- **Câu 18 (D):** Phân cụm chỉ hỗ trợ tổ chức kết quả, duyệt cây hoặc tăng tốc tìm kiếm theo cụm; không thay thế bộ tách từ hay chỉ mục ngược (Slide 18).
- **Câu 19 (A):** Slide 10 và Slide 12 cho thấy cùng 8 điểm đó, liên kết đơn nối theo hàng ngang (chỉ cần hai điểm cạnh nhau gần), còn liên kết đầy đủ tránh cặp điểm xa nhất ở hai đầu hàng ngang nên nối theo cột dọc thành 2 cụm gọn.
- **Câu 20 (A):** Kết quả $k$-means nhạy cảm với việc chọn ngẫu nhiên $k$ hạt giống ban đầu.
- **Câu 21 (A):** Trong bảng tương tự, giá trị lớn nhất ngoài đường chéo chính là $\text{sim}(D_1, D_2) = 0{,}90$, nên ở bước 1 ta hợp nhất `{D1}` và `{D2}`.
- **Câu 22 (A):** Với liên kết đơn:
  - $\text{sim}(\{D_1, D_2\}, \{D_3\}) = \max(0{,}50,\, 0{,}70) = 0{,}70$.
  - $\text{sim}(\{D_1, D_2\}, \{D_4\}) = \max(0{,}20,\, 0{,}30) = 0{,}30$.
  So với $\text{sim}(D_3, D_4) = 0{,}65$, giá trị lớn nhất là $0{,}70$, nên hợp nhất `{D1, D_2}` và `{D3}`.
- **Câu 23 (A):** Với liên kết đầy đủ:
  - $\text{sim}(\{D_1, D_2\}, \{D_3\}) = \min(0{,}50,\, 0{,}70) = 0{,}50 < \text{sim}(D_3, D_4) = 0{,}65$, nên bước 2 hợp nhất `{D3}` và `{D4}` thành 2 cụm `{D1, D_2}` và `{D3, D_4}`.
- **Câu 24 (A):** Với liên kết trung bình: $\text{sim}(\{D_1, D_2\}, \{D_3\}) = \frac{0{,}50 + 0{,}70}{2} = 0{,}60 < 0{,}65 = \text{sim}(D_3, D_4)$, nên bước 2 cũng hợp nhất `{D3}` và `{D4}`.
- **Câu 25 (A):** Như kết quả Câu 22 và Câu 23, trước bước hợp nhất cuối cùng (còn 2 cụm), liên kết đơn cho `{D1, D_2, D_3}` và `{D4}`, còn liên kết đầy đủ cho `{D1, D_2}` và `{D3, D_4}`.
- **Câu 26 (A):** Với $\vec{x} = (3, 4)$ ($|\vec{x}| = 5$) và $\vec{y} = (0, 5)$ ($|\vec{y}| = 5$):
  - $L_2 = \sqrt{(3-0)^2 + (4-5)^2} = \sqrt{9 + 1} = \sqrt{10} \approx 3{,}162$.
  - $L_1 = |3 - 0| + |4 - 5| = 3 + 1 = 4$.
  - $\cos(\vec{x}, \vec{y}) = \frac{3\cdot 0 + 4\cdot 5}{5\cdot 5} = \frac{20}{25} = 0{,}80 \Rightarrow 1 - \cos = 1 - 0{,}80 = 0{,}20$.
- **Câu 27 (A):** So sánh bình phương khoảng cách tới $s_1 = (1, 1)$ và $s_2 = (6, 5)$:
  - $A(1,1)$: $0$ vs $41 \to c_1$
  - $B(1,3)$: $4$ vs $29 \to c_1$
  - $C(4,2)$: $3^2 + 1^2 = 10$ vs $2^2 + 3^2 = 13 \to c_1$
  - $D(6,5)$: $41$ vs $0 \to c_2$
  - $E(7,6)$: $61$ vs $2 \to c_2$
  - $F(8,4)$: $58$ vs $5 \to c_2$.
  Vậy $c_1 = \{A, B, C\}$ và $c_2 = \{D, E, F\}$.
- **Câu 28 (A):**
  - $s_1' = \left(\frac{1 + 1 + 4}{3},\, \frac{1 + 3 + 2}{3}\right) = (2,\, 2)$.
  - $s_2' = \left(\frac{6 + 7 + 8}{3},\, \frac{5 + 6 + 4}{3}\right) = (7,\, 5)$.
- **Câu 29 (A):** Với $s_1' = (2, 2)$ và $s_2' = (7, 5)$:
  - $C(4,2)$ cách $s_1'$ là $2$, cách $s_2'$ là $\sqrt{18} \approx 4{,}24 \to$ vẫn ở $c_1$.
  - $A, B$ đều gần $s_1'$ hơn nhiều; $D, E, F$ đều gần $s_2'$ hơn nhiều.
  Do không có điểm nào đổi cụm, trọng tâm không đổi nên thuật toán hội tụ và dừng.
- **Câu 30 (A):** Khoảng cách tới $s_2 = (6, 5)$ là $\sqrt{(4-6)^2 + (4-5)^2} = \sqrt{5} \approx 2{,}24$, nhỏ hơn khoảng cách tới $s_1 = (1, 1)$ là $\sqrt{3^2 + 3^2} = \sqrt{18} \approx 4{,}24$, nên $C^*$ được gán vào $c_2$.
- **Câu 31 (A):** Vì phải ấn định trước đúng $k$ cụm, $k$-means sẽ tạo đúng $k$ cụm dù số cụm tự nhiên thực tế khác $k$.
- **Câu 32 (A):**
  - $\cos(\vec{d}_1, \vec{\mu}) = 0{,}8\cdot 0{,}6 + 0{,}6\cdot 0{,}8 + 0 = 0{,}96 \Rightarrow 1 - \cos = 0{,}04$.
  - $\cos(\vec{d}_2, \vec{\mu}) = 0 \Rightarrow 1 - \cos = 1{,}00$.
- **Câu 33 (A):** Chỉ cần tìm trong các cụm có trọng tâm gần truy vấn nhất giúp giảm mạnh số tài liệu cần duyệt so với duyệt toàn tập (Slide 18).
- **Câu 34 (A):** $\vec{\mu}(c) = \left(\frac{1+3+2}{3},\, \frac{0+2+4}{3},\, \frac{2+0+1}{3}\right) = (2,\, 2,\, 1)$.
- **Câu 35 (C):** Sai vì phân cụm phẳng $k$-means chỉ tạo một phân hoạch gồm $k$ cụm phẳng, không xây dựng cây phân cấp dendrogram như HAC.
