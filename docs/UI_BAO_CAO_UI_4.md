# Báo cáo UI-4 · Quản lý và xem kết quả

Ngày 23/11/2026. Bản production dùng để kiểm là `7ffe48b`. Phạm vi UI-4 gồm kết quả, báo cáo, điều hành đợt khảo sát, phản hồi và hồ sơ Thanh tra.

## Thay đổi

| Màn hình | Nội dung | Vị trí |
| --- | --- | --- |
| Kết quả và báo cáo | Điểm và tỷ lệ theo định dạng Việt Nam. Có phân bố Likert dạng thanh ngang xếp chồng, thanh điểm theo tiêu chí, tỷ lệ tham gia dạng vòng với tử số và mẫu số. Các mức có nhãn phần trăm và số lượt khi focus. Có “Xem dạng bảng” dùng chung dữ liệu với biểu đồ. | `src/components/survey-results/`, `src/components/reports/` |
| Khảo thí và dữ liệu bị khóa | Khảo thí xem nhóm kiểm tra, đánh giá ở mức gộp. Trường hợp dưới ngưỡng chỉ có thông báo khóa. Bảng báo cáo giữ một ô giải thích cho các dòng bị ẩn. | `result-view.tsx`, `report-view.tsx` |
| Đợt khảo sát | Thanh vòng đời trình bày chín bước. Đợt đã hủy có trạng thái riêng. Bước “Chờ xác nhận dữ liệu” được làm nổi. Checklist RS-01 đến RS-06 ghi “Đạt”, “Cảnh báo”, “Lỗi” hoặc tình trạng thiếu dữ liệu. Phòng Đào tạo chọn xác nhận hoặc trả về trên cùng màn. | `src/components/campaigns/` |
| Phản hồi | Hàng đợi ghi “Còn hạn”, “Sắp đến hạn”, “Quá hạn” bên cạnh mốc tương ứng. “Sắp đến hạn” dùng khoảng 24 giờ giống mốc nhắc hiện có. Chi tiết hiển thị nhật ký theo thời gian, với mục “Gần nhất”. | `src/components/feedback/feedback-*.tsx` |
| Thanh tra | Hồ sơ có dải dính “TÀI LIỆU MẬT”, tiến độ năm bước, huy hiệu bảo mật và danh tính, cảnh báo xung đột lợi ích và nhật ký dọc. Tiêu đề phản ánh và tên người xử lý chỉ dùng trong màn chi tiết được phép xem. Trường hợp dừng và chuyển lại có trạng thái riêng. | `src/components/feedback/inspection-*.tsx` |

Vai trò có số liệu trong nguồn hiện tại sử dụng số liệu từ đúng phạm vi. Báo cáo chưa có chuỗi cùng phạm vi qua nhiều đợt để vẽ đường xu hướng đáng tin cậy. Mục so sánh kỳ trước tiếp tục trình bày rõ hai phạm vi dữ liệu hiện có.

## Hình chụp trên dữ liệu demo

| Màn hình | Trước | Sau |
| --- | --- | --- |
| Phân bố Likert | [Kết quả lớp](ui/truoc/giang_vien--ket-qua-campaignId-lop-sectionId--390.jpg) | [Phân bố và bảng 360 px](ui/sau/UI-4/ket-qua-likert-360.jpg) |
| Xác nhận dữ liệu | [Đợt khảo sát](ui/truoc/phong_dao_tao--dot-khao-sat-id--390.jpg) | [Checklist 360 px](ui/sau/UI-4/readiness-checklist-360.jpg) |
| Hàng đợi | [Hàng đợi cũ](ui/truoc/can_bo_dbcl--phan-hoi--390.jpg) | [Hạn xử lý 360 px](ui/sau/UI-4/hang-doi-360.jpg) |
| Nhật ký phản hồi | [Chi tiết cũ](ui/truoc/can_bo_dbcl--phan-hoi-id--390.jpg) | [Lịch sử 360 px](ui/sau/UI-4/lich-su-360.jpg) |
| Hồ sơ Thanh tra | [Chi tiết cũ](ui/truoc/thanh_tra--thanh-tra-id--390.jpg) | [Hồ sơ đang xác minh 360 px](ui/sau/UI-4/xac-minh-360.jpg) |

## Kiểm thử và số đo

```text
Test Files  97 passed (97)
     Tests  2210 passed | 1 skipped (2211)
Duration   12.78s
6 passed (1.2m)
```

Một ca symlink bỏ qua theo quyền Windows. Playwright chạy lại 6 ca trên bản production, cơ sở dữ liệu hồi quy cô lập và HTTPS loopback sau khi máy chủ phát triển không khởi động ổn định. Mỗi luồng dùng lại dữ liệu thử tách biệt. Lượt rà tám vai trò quản lý chụp 354 ảnh và chạy axe trên 118 tổ hợp màn hình–vai trò ở 360, 768 và 1440 px. Các màn đo được có 0 lỗi axe nghiêm trọng hoặc tới hạn và 0 trang tràn ngang.

| Kiểm riêng | Kết quả |
| --- | --- |
| Biểu đồ và Khảo thí | 8 lượt ở 320–1440 px. Focus cho thấy số lượt, Enter mở bảng. Mẫu bị khóa không có số phiếu, tỷ lệ, biểu đồ, bảng hoặc nhận xét trong DOM. Khảo thí xem thống kê gộp. |
| Đợt khảo sát | 16 lượt ở 320–1440 px. Các bước đúng trạng thái. Dùng bàn phím chọn xác nhận hoặc trả về. Lỗi chặn và đợt chưa có lớp làm nút xác nhận bị vô hiệu hóa. |
| Thanh tra | 7 lượt ở 360 và 1440 px. Dải bảo mật còn đọc được khi cuộn. Có đủ năm bước và hai trạng thái ngoại lệ. Lượt xem tóm tắt của Lãnh đạo giữ phạm vi giới hạn. |
| Phản hồi | 4 lượt ở 360 px. Hàng đợi và dòng thời gian dùng dữ liệu demo. Hai mức hạn tương lai được kiểm bằng dữ liệu giả lập ở trình duyệt. Cả bốn lượt qua axe và không tràn ngang. |

Ba lượt Lighthouse mobile trang chủ đạt 100 điểm hiệu năng, 100 điểm trợ năng và CLS 0. LCP lần lượt 779,15 ms, 765,78 ms và 766,92 ms. Cả 56 route so sánh với UI-0 có mức tăng JS dưới 10%. Mức cao nhất là **8,144% thô** và **9,579% gzip**. [Lighthouse](ui/sau/UI-4/lighthouse-7ffe48b-summary.json) · [So sánh JS](ui/sau/UI-4/bundle-compare-7ffe48b.json)

## Tự rà giao diện

R1–R10 theo thứ tự là thứ bậc, khoảng cách, tương phản, nhất quán, trạng thái, tương tác, responsive, hình ảnh, câu chữ và tốc độ cảm nhận. Điểm tự rà dùng ảnh và quan sát lúc chạy, chờ xác nhận của người dùng.

| Màn hình | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | Quan sát sau 5 giây |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Kết quả | 5 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | Thấy phân bố điểm và cách mở số liệu chi tiết. |
| Xác nhận dữ liệu | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy ngay mục cảnh báo cần đọc trước khi xác nhận. |
| Hàng đợi phản hồi | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy hạn xử lý, trạng thái và liên kết chi tiết. |
| Nhật ký phản hồi | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Tìm được cập nhật mới nhất theo nhãn và thời điểm. |
| Hồ sơ Thanh tra | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhận ra hồ sơ mật và bước xử lý hiện tại. |

Kiểm trên iPhone thật được để sau theo lựa chọn của người dùng. Các lượt đã chạy dùng Chromium trên Windows. Một số trang động còn thiếu bản ghi đại diện được theo dõi trong lượt quét tổng hợp UI-5.
