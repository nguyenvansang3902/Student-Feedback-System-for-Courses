# Đề xuất dữ liệu cho thẻ Việc cần làm

Dự kiến UI-1 đặt tối đa bốn thẻ hành động trên `/tai-khoan` theo quyền hiện tại. Có thể hiển thị nhãn và mô tả trước. Bảng dưới đây liệt kê các giá trị tổng hợp cần phê duyệt nếu phải thêm hàm đọc theo ngoại lệ E2.

| Mã | Vai trò | Giá trị đề xuất | Ràng buộc khi triển khai |
| --- | --- | --- | --- |
| E2-01 | Sinh viên | Số phiếu hiện có thể nộp và ngày hết hạn gần nhất | Chỉ nhiệm vụ của tài khoản hiện tại, đợt đang nhận phiếu và kỳ hợp lệ. Dùng cùng quy tắc khả dụng của phiếu. |
| E2-02 | Sinh viên | Số phản hồi của tài khoản đang ở Mới, Đã tiếp nhận hoặc Đang xử lý | Chỉ phản hồi do tài khoản gửi. |
| E2-03 | Giảng viên | Số giải trình của mình ở Cần giải trình hoặc Cần bổ sung | Theo đúng lớp được giao và phạm vi đọc giải trình hiện tại. |
| E2-04 | Giảng viên, cán bộ ĐBCL, Phòng Đào tạo, Phòng Khảo thí | Số phản hồi còn xử lý trong hàng đợi mà từng vai trò được phép xem | Dùng phạm vi hàng đợi hiện tại. Tổng hợp theo vai trò, tránh đếm lặp khi có nhiều quyền. |
| E2-05 | Cán bộ ĐBCL | Số đợt đang nhận phiếu | Chỉ các đợt trong phạm vi hiện tại. Kiểm trạng thái và thời gian hiện hành theo quy tắc đã có. |
| E2-06 | Phòng Đào tạo | Số đợt ở Chờ xác nhận dữ liệu | Chỉ đợt nằm trong quyền xác nhận hiện tại. |
| E2-07 | Thanh tra | Số hồ sơ đang xử lý được giao cho mình và số hồ sơ đã quá hạn | Dùng quyền hồ sơ, loại trường hợp xung đột và áp dụng cách tính quá hạn hiện có. |

## Phần đã có hoặc nên dùng liên kết

- `listTemplates` và `listUsers` đã trả tổng theo quyền. Nếu dùng các tổng này, chỉ lấy dữ liệu trong đúng phạm vi quyền của trang đích.
- `listSurveyResults` đã lọc đợt được xem. Thẻ xem kết quả có thể dùng liên kết. Hệ thống chưa có căn cứ để gọi kết quả là chưa đọc. Với Khảo thí chỉ trình bày kết quả gộp hợp lệ và giữ quy tắc khóa ngưỡng.
- Lãnh đạo, Trưởng khoa và Trưởng bộ môn ưu tiên liên kết tới báo cáo, kết quả và các hàng đợi có quyền. Quản trị ưu tiên liên kết đến người dùng, nhật ký và chính sách hai bước.
- Một số hàm danh sách hiện có làm thêm việc khi mở trang đích, như cập nhật đợt đến hạn, bổ sung dữ liệu giải trình hoặc ghi nhật ký đọc hồ sơ. Chỉ gọi trên trang chủ nếu phù hợp với hành vi đọc ở đó. Đề xuất E2 cần hàm đọc thuần khi việc gọi lại có tác dụng phụ hoặc bộ lọc sẵn có chưa đủ.
- Mọi hàm mới cần kiểm `can()`, dùng lại phạm vi quyền, trả tổng hoặc hạn gần nhất, có test cùng vai trò và trạng thái. Chỉ thêm những mã người dùng chọn. [Ngoại lệ E2](UI_NANG_CAP_PROMPT.md)

## Màn hình thiếu quyền ở UI-2

Màn hình 403 có địa chỉ `/khong-co-quyen` để xem và nghiệm thu. Nối màn này vào các điểm từ chối hiện có sẽ thay đổi điều hướng hoặc mã HTTP của từng luồng. Cần xác định riêng các điểm có thể đổi và kiểm thử theo từng vai trò. [Cơ chế 403 của Next.js](https://nextjs.org/docs/app/api-reference/functions/forbidden)

## Tên giảng viên trên thẻ khảo sát ở UI-3

Người dùng chọn hiển thị tên theo phân công hiện tại ngày 23/11/2026. Thẻ hiển thị tất cả tên trong phạm vi lớp sinh viên còn đăng ký, với giảng viên phụ trách đứng trước. Đợt khảo sát không có danh sách tên lịch sử để hiển thị. Quy tắc khảo sát theo lớp, phạm vi đọc kết quả và phiếu trả lời tiếp tục dùng thiết kế của BR-16 và BR-50. [Báo cáo UI-3](UI_BAO_CAO_UI_3.md)
