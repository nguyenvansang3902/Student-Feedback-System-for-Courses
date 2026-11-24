# Báo cáo UI-0 · Kiểm toán giao diện trước nâng cấp

Thực hiện ngày 11–12/11/2026. Chế độ A sau Tuần 15. Baseline là mã tại thẻ `v1.0`, commit `5c2a26c5fc6d6a42818bbc23a1cb41688fbd3709`. Hồ sơ kiểm toán được ghi trên nhánh `ui/nang-cap-giao-dien`. Bản production thử trên HTTPS loopback chỉ nối với dữ liệu giả. [Prompt nguyên văn](UI_NANG_CAP_PROMPT.md) · [Kế hoạch](KE_HOACH_15_TUAN.md#làm-việc-giao-diện)

## Phạm vi và cách kiểm

Đối chiếu **56 mẫu route**. Đã chụp **54 mẫu có màn hình**, xác minh **2 mẫu chuyển hướng** và ghi nhận **10/10** vai trò. Lưu **483 ảnh production**. Có **161 lượt màn hình theo vai trò/trạng thái** đủ cả ba độ rộng. Ghi riêng trang 404 mặc định, trạng thái xác thực và các trường hợp chuyển hướng. Đã bổ sung một kiến nghị và một phản hồi chuyển Thanh tra bằng biểu mẫu trên dữ liệu demo để xem hai trạng thái chi tiết. Thêm 3 ảnh bổ sung từ cùng mã v1.0 ở chế độ phát triển để ghi trạng thái buộc đổi mật khẩu của tài khoản seed.

Dữ liệu minh họa đọc từ Docker demo. Các trạng thái cần mã bí mật chỉ ghi phạm vi quan sát hoặc chụp với vùng mã được che. Tài liệu dùng ảnh JPEG ở 390×844, 768×1024 và 1440×900. Mỗi route động dùng bản ghi đại diện có quyền truy cập. JSON ghi rõ lượt chuyển hướng, lỗi đo và trạng thái thiếu fixture. [Danh mục ảnh và số đo (JSON nén gzip)](ui/truoc/baseline-browser.json.gz) · [Backlog](UI_BACKLOG.md)

Toàn bộ ảnh trước nâng cấp nằm trong mốc Git `ui-0-xong`. Nhánh giao diện giữ ảnh P0 và những ảnh được dẫn trong báo cáo để đáp ứng giới hạn 20 MB. Có thể đóng gói lại cả bộ ảnh nguyên gốc bằng `git archive --format=zip --output=ui0-anh-goc.zip ui-0-xong docs/ui/truoc`.

## Kết quả kỹ thuật

### Kiểm tra mã và các luồng hiện có

```text
npm.cmd run check
Test Files  93 passed (93)
Tests       2155 passed | 1 skipped (2156)
Statements  78.49%
Branches    73.48%
Functions   82.22%
Lines       79.69%
```

Mã thoát 0. Ca bỏ qua cần quyền tạo symlink trên Windows. GitHub Actions của đúng thẻ `v1.0` qua `check`, `smoke` và `e2e`. Kết quả E2E của thẻ là bằng chứng hồi quy ứng dụng, riêng với lượt chụp và axe của UI-0. [Kết quả check](ui/baseline-check.json) · [CI của v1.0](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/42986749602)

### Tương phản, hiển thị và axe

| Mẫu đo từ CSS thực tế | Màu nét hoặc chữ | Nền | Tỷ lệ | Đánh giá |
| --- | --- | --- | ---: | --- |
| Viền ô nhập đăng nhập, kích hoạt, quên mật khẩu | `#cad5e2` | `#ffffff` | 1,486:1 | Dưới mục tiêu 3:1 của prompt |
| Chữ phụ ở trang chủ | `#62748e` | `#f7faf9` | 4,536:1 | Vừa qua mức 4,5:1 |
| Chữ phụ ở thẻ xác thực | `#62748e` | `#ffffff` | 4,764:1 | Qua mức 4,5:1 |
| Số thứ tự 01–03 trên ba thẻ chức năng trang chủ | `#90a1b9` | `#ffffff` | 2,63:1 | Lighthouse/axe ghi vi phạm tương phản |

Lượt bổ sung ở 320 và 360 px kiểm trang chủ, đăng nhập, kích hoạt và quên mật khẩu. Cả bốn trang có một H1 và không cuộn ngang ở cấp tài liệu trong mẫu này. Dữ liệu CSS dùng giá trị đã tính của trình duyệt và quy đổi sang sRGB. Axe chỉ là kiểm tự động. [Số đo bổ sung](ui/baseline-public-contrast.json) · [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

Axe 4.14.0 chạy thành công **483/483** ảnh. Có **3** lượt có lỗi serious/critical: `color-contrast` (3 lượt). Đo được **0** lượt cuộn ngang cấp tài liệu trong ba viewport chụp. Các mục cần kiểm tay được giữ trong manifest.

Kiểm thêm lượt tải đăng nhập và phiếu đang mở trên production. Cả hai trang có một H1 và không cuộn ngang ở 320 và 360 px. 11 request đăng nhập và 14 request điền phiếu đều cùng nguồn gốc trong lượt này. [Số đo mạng](ui/baseline-network.json)

### Lighthouse và kích thước JavaScript

Lighthouse mobile đo trên Docker production standalone dựng bằng `next build` từ đúng mã `v1.0`. Ba lượt độc lập trên trang chủ. Kết quả trung vị và mục tiêu theo prompt.

| Chỉ số | Đo được | Mục tiêu | Kết quả |
| --- | ---: | ---: | --- |
| Accessibility | 95 | ≥ 95 | Đạt |
| Performance | 85 (85, 85, 87) | ≥ 90 | Chưa đạt |
| LCP | 909,92 ms | < 2.500 ms | Đạt |
| CLS | 0 | < 0,1 | Đạt |
| TBT | 599,99 ms | Theo dõi | Khoảng trễ cần kiểm thêm |

Lượt đo đăng nhập có cảnh báo ổn định tải, chỉ lưu tham khảo. JS bootstrap của **56/56 mẫu route** được tính theo hợp các chunk của layout và trang, nén gzip mỗi tệp rồi cộng. Trang chủ **138.861 byte gzip**, đăng nhập **142.986 byte gzip**, cả tập từ **138.861 đến 153.404 byte gzip**. Hai trang công khai đối chiếu thêm với các chunk thực tế Lighthouse tải. Dùng cùng cách đo để kiểm giới hạn tăng 10% ở lượt sau. [Lệnh, từng lần Lighthouse và bảng JS](ui/baseline-performance.json)

## Nhận xét và hướng xử lý

| Ưu tiên | Màn hoặc nhóm màn | Quan sát | Hướng xử lý |
| --- | --- | --- | --- |
| P0 | Xác thực và các biểu mẫu | Viền ô nhập nhạt, đặc biệt ở nền trắng. | Dùng token viền chung với tỷ lệ tối thiểu 3:1. Giữ nhãn hiển thị và ô nhập trống. |
| P0 | Trang tài khoản và khung vai trò | Tài khoản và bảo mật nằm trước các liên kết tác vụ. Vai trò khó phân biệt nếu chỉ nhìn phần thân trang. Ký hiệu ↗ xuất hiện trên liên kết nội bộ. | Đưa Việc cần làm lên đầu. Dùng AppShell, sidebar và dấu trang hiện hành. Đặt tên hành động theo tác vụ. |
| P0 | Trang chủ công khai | Các số thứ tự trang trí có tương phản thấp. | Giảm nội dung trang trí và dùng nhãn chức năng. Đo lại Lighthouse sau khi triển khai UI-2. |
| P0 | Luồng khảo sát sinh viên | Phiếu dài cần theo dõi tiến độ, đọc nhãn và bấm lựa chọn trên điện thoại. | Ưu tiên vùng chạm 44 px, nhóm câu, focus và tóm tắt lỗi. Giữ thông báo ẩn danh ở mức ứng dụng. |
| P1 | Danh sách, kết quả và báo cáo | Thông tin lọc, trạng thái và hành động chính cần dễ quét hơn. | Nhóm bộ lọc, có trạng thái tải/rỗng và bảng thay thế cho biểu đồ. Giữ khóa ngưỡng và phạm vi của từng vai trò. |
| P1 | Thanh tra | Màn làm việc chứa hồ sơ, hạn và trạng thái. Việc nhấn mạnh cần tiết chế để tập trung vào thông tin xử lý. | Dải TÀI LIỆU MẬT và timeline kín đáo. Không đưa chi tiết hồ sơ ra ngoài hồ sơ. |
| P2 | Vận hành và trạng thái hệ thống | Trang sức khỏe phục vụ chẩn đoán. Các trang lỗi mặc định còn thiếu nhận diện. | Giữ trang sức khỏe cho vận hành. Thiết kế trang lỗi theo UI-2 và kiểm in ở UI-5. |

## Ma trận mẫu route và vai trò

Cột vai trò ghi các phiên đã mở được và có ảnh. Bảng này là phạm vi đo, còn quyền đầy đủ được xác định bởi chính sách ứng dụng. Ưu tiên áp dụng cho công việc giao diện tiếp theo. Dữ liệu theo từng kích cỡ và tên ảnh có trong manifest.

| Mẫu route | Ưu tiên | Vai trò và ảnh mẫu | Điểm cần rà hoặc hướng xử lý |
| --- | --- | --- | --- |
| `/` | P0 | Công khai · [Ảnh mẫu](ui/truoc/cong_khai--trang-chu--390.jpg) | Số trang trí có tương phản thấp. Làm rõ hai hành động tài khoản. |
| `/bao-cao` | P1 | SV, TK, GV, TBM, PKT, TT, QT, LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--bao-cao--390.jpg) | Rút gọn bố cục bộ lọc. Giữ khóa ngưỡng, nhãn biểu đồ và phạm vi xuất tệp. |
| `/bao-cao/cau-hinh` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--bao-cao-cau-hinh--390.jpg) | Rút gọn bố cục bộ lọc. Giữ khóa ngưỡng, nhãn biểu đồ và phạm vi xuất tệp. |
| `/bao-mat/chu-ky` | P0 | QT · [Ảnh mẫu](ui/truoc/admin--bao-mat-chu-ky--390.jpg) | Rà thông báo trạng thái và focus. Giữ ô mã duy nhất và che mã trong bằng chứng. |
| `/bao-mat/thiet-lap` | P0 | QT · [Ảnh mẫu](ui/truoc/admin--bao-mat-thiet-lap--390.jpg) | Rà thông báo trạng thái và focus. Giữ ô mã duy nhất và che mã trong bằng chứng. |
| `/bao-mat/xac-thuc` | P0 | QT · [Ảnh mẫu](ui/truoc/admin--bao-mat-xac-thuc--390.jpg) | Rà thông báo trạng thái và focus. Giữ ô mã duy nhất và che mã trong bằng chứng. |
| `/chua-hoan-thanh/[campaignId]` | P1 | TK, TBM, ĐBCL · [Ảnh mẫu](ui/truoc/truong_khoa--chua-hoan-thanh-campaignId--390.jpg) | Rà bước của đợt, hành động chính, trạng thái rỗng và nhãn điều kiện. |
| `/dang-nhap` | P0 | Công khai · [Ảnh mẫu](ui/truoc/cong_khai--dang-nhap--390.jpg) | Rà viền, lỗi và hành động chính của biểu mẫu tài khoản. |
| `/danh-muc` | P1 | Đã kiểm chuyển hướng QT → /danh-muc/[entity], PĐT → /danh-muc/[entity], ĐBCL → /danh-muc/[entity]. Không có giao diện riêng. | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/danh-muc/[entity]` | P1 | QT, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/admin--danh-muc-khoa--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/danh-muc/nhap-lieu` | P1 | PĐT · [Ảnh mẫu](ui/truoc/phong_dao_tao--danh-muc-nhap-lieu--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/dat-lai-mat-khau` | P0 | Công khai · [Ảnh mẫu](ui/truoc/cong_khai--dat-lai-mat-khau--390.jpg) | Rà viền, lỗi và hành động chính của biểu mẫu tài khoản. |
| `/doi-mat-khau` | P0 | SV, TK, GV, TBM, PKT, TT, QT, Tài khoản tạm, LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--doi-mat-khau--390.jpg) | Rà viền, lỗi và hành động chính của biểu mẫu tài khoản. |
| `/dot-khao-sat` | P1 | LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/lanh_dao--dot-khao-sat--390.jpg) | Rà bước của đợt, hành động chính, trạng thái rỗng và nhãn điều kiện. |
| `/dot-khao-sat/[id]` | P1 | LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/lanh_dao--dot-khao-sat-id--390.jpg) | Rà bước của đợt, hành động chính, trạng thái rỗng và nhãn điều kiện. |
| `/dot-khao-sat/moi` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--dot-khao-sat-moi--390.jpg) | Rà bước của đợt, hành động chính, trạng thái rỗng và nhãn điều kiện. |
| `/giai-trinh` | P1 | TK, GV, TBM, LĐ, ĐBCL · [Ảnh mẫu](ui/truoc/truong_khoa--giai-trinh--390.jpg) | Làm rõ trạng thái, người xử lý và hạn. Rà biểu mẫu và danh sách trên mobile. |
| `/giai-trinh/[id]` | P1 | TK, GV, TBM, LĐ, ĐBCL · [Ảnh mẫu](ui/truoc/truong_khoa--giai-trinh-id--390.jpg) | Làm rõ trạng thái, người xử lý và hạn. Rà biểu mẫu và danh sách trên mobile. |
| `/ket-qua` | P1 | TK, GV, TBM, PKT, LĐ, ĐBCL · [Ảnh mẫu](ui/truoc/truong_khoa--ket-qua--390.jpg) | Rút gọn bố cục bộ lọc. Giữ khóa ngưỡng, nhãn biểu đồ và phạm vi xuất tệp. |
| `/ket-qua/[campaignId]` | P1 | TK, GV, TBM, PKT, LĐ, ĐBCL · [Ảnh mẫu](ui/truoc/truong_khoa--ket-qua-campaignId--390.jpg) | Rút gọn bố cục bộ lọc. Giữ khóa ngưỡng, nhãn biểu đồ và phạm vi xuất tệp. |
| `/ket-qua/[campaignId]/lop/[sectionId]` | P1 | TK, GV, TBM, LĐ, ĐBCL · [Ảnh mẫu](ui/truoc/truong_khoa--ket-qua-campaignId-lop-sectionId--390.jpg) | Rút gọn bố cục bộ lọc. Giữ khóa ngưỡng, nhãn biểu đồ và phạm vi xuất tệp. |
| `/khao-sat` | P0 | SV · [Ảnh mẫu](ui/truoc/sinh_vien--khao-sat--390.jpg) | Rà trạng thái nhiệm vụ, thang điểm, tiến độ và xác nhận trên điện thoại. |
| `/khao-sat/[taskId]` | P0 | SV · [Ảnh mẫu](ui/truoc/sinh_vien--khao-sat-taskId--390.jpg) | Rà trạng thái nhiệm vụ, thang điểm, tiến độ và xác nhận trên điện thoại. |
| `/khao-sat/[taskId]/da-nop` | P0 | SV · [Ảnh mẫu](ui/truoc/sinh_vien--khao-sat-taskId-da-nop--390.jpg) | Rà trạng thái nhiệm vụ, thang điểm, tiến độ và xác nhận trên điện thoại. |
| `/khong-gian/[role]` | P0 | SV, TK, GV, TBM, PKT, TT, LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--khong-gian-SINH_VIEN--390.jpg) | Hiển thị tác vụ trước thông tin tài khoản. Dùng điều hướng và nhãn theo vai trò. |
| `/kich-hoat` | P0 | Công khai · [Ảnh mẫu](ui/truoc/cong_khai--kich-hoat--390.jpg) | Rà viền, lỗi và hành động chính của biểu mẫu tài khoản. |
| `/kiem-duyet/[campaignId]` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--kiem-duyet-campaignId--390.jpg) | Rà bước của đợt, hành động chính, trạng thái rỗng và nhãn điều kiện. |
| `/kien-nghi` | P1 | TK, TBM, PKT · [Ảnh mẫu](ui/truoc/truong_khoa--kien-nghi--390.jpg) | Làm rõ trạng thái, người xử lý và hạn. Rà biểu mẫu và danh sách trên mobile. |
| `/kien-nghi/[id]` | P1 | TK, TBM, PKT · [Ảnh mẫu](ui/truoc/truong_khoa--kien-nghi-id--390.jpg) | Làm rõ trạng thái, người xử lý và hạn. Rà biểu mẫu và danh sách trên mobile. |
| `/kien-nghi/gui` | P1 | PKT · [Ảnh mẫu](ui/truoc/phong_khao_thi--kien-nghi-gui--390.jpg) | Làm rõ trạng thái, người xử lý và hạn. Rà biểu mẫu và danh sách trên mobile. |
| `/mau-phieu` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--mau-phieu--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/mau-phieu/[id]` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--mau-phieu-id--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/mau-phieu/[id]/xem-truoc` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--mau-phieu-id-xem-truoc--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/mau-phieu/moi` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--mau-phieu-moi--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/phan-hoi` | P0/P1 | SV, TK, GV, TBM, PKT, TT, LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--phan-hoi--390.jpg) | Rà bộ lọc, trạng thái, hạn và hành động xử lý theo vai trò. |
| `/phan-hoi/[id]` | P0/P1 | SV, GV, TBM, PKT, TT, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--phan-hoi-id--390.jpg) | Rà bộ lọc, trạng thái, hạn và hành động xử lý theo vai trò. |
| `/phan-hoi/cau-hinh` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--phan-hoi-cau-hinh--390.jpg) | Rà bộ lọc, trạng thái, hạn và hành động xử lý theo vai trò. |
| `/phan-hoi/cau-hinh/bat-thuong` | P1 | ĐBCL · [Ảnh mẫu](ui/truoc/can_bo_dbcl--phan-hoi-cau-hinh-bat-thuong--390.jpg) | Rà bộ lọc, trạng thái, hạn và hành động xử lý theo vai trò. |
| `/phan-hoi/chuyen/[feedbackId]` | P1 | PĐT · [Ảnh mẫu](ui/truoc/phong_dao_tao--phan-hoi-chuyen-feedbackId--390.jpg) | Nêu rõ trạng thái và hạn. Giữ phạm vi dữ liệu, nhận diện hồ sơ mật. |
| `/phan-hoi/gui` | P0/P1 | SV · [Ảnh mẫu](ui/truoc/sinh_vien--phan-hoi-gui--390.jpg) | Rà bộ lọc, trạng thái, hạn và hành động xử lý theo vai trò. |
| `/quan-tri` | P1 | Đã kiểm chuyển hướng QT → /quan-tri/nguoi-dung. Không có giao diện riêng. | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/cau-hinh-ket-qua` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-cau-hinh-ket-qua--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/cau-hinh-khao-sat` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-cau-hinh-khao-sat--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/chinh-sach-mfa` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-chinh-sach-mfa--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/nguoi-dung` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-nguoi-dung--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/nguoi-dung/[id]` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-nguoi-dung-id--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/nguoi-dung/tao` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-nguoi-dung-tao--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quan-tri/nhat-ky` | P1 | QT · [Ảnh mẫu](ui/truoc/admin--quan-tri-nhat-ky--390.jpg) | Rà bảng, bộ lọc, biểu mẫu và trạng thái tải. Dùng thành phần chung. |
| `/quen-mat-khau` | P0 | Công khai · [Ảnh mẫu](ui/truoc/cong_khai--quen-mat-khau--390.jpg) | Rà viền, lỗi và hành động chính của biểu mẫu tài khoản. |
| `/suc-khoe` | P2 | Công khai · [Ảnh mẫu](ui/truoc/cong_khai--suc-khoe--390.jpg) | Giữ nội dung phục vụ vận hành. Rà cách trình bày trạng thái. |
| `/tai-khoan` | P0 | SV, TK, GV, TBM, PKT, TT, QT, LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--tai-khoan--390.jpg) | Hiển thị tác vụ trước thông tin tài khoản. Dùng điều hướng và nhãn theo vai trò. |
| `/thanh-tra` | P1 | TT, LĐ · [Ảnh mẫu](ui/truoc/thanh_tra--thanh-tra--390.jpg) | Nêu rõ trạng thái và hạn. Giữ phạm vi dữ liệu, nhận diện hồ sơ mật. |
| `/thanh-tra/[id]` | P1 | TT, LĐ · [Ảnh mẫu](ui/truoc/thanh_tra--thanh-tra-id--390.jpg) | Nêu rõ trạng thái và hạn. Giữ phạm vi dữ liệu, nhận diện hồ sơ mật. |
| `/thanh-tra/bat-thuong` | P1 | TT · [Ảnh mẫu](ui/truoc/thanh_tra--thanh-tra-bat-thuong--390.jpg) | Nêu rõ trạng thái và hạn. Giữ phạm vi dữ liệu, nhận diện hồ sơ mật. |
| `/thanh-tra/bat-thuong/[id]` | P1 | TT · [Ảnh mẫu](ui/truoc/thanh_tra--thanh-tra-bat-thuong-id--390.jpg) | Nêu rõ trạng thái và hạn. Giữ phạm vi dữ liệu, nhận diện hồ sơ mật. |
| `/thong-bao` | P1 | SV, TK, GV, TBM, PKT, TT, QT, LĐ, PĐT, ĐBCL · [Ảnh mẫu](ui/truoc/sinh_vien--thong-bao--390.jpg) | Rà đọc/chưa đọc, rỗng và điều hướng về tác vụ. |

SV là Sinh viên, GV là Giảng viên, TBM là Trưởng bộ môn, TK là Trưởng khoa, ĐBCL là Cán bộ đảm bảo chất lượng, LĐ là Lãnh đạo, PĐT là Phòng Đào tạo, PKT là Phòng Khảo thí, TT là Thanh tra, QT là Quản trị.
Ba biến thể theo vai trò chưa có bản ghi phù hợp trong dữ liệu đã dùng. Chi tiết phản hồi chưa mở được bằng tài khoản mẫu của Trưởng khoa và Lãnh đạo. Tóm tắt chuyển Thanh tra chưa có bản ghi do tài khoản ĐBCL mẫu chuyển. Hai mẫu route này đã được chụp qua các vai trò có bản ghi phù hợp. [Phạm vi theo từng tài khoản](ui/truoc/baseline-browser.json.gz)

## Rubric baseline

Điểm 1–5 là nhận xét trên mẫu ảnh UI-0, không phải kết quả người dùng. R1 thứ bậc, R2 khoảng cách, R3 tương phản, R4 nhất quán, R5 trạng thái, R6 phản hồi tương tác, R7 responsive, R8 thị giác, R9 câu chữ, R10 tốc độ cảm nhận. Dấu “—” nghĩa là ảnh tĩnh chưa đủ để chấm. Tiêu chí đạt ≥ 4 cho từng mục P0 được áp dụng khi nghiệm thu bản đã sửa.

| Mẫu 390 px | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | Quan sát sau 5 giây |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| [Trang chủ](ui/truoc/cong_khai--trang-chu--390.jpg) | 4 | 4 | 3 | 4 | — | — | 4 | 3 | 4 | — | Thấy rõ đăng nhập. Số thứ tự nhạt ở các thẻ phía dưới. |
| [Đăng nhập](ui/truoc/cong_khai--dang-nhap--390.jpg) | 4 | 4 | 2 | 4 | — | — | 4 | 3 | 4 | — | Biết điền tài khoản và mật khẩu. Viền hai ô khó thấy. |
| [Tài khoản Sinh viên](ui/truoc/sinh_vien--tai-khoan--390.jpg) | 2 | 4 | 4 | 3 | — | — | 4 | 3 | 4 | — | Nhận ra thông tin tài khoản. Việc làm phiếu nằm phía dưới khung nhìn. |
| [Tài khoản Phòng Đào tạo](ui/truoc/phong_dao_tao--tai-khoan--390.jpg) | 2 | 4 | 4 | 3 | — | — | 4 | 3 | 3 | — | Nhìn thấy vai trò. Cần cuộn để thấy tác vụ xác nhận và dữ liệu. |
| [Điền phiếu đang mở](ui/truoc/sinh_vien--khao-sat-taskId--dang-nhan-bai--390.jpg) | 3 | 4 | 2 | 4 | — | — | 4 | 3 | 4 | — | Hiểu môn và trạng thái. Cần cuộn qua hướng dẫn trước khi tới câu hỏi. |
| [Báo cáo Lãnh đạo](ui/truoc/lanh_dao--bao-cao--390.jpg) | 3 | 4 | 2 | 3 | — | — | 4 | 3 | 4 | — | Hiểu đây là trang báo cáo. Các bộ lọc chiếm phần đầu khung nhìn. |
| [Danh sách hồ sơ Thanh tra](ui/truoc/thanh_tra--thanh-tra--390.jpg) | 4 | 4 | 2 | 3 | — | — | 4 | 3 | 4 | — | Thấy ngay hồ sơ và nút mở. Chưa có dải nhận diện tài liệu mật. |

Phép thử 5 giây tự xem ảnh tập trung vào khả năng nhận ra chức năng và hành động chính. Chưa có bài thử với người dùng hoặc điểm SUS. Kết quả tốc độ đo tự động ở trên được giữ riêng với cảm nhận.

## Hai bảng màu và lựa chọn còn mở

Trang HTML độc lập cho phép so sánh **A · Hổ phách** và **B · San hô**. Cả hai giữ teal `#005f5a`. Viền đề xuất đạt **3,76:1** trên nền trắng. Khuyến nghị A vì màu nhắc hạn dễ phân biệt với đỏ báo lỗi. Bản xem thử được kiểm 22 cặp màu, năm độ rộng 320–1440 px, điều hướng bàn phím và axe. [Mở bản xem thử](ui/bang-mau-de-xuat.html)

Hồ sơ chỉ thay đổi tài liệu và tài nguyên kiểm toán. Chưa có ảnh sau hoặc thay đổi câu chữ trong ứng dụng ở UI-0. Các hàm đọc E2 vẫn là đề xuất. [Từng con số xin chốt](UI_DE_XUAT.md)

Khi nghiệm thu, nhóm có thể mở bản xem thử trên điện thoại, kiểm chữ và viền ô ở độ sáng thường dùng, rồi chốt bảng màu, font, chế độ tối, phạm vi E2 và hướng biểu tượng KS. UI-1 cần lệnh riêng sau khi nhóm chốt.
