# Kiểm tra bảo mật trên bản production

Ngày 03/12/2026, Windows, MySQL thử và Chromium. Bản dựng Next.js chạy bằng `next start` trên cổng 3193, sau proxy HTTPS cục bộ tại 127.0.0.1:3194. Chứng chỉ thử chỉ dùng cho loopback. Trình duyệt dùng tài khoản sinh viên thử riêng và đăng nhập qua biểu mẫu thật.

| Hạng mục | Kết quả quan sát |
| --- | --- |
| Header HTTP | `curl -I /dang-nhap` qua HTTPS thành công. Bảy đường dẫn công khai, cần đăng nhập hoặc không tồn tại cùng trả `nosniff`, `DENY`, `no-referrer`, Permissions-Policy và HSTS với max-age 31536000. |
| CSP của tài liệu HTML | Bốn trang HTML dùng nonce riêng theo phản hồi. Script dựng từ máy chủ khớp nonce. CSP chặn nhúng khung và object, giới hạn base và đích gửi form về cùng origin. Không có unsafe-eval. Chỉ style-src được phép dùng unsafe-inline. |
| Cookie sau khi đăng nhập | Chromium nhận cả `sfs_access` tại `/` và `sfs_refresh` tại `/api/auth`. Cả hai có HttpOnly, Secure và SameSite=Lax. Truy cập thông tin phiên trả 200. |
| Kiểm Origin khi ghi | Với cùng phiên thử, yêu cầu đăng xuất thiếu Origin trả 403 và phiên vẫn đọc được. Đăng xuất từ đúng origin trả 200, lần đọc phiên sau đó trả 401. |
| Giới hạn tần suất | Hồi quy `auth-rate-limit.test.ts` và `auth-login-throttle.test.ts` nằm trong `npm run check`. Bộ HTTP/MySQL tuần 8 đạt 17/17 nhóm. Trên tài khoản thử, 30 yêu cầu đầu nằm trong hạn mức, yêu cầu thứ 31 trả 429. Yêu cầu sai Origin không tiêu lượt. |

**Cách chạy lại.** Sau khi dựng và khởi động bản production trong môi trường thử, chạy `node scripts/verify-week13-security-http.mjs --production --base-url <origin-HTTPS-loopback>`. Để kiểm cookie và phiên, chạy `node scripts/verify-production-session.mjs` với `APP_URL` trỏ đến origin đó, `NODE_EXTRA_CA_CERTS` trỏ đến chứng chỉ loopback và hai biến `ASTRA_TEST_LOGIN`, `ASTRA_TEST_PASSWORD` của tài khoản thử. Mã đăng nhập thử có dạng `ASTRA3-` nối 12 chữ số hex. Tài khoản dùng trong lần kiểm này đã được vô hiệu hóa.

Kết quả trên xác nhận bản production ở máy thử. Khi triển khai lên tên miền của trường, chứng chỉ và proxy của tên miền đó cần được kiểm riêng.
