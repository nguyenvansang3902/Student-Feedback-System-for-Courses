# Báo cáo UI-3 · Luồng sinh viên

Ngày 23/11/2026, người dùng chọn mẫu B và yêu cầu tiếp tục nâng cấp. Logo, favicon SVG, biểu tượng ứng dụng iOS và ảnh chia sẻ dùng bong bóng có ba cột. UI-3 thực hiện trên nhánh `ui/nang-cap-giao-dien` theo [phạm vi luồng sinh viên](UI_NANG_CAP_PROMPT.md#44-luồng-sinh-viên-ưu-tiên-cao-nhất-chủ-yếu-dùng-trên-điện-thoại).

## Thay đổi

| Màn hình | Nội dung |
| --- | --- |
| Danh sách khảo sát | Mỗi thẻ đặt học phần, giảng viên theo phân công hiện tại, trạng thái và hạn nộp theo giờ Việt Nam cùng nhau. Nhiệm vụ sắp hết hạn có biểu tượng và số ngày còn lại. Giữ bộ lọc, phân trang và đường dẫn hiện có. |
| Phiếu khảo sát | Thanh tiến độ tính từ câu trả lời trên máy, mục lục nhóm ở màn rộng và thanh nộp dính trên điện thoại. Mức Likert 1–5 có nhãn chữ, dấu chọn và vùng chạm ít nhất 44 px. Phần tự luận hiển thị bộ đếm trong giới hạn sẵn có. Khi thiếu câu bắt buộc, focus chuyển tới tóm tắt có liên kết đến câu. |
| Đã nộp | Màn xác nhận dùng minh họa tĩnh, thời điểm hoàn thành và lối về danh sách. Phiếu và màn xác nhận giữ khung ẩn danh, quy tắc gửi một lần và phạm vi dữ liệu hiển thị. |
| Gửi phản hồi | Tám loại có thẻ chọn, mô tả ngắn và điều khiển bàn phím. Danh sách thu gọn đồng bộ với thẻ. Cảnh báo thi và khiếu nại nghiêm trọng giữ nội dung hiện có. |
| Theo dõi phản hồi | Danh sách có thẻ trạng thái. Chi tiết dùng dòng thời gian theo sự kiện, ngày và chuyển trạng thái lấy từ lịch sử xử lý có sẵn. Giao diện hàng đợi xử lý dùng nhánh trình bày hiện có. |

Trình bày dùng token teal, hổ phách và phông Be Vietnam Pro. Ngày giờ của màn sinh viên dùng `vi-VN`, giờ Việt Nam và năm bốn chữ số. Câu chữ mới tập trung vào việc cần làm. Ví dụ “Chưa nộp”, “Còn … ngày”, “Đã trả lời … câu”, “Câu bắt buộc chưa trả lời” và “Lịch sử xử lý”. [Thuật ngữ giao diện](UI_MICROCOPY.md)

## Ảnh trước và sau

| Màn hình | Trước | Sau |
| --- | --- | --- |
| Danh sách nhiệm vụ | [390 px](ui/truoc/sinh_vien--khao-sat--390.jpg) | [Thẻ có tên giảng viên ở 360 px](ui/sau/UI-3/current-lecturers-360.jpg) · [Mẫu trạng thái nhận phiếu](ui/sau/UI-3/tasks-360.jpg) |
| Điền phiếu | [390 px](ui/truoc/sinh_vien--khao-sat-taskId--dang-nhan-bai--390.jpg) | [360 px](ui/sau/UI-3/survey-360.jpg) · [1440 px](ui/sau/UI-3/survey-1440.jpg) |
| Xác nhận nộp | [390 px](ui/truoc/sinh_vien--khao-sat-taskId-da-nop--390.jpg) | [360 px](ui/sau/UI-3/confirmation-360.jpg) |
| Gửi phản hồi | [390 px](ui/truoc/sinh_vien--phan-hoi-gui--390.jpg) | [360 px](ui/sau/UI-3/feedback-create-360.jpg) |
| Danh sách phản hồi | [390 px](ui/truoc/sinh_vien--phan-hoi--390.jpg) | [360 px](ui/sau/UI-3/feedback-list-360.jpg) |
| Chi tiết phản hồi | [390 px](ui/truoc/sinh_vien--phan-hoi-id--390.jpg) | [360 px](ui/sau/UI-3/feedback-detail-360.jpg) |

Ảnh dùng dữ liệu giả. Ảnh thẻ có tên giảng viên lấy từ MySQL demo. Mẫu trạng thái nhận phiếu dùng phản hồi giả lập trên trình duyệt. Ảnh development phục vụ kiểm thử có thể ẩn chỉ báo của Next.js ở lúc chụp để thấy nút bên dưới. Chỉ mục baseline UI-0 được lưu gzip, giải nén cho đúng từng byte.

## Kiểm thử

Bản ứng dụng được đo là `8b2ed0862f5c706663e9e0c6fd84bf9b777c0b36`. Kiểm chức năng chạy trên máy chủ development và MySQL thử. Kiểm hiệu năng chạy trên bản production cục bộ.

```text
Test Files  97 passed (97)
     Tests  2209 passed | 1 skipped (2210)
Duration   9.20s

6 passed (4.9m)
```

Ca bỏ qua do quyền tạo symlink trên Windows. Playwright đạt 6/6. Bộ hồi quy kiểm luồng sinh viên mới, trang chủ mười vai trò và toàn bộ UC-GOLD. Phần phiếu xác nhận yêu cầu mạng cùng nguồn và tên, mã, email sinh viên không xuất hiện trong nội dung đọc được. Kịch bản nộp thử xác minh màn xác nhận và từ chối nộp lại. [Kết quả hồi quy](ui/sau/UI-3/regression.json)

Các lượt kiểm UI trên dữ liệu giả gồm:

- **Danh sách khảo sát:** danh sách demo có 16 mục, bộ lọc đã nộp trả 6/6 mục đúng trạng thái. Trạng thái tải, rỗng và lỗi 503 có lượt kiểm riêng bằng phản hồi giả lập. Không tràn ngang và không có vi phạm axe trong năm mẫu. [Kết quả](ui/sau/UI-3/tasks.json)
- **Điền phiếu:** sáu kích thước từ 320 đến 1440 px trên Edge qua axe. Tại 360 px, thanh tiến độ và thanh nộp dính, vòng focus dày 2 px nằm giữa hai thanh và thẻ Likert cao 44 px. Nộp thiếu câu đưa focus tới tóm tắt và liên kết tới câu cần điền, không gửi yêu cầu nộp. [Kết quả](ui/sau/UI-3/survey-edge.json)
- **Phản hồi:** tám mẫu ở 360 và 1440 px trên Chromium đều vừa chiều rộng màn hình và qua axe. Thẻ và danh sách chọn đồng bộ, thao tác bàn phím được, cảnh báo thi và danh tính khiếu nại hiển thị đúng, dòng thời gian lấy từ sự kiện đã ghi. [Kết quả](ui/sau/UI-3/feedback.json)
- **Nhận diện:** logo và favicon có hình ba cột của mẫu B. SVG, PNG chạm 180×180 và ảnh chia sẻ 1200×630 tải thành công và khớp tệp trong commit. Style guide trả HTTP 404 trên production. [Kết quả](ui/sau/UI-3/brand.json)

### Hiệu năng

| Chỉ số Lighthouse mobile trang chủ | Ba lượt | Mục tiêu |
| --- | --- | ---: |
| Accessibility | 100 / 100 / 100 | ≥ 95 |
| Performance | 100 / 100 / 100 | ≥ 90 |
| LCP | 764,47 / 763,80 / 766,44 ms | < 2.500 ms |
| CLS | 0 / 0 / 0 | < 0,1 |

Tách bộ chọn loại khỏi danh sách và chi tiết giúp tránh tải mã của trang gửi phản hồi ở hai trang kia. So với UI-0, toàn bộ 56 route chung đạt giới hạn tăng JavaScript 10%. Mức tăng cao nhất là **7,893% thô và 9,315% gzip**, cùng ở trang điền phiếu. [Lighthouse](ui/sau/UI-3/lighthouse.json) · [So sánh JavaScript](ui/sau/UI-3/javascript.json)

### Bổ sung tên giảng viên theo phân công hiện tại

- Bản `a4c017b` dùng một lượt đọc theo nhóm lớp của trang danh sách. Kết quả chứa tên hiển thị của các giảng viên theo phân công hiện tại, với giảng viên phụ trách đứng trước. Khi đăng ký lớp đã rút, nhiệm vụ vẫn dùng quyền sở hữu đã chốt và thẻ bỏ dòng giảng viên. Dữ liệu chi tiết phiếu dùng cấu trúc trước đó.
- `npm run check` đạt **2.210 ca** trong 97 tệp. Một ca symlink bỏ qua vì quyền Windows. Ca mới xác nhận một lượt đọc theo nhóm lớp, hai người đồng giảng, nhiệm vụ lớp đã rút và phạm vi của tài khoản có thêm vai trò quản lý.
- Cả sáu ca Playwright đạt trên cùng mã nguồn qua hai lượt. Nhóm trợ năng đạt 3/3, gồm lớp đồng giảng ở 360 px. Nhóm UC-GOLD đạt 3/3 sau khi chạy lại vì lần đầu mất kết nối với máy chủ thử. [Kết quả hồi quy bản bổ sung](ui/sau/UI-3/current-lecturers-regression.json)
- Edge ở 360 px xác nhận cả 16 nhiệm vụ demo có tên, chiều rộng trang bằng 360 px và axe không có vi phạm. Viền thấp nhất trong các ô nhập và thẻ lựa chọn đã đo là **3,76:1**, chữ phụ thấp nhất là **7,17:1**. Khi bật giảm chuyển động, thời gian chuyển tiếp của các điều khiển đo được bằng 0. [Tên trên danh sách](ui/sau/UI-3/current-lecturers-demo.json) · [Tương phản và chuyển động](ui/sau/UI-3/control-contrast.json)
- Bản production `a4c017b` đạt 100 hiệu năng, 100 trợ năng và CLS 0 ở cả ba lượt Lighthouse mobile. LCP trung vị **771,75 ms**. Cả 56 route chung đạt giới hạn JavaScript 10%. Route danh sách khảo sát tăng **8,96% gzip** so với UI-0. [Lighthouse bản bổ sung](ui/sau/UI-3/current-lecturers-lighthouse.json) · [JavaScript bản bổ sung](ui/sau/UI-3/current-lecturers-javascript.json)

## Tự rà giao diện

Các cột R1–R10 lần lượt là thứ bậc, khoảng cách, tương phản, nhất quán, trạng thái, tương tác, responsive, hình ảnh, câu chữ và tốc độ cảm nhận. Đây là điểm tự rà từ ảnh và phép thử, chưa phải đánh giá của người dùng.

| Màn hình | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | Quan sát sau 5 giây |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Danh sách khảo sát | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy học phần, đã nộp hay chưa và hạn nộp trong cùng thẻ. |
| Điền phiếu | 5 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Thấy số câu đã trả lời, lựa chọn đang chọn và nút nộp khi cuộn. |
| Xác nhận | 5 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | 4 | Biết phiếu đã nộp và cách quay về danh sách. |
| Gửi phản hồi | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy lớp cần chọn và nội dung mô tả từng loại. |
| Danh sách phản hồi | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy trạng thái và lối mở chi tiết. |
| Chi tiết phản hồi | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy trạng thái hiện tại và mốc xử lý gần nhất. |

## Nghiệm thu

- Người dùng chọn kiểm trên iPhone thật sau. Khi kiểm với tài khoản demo, mở một phiếu, cuộn giữa các nhóm, chọn mức Likert, nhập tự luận để bàn phím hiện, rồi thử nộp và xem trang xác nhận. Trên luồng phản hồi, chọn một loại, kiểm cảnh báo và xem lịch sử sau khi có thông tin.
- Thẻ hiển thị tất cả giảng viên theo phân công hiện tại, với giảng viên phụ trách đứng trước. Tên được trả ở danh sách nhiệm vụ của lớp sinh viên còn đăng ký. [Quyết định đã chốt](UI_DE_XUAT.md#tên-giảng-viên-trên-thẻ-khảo-sát-ở-ui-3)
- Điều hướng dùng khung sẵn có. Người dùng đã yêu cầu tiếp tục đến hết nâng cấp, nên UI-4 và UI-5 tiến hành theo thứ tự trong khi phần kiểm iPhone thật chờ nhóm.
- Lượt kiểm UI-3 dùng Chromium và Edge trên Windows. Firefox, Safari và thao tác bằng thiết bị thật còn chờ kiểm.
