# Câu hỏi trắc nghiệm ôn tập: Đánh giá hệ truy hồi thông tin

- **Môn học:** Truy hồi thông tin và tìm kiếm web (THTT)
- **Nguồn tham khảo:** `Cau hoi thi minh hoa THTT.pdf` và `Slides/05-Danh gia he truy hoi thong tin.pdf`
- **Tổng số câu:** 45 câu (20 câu lý thuyết & công thức; 25 câu bài tập & dạng toán tương tự được sinh mới hoàn toàn)

---

## Phần I. Kiến thức nền tảng & Các độ đo đánh giá

**Câu 1.** Vì sao việc đánh giá một hệ truy hồi thông tin thông qua việc gắn nhãn "phù hợp / không phù hợp" (đúng/sai) lại gặp nhiều khó khăn trong thực tế?
   A. Vì các hệ truy hồi thông tin không thể trả về tập tài liệu theo thứ tự phân hạng.
   B. Vì độ phù hợp thực tế thường mang tính liên tục (trong $[0; 1]$), mang tính chủ quan phụ thuộc từng người dùng, thậm chí thay đổi theo thời điểm với cùng một người dùng.
   C. Vì chỉ có máy tính mới hiểu được độ phù hợp của văn bản, con người không gắn nhãn được.
   D. Vì mỗi tập tài liệu chỉ cho phép tối đa 1 câu truy vấn.

**Câu 2.** Phát biểu nào sau đây mô tả đúng về **độ chính xác (precision)** và **độ thu hồi (recall)** của một hệ truy hồi thông tin?
   A. Độ chính xác là tỉ lệ số tài liệu trả về và phù hợp trên tổng số tài liệu phù hợp trong toàn tập; độ thu hồi là tỉ lệ trên tổng số tài liệu trả về.
   B. Độ chính xác phản ánh khả năng trả về các tài liệu hầu như phù hợp ($\frac{\text{Trả về và phù hợp}}{\text{Tổng số trả về}}$); độ thu hồi phản ánh khả năng tìm ra tất cả các tài liệu phù hợp có trong tập ($\frac{\text{Trả về và phù hợp}}{\text{Tổng số phù hợp}}$).
   C. Cả độ chính xác và độ thu hồi đều luôn bằng $1$ khi hệ thống trả về toàn bộ tập tài liệu $D$.
   D. Độ chính xác có thể vượt quá $1$ nếu số tài liệu trả về lớn hơn số tài liệu phù hợp.

**Câu 3.** Khi hệ thống trả về **hầu hết** tất cả các tài liệu phù hợp trong tập dữ liệu nhưng kéo theo rất nhiều tài liệu nhiễu (không phù hợp), hệ thống đang có đặc điểm nào?
   A. Độ chính xác cao, độ thu hồi thấp.
   B. Độ chính xác thấp, độ thu hồi cao.
   C. Cả độ chính xác và độ thu hồi đều cao (nằm ở vùng lý tưởng).
   D. Cả độ chính xác và độ thu hồi đều bằng $0$.

**Câu 4.** Trên đồ thị thỏa hiệp giữa độ chính xác ($P$, trục tung) và độ thu hồi ($R$, trục hoành), **vùng lý tưởng** của một hệ truy hồi thông tin nằm ở đâu?
   A. Góc trái–dưới ($R \to 0, P \to 0$)
   B. Góc phải–dưới ($R \to 1, P \to 0$)
   C. Góc phải–trên ($R \to 1, P \to 1$)
   D. Góc trái–trên ($R \to 0, P \to 1$)

**Câu 5.** Để tính các điểm trên đường cong độ thu hồi / độ chính xác (đường cong $R/P$) cho một danh sách phân hạng của một câu truy vấn, ta đặt ngưỡng cắt tại đâu?
   A. Tại mỗi vị trí có tài liệu được đánh dấu là **phù hợp** trên danh sách phân hạng.
   B. Chỉ tại vị trí đầu tiên và vị trí cuối cùng của danh sách.
   C. Tại mỗi vị trí có tài liệu **không phù hợp** trên danh sách phân hạng.
   D. Tại các vị trí có số thứ tự là số nguyên tố.

**Câu 6.** Trong quy trình nội suy đường cong $R/P$ (Interpolated Precision-Recall Curve), có bao nhiêu mức độ thu hồi chuẩn được sử dụng và quy tắc nội suy là gì?
   A. $5$ mức chuẩn ($0{,}2; 0{,}4; \dots; 1{,}0$); lấy giá trị trung bình của $P$ trong mỗi khoảng.
   B. $11$ mức chuẩn ($0{,}0; 0{,}1; 0{,}2; \dots; 1{,}0$); giá trị $P$ nội suy tại mức $R_j$ bằng giá trị $P$ lớn nhất đã biết trong vùng xét $R_j \le R \le R_{j+1}$.
   C. $10$ mức chuẩn ($0{,}1; \dots; 1{,}0$); lấy giá trị $P$ nhỏ nhất đã biết tại mức $R_j$.
   D. $11$ mức chuẩn; luôn lấy $P(R_j) = 1 - R_j$.

**Câu 7.** Khi so sánh hiệu suất tổng thể của hai hệ truy hồi thông tin thông qua **đường cong $R/P$ trung bình** (trên nhiều câu truy vấn), hệ thống nào được đánh giá là tốt hơn?
   A. Hệ thống có đường cong nằm gần trục hoành hơn.
   B. Hệ thống có đường cong nằm gần góc trái–dưới hơn.
   C. Hệ thống có đường cong nằm cao hơn và gần với **góc phải–trên** hơn của đồ thị.
   D. Hệ thống có đường cong cắt trục tung tại điểm thấp hơn.

**Câu 8.** Khái niệm **R-độ chính xác (R-precision)** được định nghĩa như thế nào cho một câu truy vấn có tổng cộng $R$ tài liệu phù hợp trong toàn tập?
   A. Là độ chính xác tính tại vị trí thứ $R$ trên danh sách phân hạng do hệ thống trả về.
   B. Là giá trị độ thu hồi khi hệ thống trả về đúng $100$ tài liệu.
   C. Là độ chính xác trung bình tại tất cả các vị trí có tài liệu không phù hợp.
   D. Là hiệu giữa độ chính xác và độ thu hồi tại vị trí cuối danh sách.

**Câu 9.** Phát biểu nào sau đây **đúng** về **độ đo $F$** ($F = \dfrac{2PR}{P + R}$)?
   A. Là trung bình cộng của $P$ và $R$, nên chỉ cần một trong hai đại lượng rất lớn là $F$ sẽ rất lớn.
   B. Là trung bình điều hòa của $P$ và $R$; cả $P$ và $R$ đều phải cao thì $F$ mới cao (ví dụ nếu một đại lượng tiến về $0$ thì $F$ cũng tiến về $0$).
   C. Luôn lớn hơn hoặc bằng $\max(P, R)$.
   D. Chỉ tính được khi $P = R$.

**Câu 10.** Tình huống nào sau đây dẫn tới việc đánh giá độ phù hợp của tài liệu theo **giá trị liên tục** thay vì chỉ đúng/sai ($1/0$)?
   A. Dùng phép giao Boole trên hai danh sách thẻ định vị.
   B. Đánh giá trên thang 1–5 hoặc 1–10 sao, tổng hợp ý kiến của nhiều người đánh giá, hoặc dựa trên số lần click chuột của người dùng.
   C. Đánh dấu bằng thuật toán Porter.
   D. Chỉ sử dụng danh sách từ dừng.

**Câu 11.** Xét độ đo **Thu hoạch tích lũy ($CG_n$)** tại hạng $n$ trong danh sách phân hạng (với $rel_i$ là độ phù hợp của tài liệu ở hạng $i$). Công thức nào sau đây là đúng?
   A. $CG_n = \frac{1}{n}\sum_{i=1}^n rel_i$
   B. $CG_n = \sum_{i=1}^n rel_i$
   C. $CG_n = rel_1 + \sum_{i=2}^n \frac{rel_i}{\log_2 i}$
   D. $CG_n = \frac{rel_n}{\log_2 n}$

**Câu 12.** Vì sao cần chuyển từ $CG$ sang **$DCG$ (Discounted Cumulative Gain)** khi đánh giá danh sách phân hạng?
   A. Vì $CG$ không tính được khi $rel_i = 0$.
   B. Vì người dùng quan tâm nhiều hơn đến các tài liệu xếp hạng cao hơn, nên cần **khấu trừ** đóng góp của các tài liệu ở hạng $i \ge 2$ bằng lượng $\frac{1}{\log_2 i}$.
   C. Vì $CG$ luôn nhỏ hơn $0$ đối với các tài liệu xếp ở vị trí đầu.
   D. Vì $DCG$ bỏ qua hoàn toàn tài liệu ở hạng $1$.

**Câu 13.** Công thức chuẩn của **$DCG_n$** tại hạng $n$ được trình bày trong bài giảng là gì?
   A. $DCG_n = \sum_{i=1}^n \frac{rel_i}{\log_2 i}$
   B. $DCG_n = rel_1 + \sum_{i=2}^n \frac{rel_i}{\log_2 i}$
   C. $DCG_n = \sum_{i=1}^n \frac{rel_i}{i}$
   D. $DCG_n = rel_1 + \sum_{i=2}^n \frac{rel_i}{\log_{10} i}$

**Câu 14.** Độ đo **Ideal DCG ($IDCG_n$)** dùng để tính $NDCG_n$ được xác định như thế nào?
   A. Là $DCG_n$ của danh sách phân hạng ngẫu nhiên.
   B. Là $DCG_n$ tính trên **danh sách phân hạng lý tưởng** — danh sách có các tài liệu được sắp xếp theo thứ tự độ phù hợp giảm dần từ cao xuống thấp.
   C. Là giá trị lớn nhất của độ phù hợp $rel_i$ trong danh sách.
   D. Là tổng độ phù hợp của tất cả các tài liệu trong toàn bộ tập dữ liệu $D$.

**Câu 15.** Phát biểu nào sau đây **đúng** về giá trị của **$NDCG_n = \frac{DCG_n}{IDCG_n}$**?
   A. $NDCG_n$ có thể nhận giá trị âm nếu thứ tự phân hạng bị đảo ngược.
   B. $NDCG_n$ luôn nằm trong đoạn $[0; 1]$ ở tất cả các hạng $n$ (khi $IDCG_n > 0$), cho phép so sánh công bằng giữa các hệ truy hồi hoặc các truy vấn khác nhau.
   C. $NDCG_n$ luôn lớn hơn hoặc bằng $1$ với mọi hệ truy hồi.
   D. $NDCG_n$ bằng $1$ khi và chỉ khi toàn bộ tài liệu đều có $rel_i = 0$.

**Câu 16.** Trong phương pháp **kiểm thử A/B (A/B testing)** trên một hệ truy hồi thông tin đã triển khai thực tế, hệ thống hoạt động như thế nào?
   A. Tắt toàn bộ hệ thống cũ và chuyển $100\%$ người dùng sang phiên bản mới ngay lập tức.
   B. Định hướng ngẫu nhiên một tỉ lệ nhỏ người dùng (khoảng $1\text{--}10\%$) sang biến thể mới và so sánh thông qua hành vi click chuột (ví dụ tỉ lệ click ở kết quả đầu tiên hoặc trang đầu tiên).
   C. Yêu cầu mọi người dùng tự gán nhãn `0/1` bằng tay cho từng tài liệu.
   D. Chỉ chạy mô phỏng trên tập dữ liệu tĩnh offline như CACM hoặc CRAN.

**Câu 17.** Một hệ thống được đánh giá trên tập tài liệu chuẩn (như CACM, CISI, CRAN, MED, TIME). Nhận xét nào sau đây là **đúng** về phạm vi hiệu lực của kết quả đánh giá này?
   A. Chỉ có hiệu lực trên tập tài liệu chuẩn, tập câu truy vấn chuẩn và bộ nhãn phù hợp đã cho; chưa chắc phản ánh chính xác hiệu suất trên miền dữ liệu hoàn toàn khác.
   B. Đảm bảo hệ thống sẽ đạt độ chính xác y hệt trên mọi trang web thực tế.
   C. Không cần bộ nhãn kết quả chuẩn cũng đo được Precision và Recall.
   D. Chỉ đo được bằng kiểm thử A/B.

**Câu 18.** Nếu một hệ truy hồi chỉ trả về $5$ tài liệu đầu tiên và không trả về thêm tài liệu nào nữa, trong khi câu truy vấn có $6$ tài liệu phù hợp trong toàn tập, điều gì xảy ra trên đường cong $R/P$?
   A. Độ thu hồi tối đa đạt được là $100\%$.
   B. Không thể đạt tới độ thu hồi $100\%$ (tối đa chỉ đạt $5/6 \approx 83{,}3\%$).
   C. Độ chính xác tại mọi điểm đều bắt buộc nhỏ hơn $0{,}5$.
   D. $R$-độ chính xác luôn bằng $1$.

**Câu 19.** Trong bài toán đánh giá độ phù hợp trên thang liên tục, vì sao $CG_n$ không phát hiện được sự kém chất lượng khi một hệ thống đẩy tài liệu không phù hợp (`rel = 0`) lên hạng 1 và đẩy tài liệu rất phù hợp (`rel = 1`) xuống hạng 5?
   A. Vì $CG_n$ không thể tính khi có số $0$.
   B. Vì $CG_n$ chỉ cộng tổng giản đơn $\sum_{i=1}^n rel_i$ mà không phụ thuộc vào thứ tự vị trí của các phần tử trong top $n$ (tại $n=5$, tổng hai trường hợp vẫn bằng nhau).
   C. Vì $CG_n$ luôn nhân thêm $\log_2 n$.
   D. Vì $CG_n$ tự động sắp xếp lại danh sách trước khi cộng.

**Câu 20.** Giả sử có 2 tài liệu trả về ở top 2 đều có độ phù hợp là $1{,}0$ (và đây cũng là 2 tài liệu phù hợp duy nhất). Giá trị $NDCG_2$ khi đó bằng bao nhiêu?
   A. $0{,}50$
   B. $1{,}00$
   C. $2{,}00$
   D. $0{,}00$

---

## Phần II. Bài tập tổng hợp & Các dạng toán tương tự

### Dạng 1: Tính Precision, Recall, độ đo $F$ và $R$-precision (tương tự Bài tập 1–3)

**Câu 21.** Một hệ truy hồi thông tin trả về $16$ tài liệu, trong đó có $12$ tài liệu phù hợp và $4$ tài liệu không phù hợp. Biết rằng trong toàn bộ tập dữ liệu có tổng cộng $24$ tài liệu phù hợp với câu truy vấn. Độ chính xác $P$, độ thu hồi $R$ và độ đo $F$ của hệ thống lần lượt là bao nhiêu?
   A. $P = 0{,}75$; $R = 0{,}50$; $F = 0{,}60$
   B. $P = 0{,}50$; $R = 0{,}75$; $F = 0{,}60$
   C. $P = 0{,}75$; $R = 0{,}50$; $F = 0{,}625$
   D. $P = 0{,}75$; $R = 0{,}60$; $F = 0{,}667$

**Câu 22.** Xét một nhu cầu thông tin có tổng cộng $5$ tài liệu phù hợp trong tập dữ liệu. Hai hệ THTT trả về $10$ kết quả xếp hạng cao nhất (từ trái sang phải theo hạng giảm dần, `R` = phù hợp, `N` = không phù hợp):
- **Hệ A:** `R R N R N   N N R N N`
- **Hệ B:** `N R N N R   R R N N N`

Giá trị **$R$-độ chính xác (R-precision)** của Hệ A và Hệ B lần lượt bằng bao nhiêu?
   A. Hệ A: $0{,}80$; Hệ B: $0{,}80$
   B. Hệ A: $0{,}60$; Hệ B: $0{,}40$
   C. Hệ A: $0{,}40$; Hệ B: $0{,}60$
   D. Hệ A: $0{,}60$; Hệ B: $0{,}80$

**Dữ liệu cho Câu 23 – Câu 26:**
Xét một nhu cầu thông tin có tổng cộng $10$ tài liệu phù hợp trong toàn tập dữ liệu. Một hệ thống trả về $20$ kết quả xếp hạng cao nhất (hạng $1$ đến $20$ từ trái sang phải) như sau:
`R N R R N   N R N N R   N N R N N   N R N N R`

**Câu 23.** Độ chính xác $P$, độ thu hồi $R$ và độ đo $F$ trên tập $20$ kết quả trả về là bao nhiêu?
   A. $P = 0{,}40$; $R = 0{,}80$; $F \approx 0{,}5333$
   B. $P = 0{,}80$; $R = 0{,}40$; $F \approx 0{,}5333$
   C. $P = 0{,}40$; $R = 0{,}80$; $F = 0{,}6000$
   D. $P = 0{,}50$; $R = 0{,}80$; $F \approx 0{,}6154$

**Câu 24.** Giá trị **$R$-độ chính xác (R-precision)** của hệ thống trong danh sách kết quả trên bằng bao nhiêu?
   A. $0{,}40$
   B. $0{,}50$
   C. $0{,}60$
   D. $0{,}80$

**Câu 25.** Tính các cặp điểm $(R, P)$ tại 4 ngưỡng đầu tiên có tài liệu phù hợp (`R`) trong danh sách trên (làm tròn $P$ tới 4 chữ số thập phân nếu lẻ):
   A. $(0{,}10;\, 1{,}0000)$, $(0{,}20;\, 0{,}6667)$, $(0{,}30;\, 0{,}7500)$, $(0{,}40;\, 0{,}5714)$
   B. $(0{,}10;\, 1{,}0000)$, $(0{,}20;\, 0{,}5000)$, $(0{,}30;\, 0{,}6667)$, $(0{,}40;\, 0{,}5000)$
   C. $(0{,}20;\, 1{,}0000)$, $(0{,}40;\, 0{,}6667)$, $(0{,}60;\, 0{,}7500)$, $(0{,}80;\, 0{,}5714)$
   D. $(0{,}10;\, 0{,}5000)$, $(0{,}20;\, 0{,}6667)$, $(0{,}30;\, 0{,}7500)$, $(0{,}40;\, 0{,}5714)$

**Câu 26.** Từ các điểm $(R, P)$ của Câu 25, khi thực hiện **nội suy đường cong $R/P$**, giá trị độ chính xác nội suy tại mức chuẩn $R_2 = 0{,}2$ bằng bao nhiêu?
   A. $0{,}6667$
   B. $0{,}7500$
   C. $1{,}0000$
   D. $0{,}5714$

---

### Dạng 2: Đánh giá với nhiều người gắn nhãn (tương tự Bài tập 4, Slide 26)

**Dữ liệu cho Câu 27 – Câu 30:**
Bảng dưới đây ghi lại kết quả gắn nhãn của hai chuyên gia (`Judge 1` và `Judge 2`) cho một tập gồm $10$ tài liệu (`0` = không phù hợp, `1` = phù hợp):

| `docID` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `10` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Judge 1** | $0$ | $1$ | $1$ | $1$ | $1$ | $0$ | $0$ | $0$ | $1$ | $0$ |
| **Judge 2** | $0$ | $1$ | $0$ | $1$ | $1$ | $1$ | $0$ | $1$ | $0$ | $0$ |

Một hệ truy hồi thông tin trả về tập tài liệu `{2, 3, 5, 6, 7}`.

**Câu 27.** Trong **Trường hợp (a)**: một tài liệu được xem là phù hợp khi **cả hai** người đánh giá đều đồng ý (`1`), hỏi có bao nhiêu tài liệu phù hợp trong toàn tập và bao nhiêu tài liệu đúng trong tập trả về?
   A. Toàn tập có $3$ tài liệu phù hợp (`{2, 4, 5}`); tập trả về có $2$ tài liệu đúng (`{2, 5}`).
   B. Toàn tập có $4$ tài liệu phù hợp (`{2, 4, 5, 6}`); tập trả về có $3$ tài liệu đúng (`{2, 5, 6}`).
   C. Toàn tập có $3$ tài liệu phù hợp (`{2, 4, 5}`); tập trả về có $3$ tài liệu đúng (`{2, 3, 5}`).
   D. Toàn tập có $7$ tài liệu phù hợp; tập trả về có $4$ tài liệu đúng.

**Câu 28.** Trong **Trường hợp (a)** ở Câu 27 (cả hai người đánh giá đều đồng ý), độ chính xác $P$, độ thu hồi $R$ và độ đo $F$ của hệ thống lần lượt bằng bao nhiêu?
   A. $P = 0{,}40$; $R \approx 0{,}6667$; $F = 0{,}50$
   B. $P = 0{,}60$; $R \approx 0{,}6667$; $F \approx 0{,}6316$
   C. $P = 0{,}40$; $R = 0{,}50$; $F \approx 0{,}4444$
   D. $P = 0{,}80$; $R \approx 0{,}5714$; $F \approx 0{,}6667$

**Câu 29.** Trong **Trường hợp (b)**: một tài liệu được xem là phù hợp khi **ít nhất một** trong hai người đánh giá đồng ý (`1`), tổng số tài liệu phù hợp trong toàn tập và số tài liệu đúng trong tập trả về `{2, 3, 5, 6, 7}` là bao nhiêu?
   A. Toàn tập có $7$ tài liệu phù hợp (`{2, 3, 4, 5, 6, 8, 9}`); tập trả về có $4$ tài liệu đúng (`{2, 3, 5, 6}`).
   B. Toàn tập có $6$ tài liệu phù hợp; tập trả về có $4$ tài liệu đúng.
   C. Toàn tập có $7$ tài liệu phù hợp; tập trả về có $5$ tài liệu đúng.
   D. Toàn tập có $5$ tài liệu phù hợp; tập trả về có $3$ tài liệu đúng.

**Câu 30.** Trong **Trường hợp (b)** ở Câu 29 (ít nhất một người đánh giá đồng ý), độ chính xác $P$, độ thu hồi $R$ và độ đo $F$ của hệ thống lần lượt là bao nhiêu?
   A. $P = 0{,}80$; $R \approx 0{,}5714$; $F \approx 0{,}6667$
   B. $P = 0{,}80$; $R = 0{,}80$; $F = 0{,}80$
   C. $P = 0{,}60$; $R \approx 0{,}5714$; $F \approx 0{,}5854$
   D. $P = 0{,}40$; $R \approx 0{,}6667$; $F = 0{,}50$

---

### Dạng 3: Tính toán $CG$, $DCG$, $IDCG$ và $NDCG$ (tương tự Slide 17–20)

**Dữ liệu cho Câu 31 – Câu 37:**
Một hệ truy hồi thông tin trả về $6$ tài liệu đầu bảng kèm độ phù hợp liên tục đã được chuyên gia chấm điểm như sau:

| Hạng ($n$) | `docID` | Độ phù hợp ($rel_n$) |
| :---: | :---: | :---: |
| $1$ | `101` | $1{,}0$ |
| $2$ | `205` | $0{,}0$ |
| $3$ | `312` | $0{,}5$ |
| $4$ | `408` | $1{,}0$ |
| $5$ | `519` | $0{,}5$ |
| $6$ | `620` | $0{,}0$ |

*(Biết $\log_2 2 = 1{,}00$; $\log_2 3 \approx 1{,}585$; $\log_2 4 = 2{,}00$; $\log_2 5 \approx 2{,}322$).*

**Câu 31.** Giá trị thu hoạch tích lũy $CG_n$ tại hạng $n = 3$ và hạng $n = 4$ lần lượt là bao nhiêu?
   A. $CG_3 = 1{,}50$; $CG_4 = 2{,}50$
   B. $CG_3 = 1{,}00$; $CG_4 = 2{,}00$
   C. $CG_3 = 1{,}50$; $CG_4 = 3{,}00$
   D. $CG_3 = 0{,}50$; $CG_4 = 1{,}00$

**Câu 32.** Giá trị $DCG_2$ (tại hạng $2$) và $DCG_3$ (tại hạng $3$) lần lượt xấp xỉ bao nhiêu?
   A. $DCG_2 = 1{,}000$; $DCG_3 \approx 1{,}315$
   B. $DCG_2 = 0{,}500$; $DCG_3 \approx 0{,}815$
   C. $DCG_2 = 1{,}000$; $DCG_3 = 1{,}500$
   D. $DCG_2 = 2{,}000$; $DCG_3 \approx 2{,}315$

**Câu 33.** Giá trị $DCG_4$ (tại hạng $4$) xấp xỉ bằng bao nhiêu?
   A. $1{,}815$
   B. $2{,}500$
   C. $1{,}500$
   D. $2{,}065$

**Câu 34.** Khi sắp xếp lại $6$ tài liệu trên thành **danh sách phân hạng lý tưởng** để tính $IDCG$, thứ tự độ phù hợp từ hạng $1$ đến hạng $6$ là gì?
   A. `1.0, 1.0, 0.5, 0.5, 0.0, 0.0`
   B. `0.0, 0.0, 0.5, 0.5, 1.0, 1.0`
   C. `1.0, 0.5, 1.0, 0.5, 0.0, 0.0`
   D. `1.0, 1.0, 1.0, 0.5, 0.0, 0.0`

**Câu 35.** Giá trị $IDCG_2$ (tại hạng $2$) và $IDCG_4$ (tại hạng $4$) lần lượt bằng bao nhiêu?
   A. $IDCG_2 = 2{,}000$; $IDCG_4 \approx 2{,}565$
   B. $IDCG_2 = 1{,}500$; $IDCG_4 \approx 2{,}315$
   C. $IDCG_2 = 2{,}000$; $IDCG_4 = 3{,}000$
   D. $IDCG_2 = 1{,}000$; $IDCG_4 \approx 1{,}815$

**Câu 36.** Giá trị $NDCG_2$ (tại hạng $2$) và $NDCG_4$ (tại hạng $4$) lần lượt xấp xỉ bao nhiêu?
   A. $NDCG_2 = 0{,}500$; $NDCG_4 \approx 0{,}708$
   B. $NDCG_2 = 1{,}000$; $NDCG_4 \approx 0{,}708$
   C. $NDCG_2 = 0{,}500$; $NDCG_4 \approx 0{,}833$
   D. $NDCG_2 = 0{,}667$; $NDCG_4 \approx 0{,}780$

**Câu 37.** Nhận xét vì sao $NDCG_5$ và $NDCG_6$ trong bảng dữ liệu trên có giá trị **bằng nhau** (khoảng $0{,}792$)?
   A. Vì ở hạng $6$, tài liệu `620` có độ phù hợp $rel_6 = 0{,}0$ nên cả $DCG_6$ lẫn $IDCG_6$ đều không tăng thêm so với hạng $5$.
   B. Vì $\log_2 6$ bằng $\log_2 5$.
   C. Vì công thức $NDCG$ chỉ tính tối đa tới hạng $5$.
   D. Vì từ hạng $5$ trở đi, hệ thống không trừ khấu trừ nữa.

---

### Dạng 4: Tình huống tổng hợp & Phân tích kết quả đánh giá

**Câu 38.** Một nhóm kỹ sư điều chỉnh tham số tìm kiếm để tăng $R$ từ $0{,}60$ lên $0{,}90$, nhưng kéo theo $P$ giảm từ $0{,}80$ xuống $0{,}30$. Nếu tiêu chí chọn mô hình của nhóm là tối đa hóa độ đo $F$, quyết định nào đúng?
   A. Nên giữ cấu hình cũ vì $F_{\text{cũ}} \approx 0{,}6857 > F_{\text{mới}} = 0{,}4500$.
   B. Nên chọn cấu hình mới vì $F_{\text{mới}} = 0{,}60 > F_{\text{cũ}} = 0{,}50$.
   C. Hai cấu hình cho giá trị $F$ bằng nhau ($0{,}70$).
   D. Nên chọn cấu hình mới vì $R = 0{,}90$ cao hơn.

**Câu 39.** Giả sử có 2 hệ truy hồi A và B được thử nghiệm trên cùng tập tài liệu và cùng tập câu truy vấn chuẩn. Ở mọi mức độ thu hồi $R \in \{0{,}1; 0{,}2; \dots; 1{,}0\}$, đường cong $R/P$ trung bình của hệ A đều nằm phía trên đường cong của hệ B. Kết luận nào đúng?
   A. Hệ B hoạt động tốt hơn hệ A ở tất cả các mức thu hồi.
   B. Hệ A hoạt động tốt hơn hệ B vì đường cong của hệ A gần với góc phải–trên hơn ở mọi mức thu hồi.
   C. Không thể so sánh vì chưa tính được $NDCG$.
   D. Hệ A có độ thu hồi thấp hơn hệ B ở mọi ngưỡng.

**Câu 40.** Trong một thí nghiệm đánh giá $R$-precision cho câu truy vấn có $8$ tài liệu phù hợp ($R = 8$), kết quả xếp hạng của hệ thống có $6$ tài liệu phù hợp nằm trong top $8$ và $2$ tài liệu phù hợp nằm ở hạng $12$ và $15$. Nếu hệ thống chỉ trả về đúng $8$ tài liệu đầu tiên, giá trị $P@8$, $R@8$ và $R$-precision lần lượt là bao nhiêu?
   A. Đều bằng nhau và cùng bằng $6/8 = 0{,}75$.
   B. $P@8 = 0{,}75$; $R@8 = 1{,}00$; $R$-precision $= 0{,}75$.
   C. $P@8 = 0{,}60$; $R@8 = 0{,}75$; $R$-precision $= 0{,}75$.
   D. $P@8 = 0{,}75$; $R@8 = 0{,}50$; $R$-precision $= 0{,}625$.

**Câu 41.** Trong công thức $DCG_n = rel_1 + \sum_{i=2}^n \frac{rel_i}{\log_2 i}$, giả sử hai hệ thống cùng trả về 2 tài liệu có độ phù hợp là $1{,}0$ và $0{,}8$ (các vị trí khác đều bằng $0$), trong đó Hệ 1 xếp `1.0` ở hạng 1, `0.8` ở hạng 4; Hệ 2 xếp `1.0` ở hạng 1, `0.8` ở hạng 2. Kết luận nào đúng?
   A. $CG_4$ của hai hệ bằng nhau ($1{,}8$), nhưng $DCG_4(\text{Hệ 2}) = 1{,}80 > DCG_4(\text{Hệ 1}) = 1{,}40$.
   B. $DCG_4$ của hai hệ bằng nhau vì đều chứa đúng 2 tài liệu phù hợp trong top 4.
   C. $CG_4(\text{Hệ 2}) > CG_4(\text{Hệ 1})$.
   D. $DCG_4(\text{Hệ 1}) > DCG_4(\text{Hệ 2})$.

**Câu 42.** Một nhóm nghiên cứu muốn đánh giá tác động của việc thêm thuật toán sửa lỗi chính tả lên một máy tìm kiếm web đang có $10$ triệu người dùng hoạt động mỗi ngày. Cách đánh giá trực tuyến phù hợp nhất theo bài giảng là gì?
   A. Thu thập toàn bộ $10$ triệu người dùng gắn nhãn `0/1` cho hàng tỉ trang web.
   B. Chạy kiểm thử A/B: chuyển ngẫu nhiên khoảng $1\text{--}10\%$ người dùng sang phiên bản có sửa lỗi chính tả và theo dõi tỉ lệ click vào kết quả đầu tiên hoặc trang đầu tiên.
   C. Chạy lại trên tập dữ liệu tĩnh TIME ($425$ tài liệu) và khẳng định chắc chắn cho web.
   D. Chỉ đo kích thước từ vựng rồi suy ra độ hài lòng người dùng.

**Câu 43.** Giả sử trong một danh sách phân hạng, độ thu hồi đạt được ở các tài liệu phù hợp xuất hiện lần lượt là $0{,}25$ (với $P=1{,}0$), $0{,}50$ (với $P=0{,}50$), $0{,}75$ (với $P=0{,}60$), $1{,}00$ (với $P=0{,}40$). Theo quy tắc nội suy trên toàn phần đuôi $P_{\text{interp}}(R_j) = \max_{R \ge R_j} P(R)$ (hoặc trong khoảng chứa điểm cực đại lân cận), vì sao giá trị nội suy tại $R = 0{,}5$ lại được nâng từ $0{,}50$ lên $0{,}60$?
   A. Vì tồn tại một mức thu hồi cao hơn ($R = 0{,}75 > 0{,}50$) nhưng đạt được độ chính xác lớn hơn ($P = 0{,}60 > 0{,}50$).
   B. Vì độ chính xác nội suy luôn phải cộng thêm $0{,}10$ ở mức giữa.
   C. Vì mức $R = 0{,}5$ luôn lấy trung bình cộng của $1{,}0$ và $0{,}2$.
   D. Vì phải lấy giá trị nhỏ nhất bên trái $R = 0{,}5$.

**Câu 44.** Khi sử dụng độ đo $F$, trong trường hợp nào hệ thống đạt $F = 0$ dù tổng số tài liệu trả về là rất lớn (ví dụ trả về $1000$ tài liệu)?
   A. Khi trong $1000$ tài liệu trả về **không có** bất kỳ tài liệu phù hợp nào ($TP = 0 \Rightarrow P = 0, R = 0$).
   B. Khi toàn tập có $1000$ tài liệu phù hợp và hệ trả về đúng cả $1000$ tài liệu đó.
   C. Khi độ chính xác $P = 0{,}5$ và độ thu hồi $R = 0{,}5$.
   D. Khi $R$-precision bằng $0{,}8$.

**Câu 45.** Phát biểu nào sau đây **sai** khi nói về các độ đo đánh giá hệ truy hồi thông tin?
   A. Tại vị trí có tổng số tài liệu trả về bằng đúng tổng số tài liệu phù hợp ($R$), độ chính xác $P$ luôn bằng độ thu hồi $R$ và bằng $R$-độ chính xác.
   B. $NDCG$ phù hợp cho bài toán có nhiều mức độ phù hợp (ví dụ $0, 1, 2, 3$ hoặc thang $[0; 1]$) và nhạy cảm với thứ tự xếp hạng ở các vị trí đầu.
   C. Nếu hệ thống A có $P = 0{,}90$ và $R = 0{,}10$, giá trị độ đo $F$ của hệ A sẽ bằng trung bình cộng $0{,}50$.
   D. Việc gắn nhãn thủ công tốn nhiều công sức đối với các tập tài liệu và tập truy vấn cỡ lớn.

---

## Đáp án và Giải thích chi tiết

| Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án | Câu | Đáp án |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | B | **10** | B | **19** | B | **28** | A | **37** | A |
| **2** | B | **11** | B | **20** | B | **29** | A | **38** | A |
| **3** | B | **12** | B | **21** | A | **30** | A | **39** | B |
| **4** | C | **13** | B | **22** | B | **31** | A | **40** | A |
| **5** | A | **14** | B | **23** | A | **32** | A | **41** | A |
| **6** | B | **15** | B | **24** | B | **33** | A | **42** | B |
| **7** | C | **16** | B | **25** | A | **34** | A | **43** | A |
| **8** | A | **17** | A | **26** | B | **35** | A | **44** | A |
| **9** | B | **18** | B | **27** | A | **36** | A | **45** | C |

### Giải thích từng câu

- **Câu 1 (B):** Độ phù hợp thường là giá trị liên tục trong $[0; 1]$, phụ thuộc chủ quan của người dùng và có thể thay đổi theo thời điểm với cùng một người (Slide 2).
- **Câu 2 (B):** $P = \frac{\text{Số tài liệu trả về và phù hợp}}{\text{Tổng số tài liệu trả về}}$; $R = \frac{\text{Số tài liệu trả về và phù hợp}}{\text{Tổng số tài liệu phù hợp}}$ (Slide 4–5).
- **Câu 3 (B):** Tìm được hầu hết tài liệu phù hợp giúp $R$ cao, nhưng kéo theo nhiều tài liệu rác (không phù hợp) làm $P$ giảm thấp (Slide 6).
- **Câu 4 (C):** Vùng lý tưởng tương ứng với cả $P \to 1$ và $R \to 1$, nằm ở góc phải–trên của đồ thị (Slide 6).
- **Câu 5 (A):** Ngưỡng được đặt tại mỗi vị trí có tài liệu được đánh dấu phù hợp (`x`) trên danh sách phân hạng (Slide 7–9).
- **Câu 6 (B):** Nội suy qua $11$ mức chuẩn $R_j \in \{0{,}0; 0{,}1; \dots; 1{,}0\}$ bằng công thức $P(R_j) = \max_{R_j \le R \le R_{j+1}} P(R)$ (Slide 10).
- **Câu 7 (C):** Đường cong $R/P$ càng gần góc phải–trên thì tại cùng mức thu hồi cho độ chính xác càng cao, phản ánh hiệu suất tốt hơn (Slide 13).
- **Câu 8 (A):** $R$-precision là độ chính xác tại vị trí thứ $R$ trên danh sách phân hạng, với $R$ là tổng số tài liệu phù hợp (Slide 14).
- **Câu 9 (B):** $F = \frac{2PR}{P+R}$ là trung bình điều hòa; khác với trung bình cộng, đòi hỏi cả $P$ và $R$ đều cao thì $F$ mới cao (Slide 15).
- **Câu 10 (B):** Thang sao 1–5 / 1–10, đánh giá từ nhiều người hoặc lượt click chuột tạo ra độ phù hợp liên tục (Slide 16).
- **Câu 11 (B):** $CG_n = \sum_{i=1}^n rel_i$ (Slide 17).
- **Câu 12 (B):** Người dùng chú ý nhiều hơn đến các tài liệu xếp hạng cao, nên từ hạng $i \ge 2$ trở đi độ phù hợp được khấu trừ bởi $1/\log_2 i$ (Slide 18).
- **Câu 13 (B):** $DCG_n = rel_1 + \sum_{i=2}^n \frac{rel_i}{\log_2 i}$ (Slide 18).
- **Câu 14 (B):** $IDCG_n$ là $DCG_n$ tính trên danh sách phân hạng lý tưởng (sắp các tài liệu theo đúng thứ tự độ phù hợp giảm dần) (Slide 19–20).
- **Câu 15 (B):** $NDCG_n = DCG_n / IDCG_n \le 1$ tại mọi hạng $n$ (nằm trong $[0; 1]$), dùng để so sánh công bằng các hệ thống khác nhau (Slide 19–20).
- **Câu 16 (B):** Kiểm thử A/B định hướng ngẫu nhiên $1\text{--}10\%$ người dùng tới biến thể mới và đo sự thay đổi hành vi click chuột (Slide 21).
- **Câu 17 (A):** Đánh giá ngoại tuyến chỉ có hiệu lực trên tập dữ liệu chuẩn, tập câu truy vấn chuẩn và bộ đánh giá phù hợp đã cho (Slide 22–23).
- **Câu 18 (B):** Nếu thiếu tài liệu phù hợp trong danh sách trả về (ví dụ chỉ trả về 5 trên tổng số 6 tài liệu phù hợp), đường cong không thể vươn tới độ thu hồi $100\%$ (Slide 8).
- **Câu 19 (B):** $CG_n$ chỉ cộng dồn không trọng số vị trí, nên không phân biệt được thứ tự trong top $n$.
- **Câu 20 (B):** Nếu top $2$ đã xếp đúng thứ tự lý tưởng (`1.0, 1.0`) thì $DCG_2 = IDCG_2 = 2{,}0 \Rightarrow NDCG_2 = 1{,}00$.
- **Câu 21 (A):** $P = 12/16 = 0{,}75$; $R = 12/24 = 0{,}50$; $F = \frac{2 \times 0{,}75 \times 0{,}50}{0{,}75 + 0{,}50} = \frac{0{,}75}{1{,}25} = 0{,}60$.
- **Câu 22 (B):** Với $R = 5$, ta xét $5$ kết quả đầu tiên của mỗi hệ:
  - Hệ A (`R R N R N`): có $3$ tài liệu phù hợp $\Rightarrow R\text{-precision} = 3/5 = 0{,}60$.
  - Hệ B (`N R N N R`): có $2$ tài liệu phù hợp $\Rightarrow R\text{-precision} = 2/5 = 0{,}40$.
- **Câu 23 (A):** Trong $20$ kết quả có $8$ chữ `R`. Vậy $P = 8/20 = 0{,}40$; $R = 8/10 = 0{,}80$; $F = \frac{2 \times 0{,}40 \times 0{,}80}{0{,}40 + 0{,}80} = \frac{0{,}64}{1{,}20} = \frac{8}{15} \approx 0{,}5333$.
- **Câu 24 (B):** Với $R = 10$, đếm trong $10$ vị trí đầu (`R N R R N   N R N N R`) có $5$ chữ `R` $\Rightarrow R\text{-precision} = 5/10 = 0{,}50$.
- **Câu 25 (A):** Bốn chữ `R` đầu tiên nằm tại các hạng $1, 3, 4, 7$:
  - Hạng $1$: $R = 1/10 = 0{,}10$, $P = 1/1 = 1{,}0000$.
  - Hạng $3$: $R = 2/10 = 0{,}20$, $P = 2/3 \approx 0{,}6667$.
  - Hạng $4$: $R = 3/10 = 0{,}30$, $P = 3/4 = 0{,}7500$.
  - Hạng $7$: $R = 4/10 = 0{,}40$, $P = 4/7 \approx 0{,}5714$.
- **Câu 26 (B):** Trong khoảng $[0{,}2;\, 0{,}3]$, $P$ đạt giá trị lớn nhất là $0{,}7500$ (tại $R = 0{,}30$), nên giá trị nội suy tại $R_2 = 0{,}2$ là $0{,}7500$.
- **Câu 27 (A):** Các tài liệu được cả hai người đánh dấu `1` là `{2, 4, 5}` (3 tài liệu). Giao với tập trả về `{2, 3, 5, 6, 7}` cho $2$ tài liệu đúng là `{2, 5}`.
- **Câu 28 (A):** Với số lượng từ Câu 27: $P = 2/5 = 0{,}40$; $R = 2/3 \approx 0{,}6667$; $F = \frac{2 \times 0{,}4 \times (2/3)}{0{,}4 + 2/3} = \frac{8/15}{16/15} = 0{,}50$.
- **Câu 29 (A):** Các tài liệu có ít nhất một nhãn `1` là `{2, 3, 4, 5, 6, 8, 9}` (7 tài liệu). Giao với tập trả về `{2, 3, 5, 6, 7}` cho $4$ tài liệu đúng là `{2, 3, 5, 6}`.
- **Câu 30 (A):** Với số lượng từ Câu 29: $P = 4/5 = 0{,}80$; $R = 4/7 \approx 0{,}5714$; $F = \frac{2 \times 0{,}8 \times (4/7)}{0{,}8 + 4/7} = \frac{32/35}{48/35} = \frac{2}{3} \approx 0{,}6667$.
- **Câu 31 (A):** $CG_3 = 1{,}0 + 0{,}0 + 0{,}5 = 1{,}50$; $CG_4 = 1{,}50 + 1{,}0 = 2{,}50$.
- **Câu 32 (A):** $DCG_2 = 1{,}0 + \frac{0{,}0}{\log_2 2} = 1{,}000$; $DCG_3 = 1{,}000 + \frac{0{,}5}{\log_2 3} \approx 1{,}000 + \frac{0{,}5}{1{,}585} \approx 1{,}3155$.
- **Câu 33 (A):** $DCG_4 = DCG_3 + \frac{1{,}0}{\log_2 4} \approx 1{,}3155 + \frac{1{,}0}{2{,}0} \approx 1{,}8155$.
- **Câu 34 (A):** Sắp xếp lại $6$ giá trị độ phù hợp theo thứ tự giảm dần được: `1.0, 1.0, 0.5, 0.5, 0.0, 0.0`.
- **Câu 35 (A):** Trên danh sách lý tưởng:
  - $IDCG_2 = 1{,}0 + \frac{1{,}0}{\log_2 2} = 2{,}000$.
  - $IDCG_4 = 2{,}000 + \frac{0{,}5}{\log_2 3} + \frac{0{,}5}{\log_2 4} \approx 2{,}000 + 0{,}3155 + 0{,}250 = 2{,}5655$.
- **Câu 36 (A):** $NDCG_2 = \frac{1{,}000}{2{,}000} = 0{,}500$; $NDCG_4 \approx \frac{1{,}8155}{2{,}5655} \approx 0{,}7077 \approx 0{,}708$.
- **Câu 37 (A):** Khi tài liệu ở hạng $6$ có $rel_6 = 0{,}0$, phần cộng thêm $\frac{0}{\log_2 6} = 0$, nên $DCG_6 = DCG_5 \approx 2{,}031$ và $IDCG_6 = IDCG_5 \approx 2{,}5655$, suy ra $NDCG_6 = NDCG_5 \approx 0{,}792$.
- **Câu 38 (A):** $F_{\text{cũ}} = \frac{2 \times 0{,}8 \times 0{,}6}{0{,}8 + 0{,}6} = \frac{0{,}96}{1{,}40} \approx 0{,}6857$; $F_{\text{mới}} = \frac{2 \times 0{,}3 \times 0{,}9}{0{,}3 + 0{,}9} = \frac{0{,}54}{1{,}20} = 0{,}4500$. Vậy cấu hình cũ tốt hơn theo độ đo $F$.
- **Câu 39 (B):** Đường cong $R/P$ nằm cao hơn (gần góc phải–trên hơn) tại mọi mức thu hồi chứng tỏ hệ A đạt độ chính xác cao hơn ở mọi mức thu hồi.
- **Câu 40 (A):** Khi cắt tại đúng hạng $R = 8$, số lượng trả về bằng tổng số tài liệu phù hợp ($8$), nên $P@8 = \frac{6}{8} = 0{,}75$, $R@8 = \frac{6}{8} = 0{,}75$, và $R\text{-precision} = \frac{6}{8} = 0{,}75$.
- **Câu 41 (A):** $CG_4$ của cả hai hệ đều là $1{,}0 + 0{,}8 = 1{,}8$. Nhưng $DCG_4(\text{Hệ 2}) = 1{,}0 + \frac{0{,}8}{\log_2 2} = 1{,}80$, lớn hơn $DCG_4(\text{Hệ 1}) = 1{,}0 + \frac{0{,}8}{\log_2 4} = 1{,}40$.
- **Câu 42 (B):** Với hệ đã triển khai có hàng triệu người dùng thực tế, kiểm thử A/B trên $1\text{--}10\%$ lưu lượng là cách đánh giá trực tuyến phù hợp nhất (Slide 21).
- **Câu 43 (A):** Bản chất của nội suy đường cong $R/P$ là lấy độ chính xác cực đại có thể đạt được tại mức thu hồi từ $R_j$ trở lên (trong khoảng xét tới đỉnh cao hơn kế tiếp), tránh hiện tượng răng cưa khi $P$ tăng nhẹ ở mức $R$ cao hơn.
- **Câu 44 (A):** Khi không có tài liệu phù hợp nào được trả về ($TP = 0$), cả $P = 0$ và $R = 0$, dẫn tới $F = 0$.
- **Câu 45 (C):** Sai vì $F$ là trung bình điều hòa, không phải trung bình cộng: với $P = 0{,}90$ và $R = 0{,}10$, $F = \frac{2 \times 0{,}9 \times 0{,}1}{0{,}9 + 0{,}1} = 0{,}18 \ne 0{,}50$.
