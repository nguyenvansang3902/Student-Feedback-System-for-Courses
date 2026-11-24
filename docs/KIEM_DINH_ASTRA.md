# Báo cáo ASTRA-1 · Tạm dừng tại F-03

Mốc kiểm định `ac53de8` trên nhánh `chot/ban-cuoi`. **Chưa tới cổng G1.** Mục 1.10 của prompt kiểm định yêu cầu dừng và báo ngay khi có bằng chứng về khả năng đọc dữ liệu của người khác.

## F-03 · Nhật ký quản trị có thể tiết lộ người gửi khiếu nại ẩn danh

**P0 · Riêng tư và phân quyền.** Quản trị viên đã xác thực hai bước có thể thấy tài khoản nào gửi một khiếu nại nghiêm trọng dù sinh viên chọn ẩn danh. Bảng nhật ký hiển thị thông tin này ngay trong ứng dụng. Phát hiện liên quan đến khiếu nại. Việc bảo vệ người nộp phiếu khảo sát môn học cần được kiểm tra riêng.

| Bằng chứng tại mốc kiểm định | Kết quả |
| --- | --- |
| [Prompt bổ sung](goc/prompt_bo_sung_01_3_tac_nhan.md), dòng 85–86 và 95 | BR-62, BR-63 và BR-68 quy định quyền xem hồ sơ và danh tính người gửi. Chế độ mặc định giấu danh tính cả với Thanh tra. |
| `src/server/services/feedback.ts:878` và `:947` | Khi tạo phản hồi, kể cả khiếu nại nghiêm trọng chọn ẩn danh, sự kiện nhật ký lưu mã người gửi cùng mã phản hồi. |
| `src/server/policies/can.ts:116` và `:330` | Quyền đọc nhật ký thuộc quản trị viên đã xác thực hai bước. |
| `src/server/services/audit.ts:251`, `:265`, `:282` và `src/app/api/admin/[[...path]]/route.ts:81` | Dữ liệu gửi đến trình duyệt gồm cả hai trường. Bước che thông tin chỉ xử lý phần tóm tắt. |
| `src/components/admin/audit.tsx:126` và `:132` | Hai trường được hiển thị trên cùng một dòng nhật ký. |

**Giới hạn bằng chứng.** Đã xác nhận bằng cách đối chiếu mã ghi sự kiện, phân quyền, dữ liệu trả về và giao diện. Chưa chạy lại luồng này trên trình duyệt với tài khoản thử. Chưa có bằng chứng ai đã xem dữ liệu thực.

**Đề xuất SỬA · bậc A · công sức M.** Áp dụng quy tắc che sự kiện nhạy cảm ở máy chủ trước khi lọc, đếm và phân trang. Bảo vệ cả bản ghi cũ và các sự kiện tiếp theo của cùng khiếu nại. Khi sửa, cần tránh hai rủi ro là để lộ qua bộ lọc hoặc làm mất thông tin kiểm toán quản trị hợp lệ.

### Phiếu kiểm tra sau khi sửa

1. Dùng sinh viên giả gửi khiếu nại nghiêm trọng và chọn ẩn danh. Thanh tra có thẩm quyền vẫn tiếp nhận, trao đổi với sinh viên qua hệ thống.
2. Với quản trị viên thử nghiệm, kiểm tra kết quả nhật ký, bộ lọc và số đếm. Cả sự kiện mới lẫn sự kiện trước bản sửa đều phải bảo vệ liên hệ giữa người gửi và khiếu nại.
3. Kiểm tra một sự kiện quản trị thông thường. Nhật ký vẫn cung cấp thông tin cần thiết cho công việc quản trị.

## Phần đã làm và điểm tiếp tục

- Đã cài sạch theo lockfile trên bản sao riêng. `npm run db:prepare`, `npm run db:deploy` và `npm run db:seed` thành công. Có 11 migration đã áp dụng. Seed medium tạo 1.500 sinh viên giả và 120 lớp học phần. Hai container thử đã dừng.
- Đã đọc schema nhiệm vụ, phiếu và đường ghi ngày nộp. Chưa chạy phép đếm nhóm có thể suy ra một người nộp duy nhất trên dữ liệu giả.
- Ở ASTRA-0 sau F-01, 2.252 test đạt, 1 bỏ qua và E2E đạt 6/6. Cảnh báo phụ thuộc F-02 còn mở. Trong ASTRA-1 chưa chạy lại `npm run check`, `test:e2e` hoặc `npm audit --omit=dev` trước điểm dừng. Chưa có kết quả hồi quy mới.
- Khi tiếp tục ASTRA-1, bắt đầu từ phép đo ẩn danh trên dữ liệu giả, sau đó hoàn tất các mục 5–9, bảng nhất quán, truy vết BR/FR, phụ lục A–C và các câu hỏi G1. Chưa kết luận toàn dự án đạt kiểm định.

**Quyết định cần nhóm xác nhận.** Đề xuất duyệt sửa khẩn riêng F-03 rồi tiếp tục kiểm định. Nhóm cũng có thể yêu cầu tiếp tục ASTRA-1 và quyết định việc sửa F-03 tại G1.

[Trạng thái](ASTRA_TRANG_THAI.md) · [Môi trường](astra/MOI_TRUONG.md) · [Đường cơ sở](astra/BASELINE.md)
