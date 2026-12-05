# Câu hỏi trắc nghiệm ôn tập: Tóm tắt văn bản

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/11-Tom tat van ban.pdf`
- **Tổng số câu:** 30 câu (18 câu lý thuyết & phương pháp; 12 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Các phương pháp tóm tắt

**Câu 1.** Mục đích chính của bài toán **tóm tắt văn bản (text summarization)** là gì?
   A. Dịch văn bản sang ngôn ngữ khác dài hơn bản gốc.
   B. Tạo ra một bản tóm tắt ngắn gọn của tài liệu giúp người dùng nhanh chóng nắm bắt được ý chính.
   C. Xóa bỏ toàn bộ danh từ riêng trong văn bản.
   D. Phân loại tài liệu vào hai lớp dương và âm.

**Câu 2.** Sự khác biệt cơ bản giữa **tóm tắt trích rút (extractive summarization)** và **tóm tắt trừu tượng (abstract summarization)** là gì?
   A. Tóm tắt trích rút trích nguyên văn một số câu trong tài liệu gốc; tóm tắt trừu tượng tạo ra những câu mới (không có nguyên văn trong tài liệu gốc) sao cho mạch lạc, trôi chảy.
   B. Tóm tắt trích rút luôn ngắn hơn tóm tắt trừu tượng đúng 2 lần.
   C. Tóm tắt trừu tượng dễ thực hiện hơn tóm tắt trích rút.
   D. Tóm tắt trích rút không sử dụng bất kỳ câu nào từ tài liệu gốc.

**Câu 3.** Khi chọn các câu trong **tóm tắt trích rút**, hai tiêu chí tối ưu cần cân bằng đồng thời là gì?
   A. Cực đại hóa số lượng từ dừng và cực tiểu hóa số dấu câu.
   B. Cực đại hóa sự **bao phủ chủ đề** và cực tiểu hóa sự **dư thừa thông tin**.
   C. Chỉ chọn các câu ngắn nhất và nằm ở cuối tài liệu.
   D. Chọn ngẫu nhiên các câu có chứa chữ số.

**Câu 4.** Trong **phương pháp từ chủ đề (topic word)**, trước khi tính xác suất từ chủ đề, những loại từ nào được loại bỏ?
   A. Chỉ loại bỏ các danh từ riêng.
   B. Loại bỏ các từ xuất hiện **quá nhiều** (thường là các từ dừng) hoặc **quá ít** (thường là các từ sai chính tả hoặc tối nghĩa).
   C. Loại bỏ toàn bộ các động từ và tính từ.
   D. Không loại bỏ bất kỳ từ nào.

**Câu 5.** Trong phương pháp từ chủ đề, sau khi chọn được câu $S^*$ có giá trị $\mu(S_r)$ cao nhất để đưa vào bản tóm tắt, bước tiếp theo xử lý xác suất của các từ có trong câu $S^*$ như thế nào và nhằm mục đích gì?
   A. Tăng gấp đôi xác suất của các từ trong $S^*$ để lặp lại ý chính.
   B. **Giảm xác suất** của mỗi từ trong $S^*$ (bằng cách lấy bình phương xác suất hoặc nhân với hệ số nhỏ hơn $1$) để **giảm dư thừa thông tin** ở các lần chọn câu tiếp theo.
   C. Đặt xác suất của tất cả các từ còn lại trong tài liệu bằng $0$.
   D. Xóa câu $S^*$ khỏi bản tóm tắt.

**Câu 6.** Trong **phương pháp trọng tâm (centroid)** để tóm tắt **một tài liệu** (Slide 6), vai trò của thuật toán phân cụm (như $k$-means) trên các câu của tài liệu là gì?
   A. Chia các câu thành $k$ cụm, mỗi cụm biểu diễn một **chủ đề con** của tài liệu; sau đó chọn câu có điểm từ chủ đề cao nhất trong mỗi cụm để đại diện.
   B. Xếp loại các câu theo độ dài từ ngắn đến dài.
   C. Loại bỏ hết $k - 1$ cụm và chỉ giữ lại 1 cụm duy nhất.
   D. Thay thế từ vựng bằng chỉ mục hai từ.

**Câu 7.** Ở bước cuối cùng của phương pháp trọng tâm tóm tắt một tài liệu (Slide 6), vì sao các câu đại diện chọn từ $k$ cụm được sắp xếp lại theo **thứ tự xuất hiện trong tài liệu gốc**?
   A. Để tăng tính **mạch lạc** (coherence) cho bản tóm tắt.
   B. Để giảm giá trị ROUGE.
   C. Để dễ tính lại tần số từ.
   D. Để chuyển từ tóm tắt trích rút sang tóm tắt trừu tượng.

**Câu 8.** Trong **phương pháp học máy** cho bài toán tóm tắt trích rút (Slide 7), mỗi câu trong tập huấn luyện được biểu diễn và gắn nhãn như thế nào?
   A. Rút trích đặc trưng của câu và gắn nhãn nhị phân: `1` nếu câu thuộc bản tóm tắt mẫu, `0` nếu ngược lại.
   B. Không cần gắn nhãn vì đây là bài toán phân cụm không giám sát.
   C. Gắn nhãn bằng xác suất liên tục trong $[0; 1]$ bởi chỉ mục vị trí.
   D. Chỉ dùng duy nhất đặc trưng độ dài tài liệu.

**Câu 9.** Đặc trưng nào sau đây **không** nằm trong danh sách các đặc trưng biểu diễn câu của phương pháp học máy (Slide 8)?
   A. Có chứa từ xuất hiện trong phần tiêu đề/đề mục hoặc chứa cụm từ chỉ báo (như `"This report..."`).
   B. Đặc trưng chiều dài câu (bằng `1` nếu câu dài hơn ngưỡng nhất định, vì bản tóm tắt thường tránh câu quá ngắn).
   C. Vị trí câu trong đoạn văn (đầu, giữa hay cuối đoạn) và đặc trưng chủ đề (điểm từ chủ đề vượt ngưỡng).
   D. Số lượng liên kết ngoài (out-links) dẫn sang trang web khác.

**Câu 10.** Trong **phương pháp trọng tâm tóm tắt nhiều tài liệu** (Slide 9), trọng tâm của mỗi cụm tài liệu (ở Bước 2) được tính bằng cách nào?
   A. Lấy tổng trọng số **$\text{tf-idf}$** của mỗi từ trong tất cả các tài liệu thuộc cụm đó.
   B. Chỉ đếm số câu trong tài liệu đầu tiên của cụm.
   C. Tính độ rộng lề $2/\|\vec{w}\|$.
   D. Chọn ngẫu nhiên một câu làm trọng tâm.

**Câu 11.** Khi chấm điểm câu trong phương pháp trọng tâm tóm tắt nhiều tài liệu, ba thành phần điểm thành phần $s_c$, $s_p$ và $s_f$ tương ứng với đại lượng nào?
   A. $s_c$: điểm số trọng tâm; $s_p$: điểm số vị trí câu trong tài liệu; $s_f$: điểm số tương tự với câu đầu tiên (dùng tích vô hướng với trọng số $\text{tf}$).
   B. $s_c$: điểm số chính xác; $s_p$: điểm số thu hồi; $s_f$: độ đo $F_1$.
   C. $s_c$: khoảng cách Ơclít; $s_p$: khoảng cách Hamming; $s_f$: độ tương tự côsin.
   D. $s_c$: độ chồng lấn; $s_p$: xác suất tiên nghiệm; $s_f$: tần số tài liệu nghịch đảo.

**Câu 12.** Công thức điểm số vị trí $s_p = \max(s_c) \cdot \dfrac{m - i + 1}{m}$ (với $m$ là số câu trong tài liệu, $i \in \{1, \dots, m\}$ là vị trí của câu) thể hiện quy luật gì?
   A. Câu cuối cùng ($i = m$) luôn có điểm $s_p$ cao nhất.
   B. **Câu đầu tiên** ($i = 1$) được xem là mang nhiều thông tin nhất về chủ đề nên đạt $s_p$ lớn nhất ($= \max(s_c)$); các câu tiếp theo có $s_p$ **giảm dần**.
   C. Tất cả các câu trong tài liệu đều có $s_p$ bằng nhau.
   D. Câu ở giữa tài liệu ($i = m/2$) đạt $s_p$ lớn nhất.

**Câu 13.** Trong Bước 4 của phương pháp trọng tâm tóm tắt nhiều tài liệu (Slide 10), công thức **độ chồng lấn CSIS** giữa hai câu có tập từ $W_1$ và $W_2$ được dùng để làm gì?
$$CSIS(W_1, W_2) = w_R \frac{2|W_1 \cap W_2|}{|W_1| + |W_2|}$$
   A. Cộng thưởng thêm điểm cho những câu có nhiều từ giống hệt nhau.
   B. Đo độ trùng lặp thông tin để **trừ điểm** của mỗi câu cho độ chồng lấn với các câu có điểm số cao hơn, nhằm **loại bỏ các câu dư thừa** trong cụm.
   C. Tính chiều dài trung bình của bản tóm tắt tham chiếu.
   D. Xác định số cụm $k$ tối ưu cho thuật toán $k$-means.

**Câu 14.** Trong công thức $CSIS(W_1, W_2)$ ở Câu 13, đại lượng $w_R$ là gì?
   A. Giá trị lớn nhất của điểm số $s_{\text{all}}$ trong tất cả các câu đang xét.
   B. Tổng số từ dừng trong tài liệu.
   C. Tỉ lệ số câu được chọn so với tổng số câu.
   D. Trọng số $\text{idf}$ nhỏ nhất.

**Câu 15.** Trong đánh giá tóm tắt văn bản tự động bằng độ đo **ROUGE** (so sánh bản tóm tắt hệ thống `sys` với bản tóm tắt tham chiếu do người viết `ref`), công thức $ROUGE_p$ và $ROUGE_r$ dựa trên phép đếm nào?
   A. Đếm số từ (hoặc cụm hai từ) trùng khớp có giới hạn tối đa $\min\{\text{count}(w, \text{ref}),\, \text{count}(w, \text{sys})\}$ nhằm tránh việc hệ thống lặp lại cùng một từ nhiều lần để gian lận điểm.
   B. Đếm số ký tự trắng trong hai bản tóm tắt.
   C. Đếm số câu có độ dài bằng nhau giữa `sys` và `ref`.
   D. Lấy tích vô hướng của véctơ nhị phân hai văn bản không giới hạn số lần lặp.

**Câu 16.** Điểm khác nhau giữa tử số và mẫu số của $ROUGE_p$ (dựa trên precision) và $ROUGE_r$ (dựa trên recall) là gì?
   A. Tử số giống nhau đều là $\sum \min\{\text{count}(w, \text{ref}),\, \text{count}(w, \text{sys})\}$; mẫu số của $ROUGE_p$ chia theo tổng số lần xuất hiện trong **`sys`**, còn mẫu số của $ROUGE_r$ chia theo tổng số lần xuất hiện trong **`ref`**.
   B. $ROUGE_p$ luôn lớn hơn $1$, còn $ROUGE_r$ luôn nhỏ hơn $0$.
   C. Tử số của $ROUGE_p$ lấy $\max$, còn tử số của $ROUGE_r$ lấy $\min$.
   D. $ROUGE_p$ không sử dụng bản tham chiếu `ref`.

**Câu 17.** Vì sao việc huấn luyện mô hình tóm tắt theo phương pháp học máy (Slide 7) gặp khó khăn thực tế lớn nhất ở khâu dữ liệu?
   A. Vì tốn rất nhiều công sức của người gắn nhãn (đọc toàn bộ tài liệu để gán nhãn `1/0` cho từng câu).
   B. Vì không thể tính được độ dài của một câu.
   C. Vì bộ phân loại nhị phân không chấp nhận đặc trưng nhị phân.
   D. Vì mỗi tài liệu chỉ được phép có tối đa 3 câu.

**Câu 18.** Phát biểu nào sau đây **đúng** về ứng dụng của tóm tắt văn bản trong truy hồi thông tin (Slide 2)?
   A. Ngoài việc tạo bản tóm tắt tin tức, bài báo khoa học, bình luận sản phẩm, chuỗi email hay đoạn trích kết quả tìm kiếm, bản tóm tắt còn có thể được dùng để **mở rộng câu truy vấn**.
   B. Tóm tắt văn bản chỉ áp dụng được cho bài báo tin tức, không áp dụng được cho email hay bài báo khoa học.
   C. Tóm tắt trích rút không bao giờ dùng được cho nhiều tài liệu cùng lúc.
   D. Độ đo ROUGE không thể kết hợp $ROUGE_p$ và $ROUGE_r$ thành $F_1$.

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Chạy tay Phương pháp từ chủ đề (tương tự Slides 4–5)

**Dữ liệu cho Câu 19 – Câu 21:**
Xét một tài liệu đã loại bỏ từ dừng và từ hiếm, chỉ còn lại $4$ từ chủ đề với tổng số lần xuất hiện toàn tài liệu là $10$:
- `ai`: $4$ lần ($p_{\text{ai}} = 0{,}4$)
- `cloud`: $3$ lần ($p_{\text{cloud}} = 0{,}3$)
- `data`: $2$ lần ($p_{\text{data}} = 0{,}2$)
- `edge`: $1$ lần ($p_{\text{edge}} = 0{,}1$)

Tài liệu gồm $3$ câu (chỉ liệt kê các từ chủ đề có mặt trong mỗi câu):
- Câu $S_1$: `{ai, cloud}`
- Câu $S_2$: `{ai, data, edge}`
- Câu $S_3$: `{cloud, data}`

**Câu 19.** Ở bước lựa chọn đầu tiên, xác suất từ trung bình $\mu(S_r) = \dfrac{\sum_{t_j \in S_r} p_j}{|\{t_j : t_j \in S_r\}|}$ của ba câu $S_1, S_2, S_3$ lần lượt là bao nhiêu, và câu nào được chọn đầu tiên vào bản tóm tắt?
   A. $\mu(S_1) = 0{,}35$; $\mu(S_2) \approx 0{,}233$; $\mu(S_3) = 0{,}25$ $\Rightarrow$ chọn **$S_1$**.
   B. $\mu(S_1) = 0{,}70$; $\mu(S_2) = 0{,}70$; $\mu(S_3) = 0{,}50$ $\Rightarrow$ chọn $S_1$ hoặc $S_2$.
   C. $\mu(S_1) = 0{,}35$; $\mu(S_2) = 0{,}35$; $\mu(S_3) = 0{,}25$ $\Rightarrow$ chọn $S_1$.
   D. $\mu(S_1) = 0{,}20$; $\mu(S_2) = 0{,}30$; $\mu(S_3) = 0{,}25$ $\Rightarrow$ chọn $S_2$.

**Câu 20.** Sau khi chọn câu $S_1$ vào bản tóm tắt, áp dụng Bước 4 (Slide 5) giảm xác suất của các từ trong $S_1$ bằng cách **bình phương** giá trị xác suất của chúng ($p_j \leftarrow p_j^2$). Khi đó, xác suất mới của 4 từ `(ai, cloud, data, edge)` là gì?
   A. `(0,16; 0,09; 0,20; 0,10)`
   B. `(0,16; 0,09; 0,04; 0,01)`
   C. `(0,20; 0,15; 0,20; 0,10)`
   D. `(0,40; 0,30; 0,04; 0,01)`

**Câu 21.** Tính lại điểm trung bình $\mu(S_2)$ và $\mu(S_3)$ với các xác suất đã cập nhật ở Câu 20. Câu thứ $2$ được chọn vào bản tóm tắt là câu nào, và vì sao thứ tự giữa $S_2$ và $S_3$ lại đảo ngược so với Câu 19?
   A. $\mu(S_2) \approx 0{,}153 > \mu(S_3) = 0{,}145$ $\Rightarrow$ chọn **$S_2$**, vì $S_2$ chỉ có $1$ từ trùng với $S_1$ và mang thêm $2$ từ mới (`data`, `edge`), giảm dư thừa thông tin tốt hơn $S_3$.
   B. $\mu(S_3) = 0{,}25 > \mu(S_2) = 0{,}153$ $\Rightarrow$ vẫn chọn $S_3$.
   C. $\mu(S_2) = 0{,}145 < \mu(S_3) = 0{,}153$ $\Rightarrow$ chọn $S_3$.
   D. Cả $S_2$ và $S_3$ đều có điểm mới bằng $0$.

---

### Dạng 2: Chấm điểm câu và Loại bỏ dư thừa trong Tóm tắt nhiều tài liệu (tương tự Slides 9–10)

**Dữ liệu cho Câu 22 – Câu 25:**
Trong một cụm tài liệu của bài toán tóm tắt nhiều tài liệu, xét một văn bản gồm $m = 4$ câu (đánh số vị trí $i = 1, 2, 3, 4$). Biết điểm trọng tâm lớn nhất trong cụm là $\max(s_c) = 12{,}0$ và điểm tổng thể cao nhất của tất cả các câu là $w_R = 20{,}0$. Đặt $w_c = w_p = w_f = 1$.

**Câu 22.** Tính điểm số vị trí $s_p = \max(s_c)\cdot \dfrac{m - i + 1}{m}$ cho câu đầu tiên ($i = 1$) và câu thứ ba ($i = 3$) trong văn bản này:
   A. $i = 1$: $s_p = 12{,}0$; $i = 3$: $s_p = 6{,}0$
   B. $i = 1$: $s_p = 3{,}0$; $i = 3$: $s_p = 9{,}0$
   C. $i = 1$: $s_p = 12{,}0$; $i = 3$: $s_p = 4{,}0$
   D. $i = 1$: $s_p = 9{,}0$; $i = 3$: $s_p = 3{,}0$

**Câu 23.** Nếu câu thứ $3$ có điểm trọng tâm $s_c = 8{,}0$ và tích vô hướng với câu đầu tiên là $s_f = 4{,}0$, thì điểm tổng thể $s_{\text{all}} = w_c s_c + w_p s_p + w_f s_f$ của câu thứ $3$ bằng bao nhiêu?
   A. $18{,}0$
   B. $14{,}0$
   C. $20{,}0$
   D. $12{,}0$

**Câu 24.** Giả sử xét câu thứ $3$ (tập từ $W_2$ có $|W_2| = 4$ từ) và câu xếp hạng cao nhất là câu đầu tiên (tập từ $W_1$ có $|W_1| = 6$ từ). Biết hai câu có chung nhau $|W_1 \cap W_2| = 2$ từ. Độ chồng lấn $CSIS(W_1, W_2)$ bằng bao nhiêu?
   A. $4{,}0$
   B. $8{,}0$
   C. $10{,}0$
   D. $16{,}0$

**Câu 25.** Sau khi trừ đi độ chồng lấn $CSIS$ ở Câu 24 (từ điểm $s_{\text{all}}$ ở Câu 23), điểm số mới của câu thứ $3$ là bao nhiêu? Nếu tập từ của câu $3$ hoàn toàn trùng khít với tập từ của câu đầu tiên ($W_2 = W_1$, gồm 6 từ), thì $CSIS(W_1, W_2)$ bằng bao nhiêu?
   A. Điểm mới của câu $3$ là $10{,}0$; nếu $W_2 = W_1$ thì $CSIS = w_R = 20{,}0$ (phạt tối đa bằng điểm cao nhất $w_R$).
   B. Điểm mới là $10{,}0$; nếu $W_2 = W_1$ thì $CSIS = 10{,}0$.
   C. Điểm mới là $18{,}0$; nếu $W_2 = W_1$ thì $CSIS = 0$.
   D. Điểm mới là $2{,}0$; nếu $W_2 = W_1$ thì $CSIS = 40{,}0$.

---

### Dạng 3: Tính độ đo đánh giá ROUGE (tương tự Slide 11)

**Dữ liệu cho Câu 26 – Câu 29:**
Cho bản tóm tắt tham chiếu do chuyên gia viết và bản tóm tắt do hệ thống sinh ra (đều đã tách từ và chuyển chữ thường):
- `ref`: `"deep learning models train"`
- `sys`: `"deep deep learning"`

**Câu 26.** Giá trị tử số trùng khớp có cắt ngưỡng $\sum_{w \in \text{ref}} \min\{\text{count}(w, \text{ref}),\, \text{count}(w, \text{sys})\}$ của cặp (`ref`, `sys`) trên bằng bao nhiêu?
   A. $1$
   B. $2$
   C. $3$
   D. $4$

**Câu 27.** Giá trị $ROUGE_p$ (dựa trên độ chính xác) và $ROUGE_r$ (dựa trên độ thu hồi) lần lượt bằng bao nhiêu?
   A. $ROUGE_p = \frac{2}{3} \approx 0{,}6667$; $ROUGE_r = \frac{2}{4} = 0{,}5000$
   B. $ROUGE_p = 1{,}0000$; $ROUGE_r = 0{,}7500$
   C. $ROUGE_p = 0{,}5000$; $ROUGE_r = 0{,}6667$
   D. $ROUGE_p = 0{,}7500$; $ROUGE_r = 0{,}5000$

**Câu 28.** Khi kết hợp $ROUGE_p$ và $ROUGE_r$ ở Câu 27 thành độ đo $F_1 = \dfrac{2 \cdot ROUGE_p \cdot ROUGE_r}{ROUGE_p + ROUGE_r}$, giá trị $F_1$ thu được bằng bao nhiêu?
   A. $\frac{4}{7} \approx 0{,}5714$
   B. $\frac{7}{12} \approx 0{,}5833$
   C. $\frac{1}{2} = 0{,}5000$
   D. $\frac{2}{3} \approx 0{,}6667$

**Câu 29.** Giả sử một hệ thống thứ hai sinh ra bản tóm tắt `sys2 = "deep deep deep deep"` (chỉ lặp lại 4 lần từ `deep`). So với `ref = "deep learning models train"`, vì sao $ROUGE_p$ và $ROUGE_r$ của `sys2` đều chỉ bằng $\frac{1}{4} = 0{,}25$ chứ không đạt $1{,}00$?
   A. Vì hàm $\min\{\text{count}(w, \text{ref}),\, \text{count}(w, \text{sys2})\}$ giới hạn số lần khớp của từ `deep` không vượt quá $\text{count}(\text{deep}, \text{ref}) = 1$, ngăn hệ thống tăng điểm giả tạo bằng cách lặp từ.
   B. Vì từ `deep` bị xem là từ dừng và bị xóa khi tính ROUGE.
   C. Vì `sys2` ngắn hơn `ref`.
   D. Vì hệ thống chỉ đếm các từ đứng ở cuối bản tham chiếu.

**Câu 30.** Phát biểu nào sau đây **đúng** về bài toán đánh giá và các kỹ thuật tóm tắt văn bản trong bài giảng?
   A. Trong phương pháp từ chủ đề, việc giảm xác suất các từ của câu đã chọn vừa giúp tăng đa dạng chủ đề, vừa tránh lặp lại cùng một ý trong bản tóm tắt.
   B. Trong phương pháp trọng tâm nhiều tài liệu, điểm vị trí $s_p$ luôn ưu tiên câu nằm ở cuối cùng của văn bản hơn câu mở đầu.
   C. Tóm tắt trừu tượng luôn trích nguyên văn 100% các câu từ tài liệu gốc mà không thay đổi cấu trúc câu.
   D. Công thức $CSIS(W_1, W_2)$ luôn bằng $0$ nếu $W_1$ và $W_2$ trùng hoàn toàn.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **11** | A | **21** | A |
| **2** | A | **12** | B | **22** | A |
| **3** | B | **13** | B | **23** | A |
| **4** | B | **14** | A | **24** | B |
| **5** | B | **15** | A | **25** | A |
| **6** | A | **16** | A | **26** | B |
| **7** | A | **17** | A | **27** | A |
| **8** | A | **18** | A | **28** | A |
| **9** | D | **19** | A | **29** | A |
| **10** | A | **20** | A | **30** | A |

### Giải thích từng câu

- **Câu 1 (B):** Tóm tắt văn bản tạo bản tóm tắt ngắn giúp người dùng nhanh chóng nắm bắt ý chính tài liệu (Slide 2).
- **Câu 2 (A):** Tóm tắt trích rút lấy nguyên văn một số câu trong tài liệu; tóm tắt trừu tượng tạo câu mới mạch lạc và khó hơn (Slide 3).
- **Câu 3 (B):** Chọn các câu điểm cao nhất sao cho cực đại hóa độ bao phủ chủ đề và cực tiểu hóa sự dư thừa thông tin (Slide 3).
- **Câu 4 (B):** Loại bỏ từ xuất hiện quá nhiều (từ dừng) và quá ít (sai chính tả/tối nghĩa); các từ còn lại là từ chủ đề (Slide 4).
- **Câu 5 (B):** Bình phương hoặc nhân hệ số $< 1$ xác suất của các từ trong $S^*$ để giảm dư thừa thông tin khi chọn các câu tiếp theo (Slide 5).
- **Câu 6 (A):** Phân cụm các câu thành $k$ cụm chủ đề con, rồi dùng phương pháp từ chủ đề chọn câu đại diện điểm cao nhất trong mỗi cụm (Slide 6).
- **Câu 7 (A):** Sắp xếp lại các câu theo thứ tự xuất hiện trong tài liệu gốc để tăng sự mạch lạc (Slide 6).
- **Câu 8 (A):** Huấn luyện bộ phân loại nhị phân (1 = thuộc bản tóm tắt, 0 = không) dựa trên các đặc trưng rút trích của từng câu (Slide 7).
- **Câu 9 (D):** Slide 8 liệt kê 5 nhóm đặc trưng: từ tiêu đề/đề mục, cụm từ chỉ báo, chiều dài câu, vị trí trong đoạn văn, và đặc trưng điểm chủ đề; không có số lượng out-link web.
- **Câu 10 (A):** Trọng tâm của mỗi cụm tài liệu bằng tổng trọng số $\text{tf-idf}$ của mỗi từ trong tất cả các tài liệu thuộc cụm (Slide 9).
- **Câu 11 (A):** $s_c$ là điểm trọng tâm, $s_p$ là điểm vị trí, $s_f$ là điểm tương tự với câu đầu tiên (Slide 9).
- **Câu 12 (B):** Với $i = 1$ (câu đầu tiên), $\frac{m - 1 + 1}{m} = 1 \Rightarrow s_p = \max(s_c)$ là lớn nhất; $i$ tăng thì $s_p$ giảm dần (Slide 9).
- **Câu 13 (B):** Trừ điểm mỗi câu cho độ chồng lấn $CSIS$ với các câu điểm cao hơn và xếp hạng lại cho đến khi ổn định nhằm loại bỏ câu dư thừa (Slide 10).
- **Câu 14 (A):** $w_R$ là giá trị lớn nhất của điểm số $s_{\text{all}}$ trong tất cả các câu (Slide 10).
- **Câu 15 (A):** Tử số dùng $\min\{\text{count}(w, \text{ref}),\, \text{count}(w, \text{sys})\}$ cho từng từ (hoặc bigram) (Slide 11).
- **Câu 16 (A):** $ROUGE_p$ chia theo tổng $\text{count}(w, \text{sys})$ (tương tự Precision); $ROUGE_r$ chia theo tổng $\text{count}(w, \text{ref})$ (tương tự Recall) (Slide 11).
- **Câu 17 (A):** Nhược điểm của phương pháp học máy là tốn nhiều công sức gắn nhãn từng câu của con người (Slide 7).
- **Câu 18 (A):** Slide 2 nêu bản tóm tắt còn có thể dùng để mở rộng câu truy vấn.
- **Câu 19 (A):**
  - $\mu(S_1) = \frac{0{,}4 + 0{,}3}{2} = 0{,}35$
  - $\mu(S_2) = \frac{0{,}4 + 0{,}2 + 0{,}1}{3} = \frac{0{,}7}{3} \approx 0{,}2333$
  - $\mu(S_3) = \frac{0{,}3 + 0{,}2}{2} = 0{,}25$.
  Cao nhất là $S_1$ ($0{,}35$), nên chọn $S_1$ đầu tiên.
- **Câu 20 (A):** Chỉ bình phương xác suất các từ xuất hiện trong $S_1 = \{\text{ai}, \text{cloud}\}$: $p_{\text{ai}}' = 0{,}4^2 = 0{,}16$; $p_{\text{cloud}}' = 0{,}3^2 = 0{,}09$; `data` ($0{,}2$) và `edge` ($0{,}1$) giữ nguyên.
- **Câu 21 (A):** Tính lại với xác suất mới:
  - $\mu(S_2) = \frac{0{,}16 + 0{,}20 + 0{,}10}{3} = \frac{0{,}46}{3} \approx 0{,}1533$
  - $\mu(S_3) = \frac{0{,}09 + 0{,}20}{2} = \frac{0{,}29}{2} = 0{,}145$.
  Lúc này $S_2$ vượt lên chọn tiếp sau $S_1$.
- **Câu 22 (A):** Với $m = 4, \max(s_c) = 12{,}0$:
  - $i = 1$: $s_p = 12{,}0 \times \frac{4 - 1 + 1}{4} = 12{,}0$.
  - $i = 3$: $s_p = 12{,}0 \times \frac{4 - 3 + 1}{4} = 12{,}0 \times 0{,}5 = 6{,}0$.
- **Câu 23 (A):** $s_{\text{all}} = 1(8{,}0) + 1(6{,}0) + 1(4{,}0) = 18{,}0$.
- **Câu 24 (B):** $CSIS(W_1, W_2) = 20{,}0 \times \frac{2 \times 2}{6 + 4} = 20{,}0 \times \frac{4}{10} = 8{,}0$.
- **Câu 25 (A):** Điểm mới của câu 3 là $18{,}0 - 8{,}0 = 10{,}0$. Nếu $W_2 = W_1$ thì $\frac{2|W_1 \cap W_1|}{|W_1| + |W_1|} = 1$, nên $CSIS = w_R = 20{,}0$.
- **Câu 26 (B):** Các từ trong `ref` là `deep` (1), `learning` (1), `models` (1), `train` (1). Trong `sys` có `deep` (2), `learning` (1).
  - `deep`: $\min(1, 2) = 1$; `learning`: $\min(1, 1) = 1$; `models`: $\min(1, 0) = 0$; `train`: $\min(1, 0) = 0$. Tổng $= 2$.
- **Câu 27 (A):** Mẫu số của $ROUGE_p$ bằng $2 + 1 = 3 \Rightarrow ROUGE_p = \frac{2}{3} \approx 0{,}6667$. Mẫu số của $ROUGE_r$ bằng $4 \Rightarrow ROUGE_r = \frac{2}{4} = 0{,}5000$.
- **Câu 28 (A):** $F_1 = \frac{2 \times \frac{2}{3} \times \frac{1}{2}}{\frac{2}{3} + \frac{1}{2}} = \frac{\frac{2}{3}}{\frac{7}{6}} = \frac{4}{7} \approx 0{,}5714$.
- **Câu 29 (A):** Cắt ngưỡng $\min(1, 4) = 1$ chỉ ghi nhận tối đa 1 lần xuất hiện cho `deep`, nên cả $ROUGE_p = 1/4 = 0{,}25$ và $ROUGE_r = 1/4 = 0{,}25$.
- **Câu 30 (A):** Giảm xác suất từ đã dùng là cơ chế cốt lõi của phương pháp từ chủ đề để giảm dư thừa thông tin (Slide 5).
