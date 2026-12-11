# Kiểm định cuối dự án · ASTRA-1

**Kết quả kiểm định ngày 26/11/2026.** Kiểm định trên nhánh `chot/ban-cuoi`, bắt đầu tại `ac53de8`, kiểm lại sau bản vá `64fcb4b`. Ngày 27/11, nhóm duyệt riêng F-04. Bản sửa `7c73280` đã đồng bộ quyền đọc danh sách và chi tiết. Các bảng G1 dưới đây ghi nhận tình trạng trước khi sửa. Chưa có bằng chứng về một lượt xem dữ liệu thật.

| Lĩnh vực | Kết luận tại G1 | Phát hiện liên quan |
| --- | --- | --- |
| Cơ sở dữ liệu | Đạt trên bản thử. Cả 11 migration khớp schema và bảy bảng chính khớp số dòng sau khôi phục. Việc bỏ ngày nộp và giới hạn quyền ghi nhật ký cần quyết định riêng. | 2 · F-08, F-14 |
| Backend | Cần sửa phạm vi đọc của Trưởng khoa. Hàng đợi phản hồi là tuyến tốn nhiều truy vấn nhất trong năm tuyến đã đo. | 2 · F-04, F-12 |
| Frontend | Cần sửa câu chữ về ẩn danh. Dashboard mười vai trò qua axe, kiểm focus và tràn ngang tại ba chiều rộng. | 1 · F-10 |
| Bảo mật | Nghiêm trọng do F-04 còn mở. F-03 đã vá. Còn một chuỗi cảnh báo thư viện và ba chính sách tăng cường được đề nghị. | 6 · F-02–07 |
| Ẩn danh | Cần quyết định về ngày nộp và cách mô tả quyền xem. Thử trên 200 phiếu giả cho 0 nhóm ghép duy nhất theo đợt, lớp và ngày. | 3 · F-03, F-08, F-10 |
| Nhất quán | Mức lệch vừa. Chênh lệch đáng sửa nhất nằm ở điều kiện đọc danh sách và chi tiết. | 2 · F-04, F-16 |
| Kiểm thử | Cần bổ sung kiểm chứng giá trị đã lưu và liên kết route với ca thử. Bộ kiểm lịch gửi thư còn cố định cổng Mailpit. | 3 · F-09, F-11, F-13 |
| Tài liệu và đặc tả | Cần phân biệt tiêu chí tham chiếu với chức năng đã triển khai. Hoàn tác lô nhập dữ liệu vẫn thuộc phần còn thiếu. | 3 · F-10, F-15, F-17 |

Một phát hiện có thể ảnh hưởng nhiều lĩnh vực. [Số liệu chạy và ảnh](astra/PHEP_DO_ASTRA_1.md) · [44 route, 58 trang, 130 BR/FR và 17 quy ước](astra/DOI_CHIEU_ASTRA_1.md) · [Phụ lục A–C](astra/PHU_LUC_ASTRA_1.md) · [Đường cơ sở](astra/BASELINE.md).

## Những phần nhóm có thể trình bày khi bảo vệ

1. **Một nhiệm vụ chỉ sinh một phiếu.** Hai mươi lần nộp đồng thời cùng nhiệm vụ có đúng một lần thắng. Lỗi khi ghi đáp án làm giao dịch quay lại trạng thái trước đó, lần thử sau thành công. Bộ khóa MySQL qua 8/8 nhóm.
2. **Danh sách sinh viên chốt đúng lúc mở đợt.** Hai mươi lượt xử lý đồng thời chỉ mở một đợt, kể cả khi dữ liệu đào tạo đã đổi sau xác nhận. Kiểm tra khi bỏ lỡ cả cửa sổ mở và đóng vẫn thu được đúng thứ tự. Bộ Tuần 7 qua 19/19 nhóm khi trỏ đúng Mailpit của bản thử.
3. **Quyền có hiệu lực theo phiên hiện hành.** Dịch vụ kiểm người dùng, phiên, thời hạn và vai trò từ DB. Bộ Tuần 7 ghi nhận việc thu hồi quyền có hiệu lực dù token cũ còn hạn. Xem `src/server/services/access.ts:24` và nhóm W7-HTTP-18.
4. **Có số đo cho cam kết ẩn danh của phiếu.** Schema tách nhiệm vụ có danh tính khỏi phiếu và đáp án. ID phiếu do `randomUUID()` tạo. DB thử không có trigger hoặc view. Giới hạn liên quan đến ngày nộp được ghi tại F-08. Xem `prisma/schema.prisma:535` và `src/server/services/student-surveys.ts:447`.
5. **Bản sao lưu dùng được trong phép thử.** Đã phục hồi dump MySQL sang một DB khác. Các bảng tài khoản, lớp, nhiệm vụ, phiếu, đáp án, phản hồi và nhật ký có cùng số dòng với nguồn. Phép đối chiếu này chỉ kiểm số lượng.
6. **Có luồng kiểm thử từ lập đợt đến xem báo cáo.** Playwright chạy đủ 6/6 ca, gồm UC-GOLD, khảo sát sinh viên, xử lý hồ sơ, xuất báo cáo và góc nhìn của mười vai trò. Kiểm tra giao diện bổ sung tạo 30 ảnh từ dữ liệu giả.
7. **Bản sửa nhật ký có hồi quy trước và sau.** Trước F-03, ca bảo vệ người gửi thất bại. Sau vá, bộ lọc, tổng và phân trang đều loại bản ghi nhạy cảm. Cả 8 nhóm kiểm tra Thanh tra đạt. Bằng chứng chi tiết ở cuối báo cáo.

## Quyết định đề xuất cho từng phát hiện

P0 ưu tiên cho đợt sửa thứ nhất. Các tiêu chí CH mới chỉ trở thành yêu cầu thay đổi khi nhóm duyệt. Công sức S là thay đổi hẹp trong một luồng, M liên quan nhiều lớp, L cần phối hợp nghiệp vụ hoặc dữ liệu. “Sửa” dưới đây là đề xuất ở G1, trừ hai dòng đã có commit.

| Mã · mức · lĩnh vực | Phát hiện và ảnh hưởng | Bằng chứng | Cách xử lý · bậc/công sức · rủi ro |
| --- | --- | --- | --- |
| F-01 · P0 · build | Build ban đầu thất bại. Bản đã vá dựng được bằng lockfile mới. | `e850c97`, [baseline](astra/BASELINE.md) | **Đã sửa** A/S. Giữ kiểm tra build sạch. |
| F-02 · P1 · thư viện | npm đánh dấu cao ba gói cùng chuỗi Prisma. Lockfile dùng Effect 3.20.0. Nhà phát hành xếp advisory mức vừa và công bố bản sửa 3.22.1. Chưa chứng minh dữ liệu do người dùng nhập đi tới hàm ảnh hưởng trong ứng dụng. | `npm audit --omit=dev`, `package-lock.json`, [thông báo của Effect](https://github.com/Effect-TS/effect/security/advisories/GHSA-7589-6fvf-x4pw) | **SỬA** B/M nếu có bản vá tương thích. Kiểm migrate, build, seed và E2E. npm đề xuất thay major Prisma, cần duyệt C riêng nếu phải đi hướng này. |
| F-03 · P0 · nhật ký | Nhật ký từng cho phép ghép người gửi với khiếu nại ẩn danh. Đã chặn trước phép đếm và phân trang. | `64fcb4b`, phần chi tiết bên dưới | **Đã sửa** A/S. Nhật ký vận hành của ADMIN ít chi tiết hơn với các đối tượng được bảo vệ. |
| F-04 · P0 · phạm vi | Danh sách và số đếm phản hồi cho Trưởng khoa bỏ qua trạng thái hoạt động của bộ môn. | `feedback.ts:645`, `account-work-summary.ts:101`, phần chi tiết bên dưới | **SỬA trước** A/S. Áp đúng nhánh quyền, kiểm cả lớp còn và hết quyền. |
| F-05 · P0 theo CH-04 · 2FA | ADMIN luôn phải bật 2FA. THANH_TRA phụ thuộc cấu hình, nên chưa đạt chính sách mới yêu cầu bắt buộc. | `src/server/auth/mfa-policy.ts:7`, `src/server/services/access.ts:24` | **SỬA sau duyệt chính sách** C/M. Cần lối thiết lập 2FA cho tài khoản Thanh tra cũ, tránh tự khóa ngoài. |
| F-06 · P0 theo CH-02 · phê duyệt | Có kiểm trạng thái và bản xác nhận PĐT. Chưa thấy đối chiếu người lập với người duyệt trong nhánh phê duyệt đợt cho tài khoản kiêm nhiệm. | `src/server/services/campaigns.ts:825–884` | **SỬA sau duyệt BR-69** C/M. Kiểm riêng lập, trình, xác nhận, duyệt và các luồng giải trình để tránh chặn người độc lập hợp lệ. |
| F-07 · P0 theo CH-03 · cấp quyền | Đã chặn tự sửa vai trò và bảo vệ ADMIN cuối. Khi gán quyền, hợp đồng dữ liệu chưa có lý do bắt buộc như CH-03. | `src/server/services/users.ts:48,87,139`, `src/app/api/admin/[[...path]]/route.ts:99` | **SỬA sau duyệt BR-71** C/M. Đối chiếu cả tạo tài khoản mới, bước xác thực lại, thông báo và kiểm toán. Thay đổi biểu mẫu có thể ảnh hưởng script cũ. |
| F-08 · P0 theo CH-05 · suy luận danh tính | Phiếu lưu ngày nộp. Ngày là một khóa ghép gián tiếp dù seed medium không tạo nhóm duy nhất. Hai schema đầu vào đang chấp nhận ngưỡng 1. | `prisma/schema.prisma:553`, `student-surveys.ts:447,456`, `campaign-input.ts:26`, `survey-settings.ts:11` | **SỬA theo Q1/Q3** C/M. Tách nâng sàn 3 khỏi bỏ cột. Đánh giá tác động lên đợt cũ và chỉ tiến hành bỏ cột khi có phê duyệt riêng, backup và thử khôi phục. |
| F-09 · P1 · test | Test kiểm tra đầu vào vẫn xanh khi bản thử làm mất lựa chọn cuối của câu trả lời, nên kiểm số lượng hàng chưa đủ. | `src/server/services/student-survey-input.ts:127`, `tests/student-survey-input.test.ts`, [thử đột biến](astra/PHEP_DO_ASTRA_1.md) | **SỬA** A/S. So sánh chính xác tập lựa chọn hợp lệ và giá trị thực đã lưu. Rủi ro thấp. |
| F-10 · P1 · cách mô tả ẩn danh | Form ghi “Ẩn danh hoàn toàn với người xử lý”. Phần P2 của BR-24 còn mô tả quyền tiết lộ của ĐBCL, trong khi BR-63 giới hạn việc xem danh tính tự nguyện của khiếu nại cho Thanh tra. | `src/components/feedback/feedback-create.tsx:350`, `docs/DAC_TA_NGHIEP_VU.md:166,216` | **SỬA** A/S cho câu chữ (CH-14). Bãi bỏ quy tắc P2 cần duyệt C riêng (CH-09). Dùng cách gọi riêng cho phiếu khảo sát, phản hồi và khiếu nại. |
| F-11 · P1 · kiểm quyền và truy vết | Có test theo vai trò và tài nguyên. Lệnh check chưa có cổng phát hiện route mới thiếu ca kiểm quyền. 16 FR P0 chưa được nhận diện bằng nhãn đầy đủ trong tên hoặc nội dung test. | `package.json` mục `check`, [phụ lục đối chiếu](astra/DOI_CHIEU_ASTRA_1.md) | **SỬA** B/M. Khai báo nhánh công khai, route bảo vệ và ca tương ứng, kiểm trong CI. Tránh đánh dấu “đạt” chỉ vì có chuỗi tên helper. |
| F-12 · P1 · hiệu năng | GET hàng đợi phản hồi mất 187,6 ms ở p95, với 58 SELECT trong một request đã làm nóng. Phần xử lý hạn chạy khi đọc. | `src/app/api/feedback/route.ts:21`, [số đo năm tuyến](astra/PHEP_DO_ASTRA_1.md) | **GHI HẠN CHẾ** B/M nếu tối ưu. Đo lại theo khối lượng thực, tách chi phí xử lý hạn và tải danh sách trước khi thêm index. Cần giữ mở ứng dụng sau mất điện vẫn cập nhật được hạn. |
| F-13 · P1 · cô lập phép thử | Script Tuần 7 đọc Mailpit ở cổng 8025 ghi cố định. Chạy song song hai stack có thể kiểm nhầm hộp thư và báo đỏ. | `scripts/verify-week7.ts:1111`. Bản gốc dừng sau 11 nhóm, đổi riêng URL trong bản thử thì 19/19 đạt. | **SỬA** A/S. Lấy cổng của đúng Compose đang kiểm, xác nhận đích trước khi gọi. Duy trì cổng mặc định cho CI hiện hành. |
| F-14 · P1 theo CH-10 · nhật ký | Ứng dụng ghi thêm sự kiện. Grant của tài khoản DB thử cho phép nhiều thao tác hơn chỉ thêm, nên chưa có bằng chứng bất biến trước người có quyền DB. | `scripts/prepare-database.mjs`, `prisma/schema.prisma:809`, F-03 | **GHI HẠN CHẾ**. Nếu cần tách DB role ghi log khỏi role migration, trình phương án C/M riêng. Phân quyền DB sai có thể chặn cả migration hoặc restore. |
| F-15 · P1 · lô nhập | Import có kiểm dữ liệu và dấu vết chống áp dụng lặp. Chưa có vòng đời lưu và hoàn tác lô như FR-145. | `src/server/services/imports.ts:181,200`, schema, `docs/PROGRESS.md:15` | **GHI HẠN CHẾ**. Triển khai hoàn tác sau này thuộc C/L, có nguy cơ thay đổi danh sách đã chốt. |
| F-16 · P0 theo CH-01 · tác nhân tự động | Sự kiện tự động dùng `actorId: null`. Nhật ký chưa có trường chỉ rõ tác nhân hệ thống theo tiêu chí mới. | `src/server/services/campaign-lifecycle.ts:122,135`, `prisma/schema.prisma:809` | **SỬA sau duyệt** B/M bằng mở rộng tương thích. Không quy người truy cập đầu tiên thành người thực hiện tác vụ. Giữ rõ giới hạn phân loại dữ liệu cũ. |
| F-17 · P1 · đặc tả | Endpoint kết quả dành cho sinh viên trả trực tiếp trạng thái nội bộ của hồ sơ, trong khi tiêu chí mới CH-08 yêu cầu ánh xạ. | `src/server/services/inspection-workflow.ts:1184,1197` | **GHI HẠN CHẾ** theo lựa chọn Q1. Đổi DTO hoặc ngữ nghĩa trạng thái cần duyệt C/M và đối chiếu với luồng đang dùng. |

## Mức độ nhất quán

**Vừa.** Trong 333 tệp TypeScript/TSX có 172 dòng gọi `requireCan` và 35 dòng kiểm `roles.includes`. Hai cách này phục vụ cả trình bày và nghiệp vụ. F-04 là một trường hợp cụ thể nơi điều kiện có hậu quả. Có 77 dòng tạo AuditLog và 11 dòng gọi mẫu helper được đo. jscpd ghi 3,54% dòng trùng trong tập đo. Ba vòng import đều nối các mô-đun seed qua hàm `demoId` thực thi. Chạy lại cả ba cỡ seed đều thành công. Giữ cấu trúc hiện tại, ưu tiên thống nhất điều kiện có sai khác đã thấy.

[Bảng 17 mối quan tâm, số đếm, ví dụ và mốc Git](astra/DOI_CHIEU_ASTRA_1.md). T1–T4 có lần lượt 43, 19, 30 và 11 commit ở bản kiểm. Nhóm chưa xác định được mốc chuyển model nên không quy lỗi cho một model hoặc người viết. Việc sửa F-04 thuộc bậc A. Chuẩn hóa nhiều mô-đun hoặc thêm cổng CI thuộc bậc B.

## Quyết định G1

Ngày 01/12/2026, sau lượt kiểm F-16, nhóm duyệt bổ sung CH-06 cho các tệp nhập và báo cáo xuất.

Ngày 01/12/2026, nhóm duyệt F-16. Ghi “Hệ thống” cho việc tự động, ghi người thực hiện cho thao tác thủ công và ghi “Chưa xác định” khi dữ liệu cũ thiếu căn cứ.

Ngày 30/11/2026, nhóm duyệt sàn 3 phiếu cho cả đợt mới và đợt cũ. Mức mặc định là 5 phiếu. Nhóm giữ ngày nộp trên phiếu để xét riêng.

Ngày 28/11/2026, nhóm trả lời “Duyệt F-07 như đề xuất”. Quyết định áp dụng cho việc cấp vai trò nhạy cảm khi tạo hoặc sửa tài khoản. Mã TOTP thuộc về quản trị viên cấp quyền. Chính sách đăng nhập của Thanh tra theo quyết định F-05.

Ngày 27/11/2026, nhóm duyệt cả ba luồng F-06 của BR-69. Khi được hỏi về việc tách người lập/trình khỏi người xác nhận/duyệt đợt, chuyển giải trình tự duyệt lên cấp trên và bỏ qua người trùng khi chuyển cấp phản hồi, nhóm trả lời “Cứ theo đề xuất của bạn, miễn là kết quả cho ra được tốt nhất và hợp tính logic nhất của dự án này”.

### Kết quả F-07

Đã kiểm cả tạo tài khoản chờ kích hoạt và cấp quyền cho tài khoản đã có. Khi cấp vai trò nhạy cảm mới hoặc thêm phạm vi, quản trị viên phải nhập lý do và mã TOTP của mình. Nhật ký lưu căn cứ cấp quyền. Người nhận và các quản trị viên đang hoạt động khác có thông báo trên website. Mã xác thực, mật khẩu và lý do cấp quyền không nằm trong nội dung thông báo.

MySQL thử ghi đúng người cấp, người nhận và lý do. Tạo tài khoản thiếu lý do hoặc dùng lại mã đã tiêu thụ đều bị từ chối. Khi cấp quyền trên tài khoản đã có, bộ kiểm thử đối chiếu cả quyền cũ, phạm vi mới và danh sách người được thông báo. Tuần 4 đạt 29/29 tình huống HTTP và 5/5 tình huống CLI. [Kiểm quyền](../tests/rbac-services.test.ts) · [HTTP và MySQL](../scripts/verify-week4.ts) · [Kiểm biểu mẫu trong trình duyệt](../tests/e2e/accessibility.spec.ts)

Trên Windows, `npm run check` có 2.265 ca đạt, 1 ca bỏ qua. Build thành công và cả 7 ca Playwright đạt, gồm ca đổi vai trò trên biểu mẫu. Sau khi cập nhật MySQL thử, Prisma đối chiếu với schema và báo không có khác biệt. Bộ kiểm trên máy cũng xác nhận phiên còn 45 giây phải đăng nhập lại trước khi cấp QR mới đủ 60 giây.

### Kết quả F-08 về ngưỡng công bố

Ca MySQL dùng đợt đã công bố, còn lưu ngưỡng 1 và cờ đủ điều kiện từ trước. Giảng viên phụ trách hai lớp xem được điểm của lớp 3 phiếu đủ tỷ lệ. Lớp 2 phiếu bị ẩn cả điểm, phân bố và góp ý ở màn chi tiết. Báo cáo và tệp CSV xuất từ cùng tài khoản cũng che lớp này. Đọc lại DB sau phép thử vẫn thấy ngưỡng gốc bằng 1. Ca riêng xác nhận lớp 3 phiếu trên 10 sinh viên vẫn bị ẩn khi đợt yêu cầu tham gia 40%. [Kết quả lớp, báo cáo, CSV](../scripts/verify-week12-reports.ts) · [Kiểm hai ngưỡng](../tests/survey-score.test.ts)

Cấu hình cũ lưu 1 hoặc 2 được đọc thành 3. API từ chối lưu mới các giá trị 1 và 2, biểu mẫu đặt mức thấp nhất là 3. Mặc định vẫn là 5 và có thể chọn cao hơn. Giữ ngày nộp theo quyết định G1. [Cấu hình](../src/server/services/survey-settings.ts) · [Ca kiểm đợt](../tests/campaign-readiness.test.ts)

Kiểm tra trên bản Windows ngày 30/11 đạt 2.276 ca, 1 ca bỏ qua, build thành công và Playwright đạt 7/7. Trên MySQL thử, phần cấu hình đạt 13/13, phần kết quả đạt 12/12 và phần báo cáo đạt 14/14 nhóm. Bộ kiểm xuất và đọc lại tệp CSV, Excel, PDF đạt 10/10. [Luồng kiểm tra trên GitHub](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46463548153)

#### Đối chiếu trước khi quyết định F-08

Trước bản sửa, mặc định là 5 phiếu nhưng cấu hình chung và biểu mẫu tạo đợt đều cho phép hạ xuống 1. Phần tính kết quả và lập báo cáo đọc ngưỡng đã lưu trên từng đợt. Các vị trí này đều cần được đối chiếu với đợt cũ có ngưỡng 1 hoặc 2. [Cấu hình chung](../src/server/services/survey-settings.ts) · [Đầu vào đợt](../src/server/services/campaign-input.ts) · [Kết quả](../src/server/services/survey-results.ts) · [Báo cáo](../src/server/services/reports.ts)

Việc gỡ ngày nộp trên phiếu có phạm vi riêng. Luồng nộp hiện vẫn ghi trường này và bộ dữ liệu mẫu, kiểm thử cũng dùng nó. Quyết định về ngưỡng công bố và quyết định thay đổi dữ liệu được ghi riêng tại G1. [Luồng nộp phiếu](../src/server/services/student-surveys.ts)

### Đối chiếu trước khi quyết định F-16

Khi đợt khảo sát tự mở hoặc đóng, lịch sử và nhật ký ghi sự kiện với người thực hiện để trống. Tác vụ chuyển cấp phản hồi quá hạn cũng ghi lịch sử theo cách này. Tuy nhiên, một lần đăng nhập thất bại cũng có thể để trống trường người thực hiện. Riêng tên tài khoản được nhập khi đăng nhập thất bại không xác nhận được danh tính người thao tác. Phân loại bản ghi cũ cần căn cứ vào loại sự kiện. [Lịch đợt](../src/server/services/campaign-lifecycle.ts) · [Chuyển cấp phản hồi](../src/server/services/feedback-sla.ts) · [Đăng nhập](../src/server/services/auth.ts)

### Kết quả F-16

Trên MySQL thử, một sinh viên mở danh sách khảo sát đúng lúc đợt đến hạn. Lịch sử mở đợt ghi “Hệ thống” với tác vụ `campaign.open`. Kiểm tra đóng đợt và chuyển cấp phản hồi cho cùng kết quả với tác vụ tương ứng. Người trình hoặc duyệt đợt vẫn có tên trong lịch sử. Đã rà 44 tệp route API. Các route kiểm hạn gọi hàm cố định trong mã máy chủ. Không có tham số cho phép người dùng chọn tác vụ theo tên. [Kiểm đợt khảo sát](../scripts/verify-week7.ts) · [Kiểm chuyển cấp](../scripts/verify-week11-feedback.ts)

Đã chạy migration trên sáu bảng tạm bằng tám đối chiếu. Sự kiện tự động nhận đúng loại và tên tác vụ, thao tác có người xác định giữ tên, sự kiện thiếu căn cứ giữ trạng thái chưa xác định. Nhật ký đăng nhập sai có thể lưu đối tượng là tài khoản được nhập. Danh sách và bộ lọc người thực hiện đều loại liên hệ chưa xác minh này. [Migration](../prisma/migrations/20261201000100_event_actor/migration.sql) · [Kiểm nhật ký và bộ lọc](../scripts/verify-week11-inspection.ts)

### Kết quả F-06 và F-09

| Luồng | Cách kiểm tra và kết quả |
| --- | --- |
| Đợt khảo sát | Người tạo hoặc trình ở vòng hiện tại bị chặn khi xác nhận, trả lại, duyệt hoặc từ chối. Người độc lập vẫn có thể thực hiện bước đúng vai trò. Đợt cũ thiếu lịch sử được trả về nháp để trình lại. [Ca theo từng thao tác](../tests/campaign-services.test.ts) · [HTTP và MySQL](../scripts/verify-week7.ts) |
| Giải trình | Giảng viên kiêm trưởng bộ môn của lớp gửi giải trình lên trưởng khoa. Khi người gửi kiêm cả hai chức vụ, lãnh đạo khác nhận thông báo và xác nhận. [Kiểm quyền](../tests/improvement-workflows.test.ts) · [Kiểm hồ sơ và thông báo](../scripts/verify-week11-workflows.ts) |
| Chuyển cấp phản hồi | Tác vụ bỏ qua người xử lý trùng hoặc người thuộc diện bị phản ánh theo phân công. Cấp trống được kiểm lại sau. Khi hết cấp độc lập, người đang xử lý vẫn giữ hồ sơ với cờ “Đã leo thang tối đa”. Chạy lại tác vụ không tạo lượt chuyển trùng. [Kiểm chuyển cấp](../scripts/verify-week11-feedback.ts) · [Ca đối chứng theo loại phản hồi](../tests/feedback-sla-access.test.ts) |
| Phiếu chọn nhiều đáp án | Chọn hai trong ba đáp án, nộp qua HTTP rồi so sánh tập đã lưu trên MySQL. Trên bản thử, cố ý bỏ lựa chọn cuối làm bài kiểm thử thất bại. Khôi phục hàm và chạy lại đạt 11/11 ca kiểm đầu vào. [Kiểm đầu vào](../tests/student-survey-input.test.ts) · [Kiểm giá trị đã lưu](../scripts/verify-week8.ts) |

Trên nhánh kiểm định, `npm run check` đạt 2.262 ca, một ca bỏ qua. Tuần 7 đạt 19/19 nhóm, tuần 8 đạt 17/17, tuần 11 đạt 45/45. Playwright đạt 6/6 và bản production build thành công. MySQL thử đã áp dụng đủ 12 migration và khớp schema. Hai bộ kiểm gửi thư tuần 7 và 11 chạy với cổng Mailpit của bản thử. F-13 vẫn chờ xử lý ở bộ kiểm chung.

| Câu hỏi | Đề xuất để nhóm duyệt |
| --- | --- |
| Q1. Mục nào làm trong đợt sửa? | F-04 trước. Áp dụng các CH P0 (01–07) theo chỗ còn thiếu và CH-11 đến CH-14. Thêm test F-09 và sửa cổng Mailpit F-13. Tạm ghi hạn chế CH-08–10, CH-15–16 ngoài phần F-03 đã vá. Thay đổi quy tắc và hợp đồng theo các dòng bậc C cần được nêu rõ trong quyết định. |
| Q2. Giải trình quá hạn có gửi Trưởng khoa theo BR-70? | Có nếu nhóm dành được ít nhất một phiên. Hiện thông báo gửi giảng viên và Trưởng bộ môn. Xem `src/server/services/improvements.ts:515–552`. |
| Q3. Có bỏ cột ngày nộp `SurveyResponse.submittedDate`? | Đề nghị chỉ xét **trên DB demo** khi đã rõ toàn bộ nơi dùng, có bản sao và đã khôi phục thử. Cần trả lời riêng bằng văn bản về môi trường và việc bỏ cột. Trong khi chờ, giữ cột và ghi giới hạn suy luận. |
| Q4. Vai trò nào bắt buộc 2FA? | **Đã chốt ngày 27/11/2026.** Quản trị viên luôn xác thực hai bước. Thanh tra đăng nhập bằng tài khoản và mật khẩu như các vai trò thông thường. Nhóm bỏ đề xuất F-05 về việc buộc mọi Thanh tra đăng ký TOTP. |
| Q5. Có mở ASTRA-3U để tinh chỉnh giao diện? | Nếu đồng ý, thí điểm ba trang và đưa ảnh trước/sau cho nhóm duyệt trước khi nhân rộng. Dùng bộ màu, font, logo và điều hướng đã có. Có thể bỏ qua toàn đợt này để ưu tiên bảo vệ. |

**Ước lượng.** ASTRA-2 khoảng 2–3 phiên cho F-04, các chính sách P0 đã duyệt, kiểm hồi quy và nghiệm thu G2. ASTRA-3 khoảng 1–2 phiên cho test, truy vết, câu chữ và F-02 nếu có bản tương thích. Xem lại F-12 sau khi có dữ liệu tải đại diện. FR-145 giữ trong danh sách hạn chế. Hợp nhất tài liệu ở ASTRA-5. Nhóm chưa chốt ngày bảo vệ.

**Cách trả lời.** Nhóm có thể ghi `DUYỆT: F-04` để chỉ sửa lỗi phạm vi, hoặc `DUYỆT THEO ĐỀ XUẤT` kèm Q1–Q5 và các thay đổi bậc C đồng ý. Chỉ quyết định rõ ràng cho từng thay đổi bậc C mới cho phép thực hiện phần tương ứng.

**Đối chiếu F-05.** Cơ sở dữ liệu của dự án đang chạy dùng chính sách mặc định, chỉ bắt buộc 2FA với ADMIN. Tài khoản kiêm ADMIN vẫn phải dùng 2FA. FR-08 cho phép Quản trị viên cấu hình thêm vai trò. [Chính sách](../src/server/auth/mfa-policy.ts) · [Luồng đăng nhập](../src/server/services/auth.ts)

### Phiếu nghiệm thu thủ công sau khi sửa

Dùng môi trường và tài khoản thử do nhóm chuẩn bị. Tránh thay đổi trạng thái bộ môn trong dữ liệu đang sử dụng.

| Vai trò và nơi mở | Thao tác | Kết quả cần thấy |
| --- | --- | --- |
| Phòng Đào tạo · Danh mục đào tạo → Nhập liệu | Tải mẫu CSV cho lớp học phần. Dùng dữ liệu giả có sẵn trong danh mục để chạy thử. Thử lại với một bản sao CSV đổi đuôi thành XLSX. | Mẫu đúng định dạng có bản xem trước. Bản đổi đuôi bị từ chối. Bước chạy thử giữ nguyên dữ liệu của lớp. |
| Sinh viên, sau đó cán bộ ĐBCL · Khảo sát và lịch sử đợt | Sau giờ mở của một đợt thử đã duyệt, dùng tài khoản sinh viên mở danh sách khảo sát. Vào chi tiết đợt bằng tài khoản ĐBCL và xem lịch sử. | Dòng tự mở ghi “Hệ thống”. Dòng duyệt trước đó ghi tên người duyệt. |
| Quản trị viên · Nhật ký kiểm toán | Trong môi trường thử, xem một lần đăng nhập sai bằng tên tài khoản có thật, rồi lọc theo ID người thực hiện của tài khoản đó. | Dòng đăng nhập sai ghi “Chưa xác định” và không xuất hiện khi lọc người thực hiện theo tài khoản vừa nhập. |
| Quản trị viên · Ngưỡng khảo sát | Trên bản thử, nhập 2 ở ô số phiếu tối thiểu, sau đó nhập 3. | Biểu mẫu từ chối 2 và chấp nhận 3. Mặc định của hệ thống mới là 5. |
| Giảng viên · Kết quả và Báo cáo | Chọn đợt thử đã công bố có hai lớp được phân công, một lớp 2 phiếu và một lớp 3 phiếu đủ tỷ lệ. Xem chi tiết và xuất CSV. | Lớp 2 phiếu bị che điểm. Lớp 3 phiếu hiển thị cùng điểm trên màn hình và báo cáo. |
| Quản trị viên · Người dùng → Tạo tài khoản | Chọn Giảng viên, sau đó chọn Thanh tra. Thử cấp vai trò Thanh tra trên tài khoản thử với lý do và mã TOTP của quản trị viên. | Ô lý do xuất hiện khi chọn Thanh tra. Sau khi tạo, tài khoản chờ kích hoạt có thông báo. Quản trị viên khác thấy thông báo và nhật ký ghi người cấp, phạm vi và lý do. |
| Quản trị viên · Người dùng → Vai trò và phạm vi | Thêm quyền quản lý khoa khác cho tài khoản đã có quyền quản lý một khoa. Thử bỏ trống lý do hoặc dùng lại mã TOTP rồi kiểm tra vai trò hiện có. | Yêu cầu bị từ chối và quyền cũ được giữ. Chỉ cấp thêm quyền sau khi nhập đủ lý do và một mã hợp lệ. |
| ĐBCL kiêm PĐT hoặc lãnh đạo · chi tiết đợt | Trình đợt thử bằng tài khoản kiêm nhiệm rồi mở bước xác nhận hoặc xét duyệt. Đăng nhập lại với tài khoản độc lập có đúng vai trò. | Người trình thấy yêu cầu người khác xét duyệt. Người độc lập thực hiện được bước tương ứng. |
| Giảng viên kiêm trưởng bộ môn · Giải trình cải tiến | Gửi giải trình cho lớp thuộc bộ môn mình phụ trách. Mở cùng hồ sơ ở tài khoản trưởng khoa. | Người gửi theo dõi được hồ sơ. Trưởng khoa có thể yêu cầu bổ sung hoặc xác nhận. Nếu người gửi cũng là trưởng khoa, thao tác thuộc về lãnh đạo khác. |
| Cán bộ xử lý · chi tiết phản hồi | Mở phản hồi thử đã quá hạn, có người kiêm hai cấp xử lý. Cho tác vụ xử lý thời hạn chạy lại và xem lịch sử. | Lượt chuyển đến người khác đủ thẩm quyền. Khi hết cấp độc lập, hồ sơ hiển thị “Đã leo thang tối đa” và lịch sử không lặp lượt chuyển. |
| Trưởng khoa · `/phan-hoi` | Mở hàng đợi với một phản hồi thường có tên thuộc khoa, khi khoa và bộ môn đều hoạt động. Ghi số đếm và mở chi tiết. | Phản hồi xuất hiện đúng phạm vi và mở được. |
| Trưởng khoa · `/phan-hoi` | Cho bộ môn thử ngừng hoạt động, tải lại hàng đợi và mở chi tiết phản hồi đã ghi nhận. | Phản hồi biến mất khỏi danh sách, tổng giảm tương ứng và trang chi tiết từ chối truy cập. Khi kích hoạt lại bộ môn, quyền đọc được khôi phục. |
| ADMIN · Quản trị hệ thống → Nhật ký kiểm toán | Kiểm một sự kiện quản lý tài khoản, sau đó lọc loại đối tượng hồ sơ nhạy cảm. | Sự kiện tài khoản vẫn có. Bộ lọc nhạy cảm trả danh sách rỗng và tổng 0. |
| Sinh viên và Thanh tra · Phản hồi → Hồ sơ Thanh tra | Tạo một khiếu nại thử, chọn ẩn danh, mở hồ sơ bằng tài khoản Thanh tra có thẩm quyền. | Thanh tra nhận nội dung được phép và có thể trao đổi, danh tính người gửi được ẩn. |
| Sinh viên · `/khao-sat` | Nộp một phiếu, mở lại nhiệm vụ, sau đó kiểm kết quả bằng vai trò có quyền. | Nhiệm vụ đã hoàn tất, có đúng một phiếu. Kết quả theo lớp chỉ xuất hiện khi đủ ngưỡng và đúng trạng thái công bố. |

### Nghiệm thu G2 ngày 02/12/2026

Theo yêu cầu của nhóm, Codex thực hiện 15 tình huống trên dữ liệu giả bằng Chromium, API và MySQL. Cả 15 đạt. Bản thử có cùng mã ứng dụng trong `src` với bản đang nghiệm thu. Trang đăng nhập trên máy chính cũng mở được tại `localhost:3000`.

| Mục trên phiếu | Kết quả quan sát |
| --- | --- |
| 1 · Nhập lớp học phần | Phòng Đào tạo tải được mẫu CSV. Bản xem trước có 1 dòng hợp lệ. Cùng nội dung đổi đuôi XLSX bị từ chối với HTTP 400. Sau khi xem trước, số lớp có mã thử trong DB là 0. |
| 2–3 · Tác nhân trong lịch sử | Lượt mở đợt tự động được ghi là Hệ thống. Thao tác duyệt có người thực hiện. Thử đăng nhập sai với tài khoản có thật cho kết quả “Chưa xác định”. Lọc theo ID người đó trả về 0. |
| 4–5 · Ngưỡng công bố | Biểu mẫu chặn 2 phiếu và lưu được 3. Giá trị vẫn là 3 sau khi tải lại. Với đợt cũ, lớp 2 phiếu bị che, lớp 3 phiếu đủ tỷ lệ có điểm trong kết quả và CSV. Mặc định là 5. |
| 6–7 · Cấp quyền | Biểu mẫu yêu cầu lý do khi chọn Thanh tra. Đã kiểm tài khoản chờ kích hoạt, người nhận thông báo và nhật ký. Khi thêm khoa cho Trưởng khoa, thiếu lý do hoặc dùng lại mã xác thực đều giữ nguyên quyền cũ. Lý do hợp lệ và mã mới cho phép lưu đủ hai khoa. |
| 8–10 · Người kiêm nhiệm | Người trình đợt bị chặn tự xét duyệt, người độc lập xử lý được. Giải trình chuyển lên cấp có quyền độc lập. Chuyển cấp phản hồi bỏ qua người trùng và giữ nguyên lịch sử khi chạy lại sau cấp cuối. |
| 11–12 · Phản hồi của khoa | Hàng đợi, tổng số và quyền mở chi tiết cùng thay đổi khi bộ môn ngừng hoạt động. Kích hoạt lại khôi phục quyền xem. |
| 13–14 · Kiểm toán và Thanh tra | Nhật ký tài khoản xem được. Lọc hồ sơ nhạy cảm trả tổng 0. Thanh tra có thẩm quyền đọc và trao đổi về khiếu nại ẩn danh mà danh tính sinh viên được giữ kín. |
| 15 · Nộp phiếu | Phiếu nộp thành công, nhiệm vụ chuyển sang hoàn tất. Mở lại hoặc gửi lại không sinh phiếu thứ hai. Kết quả tuân theo trạng thái công bố và ngưỡng của lớp. |

Bảy ca Playwright của dự án và 435 kiểm thử tập trung đều đạt. Hai ca trình duyệt bổ sung đã kiểm đăng nhập sai, lưu ngưỡng, đổi mức điểm và cấp thêm phạm vi. Ca phản hồi Tuần 10 ban đầu trả 503 trên DB thử cũ. Sau khi chạy bước chuẩn bị DB thử của dự án, cả 20 nhóm HTTP đạt.

Kiểm riêng cấu hình mức đánh giá với tài khoản quản trị thử. Dãy 5, 4, 3, 2, 1 bị từ chối khi kiểm dữ liệu. Dãy 5, 4, 3, 2, 0 lưu được với TOTP hợp lệ và vẫn đúng khi tải lại trang. Tài khoản DBCLKS mở được biểu mẫu tạo đợt qua mục Đợt khảo sát. ASTRA-2 kết thúc tại G2. ASTRA-3 chờ yêu cầu tiếp theo của nhóm.

### Báo cáo ASTRA-2 · 01/12/2026

| Phép kiểm | Đường cơ sở sau F-01 | Sau F-16 trên bản thử |
| --- | --- | --- |
| `npm run check` | 2.252 đạt, 1 bỏ qua | 2.278 đạt, 1 bỏ qua trên Windows |
| `npm run build` | Thành công | Thành công |
| `npm run test:e2e` với Chromium | 6/6 | 7/7 |
| `npm audit --omit=dev` | 3 cảnh báo mức cao | 0 cảnh báo |

MySQL đạt 19/19 nhóm về đợt khảo sát, 14/14 về phản hồi và 8/8 về Thanh tra. Đối với dữ liệu cũ, tám kết quả chuyển đổi khớp kỳ vọng. Khi chạy lại trên nhánh kiểm định, hai ca kiểm từng dùng dữ liệu giả thiếu loại tác nhân đã được cập nhật và chạy đạt. Không quan sát thấy hồi quy trong các luồng đã kiểm. [Đường cơ sở](astra/BASELINE.md) · [Bản trên GitHub](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/commit/66894ac90e78c109e5531c1be90cc8947815f34b)

Nhóm còn nghiệm thu thủ công G2. Dùng dữ liệu thử cho các bước ở bảng trên. Việc thử trên iPhone thật và quyết định về ngày nộp ở F-08 còn mở. Bộ kiểm Tuần 7 vẫn dùng cổng Mailpit cố định trong kho (F-13), bản chạy trên máy đã trỏ đến Mailpit riêng của môi trường thử.

### Kết quả CH-06

Cả hai bước chạy thử và xác nhận nhập trả HTTP 415 khi kiểu MIME không khớp với định dạng. Tệp XLSX còn phải qua kiểm tra nội dung, tỷ lệ giải nén của từng mục (200:1) và giới hạn dung lượng sau giải nén. Mặc định vẫn là 2 MiB, 500 dòng tài khoản hoặc 2.000 dòng danh mục. Khi đặt trần 20.000, trình đọc CSV nhận đủ 20.000 dòng hợp lệ và từ chối 20.001 dòng. Hai luồng tải tệp đính kèm dùng header tải xuống và `nosniff`. Chỗ duy nhất dùng `dangerouslySetInnerHTML` trong giao diện là đoạn khởi tạo chủ đề cố định. [Đọc tệp nhập](../src/server/services/import-file.ts) · [Giới hạn cấu hình](../src/server/services/import-limits.ts) · [Tải tệp](../src/server/feedback/attachment-files.ts)

Đã đọc lại CSV và XLSX sau khi xuất. Văn bản bắt đầu bằng tab hoặc CR có dấu nháy đơn ở đầu ô. Khi đọc XLSX, ExcelJS chuẩn hóa CR thành LF theo định dạng XML. Các ô số vẫn là số. Hai bộ kiểm tệp đạt 31/31, luồng HTTP/MySQL/Mailpit Tuần 5 đạt 23/23. Cổng Mailpit được trỏ về 38025 riêng trong bản thử. [Kiểm tệp nhập](../tests/import-file.test.ts) · [Kiểm nội dung tệp xuất](../tests/reports-export.test.ts) · [Kiểm qua HTTP](../scripts/verify-week5.ts)

Trên Windows, `npm run check` đạt 2.282 ca, 1 bỏ qua. Bản production dựng thành công và Playwright đạt 7/7. GitHub đã hoàn tất cả check, e2e và smoke trên `main` tại `d455f6d`. [CI cho bản CH-06](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46589262574)

**F-18 · Cảnh báo thư viện mới, ngày 01/12.** Sau khi kiểm CH-06, `npm audit --omit=dev` báo một cảnh báo nghiêm trọng cho `cross-spawn@7.0.6`. Lệnh `npm ls --omit=dev cross-spawn` xác nhận chuỗi `@prisma/client → prisma → @prisma/dev → foreground-child → cross-spawn`. Thông báo áp dụng cho một số thao tác khởi chạy tệp batch trên Windows. Chưa có bằng chứng một yêu cầu web có thể điều khiển các tham số đó trong dự án. Đề xuất cập nhật riêng lên 7.1.0 và chạy lại trên Windows. [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)

GitHub `main` tại `66894ac` đã đạt cả ba job check, e2e và smoke. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46550832696)

### Kết quả F-18

Ngày 01/12/2026, nhóm duyệt sửa F-18. Bản vá thay đúng một mục trong `package-lock.json`, từ `cross-spawn@7.0.6` lên `7.1.2`. Bản 7.1.1 tiếp tục sửa xử lý lệnh trên Windows, còn 7.1.2 sửa cách tìm thư mục của tệp batch khi chạy qua PATH. Hai gói gọi trực tiếp là ESLint và foreground-child đều đã chấp nhận nhánh 7.1.x. [7.1.1](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.1) · [7.1.2](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.2)

Đối chiếu bản trước tại `a88f93e` với bản đã lưu tại `b216586`. SHA-256 của `package-lock.json` lần lượt là `ed53603741ff9df4a9bcd84ed447faffb391541e78170e1a23120a92c850997f` và `1be87b24d305ba0333c85b8be2c4eb7740b54f7b33c4a582d3502bea7b0d5bf4`. Bản cài sạch trên Windows dùng đúng 7.1.2 và `npm audit --omit=dev` trả về 0 cảnh báo. Trong thư mục làm việc chính, lần cài thông thường giữ lại tệp của gói cũ. Đã thay riêng thư mục gói bằng bản từ lượt cài sạch, đọc lại phiên bản và chạy thành công `npm.cmd --version` qua cross-spawn ở cả hai nơi. [Bản vá trên GitHub](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/commit/a4e7385251b6c0b245c476a31e1bba29a7f62cbf)

Windows đã chạy `npm run check` (2.282 đạt, 1 bỏ qua), `npm run build` thành công và `npm run test:e2e` (7/7). Trên GitHub, bản `a4e7385` đạt cả ba tác vụ check, e2e và smoke. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46635165601)

## Hồ sơ hai phát hiện khẩn

## F-03 · Đã sửa lỗi lộ người gửi khiếu nại ẩn danh qua nhật ký quản trị

**P0 · Riêng tư và phân quyền.** Trước bản sửa, quản trị viên đã xác thực hai bước có thể thấy tài khoản nào gửi một khiếu nại nghiêm trọng dù sinh viên chọn ẩn danh. Bảng nhật ký hiển thị thông tin này ngay trong ứng dụng.

| Bằng chứng tại mốc kiểm định | Kết quả |
| --- | --- |
| [Prompt bổ sung](goc/prompt_bo_sung_01_3_tac_nhan.md), dòng 85–86 và 95 | BR-62, BR-63 và BR-68 quy định quyền xem hồ sơ và danh tính người gửi. Chế độ mặc định giấu danh tính cả với Thanh tra. |
| `src/server/services/feedback.ts:878` và `:947` | Khi tạo phản hồi, kể cả khiếu nại nghiêm trọng chọn ẩn danh, sự kiện nhật ký lưu mã người gửi cùng mã phản hồi. |
| `src/server/policies/can.ts:116` và `:330` | Quyền đọc nhật ký thuộc quản trị viên đã xác thực hai bước. |
| `src/server/services/audit.ts:251`, `:265`, `:282` và `src/app/api/admin/[[...path]]/route.ts:81` | Dữ liệu gửi đến trình duyệt gồm cả hai trường. Bước che thông tin chỉ xử lý phần tóm tắt. |
| `src/components/admin/audit.tsx:126` và `:132` | Hai trường được hiển thị trên cùng một dòng nhật ký. |

**Quyết định và kết quả.** Ngày 25/11/2026, nhóm duyệt `DUYỆT SỬA KHẨN F-03`. Ngay trong truy vấn MySQL do Prisma tạo, máy chủ loại các sự kiện gắn với từng phản hồi, hồ sơ Thanh tra và tệp đính kèm trước khi lọc, đếm hoặc phân trang. Bản ghi lịch sử có thể thiếu thông tin về lựa chọn ẩn danh, nên quy tắc áp dụng cho cả ba loại đối tượng, kể cả phản hồi có tên. Nhật ký tài khoản và cấu hình tiếp tục dùng được. Dữ liệu kiểm toán gốc được giữ nguyên.

**Kiểm chứng bản sửa.** [Ca hồi quy với MySQL](../scripts/verify-week11-inspection.ts) tạo khiếu nại giả qua nghiệp vụ thật. Trước sửa, phép đếm trả 1 và kiểm thử thất bại vì mong đợi 0. Sau sửa, danh sách rỗng và tổng bằng 0. Bộ dữ liệu lịch sử riêng còn đúng một sự kiện tài khoản hợp lệ ở trang đầu, trang hai rỗng và cả ba bộ lọc đối tượng nhạy cảm đều trả 0. Cả 8 ca Thanh tra đạt, gồm tiếp nhận, xử lý tệp, trao đổi kết quả và giới hạn quyền. Đây là kiểm tra tại service trên DB giả. Chưa có bằng chứng dữ liệu thật đã bị đọc.

### Phiếu kiểm tra sau khi sửa

1. Dùng sinh viên giả gửi khiếu nại nghiêm trọng và chọn ẩn danh. Thanh tra có thẩm quyền vẫn tiếp nhận, trao đổi với sinh viên qua hệ thống.
2. Với quản trị viên thử nghiệm, kiểm tra kết quả nhật ký, bộ lọc và số đếm. Cả sự kiện mới lẫn sự kiện trước bản sửa đều phải bảo vệ liên hệ giữa người gửi và khiếu nại.
3. Kiểm tra một sự kiện quản trị thông thường. Nhật ký vẫn cung cấp thông tin cần thiết cho công việc quản trị.

## F-04 · Danh sách phản hồi vẫn hiển thị dữ liệu sau khi bộ môn ngừng hoạt động

**P0 · Đã sửa ngày 27/11/2026 tại `7c73280`.** Phát hiện khi tiếp tục ASTRA-1 sau bản sửa F-03. Khi khoa còn hoạt động, bộ môn của lớp đã ngừng hoạt động và Trưởng khoa vẫn nằm trong danh sách người nhận, trang chi tiết từ chối quyền đọc theo vai trò này. Danh sách vẫn có thể trả tiêu đề phản hồi, thông tin lớp và tên người gửi đối với phản hồi thường có tên. Tình huống này cũng ảnh hưởng số đếm dùng chung điều kiện lọc. Chưa có bằng chứng về một lần xem dữ liệu thật.

| Đối chiếu tại `64fcb4b` | Bằng chứng |
| --- | --- |
| Quyền của Trưởng khoa khi khoa còn hoạt động | `src/server/services/access.ts:66` kiểm tra khoa của vai trò. Bộ môn của từng lớp cần được kiểm tra tại nơi truy vấn phản hồi. |
| Quyền đọc chi tiết | `src/server/policies/feedback.ts:69` yêu cầu khoa và bộ môn còn hoạt động. `src/server/services/feedback.ts:156` và `:216` dùng điều kiện này để quyết định quyền đọc. |
| Phạm vi danh sách và dữ liệu đầu ra | `src/server/services/feedback.ts:645` chỉ đối chiếu khoa trong nhánh dành cho Trưởng khoa. `:720` và `:726` dùng phạm vi đó để lấy danh sách. `:485`, `:496` và `:737` xác định tiêu đề và tên hiển thị. `src/server/services/account-work-summary.ts:101` cũng dùng phạm vi danh sách. |

**Đề xuất SỬA · bậc A · công sức S.** Đưa điều kiện đơn vị còn hoạt động của nhánh Trưởng khoa vào truy vấn chung của danh sách và số đếm. Đối chiếu các vai trò theo đơn vị với chính sách mở chi tiết. Kiểm thử cả trường hợp bộ môn ngừng hoạt động và trường hợp Trưởng khoa vẫn có quyền hợp lệ. Rủi ro khi sửa là áp điều kiện của một vai trò cho vai trò khác. Kết luận hiện dựa trên đối chiếu mã nguồn. Đã báo theo mục 1.10. Ngày 26/11 nhóm yêu cầu tiếp tục công việc chính. Ngày 27/11 nhóm duyệt riêng F-04.

**Kiểm tra sau sửa.** Trên MySQL riêng, cùng một phản hồi thử cho kết quả 1 → 0 → 1 khi bộ môn đang hoạt động, ngừng hoạt động rồi mở lại. Danh sách, tổng và trang chi tiết của Trưởng khoa khớp ở cả ba trạng thái. Giảng viên được phân công vẫn thấy phản hồi khi bộ môn ngừng hoạt động. Tổng được kiểm là tổng của hàng đợi `/phan-hoi`. Trang `/tai-khoan` hiện không có bộ đếm hàng đợi dành cho Trưởng khoa. [Ca kiểm HTTP](../scripts/verify-week10.ts)

**Kết quả ngày 27/11.** HTTP 20/20, check 2.252 đạt và 1 bỏ qua trên Windows, Playwright 6/6. Ba cảnh báo phụ thuộc mức cao ở F-02 giữ nguyên so với lần đo trước. [Số liệu](astra/F04_KET_QUA.json)

27/11/2026 · Nhóm duyệt F-02. Bản sửa giữ nguyên Prisma 7.10.1, cập nhật Effect dùng cho cấu hình và đưa audit production từ ba cảnh báo mức cao về 0. Bản Effect nhúng sẵn trong CLI vẫn cần theo dõi riêng. [So sánh và phạm vi đã kiểm](astra/XAC_MINH_SAU_F02.md).


## Báo cáo ASTRA-3 · 03/12/2026

| Phần đã duyệt | Kết quả |
| --- | --- |
| CH-11 và F-13 | Kiểm chạy bù sau khi lỡ lịch, 20 lượt mở đồng thời và mốc 23:59 giờ Việt Nam trên MySQL. Bộ thử phát hiện cổng SMTP không khớp và đọc đúng hộp thư Mailpit kể cả khi HTTP dùng cổng 38025. |
| CH-12 và F-11 | Trong bước check, đối chiếu 44 route handler và 18 trang động với hàm kiểm quyền hoặc ngoại lệ công khai, phương thức HTTP và tệp test. Hiện có 0 Server Action. Thêm một route chưa khai báo vào thư mục thử làm bước này thất bại đúng mong đợi. Gắn đủ 16 mã FR P0 vào các ca đã có kiểm chứng hành vi tương ứng. |
| CH-13 | Kiểm bảy URL qua HTTPS trên bản production, cookie sau đăng nhập và phản hồi khi đăng xuất có hoặc thiếu Origin. [Bảng kết quả](BAO_MAT_KIEM_TRA.md) |
| CH-14 và F-10 | Thống nhất cách gọi “Ẩn tên với Thanh tra”, phân biệt phiếu khảo sát, phản hồi có trao đổi và khiếu nại. Đã thêm phép quét câu chữ vào check, giữ các trích dẫn trong hồ sơ lịch sử. |
| F-09 | Hồi quy bộ nộp phiếu và kiểm đúng giá trị câu trả lời trên MySQL. [Bảng nhất quán đã cập nhật](astra/DOI_CHIEU_ASTRA_1.md#17-mối-quan-tâm) |

| Kiểm chứng | Mốc sau F-01 | ASTRA-3 |
| --- | --- | --- |
| npm run check | 2.252 đạt, 1 bỏ qua | 99/99 tệp, 2.284 đạt, 1 bỏ qua. Windows thiếu quyền tạo symlink cho ca tệp đính kèm. Độ phủ dòng 80,39%. |
| npm run test:e2e | 6/6 | 8/8 bằng Chromium, gồm quy trình lập đợt đến xuất báo cáo. Lượt đầu trang báo cáo dừng ở trạng thái tải, 7/8 đạt. Lượt chạy lại trọn bộ đạt sau 3,2 phút. Chưa xác định nguyên nhân của lần chờ quá hạn. |
| Bản dựng production | Thành công | Biên dịch thành công, mở được trang đăng nhập và xác minh phiên qua HTTPS loopback. |
| npm audit --omit=dev | 3 cảnh báo cao | 0 cảnh báo. Phạm vi là các gói npm kiểm được. |
| HTTP và MySQL | — | Tuần 7 đạt 19/19 nhóm, cấu hình và hàng đợi thư 13/13, tuần 8 đạt 17/17, thông báo tuần 11 đạt 10/10. Hai bộ cùng dùng Mailpit đạt 24/24 tình huống xác thực và 23/23 nhóm tuần 5. |

**Các thao tác đã nghiệm thu trên dữ liệu thử**

| Vai trò và màn hình | Thao tác | Kết quả |
| --- | --- | --- |
| Sinh viên, /dang-nhap | Đăng nhập trên HTTPS, mở thông tin phiên, đăng xuất | Trước khi đăng xuất trả 200. Sau khi đăng xuất thành công, đọc lại trả 401. |
| Sinh viên, /phan-hoi/gui | Chọn khiếu nại nghiêm trọng và xem lựa chọn danh tính | Mặc định ẩn tên với Thanh tra. Có lựa chọn cho Thanh tra biết danh tính và có giải thích về việc liên hệ lại. |
| Cán bộ ĐBCL, /bao-cao | Chọn học kỳ, xem và tải báo cáo từ luồng E2E | Luồng hoàn thành và xuất CSV, kết quả thử hiển thị trên máy tính và màn hình hẹp. |

**Giới hạn.** Phép quét route kiểm cấu trúc mã. Các ca theo vai trò và luồng E2E kiểm hành vi. Phép kiểm lịch dùng thời điểm mô phỏng trên MySQL thật. HTTPS được xác minh cục bộ. F-12 chờ số liệu tải đại diện. Các mục ghi hạn chế ở G1 gồm F-14, F-15 và F-17 vẫn theo quyết định đó. ASTRA-3U là giai đoạn tùy chọn, chờ nhóm cho phép.

## Thí điểm ASTRA-3U · 03/12/2026

U-01 đưa tên môn lên đầu thẻ nhiệm vụ và đặt nút lọc cùng hàng trên điện thoại. U-02 ưu tiên tên đợt, rút gọn bộ lọc và ghi múi giờ một lần.
U-03 dùng liên kết đã cấp cho lãnh đạo để đặt thao tác xem đợt khảo sát ở đầu bảng điều khiển.
Đã đo ba trang trước và sau ở ba độ rộng. Kết quả axe giữ mức 0, chênh lệch JS lớn nhất +28 byte.
Nhóm duyệt cách trình bày tại G-UI trước khi nhân rộng. [Phiếu nghiệm thu và ảnh](astra/UI_TINH_CHINH.md)

## Nghiệm thu ASTRA-3U

Nhóm duyệt thí điểm lần hai tại G-UI. Đã đưa cảnh riêng và lối vào công việc chính lên giao diện mười vai trò. Axe đạt ở hai chế độ trên ba chiều rộng, 2.286 kiểm thử đạt, một ca bỏ qua trên Windows, Playwright 9/9. Build production và Docker đạt. [So sánh giao diện](astra/so-sanh-giao-dien.html) · [Số đo và nghiệm thu](astra/UI_TINH_CHINH.md#nhân-rộng-sau-g-ui)

**Bản cuối ngày 10/12/2026.** Nhóm đã chọn minh họa học thuật Hy Lạp, đổi nền sáng sang trắng và xác định lại hình chân trang. ASTRA-3U đã hoàn tất trên bản này. [Phiếu nghiệm thu](astra/UI_TINH_CHINH.md#nghiệm-thu-ngày-10122026) · [So sánh giao diện](astra/so-sanh-giao-dien.html)
