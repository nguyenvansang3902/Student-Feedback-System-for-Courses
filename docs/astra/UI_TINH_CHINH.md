# ASTRA-3U · Giao diện theo vai trò

## Cập nhật sau nghiệm thu · 11/12/2026

Thanh đầu trang và khung tổng quan dùng hai sắc giấy ấm trên nền trắng. Nút tài khoản ghép tranh và tên vai trò đầy đủ trên một nền cam nhạt, với một điểm dừng bàn phím. Trên điện thoại, lệnh đăng xuất nằm trong menu này. Minh họa đuốc và bình ở chân trang dùng lại màu cam đất của logo, với điểm sáng màu giấy.

Đã kiểm tra tên và tranh của cả mười vai trò. Hai tài khoản Sinh viên và Cán bộ đảm bảo chất lượng được thử thêm ở sáu chiều rộng từ 320 đến 1280 px, cả hai chế độ trên Chromium. Cả 24 lượt đều mở, đóng được menu bằng bàn phím, tên vai trò hiển thị đầy đủ và không tràn ngang. Axe ghi nhận 0 vi phạm ở tám lượt quét tại 360 và 1280 px. Build production thành công. Playwright đạt 10/10, kiểm thử dự án đạt 2.288 ca và bỏ qua một ca.

[Tổng quan sinh viên](anh/3u-cau-tai-khoan/tong-quan-sinh-vien.webp) · [Tài khoản trên điện thoại](anh/3u-cau-tai-khoan/dbcl-light-360.png) · [Chân trang](anh/3u-cau-tai-khoan/chan-trang-light.png)

## Nghiệm thu ngày 10/12/2026

Phiên bản cuối dùng màu cam đất #D97757 trên nền trắng ở chế độ sáng và nền nâu than ở chế độ tối. Chân trang có ngọn đuốc nghiêng bên trái và bình thuốc có quai, lá và quả ô liu bên phải. Ba khung trang dùng chung hình vẽ và lưới căn giữa, kể cả khi tên hệ thống xuống dòng. Ở 360 px hình rộng 44 px, ở 1280 px hình rộng 60 px.

[So sánh các màn hình](so-sanh-giao-dien.html) · [Chân trang trước khi vẽ lại](anh/3u-nghiem-thu/chan-trang-truoc.png) · [Chân trang ứng dụng ở 1280 px](anh/3u-nghiem-thu/footer-light-1280.png) · [Chân trang ở 360 px, chế độ tối](anh/3u-nghiem-thu/footer-dark-360.png)

Build production thành công. `npm run check` đạt 2.288 kiểm thử trong 100 bộ, một ca bỏ qua. Playwright đạt đủ 10 ca của dự án và một ca bổ sung đối chiếu mười vai trò trong 5,1 phút. Toàn bộ dữ liệu nghiệm thu là dữ liệu thử.

### Phiếu đối chiếu trên dữ liệu giả

| Màn hình | Thao tác hoặc chi tiết đã kiểm | Kết quả |
|---|---|---|
| Khảo sát của tôi | Dùng bàn phím chọn “Đã hoàn thành” ở 360 px | Bộ lọc chuyển trạng thái và hiện liên kết “Xem xác nhận”. |
| Đợt khảo sát | Nhập tên không khớp và nhấn Enter, sau đó xóa nội dung và lọc lại | Hiện thông báo danh sách rỗng, sau đó hiện lại các đợt. |
| Tổng quan lãnh đạo | Dùng Enter mở nút xem đợt cần phê duyệt | Mở danh sách đợt ở đúng đường dẫn. |
| Trang chủ và đăng nhập | So sánh hai chế độ ở 390 và 1280 px trên Chromium | Tên hệ thống căn giữa, hai hình nằm ngoài vùng chữ. |
| Video trên ba trang thí điểm | Đo trạng thái phát sau khi tải trang | Video chạy, tắt tiếng, lặp và ẩn thanh điều khiển ở cả 18 lượt. |

### Đối chiếu mười vai trò

Mỗi tổng quan đã được mở trên dữ liệu E2E riêng, ở 360, 768 và 1280 px, lần lượt trong chế độ sáng và tối. Ở cả 60 lượt, nút công việc chính hiển thị, chân trang cân giữa và toàn trang vừa chiều ngang. Biểu tượng trên thanh tài khoản được đối chiếu theo vai trò ở 768 và 1280 px. Axe ghi nhận 0 vi phạm theo bộ quy tắc đã chạy. Thư viện so sánh mở được ảnh ở cả 114 tổ hợp màn hình, chế độ và chiều rộng, gồm ảnh tư liệu cho các màn nghiệp vụ bổ sung.

[Số đo mười vai trò](anh/3u-nghiem-thu/vai-tro/mesures.json)

### Dung lượng và trợ năng

| Trang | JS trước (byte) | JS cuối (byte) | Thay đổi |
|---|---:|---:|---:|
| Khảo sát của tôi | 622.960 | 625.581 | +0,42% |
| Đợt khảo sát | 616.700 | 619.414 | +0,44% |
| Tổng quan lãnh đạo | 598.573 | 601.775 | +0,53% |

Đo tổng số byte JavaScript production trước nén của các tệp script trên trang tải trực tiếp. Ở cả 18 lượt trên ba trang thí điểm và 8 lượt công khai, axe ghi nhận 0 vi phạm theo bộ quy tắc WCAG A/AA đã chạy. Độ tràn ngang là 0 px. Kích thước điện thoại và máy tính bảng được mô phỏng trên Chromium.

[Số đo ba trang thí điểm](anh/3u-nghiem-thu/mesures.json) · [Số đo hai trang công khai](anh/3u-nghiem-thu/public.json)

## Bản học thuật ngày 04/12/2026

Nhóm chọn bộ chín hình Hy Lạp và yêu cầu áp dụng toàn hệ thống. Nền sáng lấy mẫu trực tiếp từ khoảng giấy trống trong ảnh, mã #F8F1E6. Tranh xuất hiện theo vai trò và công việc. Chế độ tối dùng nâu than, giấy tranh giữ màu ngà. Tiêu đề Spectral có bộ dấu tiếng Việt, nút và nội dung dùng Be Vietnam Pro.

- Đạt 2.286 kiểm thử, bỏ qua 1 theo cấu hình. Build production thành công.
- Playwright đạt 9 ca của dự án và 1 ca đối chiếu bộ tranh của cả mười vai trò.
- 130 lượt kiểm tra giao diện gồm 24 lượt trên trang công khai, 60 lượt trên tổng quan vai trò và 46 lượt trên màn nghiệp vụ. Không phát hiện tràn ngang hoặc vi phạm ở các quy tắc axe được chạy. Kích thước được mô phỏng trong Chromium.

[Xem ảnh chụp thực tế](so-sanh-giao-dien.html) · [Số đo theo màn hình](anh/3u-hoc-thuat/kiem-tra.json)

Ngày 03/12/2026. Mốc trước sửa `0847b93`. Ba trang được chọn theo mục 7A. Ảnh dùng dữ liệu giả. Cùng tài khoản, dữ liệu, chế độ sáng và ba độ rộng 360, 768, 1280 px ở hai lần đo.

## Chấm hiện trạng trước sửa

Điểm tự đánh giá từ 1 đến 5. Các cột lần lượt là phân cấp (PC), khoảng cách (KC), dễ đọc (Đ), thành phần (TP), mật độ (MĐ), trạng thái (TT), biểu tượng (BT) và câu chữ (CC). Điểm 3 đánh dấu vấn đề quan sát được. Điểm trạng thái kết hợp quan sát trang và đối chiếu cách hiển thị tải, lỗi, rỗng trong mã.

| Màn hình | PC | KC | Đ | TP | MĐ | TT | BT | CC | Nhận xét |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Sinh viên · Khảo sát của tôi | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | Ở 360 px, bộ lọc chiếm hai hàng điều khiển. Mã lớp đứng trước tên môn, tên môn phải xuống dòng cạnh biểu tượng lặp trên mỗi thẻ. |
| ĐBCL · Đợt khảo sát | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | Bộ lọc chiếm ba hàng điều khiển ở 360 px. Mã kỳ đứng trước tên đợt. Nhãn múi giờ lặp hai lần trên mỗi thẻ. |
| Lãnh đạo · Tổng quan tài khoản | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | Bốn thẻ cùng trọng số. Nhãn “Theo dõi đợt khảo sát” chưa thể hiện nhiệm vụ phê duyệt. |
| Giảng viên · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Hàng đợi và số việc giải trình xuất hiện ngay trong thẻ. |
| Trưởng bộ môn, Trưởng khoa · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhãn phạm vi nằm dưới tiêu đề, các thẻ dẫn đến kết quả và giải trình. |
| Đào tạo, Khảo thí · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhãn tác vụ phân biệt xác nhận dữ liệu và xem kết quả gộp. |
| Thanh tra · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Có số hồ sơ được giao và số quá hạn. |
| Quản trị viên · Quản lý người dùng | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nút tạo tài khoản tách khỏi bộ lọc và có trạng thái tải danh sách. |

[Ảnh hiện trạng của 10 vai trò](anh/3u/truoc/). Ba trang thí điểm và sáu màn tổng quan đối chiếu dùng bản production qua HTTPS. Màn quản trị dùng tài khoản quản trị tổng hợp trong bộ E2E riêng.

## Ba thay đổi đề xuất

- **U-01 · Sinh viên.** Đặt tên môn ở đầu thẻ và thu bộ lọc thành một hàng khi đủ chỗ. Dành chiều ngang trên điện thoại cho tên môn.
- **U-02 · Quản lý.** Gom bộ lọc trạng thái và nút lọc trên điện thoại. Ưu tiên tên đợt và đưa ghi chú múi giờ lên đầu trang.
- **U-03 · Lãnh đạo.** Đưa lối vào danh sách đợt cần xem xét lên đầu trang, dùng nhãn chỉ rõ việc phê duyệt. Dùng liên kết đã được cấp quyền và kiểu nút hiện có.


## Đối chiếu sau sửa

[Xem hai ảnh cạnh nhau và chọn chiều rộng](so-sanh-giao-dien.html) · [Số đo của 18 lượt trang](anh/3u/ket-qua.json).

| Trang | Thay đổi quan sát được | Tự chấm lại tiêu chí dưới 4 |
|---|---|---|
| Khảo sát của tôi | Trong ảnh 360 × 800 px, tên môn nằm ngay đầu thẻ. Nút “Xem xác nhận” của nhiệm vụ đầu tiên đã lọt vào màn hình đầu. | PC 4, MĐ 4 |
| Đợt khảo sát | Hai trường và nút lọc chiếm hai hàng ở 360 px. Tên đợt đứng trước mã kỳ. Múi giờ xuất hiện một lần ở đầu trang. | PC 4, MĐ 4, CC 4 |
| Tổng quan tài khoản | Lãnh đạo thấy nút “Xem đợt khảo sát để phê duyệt” ngay dưới tiêu đề. Ba thẻ còn lại dẫn tới báo cáo, kết quả và phản hồi. | PC 4, CC 4 |

Các điểm còn lại giữ mức khảo sát ban đầu. Đây là đánh giá trên Chromium với dữ liệu giả. Người dùng đã yêu cầu làm lại ba trang theo chủ đề không gian ở lượt thí điểm tiếp theo.

### Kiểm tra kỹ thuật

| Trang | JS trước (byte) | JS sau (byte) | Chênh lệch | Vi phạm axe trước → sau |
|---|---:|---:|---:|---|
| Sinh viên | 622.960 | 622.959 | −1 | 0 → 0 |
| Quản lý | 616.700 | 616.728 | +28 | 0 → 0 |
| Tổng quan | 598.573 | 598.573 | 0 | 0 → 0 |

Đo các tệp JavaScript tĩnh có trong thẻ script của trang tải trực tiếp sau đăng nhập. Cộng kích thước tệp production trên đĩa, mỗi URL tính một lần. Cả ba chiều rộng cho cùng số byte trên từng trang. Axe quét các quy tắc A/AA thuộc WCAG 2, 2.1 và 2.2 trong các trạng thái đã chụp. Độ tràn ngang toàn trang bằng 0 px ở cả 18 lượt.

Bàn phím ở 360 px đã đi qua ba thao tác trên bản production HTTPS: lọc nhiệm vụ đã nộp và thấy “Xem xác nhận”, lọc tên đợt không khớp rồi xóa bộ lọc để lấy lại danh sách, mở danh sách đợt từ nút phê duyệt của lãnh đạo.

Hai bản production đều build thành công. `npm run check` đạt 2.284 ca, 1 ca bỏ qua trên Windows. `npm run test:e2e` đạt 9/9 ca trong 6,4 phút. Đã mở trang so sánh và kiểm tra đủ 9 cặp ảnh.

### Đối chiếu thành phần và quyền

| Phần giao diện | Thành phần hay quy tắc sử dụng |
|---|---|
| Bộ lọc | Ô nhập và nút phụ có sẵn. Nhãn đọc bằng trình đọc màn hình là “Lọc danh sách”. |
| Tiêu đề và hành động chính | PageHeader, buttonClass và liên kết trong danh sách việc được cấp cho lãnh đạo. Nút mở danh sách đợt, thao tác phê duyệt vẫn thực hiện ở chi tiết đợt. |
| Trạng thái và nội dung khảo sát | SurveyStatus, CampaignStatus, trạng thái tải và rỗng hiện có. Thứ tự thông tin thay đổi trên danh sách nhiệm vụ của sinh viên. Phiếu trả lời ẩn danh giữ nguyên. |

### Phiếu duyệt G-UI

1. Ở 360 px, đối chiếu vị trí tên môn và hạn nộp trên thẻ đầu tiên.
2. Trên danh sách đợt, đối chiếu số hàng của bộ lọc và vị trí tên đợt.
3. Trên tổng quan lãnh đạo, xem nút phê duyệt có đủ nổi bật và đúng ý nghĩa mở danh sách hay không.
4. Quyết định lượt đầu: nhóm yêu cầu làm lại thí điểm. Lượt thứ hai đã được duyệt và dùng để nhân rộng.

## Thí điểm lần hai

Bộ lọc của sinh viên áp dụng ngay khi chọn trạng thái. Thẻ hai cột trên màn hình rộng giúp đối chiếu hạn nộp giữa các lớp. Danh sách của ĐBCL gom đợt khảo sát theo hàng, có ô ngày mở để đọc lịch nhanh. Trang lãnh đạo đặt lối vào phê duyệt trên đầu, tiếp theo là báo cáo, kết quả và phản hồi.

Ở chế độ tối, ba trang lần lượt có hành tinh vành đai, hành tinh băng và đường chân trời Trái Đất. Phông sao, thiên thể chuyển động và màu bảng dùng chung toàn hệ thống. Người dùng có thể dừng chuyển động. Cài đặt giảm chuyển động của thiết bị được áp dụng ngay.

[Đối chiếu sáng/tối và xem video](so-sanh-giao-dien.html) · [Ảnh bảng báo cáo](anh/3u-khong-gian/tableau.jpg)

| Trang | JS trước → sau (byte, tệp tĩnh production) | Thao tác đã thử |
| --- | --- | --- |
| Sinh viên | 622.959 → 622.883 | Chọn “Đã hoàn thành” bằng bàn phím và mở danh sách phiếu đã nộp. |
| ĐBCL | 616.728 → 616.716 | Lọc tên đợt, xem trạng thái rỗng, bỏ bộ lọc để lấy lại danh sách. |
| Lãnh đạo | 598.573 → 598.968 | Mở danh sách phê duyệt; xem bảng báo cáo và màu của các hàng xen kẽ. |

Chromium trên HTTPS, dữ liệu giả. Cả ba trang đạt kiểm tra axe tự động ở hai chế độ và ba chiều rộng (360, 768, 1280 px). Không có trang tràn ngang. Đã thử bật/tắt chế độ màu, lưu lựa chọn dừng chuyển động qua lần tải lại và thiết lập giảm chuyển động. Kiểm tra bổ sung với chuyển động bật trên cả ba trang cũng đạt axe. Ảnh tĩnh dùng tùy chọn giảm chuyển động, video ghi khi chuyển động bật.

Bản production build thành công. Bộ check đạt 2.286 ca, một ca bỏ qua trên Windows. Người dùng duyệt hướng cảnh Hệ Mặt Trời tại G-UI và yêu cầu tiếp tục nhân rộng.

## Nhân rộng sau G-UI

Cả mười trang tổng quan dùng chung một bố cục. Hành động đầu tiên lấy từ danh sách nhiệm vụ mà tài khoản được phép thực hiện. Số phiếu, hạn nộp hoặc số việc đang chờ hiển thị cạnh hành động khi có dữ liệu. Trang quản lý người dùng mở ngay sau khi quản trị viên đăng nhập cũng dùng cảnh Mặt Trời.

| Vai trò | Cảnh tối | Việc ưu tiên |
| --- | --- | --- |
| Sinh viên | Sao Thổ | Làm phiếu theo lớp |
| Giảng viên | Sao Mộc | Xử lý phản hồi |
| Trưởng bộ môn | Sao Hỏa | Xem việc giải trình |
| Trưởng khoa | Sao Kim | Xem kết quả khảo sát |
| Cán bộ đảm bảo chất lượng | Sao Hải Vương | Quản lý các đợt khảo sát |
| Lãnh đạo | Chân trời Trái Đất | Xem đợt khảo sát để phê duyệt |
| Phòng Đào tạo | Sao Thủy | Xác nhận dữ liệu đợt |
| Phòng Khảo thí | Mặt Trăng | Xử lý phản hồi |
| Phòng Thanh tra | Ceres và vành đai tiểu hành tinh | Theo dõi hồ sơ thanh tra |
| Quản trị viên | Mặt Trời | Quản lý người dùng |

### Đối chiếu khi nhân rộng

- **U-04 · Vai trò và hành động chính.** Ở bản thí điểm, chỉ lãnh đạo có lối vào nhiệm vụ ưu tiên ngay trên tiêu đề. Sau khi nhân rộng, mười trang đều có nút nhiệm vụ chính ở đầu. Các góc nhìn bộ môn và khoa hiển thị phạm vi tương ứng.
- **U-05 · Nhận diện các trang cùng loại.** Tổng quan, không gian lớp học phần và tiêu đề nghiệp vụ dùng bảng màu theo vai trò hiện hành. Màn điền phiếu và xác nhận đã nộp dùng cách trình bày trung tính. Bản sáng dùng chung tranh khắc trên nền giấy.
- **Chấm lại.** Phân cấp và nhất quán đạt 4/5 khi đối chiếu vị trí hành động ở 360 px và trên máy tính. Đây là tự đánh giá theo rubric; ý kiến thẩm mỹ do người dùng cung cấp tại G-UI.
- **Nghiệm thu thao tác.** Đã đăng nhập chín tài khoản demo trên bản production HTTPS và mở tác vụ chính. Quản trị viên được kiểm trên dữ liệu E2E riêng, gồm chuyển tới trang quản lý người dùng. Tài khoản kiêm nhiệm theo vai trò ưu tiên ở tổng quan và theo vai trò đã chọn ở trang không gian.
- **Ảnh và axe.** Mười vai trò × hai chế độ × ba chiều rộng, 60 lượt trước và 60 lượt sau trên Chromium. Tràn ngang 0 px, axe 0 vi phạm ở cả hai bộ. Bộ ảnh tổng quan dùng tài khoản giả riêng biệt ở hai lượt, nên mã thử có thể khác nhau. Ba trang thí điểm được đo riêng trên bản production. Mỗi cảnh tối được tải theo vai trò hiển thị, dung lượng từng ảnh WebP từ 12.898 đến 48.550 byte.

[Chọn vai trò để xem trước/sau](so-sanh-giao-dien.html) · [Số đo trước](anh/3u-vai-tro/before/mesures.json) · [Số đo sau](anh/3u-vai-tro/after/mesures.json)

Playwright đạt 9/9 ca trên database E2E riêng. Bản Docker production chứa đủ 11 ảnh WebP. Đã mở thử 78 cặp ảnh và phát video trong trang so sánh.
