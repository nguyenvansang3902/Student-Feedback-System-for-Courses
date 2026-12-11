# Phiếu đánh giá khả dụng SUS

Mã người tham gia __________________ · Vai trò __________________ · Thiết bị __________________

Điền ngay sau khi làm các nhiệm vụ, trước khi trao đổi với người hướng dẫn. Chọn một mức cho mỗi phát biểu. Mức 1 là hoàn toàn không đồng ý, 2 là không đồng ý, 3 là trung lập, 4 là đồng ý, 5 là hoàn toàn đồng ý.

| STT | Phát biểu | Điểm từ 1 đến 5 |
| ---: | --- | --- |
| 1 | Tôi nghĩ mình muốn sử dụng hệ thống này thường xuyên. | ____ |
| 2 | Tôi thấy hệ thống này phức tạp quá mức cần thiết. | ____ |
| 3 | Tôi thấy hệ thống này dễ sử dụng. | ____ |
| 4 | Tôi nghĩ mình cần người có chuyên môn kỹ thuật hỗ trợ để sử dụng được hệ thống này. | ____ |
| 5 | Tôi thấy các chức năng của hệ thống này phối hợp tốt với nhau. | ____ |
| 6 | Tôi nghĩ hệ thống này có quá nhiều chỗ thiếu nhất quán. | ____ |
| 7 | Tôi nghĩ phần lớn mọi người có thể học cách sử dụng hệ thống này rất nhanh. | ____ |
| 8 | Tôi thấy hệ thống này rất bất tiện khi sử dụng. | ____ |
| 9 | Tôi cảm thấy tự tin khi sử dụng hệ thống này. | ____ |
| 10 | Tôi phải học nhiều thứ trước khi có thể bắt đầu sử dụng hệ thống này. | ____ |

Khi có phiếu thật, nhập mã và 10 đáp án theo thứ tự vào một bản sao của [mẫu CSV](sus_mau_trong.csv). Từ thư mục dự án, chạy `node docs/danh_gia/tinh_sus.mjs du-lieu.csv`. Với mỗi câu lẻ, đóng góp bằng điểm chọn trừ 1. Với mỗi câu chẵn, đóng góp bằng 5 trừ điểm chọn. Tổng các đóng góp nhân 2,5 cho điểm SUS trên thang 0–100. Báo cáo điểm theo người, trung bình và độ lệch chuẩn mẫu khi có từ hai phiếu.

Bản dịch đi theo thứ tự mười phát biểu của thang SUS. Trạng thái dữ liệu: **chưa thu thập**. [Brooke, J. (1996), SUS: A Quick and Dirty Usability Scale](https://doi.org/10.1201/9781498710411-35)
