# Kịch bản trình diễn UI-D

Dùng dữ liệu giả trong môi trường demo để trình bày luồng khảo sát, kết quả, phản hồi và Thanh tra. Các đợt, lớp và hồ sơ dùng trong kịch bản có dấu DEMO. Tài khoản dùng mã hiện có, email thuộc miền `.invalid` và tên tiếng Việt giả.

Các tài khoản đại diện đuôi `KS` dùng mật khẩu mẫu `DemoKS`. Các mã bổ sung như `DEMO-GV00003`, `DEMO-GV00004` và `DEMO-TT-XUNG-DOT` dùng mật khẩu mẫu cũ `Demo2026!HocTap` nếu chưa được đổi riêng.

## Chuẩn bị

1. Mở Docker Desktop và chạy `node scripts/start-demo-compose.mjs` từ thư mục dự án để mở môi trường demo. Địa chỉ website là [127.0.0.1:3014](http://127.0.0.1:3014). Xem mục tài khoản mẫu trong [README](../README.md).
2. Với môi trường demo cục bộ riêng đã có schema, dùng `npm.cmd run seed` hoặc `npm.cmd run db:seed`. Seed giữ mật khẩu, quyền và trạng thái của tài khoản đang có. Khi cần diễn tập đúng các mốc, dùng môi trường demo mới vì chạy lại seed giữ thời gian và lịch sử đã tạo.
3. Quản trị viên demo được tạo riêng bằng `npm.cmd run admin:create` trên database demo, với email `.invalid` và mật khẩu riêng. Đăng nhập và hoàn tất TOTP trước khi thuyết trình. [Hướng dẫn Quản trị](../README.md#tạo-admin-và-dùng-giao-diện-quản-trị)

Chạy kiểm tính lặp trên database thử UI-D riêng. Lần một chạy `npm.cmd run seed`, lưu kết quả từ `node_modules/.bin/tsx.cmd scripts/verify-ui-demo.ts`. Sau lần seed thứ hai, dùng tùy chọn `--compare <snapshot.json>`. Trình kiểm đọc `UI_DEMO_DATABASE_URL` và đối chiếu danh tính máy chủ theo `UI_DEMO_SERVER_UUID` khi URL trùng `DATABASE_URL`. Thực hiện hai lượt liên tiếp trước khi mở web hoặc scheduler để các thao tác phiên và tác vụ theo giờ không làm thay đổi dữ liệu cần đối chiếu.

## Thứ tự trình bày

| Mã | Người trình diễn | Màn hình và quan sát |
| --- | --- | --- |
| S1 | `DBCLKS`, `SVKS` | ĐBCL mở **Đợt khảo sát** tại `/dot-khao-sat`, chọn “Khảo sát trải nghiệm học phần”. So sánh 48/80 lượt toàn đợt với lớp 18/20 và lớp 5/20. Sinh viên mở **Khảo sát của tôi** tại `/khao-sat` để xem nhiệm vụ có thể làm. |
| S2 | `LDKS`, `DEMO-GV00003` | Mở **Kết quả khảo sát** tại `/ket-qua`, chọn “Kết quả khảo sát giữa kỳ”. Đối chiếu điểm các lớp. Giảng viên có lớp điểm thấp mở **Giải trình** tại `/giai-trinh`. |
| S3 | `DEMO-GV00004` | Từ đợt S2, chọn lớp `DEMO-UI-D-LHP04`. Kiểm tra thông báo thiếu mẫu và việc ẩn điểm, phân bố câu trả lời. |
| S4 | `PDTKS` | Mở **Đợt khảo sát**, chọn “Khảo sát thực hành chuyên đề” đang chờ xác nhận dữ liệu. Xem cảnh báo trong **Kiểm tra dữ liệu**. |
| S5 | `PDTKS`, `KTKS`, `DBCLKS` | Mở **Phản hồi** tại `/phan-hoi`. Phòng Đào tạo xem “Đề nghị xác nhận lịch học bù” và hạn xử lý. Khảo thí xem “Hỏi về hướng dẫn vào phòng thi” quá hạn. ĐBCL xem “Phản hồi về lịch thực hành trùng giờ” đã chuyển cấp và mở lịch sử. Scheduler có thể chuyển cấp thêm theo thời hạn thực tế. |
| S6 | `TTKS`, `DEMO-TT-XUNG-DOT` | Mở **Hồ sơ Thanh tra** tại `/thanh-tra`. Dùng bộ lọc để xem tiếp nhận, xác minh, kết luận, thông báo, đóng, từ chối và chuyển lại. Mở “Xác minh cách tổ chức khảo sát” bằng tài khoản Thanh tra thông thường, sau đó kiểm bằng tài khoản dạy lớp DEMO-UID-XUNG-DOT để thấy giới hạn do xung đột lợi ích. |
| S7 | `TTKS` | Mở **Cảnh báo bất thường khảo sát** tại `/thanh-tra/bat-thuong`, chọn “Đợt có cảnh báo khảo sát”. Xem tỉ lệ phiếu đồng nhất 70% và trạng thái chờ xem xét. |
| S8 | Đại diện 10 vai trò | Vào `/tai-khoan` và đối chiếu “Việc cần làm” theo vai trò. Xem bảng mã mẫu bên dưới. |

| Vai trò | Mã trình diễn |
| --- | --- |
| Sinh viên | `SVKS` |
| Giảng viên | `GVKS` |
| Trưởng bộ môn | `TBMKS` |
| Trưởng khoa | `TKKS` |
| Đảm bảo chất lượng | `DBCLKS` |
| Lãnh đạo | `LDKS` |
| Phòng Đào tạo | `PDTKS` |
| Phòng Khảo thí | `KTKS` |
| Phòng Thanh tra | `TTKS` |
| Quản trị | Mã riêng đã tạo bằng CLI trên database demo |

Các đoạn nhận xét, tiêu đề và tên lớp trong kịch bản đều là dữ liệu giả. Trình diễn trên một môi trường chỉ dành cho demo.
