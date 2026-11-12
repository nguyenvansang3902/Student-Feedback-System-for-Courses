# Backlog giao diện sau UI-0

Baseline là bản `v1.0`, chế độ A. Những mục dưới đây phân biệt phần còn thiếu trong mã nguồn với trạng thái chỉ xuất hiện khi có dữ liệu hoặc thao tác phù hợp. Phạm vi nâng cấp theo [kế hoạch UI](KE_HOACH_15_TUAN.md#làm-việc-giao-diện).

## Màn hình và trạng thái chưa có bản riêng

| Mục | Hiện trạng | Giai đoạn |
| --- | --- | --- |
| Trang `/dev/style-guide` | Chưa có route. Tạo bảng thành phần ở môi trường dev, kiểm 404 ở production. | UI-1 |
| Trang lỗi 403, 404, 500 có nhận diện | Chưa có trang lỗi riêng trong `src/app`. Rà hành vi từ chối hoặc lỗi mặc định trước khi đổi phần trình bày. | UI-2 |
| Trạng thái tải dùng chung theo nhánh | Chưa có các file `loading.tsx` theo route. Một số màn đã có thông báo tải trong component. | UI-3 đến UI-5 |
| Trạng thái ngoại tuyến, phiên hết hạn | Đã có hành vi phiên và chuyển hướng. Rà các thông báo hiện hành để chọn cách hiển thị phù hợp. | UI-2 và UI-5 |
| Giao diện in báo cáo và chế độ tối | Xử lý ở cuối lộ trình. Chế độ tối theo lựa chọn của người dùng tại UI-0. | UI-5 |

Danh mục nghiệp vụ hiện tại gồm 56 file `page.tsx`. Mẫu route có tham số được kiểm bằng dữ liệu đại diện. Phạm vi từng vai trò, chuyển hướng và các trạng thái bổ sung ghi trong hồ sơ kiểm toán. [Kiểm toán](UI_KIEM_TOAN.md)

FR-145 và bốn yêu cầu P2 còn mở thuộc ma trận nghiệp vụ của bản 1.0. Những mục đó chưa nằm trong phạm vi của các giai đoạn giao diện. [Ma trận yêu cầu](PROGRESS.md)
