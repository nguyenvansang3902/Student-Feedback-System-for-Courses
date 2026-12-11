# Tuần 15 · Khảo sát, giao diện và phân quyền

- **11/12/2026 · Bàn giao sau tuần 15.** Nhóm duyệt kết quả [ASTRA-4](../astra/ASTRA_4.md). Đóng băng mã nguồn ở v1.0.0, bổ sung [hướng dẫn thực hành](../../HUONG_DAN_CHAY_VA_10_VAI_TRO.txt).

- **11/11.** Kiểm tra luồng mở đợt khảo sát, nộp phiếu, công bố kết quả và xuất CSV, Excel, PDF. Cả 6 ca Playwright đều đạt. [Kết quả kiểm thử](../UC_GOLD_TUAN_15.md)
- **12–24/11.** Trên bản phát triển, cập nhật giao diện cho 10 vai trò, từ màn sinh viên trả lời khảo sát trên điện thoại đến màn quản lý và xem kết quả. Bổ sung chế độ tối và bố cục in. Đã kiểm giao diện ở ba độ rộng màn hình. Lượt thử trên iPhone thật còn chờ.
- **25–27/11.** Giới hạn dữ liệu phản hồi trong nhật ký quản trị và ẩn phản hồi của bộ môn đã ngừng hoạt động khỏi hàng đợi Trưởng khoa. Cập nhật thư viện Effect mà Prisma dùng để đọc cấu hình. Đã chạy lại migration, nạp dữ liệu mẫu và kiểm tra luồng khảo sát.

- **27/11.** Tách người trình đợt khỏi người xét duyệt, chuyển giải trình của trưởng bộ môn lên cấp trên và bỏ qua người trùng khi chuyển cấp phản hồi. Kiểm tra từng lựa chọn lưu trong phiếu khảo sát.

- **30/11.** Bổ sung lý do cấp quyền cho tài khoản và thông báo đến người nhận cùng các quản trị viên còn lại. Lý do được lưu trong nhật ký quản trị.

- **30/11.** Đặt sàn công bố kết quả là 3 phiếu cho cả đợt mới và đợt cũ. Kiểm tra điểm trên màn hình kết quả, báo cáo và tệp CSV ở hai mức 2 và 3 phiếu.

- **01/12.** Nhật ký ghi rõ khi hệ thống mở, đóng đợt khảo sát hoặc chuyển cấp phản hồi. Sự kiện cũ thiếu căn cứ hiển thị “Chưa xác định”.

- **01/12.** Kiểm tra định dạng và giới hạn tệp ở cả hai bước nhập danh mục. Báo cáo CSV và Excel xử lý cả văn bản bắt đầu bằng tab hoặc ký tự về đầu dòng.

Tiến độ chức năng đạt 79/84 yêu cầu, tương ứng 213/219 điểm. [Ma trận yêu cầu](../PROGRESS.md)
