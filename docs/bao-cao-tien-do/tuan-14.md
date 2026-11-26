# Tuần 14 · Triển khai và khôi phục dữ liệu

Ngày 10–11/11/2026, website đã chạy trên Docker Compose cùng MySQL. Sinh viên mở được phiếu khảo sát. Quản trị viên đăng nhập qua HTTPS và xác nhận bằng mã TOTP.

Đã khôi phục bản sao sang một môi trường riêng. Cả 46 bảng và 811 dòng khớp với dữ liệu nguồn. Tài khoản sinh viên tải lại được tệp đính kèm và mã SHA-256 của tệp khớp với bản gốc. [Kiểm tra triển khai](../assets/tuan-14/deployment-smoke.json) · [Kiểm tra dữ liệu](../assets/tuan-14/fr-103-full-app.json) · [Kiểm tra tải tệp](../assets/tuan-14/fr-103-restored-web.json)
