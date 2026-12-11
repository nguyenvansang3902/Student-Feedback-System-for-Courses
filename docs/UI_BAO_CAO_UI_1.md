# Báo cáo UI-1 · Nền tảng thiết kế và trang chủ vai trò

Thực hiện trên nhánh `ui/nang-cap-giao-dien` sau khi người dùng chốt năm lựa chọn và yêu cầu tiếp tục. Baseline giao diện là `v1.0` tại hồ sơ `ui-0-xong`. [Quyết định thiết kế](decisions/ADR-014-mau-va-kieu-chu-giao-dien.md) · [Báo cáo UI-0](UI_KIEM_TOAN.md)

## Thay đổi

- **Thiết kế dùng chung.** `src/app/globals.css` có token Hổ phách A, viền điều khiển, chữ phụ, focus và màu nhóm vai trò. `src/app/layout.tsx` tải Be Vietnam Pro từ bốn tệp WOFF2 cùng nguồn. `src/components/design/primitives.tsx` chứa các thành phần dùng lại, trong đó có PageHeader, thẻ tác vụ, huy hiệu, nút và trạng thái. [Nguồn và giấy phép](THIRD_PARTY.md)
- **Điều hướng.** `src/components/app-shell/` quản lý thanh đầu trang, sidebar, trạng thái hiện hành, menu trên điện thoại và đường dẫn điều hướng. Các mục dùng quyền hiện hành. Trang điền phiếu và xác nhận nộp dùng khung trung tính. Trang Quản trị vẫn vào danh sách người dùng sau khi xác thực, trang tổng quan của vai trò này truy cập qua mục tài khoản.
- **Trang chủ vai trò.** `src/app/tai-khoan/page.tsx` giữ điểm vào hiện có và đặt “Việc cần làm” trước “Chức năng” và “Tài khoản và bảo mật”. Mỗi vai trò có tối đa bốn tác vụ chính. Tên dài có thể xuống dòng. Phạm vi khoa hoặc bộ môn dùng loại phân công hiện có.
- **Số liệu trên thẻ.** `src/server/services/account-work-summary.ts` dùng bảy truy vấn E2 đã duyệt theo quyền và phạm vi hiện tại. Đầu ra là số đếm và hạn gần nhất khi có. Hàm lấy số liệu không chuyển trạng thái đợt, ghi nhật ký hồ sơ hoặc thay đổi dữ liệu. [Phạm vi E2](UI_DE_XUAT.md)
- **Biểu mẫu và trang công khai.** Áp dụng viền, focus và chữ phụ mới cho các thành phần hiện có. Bỏ ký hiệu mũi tên chéo ở liên kết nội bộ và ba số trang trí trên các thẻ chức năng ở trang chủ. Thư viện `/dev/style-guide` chỉ phục vụ phát triển.

## Đổi câu chữ

“Tổng quan tài khoản”, “Việc cần làm” và “Chức năng” giúp phân biệt công việc với thông tin tài khoản. Thẻ dùng nhãn hành động như “Làm phiếu khảo sát”, “Xác nhận dữ liệu đợt khảo sát” và “Xem nhật ký kiểm toán”. “Tài khoản và bảo mật” gom mã, email, vai trò, trạng thái hai bước và lối đổi mật khẩu. Đường dẫn điều hướng dùng nhãn trang hoặc nhóm nghiệp vụ, không đưa tiêu đề hồ sơ Thanh tra vào đường dẫn. Nội dung biểu mẫu và lời giải thích ẩn danh được giữ theo đặc tả.

## Kiểm thử và ảnh

```text
npm.cmd run check
Test Files  97 passed (97)
Tests       2209 passed | 1 skipped (2210)

Playwright
6 passed
```

Check trên Windows thoát mã 0 ngày 12/11 và 17/11. Một ca bỏ qua do quyền tạo symlink. Playwright ngày 12/11 chạy Chromium với `next dev` và cơ sở dữ liệu thử riêng trên mã `dbfc0db`. UC-GOLD, kiểm trang tổng quan mười vai trò, bàn phím và phiếu sinh viên đều qua. Bản đầu có lỗi axe ở tên đọc của menu tài khoản. Sau sửa, tên đọc dùng đúng nội dung tên và vai trò hiển thị. Ảnh rà tên dài phát hiện huy hiệu cạnh tên bị ép hẹp, nên bản cuối ưu tiên giữ đủ chiều rộng huy hiệu. [Check](ui/sau/UI-1/check.json) · [Playwright](ui/sau/UI-1/e2e.json)

Đã chụp **36 ảnh production** ở 390, 768 và 1440 px theo phạm vi UI-1. Tất cả lượt này qua axe và không tràn ngang. Mười trang chủ cũng được kiểm ở 320 và 360 px. Enter mở menu và Escape đóng, focus trở về nút mở. Tên giả 80 ký tự được thử ở 360 px và huy hiệu được rà ở 768 và 1440 px. Phiếu khảo sát không có tên, mã hay email của tài khoản thử trong HTML. Trang đăng nhập và phiếu chỉ tải cùng nguồn trong lượt đo. Viền ô nhập đăng nhập đo trên nền trắng đạt **3,76:1**, trước là **1,49:1**. Bản production trả **HTTP 404** cho thư viện giao diện, bản dev trả 200 và qua axe ở 360, 768 và 1440 px.

Ảnh trước ở [baseline UI-0 (JSON nén gzip)](ui/truoc/baseline-browser.json.gz). Ảnh sau và số đo nằm ở [hồ sơ trình duyệt UI-1](ui/sau/UI-1/verification.json). Ảnh thư viện giao diện có ngữ cảnh development riêng. [Thư viện giao diện](ui/sau/UI-1/style-guide-results.json)

## Hiệu năng production

Lighthouse mobile trên trang chủ lấy trung vị ba lượt, cùng công cụ và phương pháp UI-0. Đây là số đo trên máy thử và mạng loopback.

| Chỉ số | UI-0 | UI-1 | Mục tiêu |
| --- | ---: | ---: | ---: |
| Accessibility | 95 | 100 | ≥ 95 |
| Performance | 85 | 100 | ≥ 90 |
| LCP | 909,92 ms | 761,76 ms | < 2.500 ms |
| CLS | 0 | 0,00021 | < 0,1 |

So với cùng 56 mẫu route, JS gzip tăng cao nhất **2,90%**, tại `/kiem-duyet/[campaignId]`. Không mẫu nào tăng quá 10% theo cả hai cách tính gzip và kích thước thô. Trang thư viện mới không có mốc so sánh vì ở production trả 404. [Số đo từng lượt và từng route](ui/sau/UI-1/performance.json)

## Rubric tự rà

Điểm 1–5 do người triển khai tự rà trên ảnh và thao tác đã kiểm. R1 thứ bậc, R2 khoảng cách, R3 tương phản, R4 nhất quán, R5 trạng thái, R6 phản hồi thao tác, R7 responsive, R8 thị giác, R9 câu chữ, R10 tốc độ cảm nhận.

| Mẫu sau UI-1 | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | Quan sát sau 5 giây |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| [Sinh viên 390 px](ui/sau/UI-1/sinh_vien-tong-quan-390.jpg) | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhìn thấy phiếu có thể nộp và hạn ở thẻ đầu. |
| [ĐBCL 768 px](ui/sau/UI-1/can_bo_dbcl-tong-quan-768.jpg) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy đợt đang nhận phiếu và lối quản lý mẫu. |
| [Phòng Đào tạo 1440 px](ui/sau/UI-1/phong_dao_tao-tong-quan-1440.jpg) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thẻ xác nhận và nhập dữ liệu ở đầu. Số 0 là kết quả trên bộ demo. |
| [Quản trị 1440 px](ui/sau/UI-1/admin-tong-quan-1440.jpg) | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Tên thử dài được giới hạn ở hai dòng. Huy hiệu và lối vào người dùng rõ. |

Đăng nhập và điền phiếu được kiểm ở phần thay đổi chung của UI-1. Bố cục riêng của các màn này sẽ được chấm đầy đủ ở UI-2 và UI-3. Axe là kiểm tự động theo phạm vi đã chạy. Phép thử 5 giây ở đây là tự quan sát ảnh, chưa có người dùng tham gia.

## Việc cần xem khi nghiệm thu

Rà bố cục và phím Tab trên thiết bị thật, nhất là việc mở và đóng menu điện thoại. Các số liệu ở đây được đo bằng Chromium trên máy thử cục bộ. Chưa thu thập đánh giá người dùng hoặc SUS. Giai đoạn kế tiếp theo kế hoạch là UI-D sau khi người dùng nghiệm thu UI-1.
