# Khảo sát và phản hồi về môn học

Website tiếng Việt giúp trường đại học tổ chức khảo sát học phần, tiếp nhận phản hồi và theo dõi việc cải tiến sau khảo sát. Sinh viên làm phiếu theo lớp được mời. Phòng Đào tạo kiểm tra dữ liệu, Lãnh đạo phê duyệt đợt, còn cán bộ đảm bảo chất lượng tổng hợp và công bố kết quả. Mỗi vai trò nhìn thấy dữ liệu trong phạm vi được cấp.

**Bắt đầu từ đây:** [Tải bản bàn giao v1.0.0](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/releases/tag/v1.0.0) · [Hướng dẫn chạy và thực hành cả 10 vai trò (TXT)](HUONG_DAN_CHAY_VA_10_VAI_TRO.txt)

![Trang tổng quan của sinh viên trên bản nghiệm thu](docs/astra/anh/astra-4/tai-khoan-sinh-vien.webp)

## Chạy bản demo trên máy mới

1. Cài **Node.js 24** và **Docker** có Compose v2. Nếu dùng Docker Desktop, bật chế độ Linux containers và đợi engine chạy.
2. Giải nén bản ZIP, mở terminal tại thư mục chứa `package.json`, sau đó chạy lệnh dưới đây. Lần đầu cần Internet để tải thư viện và image.

   ```sh
   node scripts/start-demo-compose.mjs
   ```

3. Khi terminal in địa chỉ, mở [trang đăng nhập](http://127.0.0.1:3014/dang-nhap). Dùng **SVKS** với mật khẩu demo **DemoKS** rồi chọn **Khảo sát của tôi**. Để thử góc nhìn quản lý, đăng xuất, đăng nhập bằng **LDKS** rồi chọn **Báo cáo**. Email thử được gửi đến [hộp thư Mailpit cục bộ](http://127.0.0.1:8034).

Lệnh khởi động tự tạo cấu hình, áp dụng migration và nạp dữ liệu giả. Để dừng demo và giữ dữ liệu, chạy:

```sh
docker compose --env-file .local/week14-demo/.env -f compose.demo.yml -p sfs-week14-demo stop
```

Lần sau mở Docker và chạy lại lệnh `node` từ cùng thư mục. Cấu hình riêng nằm ở `.local/week14-demo/.env`. Các volume Docker giữ cơ sở dữ liệu và tệp đính kèm.

## Từ khảo sát đến cải tiến

- **Tổ chức đợt:** cán bộ đảm bảo chất lượng chuẩn bị mẫu mặc định, chọn học kỳ, năm học, phạm vi và lịch. Phòng Đào tạo xác nhận dữ liệu trước khi Lãnh đạo xét duyệt.
- **Thu phiếu và công bố:** sinh viên trả lời một lần cho mỗi nhiệm vụ. Ở mức ứng dụng, câu trả lời khảo sát được lưu tách khỏi tài khoản nộp. Hệ thống kiểm ngưỡng mẫu và xử lý góp ý tự luận trước khi công bố.
- **Tiếp nhận phản hồi:** sinh viên có thể gửi một phản hồi riêng để theo dõi tiến độ và nhận trả lời. Đơn vị phụ trách tiếp nhận theo loại phản hồi. Hồ sơ Thanh tra có quyền truy cập riêng.
- **Đọc và sử dụng kết quả:** giảng viên và người quản lý tra cứu theo lớp, bộ môn hoặc khoa thuộc phạm vi được cấp. Người có quyền có thể xuất CSV, Excel, PDF và theo dõi giải trình cải tiến.

## Tài khoản demo (dev)

Chín tài khoản bên dưới dùng mật khẩu ban đầu `DemoKS` trên bản demo cục bộ. Quản trị viên được tạo riêng. [Hướng dẫn thực hành và kết quả mong đợi](HUONG_DAN_CHAY_VA_10_VAI_TRO.txt)

| Vai trò | Tài khoản | Màn hình nên mở đầu tiên |
| --- | --- | --- |
| Sinh viên | SVKS | Khảo sát của tôi |
| Giảng viên | GVKS | Kết quả khảo sát |
| Trưởng bộ môn | TBMKS | Giải trình cải tiến |
| Trưởng khoa | TKKS | Báo cáo |
| Cán bộ đảm bảo chất lượng | DBCLKS | Mẫu phiếu khảo sát |
| Phòng Đào tạo | PDTKS | Đợt khảo sát |
| Lãnh đạo | LDKS | Đợt khảo sát hoặc Báo cáo |
| Phòng Khảo thí | KTKS | Kết quả khảo sát |
| Thanh tra | TTKS | Hồ sơ Thanh tra |
| Quản trị viên | Mã tự đặt | Người dùng |

### Tạo ADMIN và dùng giao diện quản trị

Khi demo đang chạy, thực hiện lệnh sau trong terminal, nhập thông tin theo lời nhắc rồi đăng nhập bằng tài khoản vừa tạo. Hoàn tất thiết lập xác thực hai bước trước khi vào mục quản trị. [Các bước thiết lập TOTP](HUONG_DAN_CHAY_VA_10_VAI_TRO.txt)

```sh
docker compose --env-file .local/week14-demo/.env -f compose.demo.yml -p sfs-week14-demo exec web node node_modules/tsx/dist/cli.mjs scripts/admin-console.ts create
```

## Kiểm tra

Ứng dụng dùng Next.js, TypeScript, Prisma và MySQL. Docker Compose chạy thêm Mailpit và tiến trình xử lý lịch khảo sát, email. Bộ kiểm dùng Vitest và Playwright. Trên môi trường phát triển đã cài thư viện và cấu hình, chạy `npm run check`. Phần kiểm đầu cuối dùng database thử riêng. [Vận hành và khôi phục](docs/VAN_HANH_TUAN_14.md) · [Kiến trúc](docs/KIEN_TRUC.md)

Bản nghiệm thu ASTRA-4 có **2.288 kiểm thử đạt, 1 bỏ qua**, **10/10** ca đầu cuối và **3/3** ca chạy trên bản production. Đã kiểm khôi phục 46 bảng. Lần kiểm phụ thuộc khi nghiệm thu ghi nhận 5 cảnh báo mức vừa trong chuỗi thư viện Excel, 0 mức cao và 0 nghiêm trọng. [Báo cáo nghiệm thu](docs/astra/ASTRA_4.md) · [Hạn chế đã ghi nhận](docs/HAN_CHE.md)

## Mở lại dự án hằng ngày trên Windows

Với bản demo tải từ ZIP, dùng lệnh ở mục **Chạy bản demo trên máy mới**. Với môi trường phát triển đã thiết lập ở cổng 3000, mở Docker Desktop rồi chạy [KHOI_DONG_DU_AN.cmd](KHOI_DONG_DU_AN.cmd). Hai môi trường có dữ liệu và cổng riêng.

## Tài liệu của nhóm

[Hướng dẫn có ảnh](docs/HUONG_DAN_SU_DUNG.md) · [Ma trận quyền](docs/MA_TRAN_QUYEN.md) · [Kịch bản trình diễn](docs/DEMO_KICH_BAN.md) · [Tổng kết 15 tuần](docs/KE_HOACH_15_TUAN.md) · [Ghi chú phiên bản](CHANGELOG.md)
