# Câu hỏi trắc nghiệm ôn tập: Phân tích liên kết (HITS & PageRank)

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/12-Phan tich lien ket.pdf`
- **Tổng số câu:** 38 câu (20 câu lý thuyết & thuật toán; 18 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Thuật toán

**Câu 1.** Trong phân tích liên kết web, khái niệm **trang uy tín (authority)** và **trang trung tâm (hub)** được phân biệt như thế nào?
   A. Trang uy tín là trang cung cấp thông tin quan trọng, tin cậy và hữu ích về chủ đề; trang trung tâm là trang chỉ dẫn (index) cung cấp nhiều liên kết hữu ích trỏ tới các trang uy tín.
   B. Trang uy tín luôn có nhiều liên kết đi ra nhất; trang trung tâm không có liên kết đi ra nào.
   C. Hai khái niệm này hoàn toàn đồng nghĩa với nhau trong thuật toán HITS.
   D. Trang uy tín là trang có tên miền ngắn nhất; trang trung tâm là trang có nhiều ảnh nhất.

**Câu 2.** Vì sao chỉ dùng **bậc vào (in-degree)** để đo độ uy tín của một trang web lại có hạn chế?
   A. Vì không thể đếm được số liên kết trỏ tới một trang web.
   B. Vì bậc vào xem mọi liên kết đều có vai trò ngang nhau, không phân biệt được liên kết đến từ một trang bình thường với liên kết đến từ một trang rất uy tín/trung tâm chất lượng.
   C. Vì bậc vào luôn nhỏ hơn bậc ra ở mọi trang web.
   D. Vì bậc vào chỉ đếm các liên kết bên trong cùng một trang.

**Câu 3.** Hai nguyên tắc cốt lõi của **thuật toán HITS** (Hyperlink-Induced Topic Search, Kleinberg 1998) là gì?
   A. Một trang trung tâm trỏ tới nhiều trang uy tín; một trang uy tín được nhiều trang trung tâm trỏ tới.
   B. Mọi trang web đều vừa phải trỏ tới tất cả các trang khác, vừa có cùng điểm số bằng $1$.
   C. Một trang uy tín trỏ tới càng nhiều trang khác càng tốt; trang trung tâm không được có liên kết đi ra.
   D. Chỉ xét các trang có bậc vào bằng $0$.

**Câu 4.** Trong mô hình lý tưởng của thuật toán HITS, các trang trung tâm và trang uy tín tạo thành cấu trúc đồ thị nào?
   A. Cây nhị phân đầy đủ
   B. Đồ thị hai bên (bipartite graph)
   C. Đồ thị đầy đủ vô hướng
   D. Chu trình đơn khép kín

**Câu 5.** Cách xây dựng **tập cơ sở $S$ (base set)** của thuật toán HITS cho một câu truy vấn $Q$ (khi đã có tập kết quả trả về $R$ từ máy tìm kiếm văn bản) là gì?
   A. $S$ chỉ gồm đúng các trang nằm trong $R$, không thêm bất kỳ trang nào khác.
   B. Khởi tạo $S = R$, sau đó thêm vào $S$ tất cả các trang **được một trang trong $R$ trỏ đến** và tất cả các trang **trỏ đến một trang trong $R$**.
   C. $S$ là toàn bộ tất cả các trang web trên Internet.
   D. Khởi tạo $S = R$, sau đó xóa bỏ các trang có bậc vào lớn hơn $1$ khỏi $S$.

**Câu 6.** Trong thuật toán lặp HITS (Slide 8–11), ở mỗi bước lặp, hai công thức cập nhật điểm uy tín $a_p$ và điểm trung tâm $h_p$ của trang $p \in S$ là gì?
   A. $a_p = \sum_{q : q \to p} h_q$ và $h_p = \sum_{q : p \to q} a_q$
   B. $a_p = \sum_{q : p \to q} h_q$ và $h_p = \sum_{q : q \to p} a_q$
   C. $a_p = \sum_{q : q \to p} \frac{h_q}{N_q}$ và $h_p = \frac{1}{|S|}$
   D. $a_p = \max_{q \to p} a_q$ và $h_p = \min_{p \to q} h_q$

**Câu 7.** Trong mỗi vòng lặp của thuật toán HITS, vì sao ta phải **chuẩn hóa** hai véctơ $\vec{a}$ và $\vec{h}$ bằng cách chia cho chuẩn Euclid $c$ sao cho $\sum_{p \in S} a_p^2 = 1$ và $\sum_{p \in S} h_p^2 = 1$?
   A. Để ngăn giá trị $a_p$ và $h_p$ tăng lên vô hạn sau nhiều vòng lặp, giúp thuật toán hội tụ về trạng thái ổn định.
   B. Để tổng $a_p + h_p$ tại mỗi nút luôn bằng $0$.
   C. Để chuyển đồ thị có hướng thành đồ thị vô hướng.
   D. Để ép tất cả các nút đều có cùng điểm $a_p = 1/|S|$.

**Câu 8.** Để áp dụng thuật toán HITS cho bài toán **tìm các trang web tương tự** với một trang $P$ cho trước (Slide 12–13), ta thực hiện như thế nào?
   A. Gọi $R$ là tập các trang trỏ đến $P$, xây dựng tập cơ sở $S$ từ $R$, chạy HITS trên $S$, rồi trả về các trang có điểm **uy tín ($a_p$) cao nhất** trong $S$.
   B. Chạy thuật toán $k$-means trên địa chỉ URL của trang $P$.
   C. Chỉ trả về các trang mà $P$ trỏ tới trực tiếp, bỏ qua các trang khác.
   D. Trả về các trang có độ tương tự côsin bằng $0$ với $P$.

**Câu 9.** Điểm khác biệt cơ bản giữa **PageRank** (Brin & Page, 1998) và **HITS** là gì?
   A. PageRank **không phân biệt** trang trung tâm và trang uy tín (chỉ phân hạng theo một điểm uy tín duy nhất) và áp dụng trên **toàn bộ web** (thay vì tập cơ sở cục bộ theo câu truy vấn như HITS).
   B. PageRank chỉ chạy trên đồ thị hai bên, còn HITS chạy trên toàn bộ web.
   C. PageRank phải dựng lại từ đầu cho mỗi câu truy vấn của người dùng, còn HITS tính sẵn trước khi có truy vấn.
   D. PageRank không dùng cấu trúc liên kết giữa các trang web.

**Câu 10.** Trong ý tưởng PageRank khởi đầu:
$$R(p) = c \sum_{q : q \to p} \frac{R(q)}{N_q}$$
ý nghĩa của phép chia $\dfrac{R(q)}{N_q}$ và hằng số $c$ là gì?
   A. Trang $q$ chia đều uy tín của nó cho $N_q$ trang mà nó trỏ tới; $c$ là hằng số chuẩn hóa sao cho tổng hạng của tất cả các trang bằng $1$.
   B. $N_q$ là bậc vào của trang $q$; $c$ là số lượng từ khóa trên trang $q$.
   C. Trang $q$ giữ lại một nửa uy tín cho chính nó và gửi phần còn lại cho trang $p$.
   D. $c$ luôn bằng $0{,}15$ trong mô hình khởi đầu chưa có nguồn hạng.

**Câu 11.** Vấn đề **"đích hạng" (rank sink)** trong mô hình PageRank khởi đầu (Slide 19) xảy ra khi nào?
   A. Khi một nhóm trang **chỉ trỏ tới bản thân chúng** (không có liên kết đi ra ngoài nhóm), nhưng lại **được các trang khác trỏ đến**, khiến chúng hấp thụ hết toàn bộ hạng của hệ thống.
   B. Khi một trang có quá nhiều liên kết đi ra ngoài.
   C. Khi toàn bộ đồ thị là một chu trình đơn đi qua tất cả các đỉnh.
   D. Khi tất cả các trang đều có bậc vào bằng $0$.

**Câu 12.** Để khắc phục vấn đề "đích hạng" (rank sink) trong PageRank, người ta đưa thêm khái niệm **nguồn hạng (rank source)** $E(p)$ vào công thức cập nhật như thế nào?
   A. Đặt $R'(p) = \left[(1 - \alpha)\sum_{q : q \to p} \frac{R(q)}{N_q}\right] + E(p)$ với $E(p) = \frac{\alpha}{|S|}$ (ví dụ $\alpha = 0{,}15$), liên tục bổ sung một lượng cố định vào hạng của mỗi trang.
   B. Xóa hết mọi liên kết trỏ tới nhóm trang đích hạng.
   C. Đặt $E(p) = 0$ cho các trang không có liên kết đi ra và $E(p) = 1$ cho các trang còn lại.
   D. Chỉ cập nhật hạng một lần duy nhất rồi dừng.

**Câu 13.** Trong thuật toán PageRank (Slide 21), tham số $\alpha \in (0, 1)$ thường được lấy giá trị ví dụ bằng bao nhiêu, và điều kiện chuẩn hóa của véctơ $R$ sau mỗi vòng lặp là gì?
   A. $\alpha = 0{,}15$; chuẩn hóa theo tổng $\sum_{p \in S} R(p) = 1$ (bằng $c = 1 / \sum_{p \in S} R'(p)$).
   B. $\alpha = 0{,}85$; chuẩn hóa theo chuẩn $L_2$: $\sum_{p \in S} R(p)^2 = 1$.
   C. $\alpha = 0{,}50$; không cần chuẩn hóa sau mỗi vòng lặp.
   D. $\alpha = 0{,}01$; chuẩn hóa theo giá trị lớn nhất $\max R(p) = 1$.

**Câu 14.** Trong hai thuật toán phân tích liên kết **HITS** và **PageRank**, thuật toán nào chuẩn hóa điểm số theo **chuẩn $L_2$** ($\sum a_p^2 = 1,\; \sum h_p^2 = 1$) và thuật toán nào chuẩn hóa theo **chuẩn $L_1$ / tổng bằng $1$** ($\sum R(p) = 1$)?
   A. HITS chuẩn hóa theo tổng bình phương bằng $1$ ($L_2$); PageRank chuẩn hóa theo tổng các điểm số bằng $1$ ($L_1$).
   B. Ngược lại: PageRank dùng $L_2$; HITS dùng $L_1$.
   C. Cả hai đều chuẩn hóa theo $L_2$.
   D. Cả hai đều không dùng chuẩn hóa.

**Câu 15.** Khi kết hợp **tìm kiếm tiêu đề với PageRank** (Slide 22) cho câu truy vấn `"university"`, kết quả của Google nguyên thủy khác với máy tìm kiếm cũ như Altavista ở điểm nào?
   A. Altavista trả về một tập ngẫu nhiên các trang chứa từ `university` trong tiêu đề (thường ưu tiên URL ngắn); còn Google phân hạng các trang khớp bằng PageRank nên đưa được trang chủ của các trường đại học hàng đầu lên top.
   B. Google bỏ qua hoàn toàn nội dung tiêu đề trang.
   C. Altavista dùng PageRank nhưng không tìm trong tiêu đề.
   D. Cả hai đều trả về kết quả giống hệt nhau.

**Câu 16.** Trong ví dụ minh họa HITS ở Slide 10, nếu trang $4$ nhận liên kết từ các trang $1, 2, 3$ và trỏ liên kết tới các trang $5, 6, 7$, thì công thức cập nhật $a_4$ và $h_4$ là gì?
   A. $a_4 = h_1 + h_2 + h_3$ và $h_4 = a_5 + a_6 + a_7$
   B. $a_4 = a_1 + a_2 + a_3$ và $h_4 = h_5 + h_6 + h_7$
   C. $a_4 = h_5 + h_6 + h_7$ và $h_4 = a_1 + a_2 + a_3$
   D. $a_4 = \frac{h_1 + h_2 + h_3}{3}$ và $h_4 = \frac{a_5 + a_6 + a_7}{3}$

**Câu 17.** Một trang web tốt nhưng **không trỏ liên kết tới bất kỳ trang nào khác** (bậc ra $= 0$) nhưng được rất nhiều trang trung tâm chất lượng trỏ tới. Theo thuật toán HITS, điểm trung tâm $h_p$ và điểm uy tín $a_p$ của trang này sẽ như thế nào?
   A. $h_p = 0$ (không có liên kết đi ra), nhưng $a_p$ rất cao (được nhiều trang trung tâm có $h$ lớn trỏ tới).
   B. Cả $a_p$ và $h_p$ đều bằng $0$.
   C. $a_p = 0$, còn $h_p$ rất cao.
   D. Trang này sẽ trở thành "đích hạng" làm toàn bộ $a_q$ của các trang khác tụt về $0$.

**Câu 18.** Trong bước xây dựng đồ thị cơ sở $S$ của HITS (Slide 7), giả sử tập $R$ ban đầu chỉ có trang `A`, và trong đồ thị web chỉ có cạnh `B -> A`, `A -> C`, `D -> B`. Trang nào sau đây **không** thuộc tập cơ sở $S$?
   A. `B` (vì `B` trỏ trực tiếp tới `A` $\in R$)
   B. `C` (vì `A` $\in R$ trỏ trực tiếp tới `C`)
   C. `D` (vì `D` chỉ trỏ tới `B`, không trỏ trực tiếp tới trang nào trong $R$ và cũng không được $R$ trỏ tới)
   D. `A` (vì `A` thuộc $R$)

**Câu 19.** Trong PageRank, nếu tại bước khởi tạo trên tập $S$ gồm $1000$ trang web với $\alpha = 0{,}15$, giá trị khởi tạo $R(p)$ ban đầu và lượng nguồn hạng $E(p)$ của mỗi trang $p$ lần lượt bằng bao nhiêu?
   A. $R(p) = 0{,}001$ và $E(p) = 0{,}00015$
   B. $R(p) = 1{,}0$ và $E(p) = 0{,}15$
   C. $R(p) = 0{,}15$ và $E(p) = 0{,}001$
   D. $R(p) = 0{,}001$ và $E(p) = 0{,}85$

**Câu 20.** Vì sao có thể xem thuật toán **PageRank** như một tiến trình "chảy" (flow) trên đồ thị web?
   A. Vì ở mỗi bước, giá trị hạng của mỗi trang được chia đều theo các liên kết đi ra và "chảy" sang các trang mà nó trỏ tới, tổng lượng hạng toàn hệ thống luôn bảo toàn bằng $1$ sau chuẩn hóa.
   B. Vì số lượng đỉnh trong đồ thị tăng dần theo thời gian như dòng nước.
   C. Vì chỉ các trang không có liên kết vào mới nhận được hạng.
   D. Vì các liên kết bị xóa sau mỗi lần chảy qua.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Xây dựng tập cơ sở $S$ & Chạy tay thuật toán HITS

**Dữ liệu cho Câu 21 – Câu 25:**
Xét một tập cơ sở $S$ gồm $6$ trang web $\{1, 2, 3, 4, 5, 6\}$ có các liên kết có hướng như sau:
- Trang `1` trỏ tới: `5, 6`
- Trang `2` trỏ tới: `5, 6`
- Trang `3` trỏ tới: `5, 6`
- Trang `4` trỏ tới: `5`
- Trang `5` và `6` không có liên kết đi ra.

Khởi tạo tất cả $a_p = h_p = 1$ với mọi $p \in S$.

**Câu 21.** Sau bước cập nhật điểm **uy tín** $a_p = \sum_{q : q \to p} h_q$ đầu tiên (trước khi chuẩn hóa), cặp giá trị $(a_5, a_6)$ và các giá trị $a_1, a_2, a_3, a_4$ bằng bao nhiêu?
   A. $(a_5, a_6) = (4,\, 3)$ và $a_1 = a_2 = a_3 = a_4 = 0$
   B. $(a_5, a_6) = (3,\, 4)$ và $a_1 = a_2 = a_3 = a_4 = 1$
   C. $(a_5, a_6) = (2,\, 2)$ và $a_1 = a_2 = a_3 = a_4 = 0$
   D. $(a_5, a_6) = (1,\, 1)$ và $a_1 = a_2 = a_3 = a_4 = 2$

**Câu 22.** Sau khi chuẩn hóa véctơ $\vec{a}$ bằng chuẩn Euclid $c = \sqrt{\sum_{p \in S} a_p^2}$ ở vòng lặp thứ nhất, hai điểm số uy tín chuẩn hóa $(a_5, a_6)$ bằng bao nhiêu?
   A. $a_5 = 0{,}8$ và $a_6 = 0{,}6$
   B. $a_5 = \frac{4}{7} \approx 0{,}571$ và $a_6 = \frac{3}{7} \approx 0{,}429$
   C. $a_5 = 0{,}6$ và $a_6 = 0{,}8$
   D. $a_5 = 1{,}0$ và $a_6 = 0{,}75$

**Câu 23.** Theo thứ tự trong mã giả HITS (Slide 11), tính điểm trung tâm $h_p = \sum_{q : p \to q} a_q$ ở vòng lặp thứ nhất (dùng các giá trị $a_q$ chưa chuẩn hóa $(a_5, a_6) = (4, 3)$). Khi đó giá trị $(h_1, h_2, h_3, h_4, h_5, h_6)$ trước khi chuẩn hóa bằng bao nhiêu?
   A. $(7,\, 7,\, 7,\, 4,\, 0,\, 0)$
   B. $(2,\, 2,\, 2,\, 1,\, 0,\, 0)$
   C. $(4,\, 4,\, 4,\, 3,\, 0,\, 0)$
   D. $(0,\, 0,\, 0,\, 0,\, 4,\, 3)$

**Câu 24.** Trong tập $6$ trang web trên, nếu một trang web thứ $7$ nằm ngoài $S$ trỏ tới trang `3`, còn tập kết quả tìm kiếm văn bản ban đầu là $R = \{5\}$, hỏi khi dựng tập cơ sở $S$ từ $R = \{5\}$ theo quy tắc Slide 7, tập $S$ sẽ gồm những trang nào?
   A. $S = \{1, 2, 3, 4, 5\}$ (chỉ gồm $5$ và các trang trỏ trực tiếp vào $5$; trang `6` và `7` không nằm trong $S$).
   B. $S = \{1, 2, 3, 4, 5, 6, 7\}$.
   C. $S = \{5\}$ (vì `5` không trỏ tới trang nào).
   D. $S = \{5, 6\}$.

**Câu 25.** Tiếp tục bài toán Câu 21–23, sau khi chạy đến hội tụ, trang nào đạt điểm **uy tín cao nhất** và nhóm trang nào đạt điểm **trung tâm cao nhất**?
   A. Uy tín cao nhất là trang **`5`**; trung tâm cao nhất là nhóm trang **`1, 2, 3`** (có điểm bằng nhau).
   B. Uy tín cao nhất là trang **`6`**; trung tâm cao nhất là trang **`4`**.
   C. Tất cả 6 trang có điểm uy tín và điểm trung tâm bằng nhau.
   D. Trang `4` vừa uy tín cao nhất vừa trung tâm cao nhất.

---

### Dạng 2: Chạy tay PageRank (Mô hình khởi đầu, Trạng thái ổn định & Nguồn hạng)

**Dữ liệu cho Câu 26 – Câu 30 (Mô hình PageRank khởi đầu — Slide 17–18):**
Xét một mạng web nhỏ gồm $3$ trang `A, B, C` với các liên kết có hướng:
- `A -> B` ($N_A = 1$)
- `B -> A, C` ($N_B = 2$)
- `C -> A, B` ($N_C = 2$)

Sử dụng thuật toán PageRank khởi đầu (chưa có nguồn hạng $\alpha$), khởi tạo $R(A) = R(B) = R(C) = \frac{1}{3}$.

**Câu 26.** Sau **vòng lặp thứ nhất**, các giá trị chưa chuẩn hóa $R'(A), R'(B), R'(C)$ thu được lần lượt bằng bao nhiêu?
   A. $R'(A) = \frac{1}{3}$; $R'(B) = \frac{1}{2}$; $R'(C) = \frac{1}{6}$
   B. $R'(A) = \frac{1}{2}$; $R'(B) = \frac{1}{3}$; $R'(C) = \frac{1}{6}$
   C. $R'(A) = \frac{1}{3}$; $R'(B) = \frac{1}{3}$; $R'(C) = \frac{1}{3}$
   D. $R'(A) = \frac{2}{3}$; $R'(B) = \frac{2}{3}$; $R'(C) = \frac{1}{3}$

**Câu 27.** Giá trị hằng số chuẩn hóa $c = \dfrac{1}{R'(A) + R'(B) + R'(C)}$ và bộ hạng $(R(A), R(B), R(C))$ sau vòng lặp thứ nhất là gì?
   A. $c = 1$; $(R(A), R(B), R(C)) = \left(\frac{1}{3},\, \frac{1}{2},\, \frac{1}{6}\right) \approx (0{,}3333;\, 0{,}5000;\, 0{,}1667)$
   B. $c = 2$; $(R(A), R(B), R(C)) = \left(\frac{2}{3},\, 1,\, \frac{1}{3}\right)$
   C. $c = 0{,}5$; $(R(A), R(B), R(C)) = \left(\frac{1}{6},\, \frac{1}{4},\, \frac{1}{12}\right)$
   D. $c = 3$; $(R(A), R(B), R(C)) = (1,\, 1{,}5,\, 0{,}5)$

**Câu 28.** Tiếp tục chạy sang **vòng lặp thứ hai** từ bộ hạng $\left(\frac{1}{3},\, \frac{1}{2},\, \frac{1}{6}\right)$, giá trị $R(A), R(B), R(C)$ sau vòng 2 bằng bao nhiêu?
   A. $R(A) = \frac{1}{3}$; $R(B) = \frac{5}{12} \approx 0{,}4167$; $R(C) = \frac{1}{4} = 0{,}25$
   B. $R(A) = \frac{1}{2}$; $R(B) = \frac{1}{3}$; $R(C) = \frac{1}{6}$
   C. $R(A) = \frac{5}{12}$; $R(B) = \frac{1}{3}$; $R(C) = \frac{1}{4}$
   D. $R(A) = \frac{1}{3}$; $R(B) = \frac{1}{2}$; $R(C) = \frac{1}{6}$ (đã ổn định ngay ở vòng 1)

**Câu 29.** Khi thuật toán PageRank khởi đầu trên đồ thị 3 trang `A, B, C` trên tiến tới **trạng thái ổn định** (tức $R'(p) = R(p)\; \forall p$), bộ giá trị $(R(A), R(B), R(C))$ tại trạng thái ổn định là gì?
   A. $\left(\frac{1}{3},\, \frac{4}{9},\, \frac{2}{9}\right) \approx (0{,}3333;\, 0{,}4444;\, 0{,}2222)$
   B. $\left(\frac{1}{3},\, \frac{1}{3},\, \frac{1}{3}\right)$
   C. $\left(\frac{1}{2},\, \frac{1}{4},\, \frac{1}{4}\right)$
   D. $\left(\frac{4}{9},\, \frac{1}{3},\, \frac{2}{9}\right)$

**Câu 30.** Kiểm tra nhanh tại trạng thái ổn định ở Câu 29: hạng của trang `B` lớn hơn trang `A`, và hạng của `A` lớn hơn `C` ($R(B) > R(A) > R(C)$). Vì sao `B` lại có PageRank cao hơn `A` dù cả hai đều có bậc vào bằng $2$?
   A. Vì `A` trỏ toàn bộ hạng của mình sang `B` ($1 \times R(A)$), trong khi `B` chỉ chia một nửa hạng sang `A` ($0{,}5 \times R(B)$); và `C` chia đều cho cả hai.
   B. Vì `B` có bậc ra bằng $0$.
   C. Vì `B` được khởi tạo giá trị ban đầu lớn hơn `A`.
   D. Vì thuật toán ưu tiên chữ cái `B` hơn `A`.

---

**Dữ liệu cho Câu 31 – Câu 35 (Đích hạng & PageRank có nguồn hạng $\alpha$ — Slide 19–21):**
Xét đồ thị gồm $4$ trang `P1, P2, P3, P4` với các liên kết:
- `P1 -> P2, P3` ($N_{P_1} = 2$)
- `P2 -> P3` ($N_{P_2} = 1$)
- `P3 -> P4` ($N_{P_3} = 1$)
- `P4 -> P3` ($N_{P_4} = 1$)

**Câu 31.** Nhóm trang nào trong đồ thị trên đóng vai trò là **"đích hạng" (rank sink)** nếu chạy PageRank khởi đầu không có nguồn hạng $E(p)$?
   A. Nhóm `{P3, P4}` (vì `P3` và `P4` chỉ trỏ qua lại lẫn nhau, không có liên kết đi ra ngoài, trong khi nhận liên kết từ `P1, P2`).
   B. Nhóm `{P1, P2}`.
   C. Chỉ mình trang `P1`.
   D. Đồ thị không có đích hạng nào.

**Câu 32.** Nếu áp dụng thuật toán PageRank đầy đủ (Slide 21) với $\alpha = 0{,}20$, khởi tạo $R(p) = \frac{1}{4} = 0{,}25$ cho cả $4$ trang, giá trị nguồn hạng $E(p) = \dfrac{\alpha}{|S|}$ của mỗi trang bằng bao nhiêu?
   A. $0{,}05$
   B. $0{,}20$
   C. $0{,}25$
   D. $0{,}80$

**Câu 33.** Với $\alpha = 0{,}20$ và $R(p) = 0{,}25$ ban đầu, sau **vòng lặp thứ nhất** của công thức:
$$R'(p) = \left[(1 - \alpha)\sum_{q : q \to p}\frac{R(q)}{N_q}\right] + E(p)$$
giá trị $R'(P_1)$ và $R'(P_2)$ lần lượt bằng bao nhiêu?
   A. $R'(P_1) = 0{,}05$ và $R'(P_2) = 0{,}15$
   B. $R'(P_1) = 0$ và $R'(P_2) = 0{,}10$
   C. $R'(P_1) = 0{,}05$ và $R'(P_2) = 0{,}25$
   D. $R'(P_1) = 0{,}20$ và $R'(P_2) = 0{,}15$

**Câu 34.** Tiếp tục Câu 33, giá trị $R'(P_3)$ và $R'(P_4)$ sau vòng lặp thứ nhất lần lượt bằng bao nhiêu, và hằng số chuẩn hóa $c = 1/\sum_{p \in S} R'(p)$ lúc này bằng bao nhiêu?
   A. $R'(P_3) = 0{,}55$; $R'(P_4) = 0{,}25$; và $c = 1{,}0$
   B. $R'(P_3) = 0{,}50$; $R'(P_4) = 0{,}20$; và $c = 1{,}11$
   C. $R'(P_3) = 0{,}65$; $R'(P_4) = 0{,}25$; và $c = 0{,}91$
   D. $R'(P_3) = 0{,}55$; $R'(P_4) = 0{,}20$; và $c = 1{,}05$

**Câu 35.** Nhờ có nguồn hạng $E(p) = 0{,}05$ ở Câu 33–34, điều gì được đảm bảo cho trang `P1` (dù không có liên kết nào trỏ tới `P1`) khi thuật toán chạy qua nhiều vòng lặp?
   A. Hạng của `P1` không bao giờ tụt về $0$ (luôn được giữ tối thiểu ở mức $0{,}05$), giúp `P1` tiếp tục phân phối hạng vào hệ thống và khắc phục tình trạng đích hạng hấp thụ $100\%$ điểm số.
   B. Hạng của `P1` sẽ tăng dần lên bằng $1{,}0$.
   C. Trang `P1` sẽ tự động sinh thêm các cạnh trỏ vào chính nó.
   D. Hạng của `{P3, P4}` bị ép bằng $0$.

---

### Dạng 3: Phân tích tổng hợp & Tình huống ứng dụng

**Câu 36.** Một trang web $A$ chỉ có $1$ liên kết trỏ tới, nhưng liên kết đó đến từ một trang trung tâm $H$ cực kỳ uy tín (điểm $h_H = 0{,}9$). Trong khi đó, trang web $B$ có $5$ liên kết trỏ tới nhưng đều từ các trang ít giá trị (mỗi trang có $h_i = 0{,}05$). Theo nguyên lý của **HITS** và **PageRank**, trang nào được đánh giá cao hơn (xét cùng bối cảnh tập trung tâm)?
   A. Trang $A$ được đánh giá cao hơn (ở HITS: $a_A = 0{,}9 > a_B = 5 \times 0{,}05 = 0{,}25$), chứng tỏ chất lượng liên kết trỏ đến quan trọng hơn số lượng liên kết đơn thuần.
   B. Trang $B$ luôn thắng vì có bậc vào $5 > 1$.
   C. Hai trang luôn có điểm bằng nhau.
   D. Không thể tính điểm nếu trang có bậc vào bằng $1$.

**Câu 37.** Giả sử một chủ trang web tạo ra một trang rác chứa đầy từ khóa tìm kiếm và đặt $100$ liên kết giả trỏ tới trang khác để tăng thứ hạng. Cơ chế nào giúp PageRank hạn chế việc một trang đơn lẻ tự ý "thổi phồng" uy tín cho nhiều trang khác?
   A. Phép chia $\frac{R(q)}{N_q}$: tổng hạng trang $q$ truyền đi được chia đều cho $N_q$ liên kết ra, nên trỏ càng nhiều thì mỗi liên kết truyền càng ít uy tín; đồng thời nếu $q$ không được các trang uy tín trỏ tới thì $R(q)$ rất nhỏ.
   B. PageRank tự động xóa mọi trang có nhiều hơn 2 liên kết đi ra.
   C. PageRank chỉ tính điểm cho các trang có URL dài nhất.
   D. PageRank cộng $N_q$ vào điểm số thay vì chia cho $N_q$.

**Câu 38.** Phát biểu nào sau đây **sai** khi so sánh các khái niệm trong bài giảng Phân tích liên kết?
   A. Trong thuật toán HITS, đồ thị cơ sở $S$ phụ thuộc vào câu truy vấn $Q$ đang xét.
   B. Trong thuật toán PageRank, hạng của các trang web có thể được tính trước ngoại tuyến trên toàn đồ thị web, độc lập với câu truy vấn cụ thể.
   C. Trong thuật toán HITS, việc tính toán không cần dùng tới cấu trúc liên kết giữa các trang trong tập $S$.
   D. Phân tích liên kết là một trong những nhân tố quan trọng tạo nên thành công khởi đầu của Google.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | A | **11** | A | **21** | A | **31** | A |
| **2** | B | **12** | A | **22** | A | **32** | A |
| **3** | A | **13** | A | **23** | A | **33** | A |
| **4** | B | **14** | A | **24** | A | **34** | A |
| **5** | B | **15** | A | **25** | A | **35** | A |
| **6** | A | **16** | A | **26** | A | **36** | A |
| **7** | A | **17** | A | **27** | A | **37** | A |
| **8** | A | **18** | C | **28** | A | **38** | C |
| **9** | A | **19** | A | **29** | A | | |
| **10** | A | **20** | A | **30** | A | | |

### Giải thích từng câu

- **Câu 1 (A):** Trang uy tín (authority) cung cấp thông tin tin cậy, hữu ích; trang trung tâm (hub) cung cấp nhiều liên kết hữu ích tới các trang uy tín (Slide 2–3).
- **Câu 2 (B):** Bậc vào coi mọi liên kết có vai trò ngang nhau, không xét uy tín của trang nguồn (Slide 2).
- **Câu 3 (A):** HITS dựa trên quan hệ hỗ tương: trung tâm tốt trỏ tới nhiều uy tín tốt; uy tín tốt được nhiều trung tâm tốt trỏ tới (Slide 4).
- **Câu 4 (B):** Các trang trung tâm và uy tín lập thành một đồ thị hai bên (bipartite graph) (Slide 5).
- **Câu 5 (B):** Khởi tạo $S = R$, rồi thêm các trang được $R$ trỏ tới và các trang trỏ tới $R$ (Slide 7).
- **Câu 6 (A):** $a_p = \sum_{q: q \to p} h_q$ và $h_p = \sum_{q: p \to q} a_q$ (Slide 9).
- **Câu 7 (A):** Chuẩn hóa theo chuẩn $L_2$ ($\sum a_p^2 = 1$, $\sum h_p^2 = 1$) để giữ giá trị hữu hạn và hội tụ (Slide 8, 11).
- **Câu 8 (A):** Lấy $R$ là các trang trỏ tới $P$, xây tập cơ sở $S$ từ $R$, chạy HITS trên $S$ và lấy các trang có điểm uy tín cao nhất (Slide 12).
- **Câu 9 (A):** PageRank không tách hub/authority mà chỉ chấm một điểm uy tín cho mỗi trang trên toàn bộ đồ thị web (Slide 14).
- **Câu 10 (A):** Trang $q$ chia đều uy tín cho $N_q$ liên kết đi ra; $c$ là hằng số chuẩn hóa để tổng hạng tất cả các trang bằng $1$ (Slide 15).
- **Câu 11 (A):** Nhóm trang chỉ trỏ tới chính mình nhưng được trang ngoài trỏ vào gọi là đích hạng (rank sink), hấp thụ hết hạng hệ thống (Slide 19).
- **Câu 12 (A):** Đưa thêm nguồn hạng $E(p) = \alpha/|S|$ và giảm phần truyền theo liên kết bằng $(1 - \alpha)$ (Slide 20–21).
- **Câu 13 (A):** Slide 21 lấy ví dụ $\alpha = 0{,}15$ và chuẩn hóa bằng $c = 1/\sum_{p \in S} R'(p)$ để tổng các hạng bằng $1$.
- **Câu 14 (A):** HITS chuẩn hóa tổng bình phương bằng $1$ ($L_2$); PageRank chuẩn hóa tổng các điểm bằng $1$ ($L_1$) (Slide 8, 17, 21).
- **Câu 15 (A):** Kết hợp tìm kiếm tiêu đề với PageRank giúp Google xếp các trang chủ đại học hàng đầu lên top thay vì kết quả ngẫu nhiên chuộng URL ngắn như Altavista (Slide 22).
- **Câu 16 (A):** $a_4$ cộng $h$ của các trang trỏ tới 4 (`1, 2, 3`); $h_4$ cộng $a$ của các trang mà 4 trỏ tới (`5, 6, 7`) (Slide 10).
- **Câu 17 (A):** Không có liên kết ra nên $h_p = 0$, nhưng nhận nhiều liên kết từ trung tâm mạnh nên $a_p$ cao.
- **Câu 18 (C):** `D -> B` chỉ liên kết tới `B` (không thuộc $R = \{A\}$), nên `D` không được thêm vào $S = \{A, B, C\}$ ở bước mở rộng 1 bước quanh $R$ (Slide 7).
- **Câu 19 (A):** $R(p) = 1/1000 = 0{,}001$; $E(p) = 0{,}15/1000 = 0{,}00015$ (Slide 21).
- **Câu 20 (A):** Mỗi bước hạng từ các trang "chảy" đều qua các liên kết đi ra sang trang đích, tổng hạng toàn hệ thống bảo toàn bằng $1$ (Slide 16).
- **Câu 21 (A):** Với $h_1 = h_2 = h_3 = h_4 = 1$: $a_5 = h_1 + h_2 + h_3 + h_4 = 4$; $a_6 = h_1 + h_2 + h_3 = 3$; các trang `1, 2, 3, 4` không có liên kết đi vào nên $a_1 = a_2 = a_3 = a_4 = 0$.
- **Câu 22 (A):** Hằng số chuẩn hóa $c = \sqrt{4^2 + 3^2} = 5$. Suy ra $a_5 = 4/5 = 0{,}8$ và $a_6 = 3/5 = 0{,}6$.
- **Câu 23 (A):** Dùng $(a_5, a_6) = (4, 3)$: $h_1 = h_2 = h_3 = a_5 + a_6 = 7$; $h_4 = a_5 = 4$; $h_5 = h_6 = 0$.
- **Câu 24 (A):** $R = \{5\}$: các trang trỏ tới $5$ là `1, 2, 3, 4`, và `5` không trỏ tới trang nào, nên $S = \{1, 2, 3, 4, 5\}$. Trang `6` (không nối với `5`) và `7` (chỉ trỏ tới `3`, ngoài $R$) không được đưa vào $S$.
- **Câu 25 (A):** Trang `5` được tất cả $4$ hub trỏ vào nên uy tín cao nhất; các trang `1, 2, 3` cùng trỏ tới cả `5` và `6` nên có điểm trung tâm bằng nhau và cao nhất.
- **Câu 26 (A):** Từ $R(A)=R(B)=R(C)=1/3$:
  - $R'(A) = \frac{R(B)}{2} + \frac{R(C)}{2} = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}$
  - $R'(B) = \frac{R(A)}{1} + \frac{R(C)}{2} = \frac{1}{3} + \frac{1}{6} = \frac{1}{2}$
  - $R'(C) = \frac{R(B)}{2} = \frac{1}{6}$.
- **Câu 27 (A):** Tổng $R'(A) + R'(B) + R'(C) = \frac{1}{3} + \frac{1}{2} + \frac{1}{6} = 1$, nên $c = 1$ và $R = \left(\frac{1}{3},\, \frac{1}{2},\, \frac{1}{6}\right)$.
- **Câu 28 (A):** Cập nhật vòng 2 từ $\left(\frac{1}{3},\, \frac{1}{2},\, \frac{1}{6}\right)$:
  - $R'(A) = \frac{1/2}{2} + \frac{1/6}{2} = \frac{1}{4} + \frac{1}{12} = \frac{1}{3}$
  - $R'(B) = \frac{1/3}{1} + \frac{1/6}{2} = \frac{1}{3} + \frac{1}{12} = \frac{5}{12}$
  - $R'(C) = \frac{1/2}{2} = \frac{1}{4}$.
  Tổng vẫn bằng $1$ ($c = 1$).
- **Câu 29 (A):** Giải hệ phương trình trạng thái ổn định: $R(C) = 0{,}5 R(B) \Rightarrow R(B) = 2R(C)$; $R(A) = 0{,}5 R(B) + 0{,}5 R(C) = 1{,}5 R(C)$. Với $R(A) + R(B) + R(C) = 1 \Rightarrow 4{,}5 R(C) = 1 \Rightarrow R(C) = \frac{2}{9},\; R(B) = \frac{4}{9},\; R(A) = \frac{3}{9} = \frac{1}{3}$.
- **Câu 30 (A):** Vì $N_A = 1$, `A` chuyển $100\%$ hạng sang `B`, trong khi $N_B = 2$ nên `B` chỉ chuyển $50\%$ sang `A`.
- **Câu 31 (A):** `P3` và `P4` chỉ trỏ qua lại lẫn nhau không có đường thoát ra, đồng thời nhận hạng chảy vào từ `P1` và `P2` $\Rightarrow$ `{P3, P4}` là đích hạng (Slide 19).
- **Câu 32 (A):** $E(p) = \frac{\alpha}{|S|} = \frac{0{,}20}{4} = 0{,}05$.
- **Câu 33 (A):** Với $1 - \alpha = 0{,}80$:
  - $R'(P_1) = 0{,}80(0) + 0{,}05 = 0{,}05$.
  - $R'(P_2) = 0{,}80\left(\frac{0{,}25}{2}\right) + 0{,}05 = 0{,}10 + 0{,}05 = 0{,}15$.
- **Câu 34 (A):**
  - $R'(P_3) = 0{,}80\left(\frac{0{,}25}{2} + \frac{0{,}25}{1} + \frac{0{,}25}{1}\right) + 0{,}05 = 0{,}80(0{,}625) + 0{,}05 = 0{,}55$.
  - $R'(P_4) = 0{,}80\left(\frac{0{,}25}{1}\right) + 0{,}05 = 0{,}20 + 0{,}05 = 0{,}25$.
  Tổng $0{,}05 + 0{,}15 + 0{,}55 + 0{,}25 = 1{,}00 \Rightarrow c = 1{,}0$.
- **Câu 35 (A):** Nguồn hạng $E(p) = 0{,}05$ liên tục bơm lại hạng cho mọi trang (kể cả `P1` có bậc vào $= 0$), ngăn đích hạng `{P3, P4}` hút sạch hạng của hệ thống.
- **Câu 36 (A):** $a_A = 0{,}9 > a_B = 5 \times 0{,}05 = 0{,}25$ cho thấy một liên kết từ trang chất lượng cao có giá trị hơn nhiều liên kết từ các trang kém chất lượng.
- **Câu 37 (A):** Cơ chế chia đều $R(q)/N_q$ làm giảm uy tín mỗi liên kết khi trỏ quá nhiều trang; đồng thời trang rác ít được trang uy tín trỏ vào nên có $R(q)$ rất nhỏ.
- **Câu 38 (C):** Sai vì thuật toán HITS dựa hoàn toàn vào việc phân tích cấu trúc đồ thị liên kết trong tập cơ sở $S$ để tính điểm trung tâm và uy tín.
