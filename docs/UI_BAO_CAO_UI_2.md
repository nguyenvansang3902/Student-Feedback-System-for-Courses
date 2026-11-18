# Báo cáo UI-2 · Trang công khai, xác thực và nhận diện

Người dùng nghiệm thu UI-D và yêu cầu bắt đầu UI-2. Giai đoạn này thực hiện trên nhánh `ui/nang-cap-giao-dien`, với màu teal và hổ phách A cùng phông Be Vietnam Pro đã chốt. [Báo cáo UI-D](UI_BAO_CAO_UI_D.md) · [Phạm vi UI-2](UI_NANG_CAP_PROMPT.md#8-quy-trình-theo-giai-đoạn-mỗi-giai-đoạn-dừng-và-chờ-lệnh)

## Thay đổi

| Phạm vi | Thay đổi và nơi kiểm |
| --- | --- |
| Trang chủ | `src/app/page.tsx` đưa hai nút đăng nhập và kích hoạt lên đầu. Các mục Chức năng, Cách hoạt động và Quyền riêng tư mô tả các luồng đã có. `src/components/design/public-hero.tsx` vẽ minh họa phiếu trên điện thoại, hội thoại, biểu đồ và tấm khiên. |
| Đăng nhập và cấp lại mật khẩu | `src/components/auth/auth-shell.tsx` dùng bố cục hai cột trên màn rộng, ưu tiên biểu mẫu ở màn hẹp. `auth-form.tsx` và `auth-notice.tsx` trình bày nhãn, hướng dẫn và thông báo theo trạng thái. Các ô có nhãn bên ngoài, nút hiện mật khẩu và thuộc tính tự điền theo mục đích. |
| Kích hoạt và 2FA | `src/components/auth/auth-illustration.tsx` vẽ minh họa cho đăng nhập, kích hoạt và xác thực. `mfa-form.tsx` trình bày mã QR, bộ đếm, một ô mã xác minh có bàn phím số và mã khôi phục theo lưới. Các trang `/bao-mat/thiet-lap`, `/bao-mat/xac-thuc` và `/bao-mat/chu-ky` dùng chung cách trình bày. |
| Lỗi và thiếu quyền | `src/app/not-found.tsx`, `src/app/khong-co-quyen/page.tsx`, `src/app/error.tsx` và `src/app/global-error.tsx` dùng các thành phần trong `src/components/design/` để chỉ rõ cách quay về hoặc thử lại. Mẫu lỗi dùng bản hiển thị nhẹ để hạn chế tác động tới kích thước tải của các trang. |
| Nhận diện trình duyệt | `src/app/layout.tsx` đặt màu thanh trình duyệt và mẫu tiêu đề tab. `src/app/icon.svg` và `src/app/apple-icon.png` cung cấp biểu tượng SVG và PNG 180×180. Ảnh chia sẻ tĩnh kích thước 1200×630 nằm ở `src/app/anh-chia-se/opengraph-image.png`. |

[Hai mẫu biểu tượng KS](ui/bieu-tuong-ks.html) để người dùng chọn. Mẫu A dùng bong bóng và dấu tích, mẫu B dùng bong bóng và ba cột. Website, favicon và ảnh chia sẻ đang dùng dấu chữ KS. [Ảnh hai mẫu](ui/sau/UI-2/ks-preview.jpg)

## Câu chữ giao diện

- Trang chủ dùng “Khảo sát và phản hồi về môn học” để nêu mục đích, tiếp theo là “Đăng nhập” và “Kích hoạt tài khoản”. Ba thẻ chức năng dùng nhãn “Khảo sát môn học”, “Phản hồi môn học” và “Tài khoản và bảo mật”. Hướng dẫn công khai nhắc sinh viên ở các thao tác dành cho sinh viên, dùng tên chức năng ở các mục dùng chung.
- Trang đăng nhập dùng nhãn “Tài khoản hoặc email” và hướng dẫn liên hệ đơn vị quản lý khi chưa được cấp. Trang kích hoạt và đặt lại mật khẩu nói rõ thao tác qua liên kết email. Trạng thái thiếu hoặc hết hạn liên kết cho phép “Yêu cầu liên kết mới”.
- Xác thực hai bước dùng “Mã xác minh” và “Mã khôi phục”, kèm hướng dẫn khác nhau khi đổi chu kỳ, xác minh hoặc lưu mã. Thông tin về QR, thời gian còn lại và mã khôi phục nằm cùng thao tác liên quan.
- Màn thiếu quyền hướng dẫn liên hệ đơn vị quản lý hoặc trở về tổng quan. Màn 404 hướng dẫn mở trang chủ. Màn lỗi tải cho phép “Thử lại” và “Về trang chủ”.

[Thuật ngữ và cách viết dùng chung](UI_MICROCOPY.md)

## Kiểm thử và hiệu năng

Bản ứng dụng được kiểm ngày 18/11/2026 là `54450a7036df79c61c0c939b2ed6a717d826ec1e`. Bản production dùng Next.js standalone. Luồng xác thực bằng tài khoản demo và sáu ca Playwright chạy trên máy chủ development với MySQL thử. Bản production từ chối tài khoản `@demo.invalid` theo chính sách đã có.

```text
Test Files  97 passed (97)
     Tests  2209 passed | 1 skipped (2210)
Duration   14.82s

6 passed (5.9m)
```

Ca bị bỏ qua do quyền tạo symlink trên Windows. Playwright đi qua các ca cũ về tài khoản, mười vai trò, khảo sát, phản hồi và UC-GOLD. [Đầu ra kiểm hồi quy](ui/sau/UI-2/regression.json)

- **Chrome 157.0.8103.79 và Edge:** mỗi trình duyệt kiểm bảy màn công khai ở 320, 360, 768 và 1440 px. Cả 56 lượt axe không báo lỗi và không tràn ngang. Kiểm thêm 35 lượt trên Chromium với 390 px, 1280 px, mô phỏng bố cục khi phóng to 200% và tăng cỡ chữ gốc lên 200%. [Chrome](ui/sau/UI-2/chrome.json) · [Edge](ui/sau/UI-2/edge.json) · [Kích thước bổ sung](ui/sau/UI-2/responsive.json)
- **Trợ năng và nhận diện:** viền hai ô đăng nhập đạt 3,76:1. Chữ phụ thấp nhất trong 18 mẫu ở bảy màn đạt 7,22:1. Tab lần lượt qua hai ô đăng nhập, focus hiện và không bị che. Chế độ giảm chuyển động đưa thời lượng transition về 0 trên 21 nút và liên kết đo được. Đăng nhập tải tài nguyên cùng nguồn. Bảy màn công khai có một H1, một title theo mẫu và `lang="vi"`. Ba tài nguyên favicon, biểu tượng chạm và ảnh chia sẻ tải thành công, cùng nguồn. Style guide trả 404 trên production. [Chuyển động, tương phản và title](ui/sau/UI-2/motion-contrast.json)
- **2FA:** tạo ADMIN thử qua console, thiết lập TOTP theo chu kỳ 60 giây, nhận đủ mười mã khôi phục và vào được Quản trị. Trên phiên mới, biểu mẫu dùng một ô mã có `one-time-code` và `inputmode="numeric"`, chuyển qua lại được với ô mã khôi phục. Bốn trạng thái đã chụp qua axe, có một H1 và không tràn ngang. QR, khóa và mã khôi phục đã che trong ảnh. Phiên ADMIN thử đã được thu hồi. [Kiểm 2FA](ui/sau/UI-2/mfa.json)
- **Lỗi 500:** bản production thử riêng thêm một route mô phỏng lỗi tải trên máy chủ. Phản hồi tài liệu đầu là HTTP 500. Nút Thử lại có vòng focus và gửi yêu cầu dựng lại. Lỗi chủ động vẫn hiện sau lượt thử. Nút Về trang chủ hoạt động. Trình duyệt chỉ nhận thông báo chung, axe không báo lỗi ở 360 px. Khi route thử chưa có metadata, tab dùng tiêu đề mặc định của hệ thống. [Kiểm màn 500](ui/sau/UI-2/error-500.json)

| Chỉ số Lighthouse mobile trang chủ | UI-0 | UI-2 | Mục tiêu |
| --- | ---: | --- | ---: |
| Accessibility | 95 | 100 / 100 / 100 | ≥ 95 |
| Performance | 85 | 100 / 100 / 100 | ≥ 90 |
| LCP | 909,92 ms | 766,22 / 772,29 / 770,90 ms | < 2.500 ms |
| CLS | 0 | 0 / 0 / 0 | < 0,1 |

Lighthouse 13.6.0 đo mobile mặc định ở trang chủ qua loopback. JavaScript so theo cùng cách dựng và đo gzip mức 9 với UI-0. Cả 56 route chung nằm dưới giới hạn tăng 10%. Mức cao nhất là 5,26% thô và 7,196% gzip. Trang chủ tăng 1,91% gzip, đăng nhập tăng 5,94% gzip. Màn thiếu quyền và style guide là route riêng mới. Màn lỗi 500 dùng trong ngữ cảnh lỗi của route hiện có. [Baseline hiệu năng UI-0](ui/baseline-performance.json) · [Ba lượt Lighthouse](ui/sau/UI-2/lighthouse.json) · [So sánh JavaScript](ui/sau/UI-2/javascript.json)

## Ảnh trước và sau

| Màn hình | Ảnh trước UI-2 | Ảnh sau để đối chiếu |
| --- | --- | --- |
| Trang chủ | [Trước 1440 px](ui/truoc/cong_khai--trang-chu--1440.jpg) | [1440 px](ui/sau/UI-2/home-1440.jpg) · [360 px](ui/sau/UI-2/home-360.jpg) |
| Đăng nhập | [Trước 1440 px](ui/truoc/cong_khai--dang-nhap--1440.jpg) | [1440 px](ui/sau/UI-2/login-1440.jpg) · [360 px](ui/sau/UI-2/login-360.jpg) |
| Kích hoạt | [Trước 390 px](ui/truoc/cong_khai--kich-hoat--390.jpg) | [360 px](ui/sau/UI-2/activation-360.jpg) |
| Quên mật khẩu | [Trước 390 px](ui/truoc/cong_khai--quen-mat-khau--390.jpg) | [360 px](ui/sau/UI-2/forgot-360.jpg) |
| Đặt lại mật khẩu | [Trước 390 px](ui/truoc/cong_khai--dat-lai-mat-khau--390.jpg) | [360 px](ui/sau/UI-2/reset-without-token-360.jpg) |
| Xác thực hai bước | [Trước 390 px](ui/truoc/admin--bao-mat-xac-thuc--390.jpg) | [Xác thực 360 px](ui/sau/UI-2/mfa-verify-360.jpg) · [Thiết lập 1440 px](ui/sau/UI-2/mfa-setup-masked-1440.jpg) · [Khôi phục 360 px](ui/sau/UI-2/mfa-recovery-masked-360.jpg) |
| Thiếu quyền | Màn hình mới | [1440 px](ui/sau/UI-2/forbidden-1440.jpg) |
| Không tìm thấy | [Trước 390 px](ui/truoc/cong_khai--404--390.jpg) | [360 px](ui/sau/UI-2/not-found-360.jpg) |
| Lỗi tải trang | Màn hình mới | [360 px](ui/sau/UI-2/500-360.jpg) |

Toàn bộ `docs/ui/` có 19.981.548 byte trên bản lưu. Ảnh JPEG giữ nguyên khung tại thời điểm chụp. JSON baseline chỉ được nén cách trình bày, các giá trị đã đối chiếu với bản Git.

## Rubric tự rà

Điểm tự rà theo thang 1–5 dựa trên ảnh và lượt kiểm ở trên. R1 thứ bậc, R2 khoảng cách, R3 tương phản, R4 nhất quán, R5 trạng thái, R6 phản hồi thao tác, R7 responsive, R8 thị giác, R9 câu chữ, R10 tốc độ cảm nhận. R10 của trang chủ có đối chiếu Lighthouse. Các màn còn lại chấm theo quan sát trên bản chạy thử. Phép thử 5 giây là tự quan sát ảnh.

| Màn hình | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | Quan sát sau 5 giây |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Trang chủ | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 5 | 4 | 5 | Nhận ra website khảo sát môn học và hai hành động chính. Minh họa ở dưới nút trên điện thoại. |
| Đăng nhập | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy hai ô có nhãn và nút đăng nhập. Cột minh họa nhường chỗ cho biểu mẫu ở 360 px. |
| Kích hoạt | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhận ra thao tác nhập email để xin liên kết kích hoạt. |
| Quên mật khẩu | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy nơi nhập email và nút gửi liên kết đặt lại. |
| Đặt lại mật khẩu | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Khi thiếu liên kết, thông báo nằm trước nút yêu cầu liên kết mới. |
| Xác thực hai bước | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy ngay mục kết nối hoặc ô nhập mã. QR và bộ đếm nằm trong cùng khối. |
| Thiếu quyền | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Nhận ra thiếu quyền và lối về tổng quan tài khoản. |
| Không tìm thấy | 5 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Nhận ra liên kết lỗi và thấy ngay nút về trang chủ. |
| Lỗi tải trang | 5 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Thấy trạng thái không tải được và hai hướng xử lý. |

## Phạm vi nghiệm thu

- `/khong-co-quyen` là địa chỉ xem màn thiếu quyền. Các luồng phân quyền tiếp tục dùng cơ chế từ chối hiện hành. Nối mẫu 403 vào từng điểm từ chối cần xem xét thay đổi điều hướng và mã HTTP. [Đề xuất](UI_DE_XUAT.md#màn-hình-thiếu-quyền-ở-ui-2)
- Windows Code Integrity chặn Firefox và WebKit khi chạy tự động. Safari trên thiết bị Apple và thao tác trên điện thoại thật còn chờ nghiệm thu. [Sự kiện Windows](ui/sau/UI-2/windows-browser-policy.json)
- Trên điện thoại thật, kiểm các thao tác nhập, dán và hiển thị mật khẩu. Với tài khoản demo, thử tự điền mã xác minh, bấm phóng to và cuộn từ đầu đến cuối trang. Chọn mẫu A hoặc B để áp dụng cho logo và favicon.
- Điểm rubric dùng để nghiệm thu nội bộ. Kết quả SUS chờ nhóm thu thập. Sau nghiệm thu UI-2, UI-3 bắt đầu theo lệnh riêng.
