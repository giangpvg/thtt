# Câu hỏi trắc nghiệm ôn tập: Phản hồi phù hợp và Mở rộng câu truy vấn

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/06-Phan hoi phu hop va mo rong cau truy van.pdf`
- **Tổng số câu:** 40 câu (22 câu lý thuyết & công thức; 18 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Công thức

**Câu 1.** Bản chất của cơ chế **phản hồi phù hợp (relevance feedback)** trong hệ truy hồi thông tin là gì?
   A. Chỉ chạy một lượt truy vấn duy nhất và không cho phép người dùng chỉnh sửa kết quả.
   B. Thu thập đánh giá của người dùng về sự phù hợp của các tài liệu trả về, dùng thông tin đó điều chỉnh thành câu truy vấn mới rồi truy hồi lại, giúp tiến trình tìm kiếm có tính tương tác cao hơn.
   C. Tự động xóa vĩnh viễn các tài liệu không phù hợp khỏi cơ sở dữ liệu.
   D. Thay thế hoàn toàn mô hình không gian véctơ bằng mô hình Boole.

**Câu 2.** Khi điều chỉnh câu truy vấn dựa trên thông tin phản hồi phù hợp của người dùng, hai tác động chính lên câu truy vấn là gì?
   A. Rút ngắn câu truy vấn về 1 từ duy nhất và đảo ngược thứ tự từ.
   B. **Mở rộng câu truy vấn** (bổ sung từ mới từ các tài liệu phù hợp) và **điều chỉnh trọng số** (tăng trọng số từ trong tài liệu phù hợp, giảm trọng số từ trong tài liệu không phù hợp).
   C. Xóa toàn bộ các từ ban đầu trong câu truy vấn và chỉ giữ các từ trong tài liệu không phù hợp.
   D. Chuyển tất cả các từ về dạng chữ hoa và thêm ký tự đại diện `*`.

**Câu 3.** Trong mô hình không gian véctơ, phép đại số véctơ nào được sử dụng để điều chỉnh véctơ câu truy vấn theo phản hồi phù hợp?
   A. Nhân từng phần tử véctơ câu truy vấn với véctơ tài liệu không phù hợp.
   B. Cộng véctơ biểu diễn các tài liệu phù hợp vào véctơ câu truy vấn và trừ đi véctơ biểu diễn các tài liệu không phù hợp.
   C. Lấy tích có hướng giữa véctơ câu truy vấn và véctơ tài liệu phù hợp.
   D. Chia véctơ câu truy vấn cho tổng độ dài các tài liệu không phù hợp.

**Câu 4.** Trong công thức **câu truy vấn tối ưu** lý thuyết (khi giả sử đã biết toàn bộ tập các tài liệu phù hợp $C_r$ trong $N$ tài liệu):
$$\vec{q}_{opt} = \frac{1}{|C_r|}\sum_{\forall \vec{d}_j \in C_r}\vec{d}_j - \frac{1}{N - |C_r|}\sum_{\forall \vec{d}_j \notin C_r}\vec{d}_j$$
ý nghĩa của $\vec{q}_{opt}$ là gì?
   A. Là hiệu giữa véctơ trung bình (trọng tâm) của tập tất cả tài liệu phù hợp và véctơ trung bình của tập tất cả tài liệu không phù hợp.
   B. Là tổng trọng số của tất cả các từ dừng trong tập tài liệu.
   C. Là độ tương tự côsin giữa câu truy vấn ban đầu và tài liệu đầu tiên.
   D. Là khoảng cách Ơclít nhỏ nhất giữa hai tài liệu bất kỳ.

**Câu 5.** Trong **phương pháp Rocchio** thực tế:
$$\vec{q}_m = \alpha\vec{q} + \frac{\beta}{|D_r|}\sum_{\forall \vec{d}_j \in D_r}\vec{d}_j - \frac{\gamma}{|D_n|}\sum_{\forall \vec{d}_j \in D_n}\vec{d}_j$$
ý nghĩa của các tham số $\alpha, \beta, \gamma$ lần lượt là gì?
   A. Trọng số của câu truy vấn ban đầu ($\alpha$), của các tài liệu phù hợp đã biết ($\beta$) và của các tài liệu không phù hợp đã biết ($\gamma$).
   B. Số lượng từ trong câu truy vấn ($\alpha$), số tài liệu phù hợp ($\beta$) và tổng số tài liệu ($\gamma$).
   C. Các tham số dùng để tính chỉ số $NDCG$.
   D. Độ dài cực đại của các danh sách thẻ định vị.

**Câu 6.** Trong bài giảng, bộ giá trị tham số hợp lý thường được gợi ý cho phương pháp Rocchio là bộ nào sau đây?
   A. $\alpha = 0,\; \beta = 1,\; \gamma = 1$
   B. $\alpha = 1,\; \beta = 0{,}75,\; \gamma = 0{,}15$ (thường $\beta$ lớn hơn nhiều so với $\gamma$)
   C. $\alpha = 0{,}15,\; \beta = 0{,}75,\; \gamma = 1$
   D. $\alpha = 1,\; \beta = 0{,}15,\; \gamma = 0{,}75$

**Câu 7.** Vì sao **không nên** đánh giá hiệu quả của phản hồi phù hợp ngay trên những tài liệu mà người dùng đã gắn nhãn phản hồi trước đó?
   A. Vì các tài liệu đó đã bị xóa khỏi chỉ mục ngược.
   B. Vì câu truy vấn mới được xây dựng để đẩy các tài liệu phù hợp đã biết lên cao và đẩy các tài liệu không phù hợp đã biết xuống thấp; đánh giá trên chúng sẽ mắc lỗi **"kiểm thử trên tập dữ liệu huấn luyện"**.
   C. Vì không thể tính được độ chính xác và độ thu hồi trên các tài liệu này.
   D. Vì các tài liệu đó luôn có trọng số bằng $0$ trong câu truy vấn mới.

**Câu 8.** Để đánh giá cơ chế phản hồi phù hợp một cách **công bằng**, quy trình chuẩn được thực hiện như thế nào?
   A. Giữ nguyên tất cả tài liệu và cộng thêm $0{,}5$ vào độ chính xác của câu truy vấn mới.
   B. Xóa khỏi tập đánh giá những tài liệu đã có thông tin phản hồi, rồi tính độ chính xác và độ thu hồi trên **tập những tài liệu còn lại** (để đánh giá hiệu suất tương đối).
   C. Chỉ đánh giá trên tập $D_r$ các tài liệu phù hợp đã biết.
   D. Đánh giá bằng cách đếm độ dài câu truy vấn mới.

**Câu 9.** Lý do nào sau đây giải thích vì sao cơ chế phản hồi phù hợp tường minh **không được dùng rộng rãi** trong các công cụ tìm kiếm thực tế?
   A. Vì công thức Rocchio không thể cài đặt bằng máy tính.
   B. Vì người dùng thường ngại cung cấp phản hồi tường minh; câu truy vấn mới trở nên dài và tốn nhiều chi phí tính toán hơn; đồng thời gây khó hiểu vì sao một tài liệu nào đó lại được trả về.
   C. Vì phản hồi phù hợp luôn làm giảm cả độ chính xác lẫn độ thu hồi.
   D. Vì chỉ áp dụng được cho văn bản có ít hơn 100 từ.

**Câu 10.** Cơ chế **phản hồi giả (pseudo relevance feedback / blind feedback)** hoạt động dựa trên giả thiết nào?
   A. Yêu cầu ít nhất 5 chuyên gia gắn nhãn cho toàn bộ 100 tài liệu đầu tiên.
   B. Không cần phản hồi tường minh của người dùng; giả thiết **$m$ tài liệu phân hạng cao nhất** trong kết quả trả về ban đầu là phù hợp, rồi dùng chúng để điều chỉnh câu truy vấn.
   C. Giả thiết mọi tài liệu không nằm trong top 10 đều phù hợp.
   D. Chỉ dùng danh sách các từ dừng để mở rộng câu truy vấn.

**Câu 11.** Khi sử dụng **từ điển đồng nghĩa** (thủ công) để mở rộng câu truy vấn, tác động phổ biến lên độ thu hồi và độ chính xác là gì?
   A. Giúp giảm độ thu hồi nhưng luôn tăng độ chính xác lên $100\%$.
   B. Nói chung giúp **tăng độ thu hồi** (recall), nhưng có thể **làm giảm độ chính xác** (precision) đáng kể, đặc biệt với các từ nhập nhằng về nghĩa.
   C. Không ảnh hưởng đến cả độ thu hồi lẫn độ chính xác.
   D. Chỉ làm giảm độ thu hồi với mọi câu truy vấn.

**Câu 12.** Nhược điểm của từ điển đồng nghĩa do con người xây dựng thủ công so với **từ điển đồng nghĩa thống kê** là gì?
   A. Từ điển đồng nghĩa thủ công có thể không có sẵn và không đủ rộng để bao trùm tất cả các tình huống/lĩnh vực.
   B. Từ điển đồng nghĩa thủ công luôn tốn nhiều dung lượng đĩa hơn toàn bộ tập tài liệu.
   C. Từ điển đồng nghĩa thủ công không chứa các từ tiếng Anh.
   D. Từ điển đồng nghĩa thống kê do người dùng nhập trực tiếp mỗi lần tìm kiếm.

**Câu 13.** Trong **phân tích toàn cục tự động (automatic global analysis)**, ma trận kết hợp (association matrix) lượng hóa tương quan $c_{ij}$ giữa hai từ $w_i$ và $w_j$ trên tập tài liệu $D$ bằng công thức nào?
   A. $c_{ij} = \sum_{d_k \in D} (f_{ik} + f_{jk})$
   B. $c_{ij} = \sum_{d_k \in D} f_{ik} \times f_{jk}$ (trong đó $f_{ik}$ là tần số của từ $w_i$ trong tài liệu $d_k$)
   C. $c_{ij} = \max_{d_k \in D} |f_{ik} - f_{jk}|$
   D. $c_{ij} = \frac{1}{|D|}\sum_{d_k \in D} \frac{f_{ik}}{f_{jk}}$

**Câu 14.** Hệ số tương quan chuẩn hóa $s_{ij}$ nằm trong khoảng $[0, 1]$ được tính bằng công thức nào, và đạt giá trị $1$ khi nào?
   A. $s_{ij} = \dfrac{c_{ij}}{c_{ii} + c_{jj} - c_{ij}}$; đạt $1$ khi hai từ có cùng tần số trong tất cả các tài liệu.
   B. $s_{ij} = \dfrac{c_{ij}}{c_{ii} + c_{jj} + c_{ij}}$; đạt $1$ khi hai từ không bao giờ xuất hiện cùng nhau.
   C. $s_{ij} = \dfrac{c_{ii} + c_{jj}}{c_{ij}}$; đạt $1$ khi $c_{ij} = 0$.
   D. $s_{ij} = \dfrac{c_{ij}}{N}$; đạt $1$ khi mỗi từ xuất hiện 1 lần.

**Câu 15.** Vấn đề nào xảy ra với **phân tích toàn cục tự động** khi gặp từ đa nghĩa (như câu truy vấn `"Apple computer"`)?
   A. Không tìm được bất kỳ từ đồng xuất hiện nào trong tập tài liệu.
   B. Sự nhập nhằng nghĩa từ có thể kéo theo các từ có tương quan thống kê cao với một nghĩa khác (ví dụ thêm `red`, `fruit` vào `"Apple computer"`), gây không phù hợp ngữ cảnh; ngoài ra các từ bổ sung hay xuất hiện cùng từ gốc nên đôi khi không mang lại nhiều tài liệu mới.
   C. Phải tính lại ma trận kết hợp từ đầu cho mỗi câu truy vấn của người dùng.
   D. Không thể tính được hệ số tương quan chuẩn hóa $s_{ij}$.

**Câu 16.** **Phân tích cục bộ tự động (automatic local analysis)** khắc phục vấn đề nhập nhằng nghĩa của phân tích toàn cục bằng cách nào?
   A. Chỉ mở rộng bằng các từ có độ dài lớn hơn 8 ký tự.
   B. Ở thời điểm xử lý truy vấn, chỉ tìm các từ tương tự bằng cách phân tích trên **tập cục bộ các tài liệu trả về có thứ hạng cao nhất** cho câu truy vấn đang xét (ví dụ `"Apple computer"` được mở rộng thành `"Apple computer Macbook laptop"`).
   C. Luôn xóa bỏ từ gây nhập nhằng khỏi câu truy vấn ban đầu.
   D. Sử dụng từ điển đồng nghĩa viết tay thay thế cho thống kê.

**Câu 17.** Khi so sánh **phân tích toàn cục** và **phân tích cục bộ**, phát biểu nào sau đây là **đúng**?
   A. Phân tích toàn cục tính toán nặng nhưng chỉ chạy một lần ở thời gian phát triển hệ thống; phân tích cục bộ chạy cho mỗi câu truy vấn lúc vận hành và thường cho kết quả tốt hơn.
   B. Phân tích cục bộ chỉ chạy một lần trước khi hệ thống khởi động; phân tích toàn cục phải chạy lại ở mỗi câu truy vấn.
   C. Phân tích toàn cục luôn cho độ chính xác cao hơn phân tích cục bộ.
   D. Cả hai phương pháp đều có chi phí tính toán bằng nhau ở thời điểm vận hành.

**Câu 18.** Trong bước **tinh chỉnh phân tích toàn cục**, để tránh thêm từ chỉ liên quan với *một* từ trong câu truy vấn (như không thêm `fruit` vào `Apple computer` nhưng vẫn thêm `fruit` vào `apple pie`), người ta dùng tiêu chí nào?
   A. Chỉ chọn từ $k_i$ có tương quan với từ đầu tiên của truy vấn.
   B. Chỉ mở rộng bằng những từ $k_i$ tương tự với **tất cả** các từ $k_j$ trong câu truy vấn $Q$, lượng hóa bởi $\text{sim}(k_i, Q) = \sum_{k_j \in Q} c_{ij}$ (hoặc dùng các trọng số tinh vi hơn thay cho tần số đơn giản).
   C. Chọn ngẫu nhiên một từ trong từ vựng có tần số tài liệu nhỏ nhất.
   D. Lấy tích $c_{ij}$ của hai từ liên tiếp rồi chia cho $N$.

**Câu 19.** Khi mở rộng câu truy vấn dựa trên từ điển đồng nghĩa, ta nên đặt trọng số cho các từ đồng nghĩa được bổ sung như thế nào so với các từ trong câu truy vấn gốc?
   A. Lớn hơn gấp đôi trọng số của các từ trong câu truy vấn gốc.
   B. Nhỏ hơn trọng số của các từ trong câu truy vấn gốc.
   C. Luôn bằng $0$ để không ảnh hưởng kết quả.
   D. Luôn bằng giá trị âm.

**Câu 20.** Trong một đánh giá công bằng cho phản hồi phù hợp (xóa bỏ các tài liệu đã gắn nhãn phản hồi trước khi tính $P, R$), vì sao giá trị tuyệt đối của $P$ và $R$ trên tập còn lại đôi khi có thể thấp hơn so với trên tập đầy đủ ban đầu?
   A. Vì thuật toán Rocchio làm hỏng chỉ mục ngược.
   B. Vì một số tài liệu phù hợp dễ tìm nhất đã nằm trong tập phản hồi và bị xóa khỏi tập đánh giá còn lại.
   C. Vì lúc này tổng số tài liệu trong tập dữ liệu tăng lên gấp đôi.
   D. Vì công thức tính Precision bị đảo ngược tử số và mẫu số.

**Câu 21.** Điểm giống nhau cơ bản giữa **phản hồi giả** (Slide 12) và **phân tích cục bộ tự động** (Slide 20) là gì?
   A. Cả hai đều yêu cầu người dùng đánh dấu bằng tay ít nhất 5 tài liệu.
   B. Cả hai đều khai thác tập các tài liệu trả về đứng đầu bảng xếp hạng ban đầu của chính câu truy vấn đó (mà không cần phản hồi tường minh) để rút trích thông tin cải thiện truy vấn.
   C. Cả hai đều chỉ xây dựng ma trận kết hợp một lần duy nhất trước khi hệ thống chạy.
   D. Cả hai đều không sử dụng kết quả truy hồi lần đầu.

**Câu 22.** Kết luận tổng quát về kỹ thuật **mở rộng câu truy vấn** được nêu ở cuối bài giảng là gì?
   A. Luôn cải thiện cả độ chính xác lẫn độ thu hồi trong mọi trường hợp mà không cần lọc từ.
   B. Có thể giúp cải thiện hiệu suất, đặc biệt là **độ thu hồi (recall)**, nhưng phải chọn các từ liên quan thật cẩn thận để tránh làm giảm **độ chính xác (precision)**.
   C. Chỉ giúp tăng độ chính xác, không bao giờ làm tăng độ thu hồi.
   D. Hoàn toàn không có tác dụng khi làm việc với dữ liệu văn bản.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Tính véctơ câu truy vấn điều chỉnh theo phương pháp Rocchio (tương tự Bài tập Slide 24)

**Dữ liệu cho Câu 23 – Câu 26 (Bài toán 1 — Một tài liệu phù hợp và một tài liệu không phù hợp):**
Giả sử câu truy vấn ban đầu của người dùng là:
- `q`: `"fast gpu fast ssd fast memory"`

Người dùng kiểm tra hai tài liệu `d1` và `d2`, đánh giá:
- `d1` (phù hợp): `"gpu ram fast ram gpu"`
- `d2` (không phù hợp): `"slow ssd slow memory"`

Hệ thống sử dụng tần số từ (`tf`) làm trọng số từ, **không** chuẩn hóa véctơ về chiều dài đơn vị, và áp dụng công thức Rocchio với $\alpha = 1$, $\beta = 0{,}75$, $\gamma = 0{,}25$.

**Câu 23.** Véctơ tần số từ ban đầu của câu truy vấn `q` và hai tài liệu `d1`, `d2` trên thứ tự từ `(fast, gpu, memory, ram, slow, ssd)` lần lượt là gì?
   A. `q = (3, 1, 1, 0, 0, 1)`; `d1 = (1, 2, 0, 2, 0, 0)`; `d2 = (0, 0, 1, 0, 2, 1)`
   B. `q = (3, 1, 1, 0, 0, 1)`; `d1 = (1, 1, 0, 1, 0, 0)`; `d2 = (0, 0, 1, 0, 1, 1)`
   C. `q = (1, 1, 1, 0, 0, 1)`; `d1 = (1, 2, 0, 2, 0, 0)`; `d2 = (0, 0, 1, 0, 2, 1)`
   D. `q = (3, 1, 1, 0, 0, 1)`; `d1 = (2, 1, 0, 2, 0, 0)`; `d2 = (0, 0, 1, 0, 2, 1)`

**Câu 24.** Trong véctơ câu truy vấn mới $\vec{q}_m$ tính theo công thức Rocchio, trọng số của các từ xuất hiện trong câu truy vấn ban đầu (`fast`, `gpu`, `memory`, `ssd`) lần lượt là bao nhiêu?
   A. `fast: 3,75`; `gpu: 2,50`; `memory: 0,75`; `ssd: 0,75`
   B. `fast: 3,50`; `gpu: 2,50`; `memory: 1,25`; `ssd: 1,25`
   C. `fast: 3,75`; `gpu: 1,75`; `memory: 0,75`; `ssd: 0,75`
   D. `fast: 2,25`; `gpu: 2,00`; `memory: 0,50`; `ssd: 0,50`

**Câu 25.** Trọng số của hai từ không có trong câu truy vấn gốc là `ram` và `slow` trong véctơ câu truy vấn mới $\vec{q}_m$ bằng bao nhiêu?
   A. `ram: 1,50`; `slow: -0,50`
   B. `ram: 2,00`; `slow: -2,00`
   C. `ram: 0,75`; `slow: -0,25`
   D. `ram: 1,50`; `slow: 0,50`

**Câu 26.** Quan sát véctơ $\vec{q}_m$ vừa tính được, hiện tượng nào thể hiện rõ cả hai cơ chế **mở rộng câu truy vấn** và **điều chỉnh trọng số** của thuật toán Rocchio?
   A. Từ `ram` (nằm trong tài liệu phù hợp `d1`) được thêm mới với trọng số dương $+1{,}50$; từ `fast`, `gpu` được tăng trọng số; còn từ `memory`, `ssd` bị giảm trọng số và `slow` mang trọng số âm $-0{,}50$.
   B. Từ `slow` được thêm mới với trọng số dương lớn nhất.
   C. Trọng số của mọi từ đều giữ nguyên so với `q`.
   D. Chỉ còn lại hai từ `fast` và `gpu`, tất cả các từ khác bị gán $0$.

---

**Dữ liệu cho Câu 27 – Câu 29 (Bài toán 2 — Tập $D_r$ và $D_n$ có nhiều hơn 1 tài liệu):**
Trong không gian 3 từ `(t1, t2, t3)`, cho véctơ truy vấn ban đầu $\vec{q} = (2,\, 0,\, 1)$, tập tài liệu phù hợp đã biết gồm 2 tài liệu $D_r = \{(2,\, 4,\, 0),\; (0,\, 2,\, 2)\}$, và tập tài liệu không phù hợp đã biết gồm 2 tài liệu $D_n = \{(0,\, 0,\, 4),\; (4,\, 0,\, 0)\}$. Cho $\alpha = 1$, $\beta = 0{,}5$, $\gamma = 0{,}25$.

**Câu 27.** Véctơ trung bình (có nhân trọng số) đóng góp bởi tập phù hợp $\frac{\beta}{|D_r|}\sum_{\vec{d}_j \in D_r}\vec{d}_j$ và tập không phù hợp $\frac{\gamma}{|D_n|}\sum_{\vec{d}_j \in D_n}\vec{d}_j$ lần lượt là gì?
   A. $(0{,}5;\, 1{,}5;\, 0{,}5)$ và $(0{,}5;\, 0;\, 0{,}5)$
   B. $(1{,}0;\, 3{,}0;\, 1{,}0)$ và $(1{,}0;\, 0;\, 1{,}0)$
   C. $(0{,}5;\, 1{,}5;\, 0{,}5)$ và $(1{,}0;\, 0;\, 1{,}0)$
   D. $(0{,}5;\, 1{,}0;\, 0{,}5)$ và $(0{,}25;\, 0;\, 0{,}25)$

**Câu 28.** Véctơ câu truy vấn mới $\vec{q}_m$ thu được theo công thức Rocchio là gì?
   A. $(2{,}0;\, 1{,}5;\, 1{,}0)$
   B. $(1{,}5;\, 1{,}5;\, 0{,}5)$
   C. $(2{,}0;\, 3{,}0;\, 1{,}0)$
   D. $(3{,}0;\, 1{,}5;\, 2{,}0)$

**Câu 29.** Nếu người thiết lập quên chia cho $|D_r|$ và $|D_n|$ trong công thức Rocchio ở Câu 28 (chỉ cộng $\beta\sum \vec{d}_j$ và trừ $\gamma\sum \vec{d}_j$), véctơ kết quả bị sai lệch thành véctơ nào?
   A. $(2{,}0;\, 3{,}0;\, 1{,}0)$
   B. $(1{,}0;\, 3{,}0;\, 0{,}0)$
   C. $(2{,}0;\, 1{,}5;\, 1{,}0)$
   D. $(4{,}0;\, 3{,}0;\, 2{,}0)$

---

### Dạng 2: Ma trận kết hợp, Chuẩn hóa tương quan $s_{ij}$ & Tinh chỉnh toàn cục (tương tự Slide 17–22)

**Dữ liệu cho Câu 30 – Câu 36:**
Cho tập gồm $3$ tài liệu $d_1, d_2, d_3$ với bảng tần số $f_{ik}$ của 4 từ (`cloud`, `server`, `rain`, `weather`) như sau:

| Từ ($w_i$) | $d_1$ | $d_2$ | $d_3$ |
| :--- | :---: | :---: | :---: |
| `cloud` | $2$ | $1$ | $2$ |
| `server` | $3$ | $2$ | $0$ |
| `rain` | $0$ | $1$ | $3$ |
| `weather` | $0$ | $0$ | $2$ |

**Câu 30.** Giá trị các phần tử trên đường chéo chính của ma trận kết hợp: $c_{\text{cloud},\text{cloud}}$, $c_{\text{server},\text{server}}$, $c_{\text{rain},\text{rain}}$, $c_{\text{weather},\text{weather}}$ lần lượt là bao nhiêu?
   A. `9, 13, 10, 4`
   B. `5, 5, 4, 2`
   C. `4, 6, 3, 2`
   D. `9, 12, 10, 4`

**Câu 31.** Hệ số tương quan chưa chuẩn hóa $c_{\text{cloud},\text{server}}$ và $c_{\text{cloud},\text{rain}}$ lần lượt bằng bao nhiêu?
   A. $c_{\text{cloud},\text{server}} = 8$ và $c_{\text{cloud},\text{rain}} = 7$
   B. $c_{\text{cloud},\text{server}} = 6$ và $c_{\text{cloud},\text{rain}} = 6$
   C. $c_{\text{cloud},\text{server}} = 8$ và $c_{\text{cloud},\text{rain}} = 6$
   D. $c_{\text{cloud},\text{server}} = 10$ và $c_{\text{cloud},\text{rain}} = 7$

**Câu 32.** Hệ số tương quan chuẩn hóa $s_{\text{rain},\text{weather}} = \dfrac{c_{\text{rain},\text{weather}}}{c_{\text{rain},\text{rain}} + c_{\text{weather},\text{weather}} - c_{\text{rain},\text{weather}}}$ có giá trị bằng bao nhiêu?
   A. $0{,}60$
   B. $0{,}75$
   C. $0{,}50$
   D. $0{,}43$

**Câu 33.** Tính hệ số tương quan chuẩn hóa $s_{\text{cloud},\text{server}}$ và $s_{\text{cloud},\text{rain}}$ (làm tròn 4 chữ số thập phân). Cặp nào có tương quan chuẩn hóa lớn hơn?
   A. $s_{\text{cloud},\text{server}} \approx 0{,}5714 < s_{\text{cloud},\text{rain}} \approx 0{,}5833$ (`cloud`–`rain` nhỉnh hơn).
   B. $s_{\text{cloud},\text{server}} \approx 0{,}3636 < s_{\text{cloud},\text{rain}} \approx 0{,}5833$.
   C. $s_{\text{cloud},\text{server}} \approx 0{,}6154 > s_{\text{cloud},\text{rain}} \approx 0{,}5833$.
   D. Hai giá trị bằng nhau và đều bằng $0{,}5000$.

**Câu 34.** Tính hệ số tương quan chuẩn hóa $s_{\text{server},\text{weather}}$ và giải thích ý nghĩa?
   A. $s_{\text{server},\text{weather}} = 0$ vì hai từ `server` và `weather` không cùng xuất hiện trong bất kỳ tài liệu nào.
   B. $s_{\text{server},\text{weather}} = 1$ vì hai từ rời nhau hoàn toàn.
   C. $s_{\text{server},\text{weather}} = 0{,}25$ vì $d_2$ không chứa cả hai từ.
   D. Không xác định vì mẫu số bằng $0$.

**Câu 35.** Áp dụng công thức tinh chỉnh phân tích toàn cục $\text{sim}(k_i, Q) = \sum_{k_j \in Q} c_{ij}$ cho từ ứng viên $k_i = \text{rain}$ đối với hai câu truy vấn $Q_1 = \{\text{cloud}, \text{server}\}$ và $Q_2 = \{\text{cloud}, \text{weather}\}$, kết quả thu được lần lượt là bao nhiêu?
   A. $\text{sim}(\text{rain}, Q_1) = 9$ và $\text{sim}(\text{rain}, Q_2) = 13$
   B. $\text{sim}(\text{rain}, Q_1) = 7$ và $\text{sim}(\text{rain}, Q_2) = 7$
   C. $\text{sim}(\text{rain}, Q_1) = 14$ và $\text{sim}(\text{rain}, Q_2) = 6$
   D. $\text{sim}(\text{rain}, Q_1) = 9$ và $\text{sim}(\text{rain}, Q_2) = 10$

**Câu 36.** Nếu mở rộng từ vựng giả sử có thêm một từ mới `storm` luôn có tần số xuất hiện trong mọi tài liệu **bằng đúng** tần số của `rain` ($f_{\text{storm}, k} = f_{\text{rain}, k}\; \forall d_k \in D$), thì hệ số tương quan chuẩn hóa $s_{\text{rain},\text{storm}}$ bằng bao nhiêu?
   A. $0{,}50$
   B. $1{,}00$
   C. $0{,}00$
   D. $2{,}00$

---

### Dạng 3: Đánh giá phản hồi phù hợp & Phản hồi giả (tương tự Slide 8–12)

**Câu 37.** Một tập dữ liệu gồm $100$ tài liệu, trong đó có $15$ tài liệu thực sự phù hợp với câu truy vấn $q$. Sau lượt truy vấn đầu tiên, hệ thống trả về top $5$ tài liệu gồm $3$ tài liệu phù hợp và $2$ tài liệu không phù hợp, và người dùng gắn nhãn phản hồi cho $5$ tài liệu này. Khi thực hiện **đánh giá công bằng** hiệu quả của câu truy vấn mới $\vec{q}_m$ (loại bỏ các tài liệu đã gắn nhãn phản hồi), ta sẽ tính Precision và Recall trên tập nào và với tổng số tài liệu phù hợp là bao nhiêu?
   A. Trên tập $95$ tài liệu còn lại, với tổng số tài liệu phù hợp còn lại là $12$.
   B. Trên toàn bộ $100$ tài liệu ban đầu, với tổng số tài liệu phù hợp là $15$.
   C. Chỉ trên $5$ tài liệu người dùng đã gắn nhãn.
   D. Trên $95$ tài liệu còn lại, nhưng vẫn chia mẫu số Recall cho $15$.

**Câu 38.** Tiếp tục Câu 37, giả sử sau khi chạy câu truy vấn mới $\vec{q}_m$ trên $95$ tài liệu còn lại, hệ thống lấy ra top $10$ tài liệu và tìm thấy $6$ tài liệu phù hợp trong đó. Độ chính xác và độ thu hồi của bước đánh giá công bằng này lần lượt bằng bao nhiêu?
   A. $P = 0{,}60$; $R = 0{,}50$
   B. $P = 0{,}60$; $R = 0{,}40$
   C. $P = 0{,}90$; $R = 0{,}60$
   D. $P = 0{,}50$; $R = 0{,}60$

**Câu 39.** Một hệ thống dùng **phản hồi giả (pseudo feedback)** với $m = 3$, tức mặc định xem top 3 tài liệu đầu tiên của lượt truy vấn thứ nhất là $D_r$ (và $D_n = \emptyset$). Nhược điểm nguy hiểm nhất của phản hồi giả nếu $3$ tài liệu đầu bảng ban đầu hầu hết lại là tài liệu **không phù hợp** (nhiễu) là gì?
   A. Hệ thống sẽ tự động dừng không chạy lượt 2.
   B. Câu truy vấn mới bị kéo lệch theo chủ đề sai của các tài liệu nhiễu ở top 3, khiến kết quả lượt 2 còn tệ hơn lượt 1 (**trôi truy vấn / query drift**).
   C. Công thức Rocchio bị chia cho $0$ ở mẫu số $|D_r|$.
   D. Các từ trong câu truy vấn ban đầu bị xóa hết dù $\alpha = 1$.

**Câu 40.** Khi tính $\vec{q}_{opt}$ trên một tập gồm $N = 100$ tài liệu, trong đó tập tất cả tài liệu phù hợp $C_r$ có $|C_r| = 10$ tài liệu. Một tài liệu thuộc $C_r$ sẽ được nhân hệ số bao nhiêu trong tổng cộng, và một tài liệu không thuộc $C_r$ sẽ bị nhân hệ số trừ bao nhiêu?
   A. Mỗi tài liệu thuộc $C_r$ nhân $\frac{1}{10} = 0{,}1$; mỗi tài liệu không thuộc $C_r$ nhân $-\frac{1}{90}$.
   B. Mỗi tài liệu thuộc $C_r$ nhân $10$; mỗi tài liệu không thuộc $C_r$ nhân $-90$.
   C. Mỗi tài liệu thuộc $C_r$ nhân $\frac{1}{100}$; mỗi tài liệu không thuộc $C_r$ nhân $-\frac{1}{100}$.
   D. Mỗi tài liệu thuộc $C_r$ nhân $\frac{1}{90}$; mỗi tài liệu không thuộc $C_r$ nhân $-\frac{1}{10}$.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **11** | B | **21** | B | **31** | A |
| **2** | B | **12** | A | **22** | B | **32** | B |
| **3** | B | **13** | B | **23** | A | **33** | A |
| **4** | A | **14** | A | **24** | A | **34** | A |
| **5** | A | **15** | B | **25** | A | **35** | A |
| **6** | B | **16** | B | **26** | A | **36** | B |
| **7** | B | **17** | A | **27** | A | **37** | A |
| **8** | B | **18** | B | **28** | A | **38** | A |
| **9** | B | **19** | B | **29** | A | **39** | B |
| **10** | B | **20** | B | **30** | A | **40** | A |

### Giải thích từng câu

- **Câu 1 (B):** Phản hồi phù hợp tận dụng đánh giá phù hợp của người dùng để điều chỉnh truy vấn và truy hồi lại theo quy trình tương tác nhiều vòng (Slide 2–3).
- **Câu 2 (B):** Bao gồm 2 tác động: mở rộng câu truy vấn bằng từ mới từ tài liệu phù hợp và điều chỉnh trọng số các từ (Slide 4).
- **Câu 3 (B):** Trong mô hình không gian véctơ, ta cộng véctơ các tài liệu phù hợp vào $\vec{q}$ và trừ đi véctơ các tài liệu không phù hợp (Slide 5).
- **Câu 4 (A):** $\vec{q}_{opt}$ là hiệu giữa trọng tâm tập tài liệu phù hợp $C_r$ và trọng tâm tập tài liệu không phù hợp $D \setminus C_r$ (Slide 6).
- **Câu 5 (A):** $\alpha, \beta, \gamma$ lần lượt là trọng số điều chỉnh của câu truy vấn ban đầu, các tài liệu phù hợp $D_r$ và các tài liệu không phù hợp $D_n$ (Slide 7).
- **Câu 6 (B):** Bộ giá trị gợi ý trong bài giảng là $\alpha = 1,\; \beta = 0{,}75,\; \gamma = 0{,}15$ (Slide 7).
- **Câu 7 (B):** Do $\vec{q}_m$ được tối ưu trực tiếp từ tập phản hồi, đánh giá lại trên chính tập này là lỗi "kiểm thử trên tập dữ liệu huấn luyện" (Slide 8).
- **Câu 8 (B):** Xóa các tài liệu đã phản hồi và đo $P, R$ trên tập tài liệu còn lại để đánh giá công bằng (Slide 9).
- **Câu 9 (B):** Slide 10 nêu 3 lý do: người dùng ngại phản hồi tường minh, câu truy vấn dài gây tốn tính toán, và khó giải thích lý do tài liệu được trả về.
- **Câu 10 (B):** Phản hồi giả mặc định $m$ tài liệu phân hạng cao nhất là phù hợp mà không cần người dùng gắn nhãn (Slide 11–12).
- **Câu 11 (B):** Mở rộng bằng từ đồng nghĩa thường tăng Recall nhưng có thể làm giảm Precision đáng kể nếu từ đa nghĩa (Slide 14).
- **Câu 12 (A):** Từ điển thủ công thường thiếu sẵn có và không bao phủ hết mọi ngữ cảnh chuyên ngành (Slide 15).
- **Câu 13 (B):** $c_{ij} = \sum_{d_k \in D} f_{ik} \times f_{jk}$ (Slide 17).
- **Câu 14 (A):** $s_{ij} = \frac{c_{ij}}{c_{ii} + c_{jj} - c_{ij}}$; đạt $1$ nếu hai từ có tần số hệt nhau ở mọi tài liệu (vì khi đó $c_{ii} = c_{jj} = c_{ij}$) (Slide 18).
- **Câu 15 (B):** Nhập nhằng nghĩa gây mở rộng sai (như `Apple computer` $\to$ `red fruit`), và các từ đồng xuất hiện cao thường không đem lại nhiều tài liệu mới (Slide 19).
- **Câu 16 (B):** Phân tích cục bộ chỉ xét các tài liệu xếp hạng cao nhất của truy vấn đang xét nên tránh được nhập nhằng nghĩa (Slide 20).
- **Câu 17 (A):** Phân tích toàn cục tính một lần khi xây hệ thống; phân tích cục bộ tính tại thời điểm truy vấn và thường cho kết quả tốt hơn (Slide 21).
- **Câu 18 (B):** Tinh chỉnh phân tích toàn cục dùng $\text{sim}(k_i, Q) = \sum_{k_j \in Q} c_{ij}$ để ưu tiên từ tương tự với mọi từ trong $Q$ (Slide 22).
- **Câu 19 (B):** Thường đặt trọng số cho các từ đồng nghĩa bổ sung nhỏ hơn trọng số từ gốc (Slide 14).
- **Câu 20 (B):** Một số tài liệu phù hợp đã bị xóa khỏi tập còn lại nên $P, R$ tuyệt đối có thể thấp hơn tập gốc, nhưng so sánh tương đối vẫn công bằng (Slide 9).
- **Câu 21 (B):** Cả hai đều khai thác tập tài liệu đầu bảng của lượt tìm kiếm ban đầu mà không cần người dùng phản hồi tường minh (Slide 11, 20).
- **Câu 22 (B):** Mở rộng truy vấn giúp cải thiện hiệu suất (đặc biệt là Recall), nhưng phải chọn lọc từ cẩn thận để tránh giảm Precision (Slide 23).
- **Câu 23 (A):** Đếm `tf` theo thứ tự `(fast, gpu, memory, ram, slow, ssd)`:
  - `q`: `fast`(3), `gpu`(1), `memory`(1), `ram`(0), `slow`(0), `ssd`(1) $\Rightarrow (3, 1, 1, 0, 0, 1)$.
  - `d1`: `fast`(1), `gpu`(2), `memory`(0), `ram`(2), `slow`(0), `ssd`(0) $\Rightarrow (1, 2, 0, 2, 0, 0)$.
  - `d2`: `fast`(0), `gpu`(0), `memory`(1), `ram`(0), `slow`(2), `ssd`(1) $\Rightarrow (0, 0, 1, 0, 2, 1)$.
- **Câu 24 (A):** Với $|D_r| = |D_n| = 1$, $\vec{q}_m = 1\cdot\vec{q} + 0{,}75\cdot\vec{d}_1 - 0{,}25\cdot\vec{d}_2$:
  - `fast`: $3 + 0{,}75(1) - 0{,}25(0) = 3{,}75$
  - `gpu`: $1 + 0{,}75(2) - 0{,}25(0) = 2{,}50$
  - `memory`: $1 + 0{,}75(0) - 0{,}25(1) = 0{,}75$
  - `ssd`: $1 + 0{,}75(0) - 0{,}25(1) = 0{,}75$
- **Câu 25 (A):**
  - `ram`: $0 + 0{,}75(2) - 0{,}25(0) = 1{,}50$
  - `slow`: $0 + 0{,}75(0) - 0{,}25(2) = -0{,}50$
- **Câu 26 (A):** `ram` là từ mới được thêm từ tài liệu phù hợp (mở rộng câu truy vấn); các trọng số được điều chỉnh tăng/giảm (kể cả âm với `slow`).
- **Câu 27 (A):**
  - Trung bình $D_r$: $\frac{(2,4,0) + (0,2,2)}{2} = (1, 3, 1)$, nhân $\beta = 0{,}5$ được $(0{,}5;\, 1{,}5;\, 0{,}5)$.
  - Trung bình $D_n$: $\frac{(0,0,4) + (4,0,0)}{2} = (2, 0, 2)$, nhân $\gamma = 0{,}25$ được $(0{,}5;\, 0;\, 0{,}5)$.
- **Câu 28 (A):** $\vec{q}_m = (2, 0, 1) + (0{,}5;\, 1{,}5;\, 0{,}5) - (0{,}5;\, 0;\, 0{,}5) = (2{,}0;\, 1{,}5;\, 1{,}0)$.
- **Câu 29 (A):** Nếu quên chia $|D_r|=2$ và $|D_n|=2$: $(2, 0, 1) + 0{,}5(2, 6, 2) - 0{,}25(4, 0, 4) = (2, 0, 1) + (1, 3, 1) - (1, 0, 1) = (2{,}0;\, 3{,}0;\, 1{,}0)$.
- **Câu 30 (A):** Tính $c_{ii} = \sum_k f_{ik}^2$:
  - `cloud`: $2^2 + 1^2 + 2^2 = 9$
  - `server`: $3^2 + 2^2 + 0^2 = 13$
  - `rain`: $0^2 + 1^2 + 3^2 = 10$
  - `weather`: $0^2 + 0^2 + 2^2 = 4$
- **Câu 31 (A):**
  - $c_{\text{cloud},\text{server}} = 2\cdot 3 + 1\cdot 2 + 2\cdot 0 = 6 + 2 + 0 = 8$.
  - $c_{\text{cloud},\text{rain}} = 2\cdot 0 + 1\cdot 1 + 2\cdot 3 = 0 + 1 + 6 = 7$.
- **Câu 32 (B):** $c_{\text{rain},\text{weather}} = 0\cdot 0 + 1\cdot 0 + 3\cdot 2 = 6$. Vậy $s_{\text{rain},\text{weather}} = \frac{6}{10 + 4 - 6} = \frac{6}{8} = 0{,}75$.
- **Câu 33 (A):**
  - $s_{\text{cloud},\text{server}} = \frac{8}{9 + 13 - 8} = \frac{8}{14} \approx 0{,}5714$.
  - $s_{\text{cloud},\text{rain}} = \frac{7}{9 + 10 - 7} = \frac{7}{12} \approx 0{,}5833$.
- **Câu 34 (A):** $c_{\text{server},\text{weather}} = 3\cdot 0 + 2\cdot 0 + 0\cdot 2 = 0$, nên $s_{\text{server},\text{weather}} = \frac{0}{13 + 4 - 0} = 0$.
- **Câu 35 (A):** Ta có $c_{\text{rain},\text{server}} = 0\cdot 3 + 1\cdot 2 + 3\cdot 0 = 2$.
  - $\text{sim}(\text{rain}, Q_1) = c_{\text{rain},\text{cloud}} + c_{\text{rain},\text{server}} = 7 + 2 = 9$.
  - $\text{sim}(\text{rain}, Q_2) = c_{\text{rain},\text{cloud}} + c_{\text{rain},\text{weather}} = 7 + 6 = 13$.
- **Câu 36 (B):** Khi hai từ có cùng tần số ở mọi tài liệu, $c_{ii} = c_{jj} = c_{ij}$, nên $s_{ij} = \frac{c_{ii}}{c_{ii} + c_{ii} - c_{ii}} = 1{,}00$ (Slide 18).
- **Câu 37 (A):** Khi xóa $5$ tài liệu đã gắn nhãn khỏi $100$ tài liệu (trong đó có $3$ tài liệu phù hợp), còn lại $100 - 5 = 95$ tài liệu với $15 - 3 = 12$ tài liệu phù hợp còn lại.
- **Câu 38 (A):** $P = 6/10 = 0{,}60$ và $R = 6/12 = 0{,}50$.
- **Câu 39 (B):** Nếu top $m$ ban đầu bị nhiễu, phản hồi giả sẽ bổ sung các từ của tài liệu nhiễu vào câu truy vấn mới, gây lệch hướng truy vấn (query drift).
- **Câu 40 (A):** Theo công thức $\vec{q}_{opt}$, $|C_r| = 10$ nên hệ số của tập phù hợp là $\frac{1}{10} = 0{,}1$; và $N - |C_r| = 100 - 10 = 90$ nên hệ số của tập không phù hợp là $-\frac{1}{90}$.
