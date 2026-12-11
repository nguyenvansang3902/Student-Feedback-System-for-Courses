# PROMPT TỐI THƯỢNG: RÀ SOÁT HỢP NHẤT VÀ CHỐT BẢN CUỐI

Dành cho dự án "Website quản lý khảo sát và phản hồi của sinh viên về môn học" (Next.js + MySQL, 10 vai trò). Dùng một lần ở cuối dự án, sau khi đã xong 15 tuần và phần nâng cấp giao diện.

## CÁCH DÙNG (phần này KHÔNG dán vào Codex)

1. **Thời điểm dán:** sau khi (a) đã xong tuần 15, (b) phần nâng cấp giao diện đã xong và `NGHIỆM THU`, (c) đã gộp vào `main`. Không dán khi Codex đang làm dở một tuần hay một giai đoạn giao diện (dán giữa chừng dễ làm hai việc đụng nhau). Trước khi dán, tạo tag giữ bản cũ:
   ```
   git status          # phải sạch
   git tag truoc-chot
   git push origin truoc-chot   # bỏ dòng này nếu chưa có remote
   ```
   Đặt thêm hai tệp prompt chính và prompt bổ sung 01 (bản bạn đã đưa Codex) vào `docs/goc/`, hoặc đính kèm khi dán: trước đó Codex chỉ chép từng phần của chúng vào `docs/`, nên cần bản gốc để đối chiếu. Không có thì Codex dùng `docs/DAC_TA_NGHIEP_VU.md` làm chuẩn.
2. **Cách dán:** chỉ dán phần giữa hai dòng `=== BẮT ĐẦU PROMPT TỐI THƯỢNG ===` và `=== HẾT PROMPT TỐI THƯỢNG ===`. Codex tự lưu vào `docs/TOI_THUONG_PROMPT.md`. Mỗi giai đoạn dùng một phiên mới: `Đọc AGENTS.md và docs/TOI_THUONG_PROMPT.md rồi BẮT ĐẦU GIAI ĐOẠN CHOT-1` (đổi số cho đúng).
3. **Prompt này được soạn từ việc đọc văn bản các prompt trước, chưa dựa trên code thật của bạn.** Vì vậy mỗi mục "CH" bắt đầu bằng bước kiểm tra trong code. Chỗ nào code đã đúng thì Codex ghi "đã đạt" và bỏ qua. Đừng coi các mục CH là chắc chắn đang thiếu.
4. **Có thể làm sớm hơn:** CH-01 đến CH-07 sửa phần lõi phía máy chủ, không phụ thuộc giao diện. Nếu còn thời gian, bạn có thể đưa từng mục cho Codex bằng lệnh `THAY ĐỔI:` ngay sau khi nghiệm thu một tuần, thay vì chờ tới cuối. Đừng dán cả prompt này sớm.
5. **Nếu thiếu thời gian,** làm mức tối thiểu: CHOT-0, CHOT-1 (chỉ CH-01 đến CH-07), CHOT-3 (cài từ đầu và UC-GOLD), CHOT-4 (tài liệu hợp nhất), CHOT-6. Các giai đoạn còn lại làm theo sức.
6. **Việc bạn phải tự làm, AI không làm thay:** trả lời các câu hỏi ở CHOT-0; thử trên điện thoại thật; thu thập đánh giá người dùng (SUS) nếu làm; tập demo ít nhất hai lần; điền `docs/TEAM.md` và phần đóng góp từng thành viên; đối chiếu mẫu báo cáo của khoa; khai báo việc dùng AI theo quy định của khoa; viết lại phần báo cáo bằng lời của mình.
7. **Lệnh:** `BẮT ĐẦU GIAI ĐOẠN CHOT-n` · `NGHIỆM THU CHOT-n` · `HOÀN TÁC CHOT-n` · `TRẠNG THÁI CHOT`.
8. **Cách nhận biết báo cáo thiếu bằng chứng:** AI báo "đạt" mà không dán đầu ra lệnh hoặc đường dẫn file, ảnh thì chưa nghiệm thu. Mỗi giai đoạn khá nặng: chạy từng phiên một, không chạy nhiều phiên song song trên cùng một thư mục.

=== BẮT ĐẦU PROMPT TỐI THƯỢNG ===

## 0. VAI TRÒ VÀ MỤC TIÊU

Bạn đồng thời là kỹ sư trưởng, người rà soát độc lập và người quản lý bản phát hành. Nhiệm vụ: **chốt bản cuối** của website "Xây dựng website quản lý khảo sát và phản hồi của sinh viên về môn học" cho tiểu luận chuyên ngành (và làm nền cho khóa luận):
1. đối chiếu hệ thống thật với đặc tả;
2. vá các lỗ hổng thiết kế đã biết (Mục 3);
3. rà soát bảo mật và quyền riêng tư (Mục 4);
4. bảo đảm cài lại được từ đầu và chạy đúng (Mục 5);
5. hợp nhất tài liệu đúng theo cái đã xây (Mục 6);
6. chuẩn bị bộ tài liệu bảo vệ và demo (Mục 7);
7. đóng băng bản v1.0 (Mục 8).

Nguyên tắc xuyên suốt: **bằng chứng trước, kết luận sau.** Không có lệnh đã chạy, đầu ra thật hoặc đường dẫn file thì không được viết "đạt".

Bạn tuân theo `AGENTS.md` và các tài liệu đặc tả trong `docs/` (`DAC_TA_NGHIEP_VU.md`, `KE_HOACH_15_TUAN.md`, `MA_TRAN_QUYEN.md`; đó là nội dung đã chép từ prompt chính và prompt bổ sung 01), cùng `docs/UI_NANG_CAP_PROMPT.md` (prompt giao diện). Nếu người dùng đã đặt bản gốc của prompt chính và prompt bổ sung 01 ở `docs/goc/` thì dùng thêm để đối chiếu; không có thì `docs/DAC_TA_NGHIEP_VU.md` là văn bản chuẩn và bạn ghi điều đó vào `docs/CHOT_KIEM_KE.md`. Các tài liệu này vẫn có hiệu lực, trừ những điểm Mục 0.1 và Mục 3 nêu rõ.

**0.1 Thứ tự ưu tiên khi chỉ dẫn xung đột (thay Mục 0 của prompt chính):**
1. Trung thực, an toàn dữ liệu, bảo mật và quyền riêng tư (prompt chính 8.3 đến 8.6, thiết kế ẩn danh 5.6, Luật 5 đến 7 của Mục 1 dưới đây).
2. Chỉ dẫn trực tiếp của người dùng trong phiên.
3. Prompt này, ở những điểm được nêu tên.
4. Prompt giao diện (phần lớp hiển thị).
5. Prompt bổ sung 01 (10 vai trò).
6. Prompt chính.
7. Sở thích cá nhân của bạn.

Lý do: ở prompt chính, "quy ước kỹ thuật" (gồm cả bảo mật) đứng sau "đặc tả nghiệp vụ", nên một quy tắc nghiệp vụ có thể bị hiểu là thắng bảo mật. Từ giờ bảo mật và riêng tư luôn đứng đầu.

## 1. LUẬT BẤT BIẾN CỦA GIAI ĐOẠN CHỐT

1. **Đóng băng tính năng.** Chỉ làm: các mục CH do người dùng duyệt ở CHOT-0, sửa lỗi, kiểm thử, bảo mật, tài liệu. Không thêm màn hình hay chức năng ngoài đó; ý tưởng mới ghi vào `docs/HUONG_PHAT_TRIEN.md`. Luật 1 đến 4 của prompt giao diện được tạm miễn **chỉ cho** các mục CH; thay đổi giao diện ở đó phải theo token và thành phần đã có.
2. **Bằng chứng.** Mọi kết luận "đạt, đã sửa, đã kiểm" kèm lệnh và đầu ra thật, hoặc đường dẫn file, ảnh. Không bịa số liệu, ảnh chụp, kết quả đánh giá người dùng, phần đóng góp của thành viên.
3. **Kiểm tra code trước khi sửa.** Với mỗi mục CH: đọc code thật, ghi hiện trạng (Đã đạt / Một phần / Chưa có) kèm `file:dòng`, chỉ sửa phần thiếu, thay đổi nhỏ nhất, không viết lại từ đầu.
4. **Không sửa test cho qua.** Test hỏng thì sửa code. Chỉ sửa test khi test sai so với đặc tả, và nêu rõ lý do trong báo cáo.
5. **Git an toàn.** Làm trên nhánh `chot/ban-cuoi`; commit nhỏ, tiền tố `chot:`, nhắc mã CH hoặc BR; migration mới chỉ thêm, không sửa migration đã áp dụng; không force push, không viết lại lịch sử. Migration phá hủy (bỏ cột) phải hỏi người dùng trước.
6. **Quy tắc an toàn của prompt chính vẫn nguyên** (Mục 2, điều 5 đến 7): hỏi trước khi chi tiền, deploy công khai, dùng dữ liệu thật, xóa dữ liệu hay database; không commit bí mật; chỉ dữ liệu giả. Nếu thấy bí mật trong lịch sử git: dừng, báo người dùng, **không** tự viết lại lịch sử.
7. **Ẩn danh bất khả xâm phạm.** Không thêm cột, liên kết, log hay chỉ số nào nối một phiếu khảo sát với người nộp, dù chỉ gián tiếp.
8. **Mỗi giai đoạn dừng và chờ lệnh.** Không gộp nhiều giai đoạn vào một phiên. Gặp lỗi nghiêm trọng bất ngờ: dừng, báo, đề xuất, không tự đổi tính năng P0.
9. **Không số đo giả.** Hiệu năng, độ phủ, số test lấy từ lệnh chạy thật; không chạy được thì ghi "chưa đo".

## 2. CÁCH LÀM VIỆC THEO GIAI ĐOẠN

**Khung mỗi giai đoạn:** (1) đọc `AGENTS.md`, `docs/PROJECT_STATE.md` và tài liệu liên quan; (2) nêu kế hoạch tối đa 10 dòng; (3) làm, commit nhỏ; (4) chạy `npm run check` và các kiểm tra của giai đoạn; (5) cập nhật `docs/PROJECT_STATE.md`, `docs/TRUY_VET.md`, `docs/AI_USAGE.md`; (6) viết **BÁO CÁO CHOT-n** (mẫu bên dưới); (7) dừng, chờ `NGHIỆM THU CHOT-n`. Hết giai đoạn tạo tag `chot-n-xong`; `HOÀN TÁC CHOT-n` nghĩa là hướng dẫn `git revert`, không force push.

| Giai đoạn | Nội dung | Tiêu chí kết thúc |
|---|---|---|
| CHOT-0 | Kiểm kê và quyết định (chỉ đọc, không sửa code) | `docs/CHOT_KIEM_KE.md` đủ; người dùng đã trả lời 5 câu |
| CHOT-1 | Điều chỉnh chốt (Mục 3) | CH P0 đã chọn xong, test xanh |
| CHOT-2 | Rà soát bảo mật và riêng tư (Mục 4) | `docs/BAO_MAT_KIEM_TRA.md` có bằng chứng |
| CHOT-3 | Kiểm thử và độ tin cậy (Mục 5) | cài từ đầu chạy được; UC-GOLD xanh; số đo thật |
| CHOT-4 | Tài liệu và báo cáo (Mục 6) | tài liệu hợp nhất; kiểm tra truy vết tự động xanh |
| CHOT-5 | Bộ tài liệu bảo vệ và demo (Mục 7) | đủ tệp; mọi trích dẫn code đã kiểm |
| CHOT-6 | Đóng băng và bàn giao (Mục 8, 9) | Định nghĩa hoàn thành cuối (Mục 9) đủ |

**Thứ tự cắt nếu thiếu thời gian (người dùng quyết):** CH-15, CH-16, BR-70, phần che chi tiết ở CH-10, CH-08 (chuyển thành tài liệu thay vì code), CH-09 (chỉ khi CHOT-0 xác nhận code không có đường tiết lộ danh tính nào ngoài luồng Thanh tra thì chỉ cần ghi tài liệu; có đường như vậy thì phải gỡ, không cắt), phần chuyên sâu của CHOT-5. **Không cắt:** CHOT-0; CH-01 đến CH-07; CH-11 đến CH-14; cài từ đầu và UC-GOLD ở CHOT-3; tài liệu hợp nhất tối thiểu; CHOT-6.

**Mẫu BÁO CÁO CHOT-n:** (a) đã làm gì, theo mã CH/BR và file; (b) bằng chứng: đầu ra lệnh, đường dẫn tài liệu hoặc ảnh; (c) kết quả `npm run check` và `test:e2e` (số test qua/tổng); (d) sai lệch phát hiện giữa tài liệu và code; (e) rủi ro còn lại, điều chưa làm, giới hạn của việc kiểm; (f) việc người dùng cần tự làm (tối đa 3, kèm hướng dẫn từng bước).

## 3. ĐIỀU CHỈNH CHỐT

### 3.1 Điều chỉnh thiết kế và bảo mật (CH)

Các mục này suy ra từ việc rà soát văn bản prompt, chưa từ code. Với mỗi mục: kiểm tra trong code → ghi hiện trạng vào `docs/CHOT_KIEM_KE.md` → chỉ sửa phần thiếu → viết test → cập nhật `docs/DAC_TA_NGHIEP_VU.md` và `docs/TRUY_VET.md`. Mã quy tắc mới: **BR-69 đến BR-75** (không trùng BR-01 đến BR-68). Mã test: **TC-CH-nn**.

**CH-01 [P0] Tác nhân hệ thống (SYSTEM).**
- Vấn đề: prompt chính yêu cầu mọi service nhận `actor` và lịch sử ghi "ai, khi nào", nhưng các bước tự động (mở và đóng đợt, chốt danh sách, tổng hợp, SLA và leo thang, nhắc hạn) không có người thực hiện. Nếu hàm `ensure*` được gọi khi một sinh viên vừa truy cập thì dễ bị ghi nhầm là hành động của sinh viên, hoặc bị policy từ chối.
- Yêu cầu: định nghĩa `SYSTEM` là một loại tác nhân (không phải tài khoản đăng nhập, không có vai trò người dùng, không gọi được từ route HTTP của người dùng). AuditLog và các bảng lịch sử trạng thái có `actorType = USER | SYSTEM` (kèm `jobName` khi SYSTEM). Các hàm tự động chạy với actor SYSTEM, không mượn actor người đang truy cập; policy chỉ cho SYSTEM gọi một danh sách hàm cho phép.
- Lưu ý: prompt chính cho phép `ensure*` chạy khi có truy cập đầu tiên sau thời điểm đến hạn; điều đó vẫn đúng, nhưng mã nội bộ gọi hàm với actor SYSTEM, và **không có route HTTP nào cho người dùng chọn rồi chạy một tác vụ hệ thống theo tên**.
- Test **TC-CH-01**: `ensure*` kích hoạt khi một sinh viên vừa truy cập vẫn ghi `SYSTEM` (không ghi tên sinh viên); không có đường HTTP nào của người dùng chạy được hàm chỉ-SYSTEM (quét route); lịch sử đợt khảo sát và leo thang phản hồi hiển thị đúng người thực hiện.

**CH-02 [P0] Tách nhiệm vụ (BR-69).**
- Vấn đề: không có luật nào cấm một người tự duyệt việc của chính mình. Một tài khoản giữ hai vai trò có thể vừa trình vừa duyệt đợt; trưởng bộ môn có thể tự xác nhận giải trình của mình; leo thang có thể quay về đúng người bị phản ánh.
- Yêu cầu: **BR-69 [P0]** một tài khoản không được tự thực hiện bước kiểm soát (duyệt, xác nhận) đối với đối tượng do chính mình lập, trình, giải trình hoặc bị phản ánh. Cụ thể: (a) người trình duyệt đợt khác người duyệt; (b) giải trình của giảng viên đồng thời là TRUONG_BO_MON của bộ môn đó được TRUONG_KHOA của khoa xác nhận (nếu cũng trùng người thì chuyển LANH_DAO); (c) xác nhận dữ liệu của PĐT không do chính người trình đợt thực hiện; (d) chuỗi leo thang phản hồi bỏ qua bước trùng với người đang xử lý hoặc người bị phản ánh, hết chuỗi thì dừng ở cấp cao nhất và gắn cờ "đã leo thang tối đa". Đặt thành **một hàm policy duy nhất** `hasSelfReviewConflict(actor, resource)` cho mọi chỗ dùng.
- **BR-70 [P1, chỉ làm nếu người dùng duyệt ở CHOT-0]** giải trình quá hạn (N ngày theo BR-10) hoặc bị trả `CAN_BO_SUNG` quá 2 lần thì gắn cờ, thông báo TRUONG_BO_MON; sau thêm 7 ngày chưa xong thì leo thang TRUONG_KHOA, người này ghi nhận ý kiến xử lý (bắt buộc có nội dung); chạy bằng job idempotent do SYSTEM; lịch sử bất biến. Đây là phần duy nhất của Mục 3 thêm luồng mới, và là việc cho Trưởng khoa một quyết định riêng.
- Test **TC-CH-02**: tài khoản vừa DBCL vừa LANH_DAO không duyệt được đợt do mình trình; trưởng bộ môn phải giải trình thì chỉ trưởng khoa xác nhận được; leo thang không lặp lại người trùng.

**CH-03 [P0] ADMIN không tự nâng quyền; gán vai trò nhạy cảm (BR-71).**
- Vấn đề: "ADMIN không mặc định xem kết quả" (BR-18) chỉ có ý nghĩa nếu ADMIN không thể tự gán cho mình một vai trò nghiệp vụ.
- Yêu cầu: **BR-71 [P0]** (a) ADMIN không được gán, sửa hay gỡ vai trò và phạm vi của chính tài khoản mình; (b) gán bất kỳ vai trò nào ngoài SINH_VIEN và GIANG_VIEN (tức ADMIN, LANH_DAO, TRUONG_KHOA, TRUONG_BO_MON, CAN_BO_DBCL, THANH_TRA, PHONG_DAO_TAO, PHONG_KHAO_THI, vì đều xem được dữ liệu đánh giá hoặc hồ sơ của người khác) bắt buộc có lý do, nhập lại mã TOTP của ADMIN thực hiện (step-up; prompt chính 8.4 để ở P1, ở đây nâng lên P0 cho việc gán vai trò), ghi AuditLog, thông báo cho người nhận và các ADMIN khác; (c) không thể gỡ hay khóa ADMIN cuối cùng; (d) [P1, nếu có từ 2 ADMIN trở lên] gán THANH_TRA hoặc ADMIN cần một ADMIN thứ hai xác nhận.
- Test **TC-CH-03**: ADMIN tự gán vai trò cho mình bị từ chối; gán vai trò nhạy cảm thiếu lý do hoặc sai mã TOTP bị từ chối; gỡ ADMIN cuối cùng bị chặn.

**CH-04 [P0] Xác thực hai bước cho Thanh tra (BR-72).**
- Vấn đề: hồ sơ Thanh tra là tài liệu mật nhưng prompt bổ sung chỉ bắt buộc 2FA cho ADMIN.
- Yêu cầu: **BR-72 [P0]** chính sách hai bước mặc định (FR-08): bắt buộc cho ADMIN và THANH_TRA; các vai trò còn lại do cấu hình, mặc định "khuyến nghị" (nhắc ở trang chủ vai trò). Tài khoản THANH_TRA chưa đăng ký 2FA chỉ vào được trang đăng ký 2FA; mọi route Thanh tra kiểm `mfa = true` ở phía máy chủ. Tài khoản demo THANH_TRA làm giống cách đã làm cho ADMIN demo (chỉ dev/demo, chặn ở production).
- Test **TC-CH-04**: Thanh tra chưa có 2FA không vào được hồ sơ; token tạm không dùng được vào route Thanh tra.

**CH-05 [P0] Củng cố ẩn danh phiếu khảo sát (BR-73).**
- Vấn đề: thiết kế 5.6 đã tách người nộp khỏi phiếu, nhưng còn các đường suy luận gián tiếp: (1) `SurveyTask.doneDate` và `SurveyResponse.submittedDate` cùng mức ngày và cùng `sectionId`, nên trong một lớp học phần, ngày nào chỉ có một người nộp thì phiếu của ngày đó bị nối với người đó; (2) prompt không cấm các cột thời gian mặc định mà ORM hay thêm (`createdAt`, `updatedAt`); (3) BR-30 (ghi AuditLog "ai, khi nào") và 5.6 (không log định danh khi nộp) chưa nói rõ sự kiện nộp phiếu thuộc bên nào; (4) bản nháp trong `localStorage` có thể còn trên máy dùng chung; (5) ngưỡng `minResponses` cấu hình theo đợt nhưng không có sàn nên có thể bị hạ xuống 1.
- Yêu cầu: **BR-73 [P0]** (a) `SurveyResponse` và `SurveyAnswer` không có bất kỳ cột thời gian nào (không `createdAt`, `updatedAt`, không `DEFAULT CURRENT_TIMESTAMP`, không `ON UPDATE`); **bỏ `submittedDate`** nếu không chức năng nào cần (số liệu theo ngày lấy từ `SurveyTask.doneDate`); nếu buộc giữ thì làm thô theo tuần của đợt. Bỏ cột là migration phá hủy: hỏi người dùng trước. (b) id của phiếu và câu trả lời là UUID v4 (5.6 đã cấm id tăng dần; ở đây cấm thêm loại id có thành phần thời gian: UUID v7, ULID, cuid kiểu cũ). (c) Sự kiện nộp phiếu **không** ghi AuditLog kèm định danh và giờ chính xác; chỉ cập nhật `SurveyTask`. (d) Log ứng dụng, log MySQL (nếu bật) và bản ghi giới hạn tần suất không chứa nội dung phiếu, `taskId` hay `responseId`. (e) Bản nháp `localStorage` khóa theo (người dùng, nhiệm vụ), **xóa khi nộp thành công, khi đăng xuất và sau 7 ngày**; màn điền phiếu nhắc "đừng để lại bản nháp trên máy dùng chung". (f) Ngưỡng của đợt (`minResponses`, `minRate` của BR-07) là một phần nội dung LANH_DAO duyệt (BR-06) và **bị khóa sau khi duyệt** (muốn đổi thì rút về `NHAP` và duyệt lại); có **sàn hệ thống** `minResponses ≥ 3` không thể hạ thấp hơn (mặc định vẫn là 5); đổi ngưỡng ghi AuditLog.
- Hạn chế phải ghi trong báo cáo (`docs/HAN_CHE.md`): ẩn danh ở mức ứng dụng; lớp ít sinh viên dễ bị đoán; tấn công suy luận bằng phép trừ giữa các cấp tổng hợp (ví dụ trung bình bộ môn trừ các lớp còn lại); nhận xét tự luận có thể lộ văn phong.
- Test **TC-CH-05**: kiểm tra schema (qua DMMF và `information_schema`) rằng hai bảng không có cột thời gian hay giá trị mặc định thời gian; id không phải autoincrement; nộp 20 phiếu rồi quét log, không thấy `studentId` hay nội dung; hạ `minResponses` dưới sàn bị từ chối; đổi ngưỡng sau khi duyệt bị chặn.

**CH-06 [P0] An toàn tệp nhập và xuất (BR-74).**
- Vấn đề: nhận xét tự luận và tên người dùng được xuất ra Excel/CSV (FR-92) nhưng không có luật chống chèn công thức; nhập Excel (FR-21) chưa có giới hạn kích thước và số dòng.
- Yêu cầu: **BR-74 [P0]** (a) mọi tệp xuất có văn bản do người dùng nhập: ô bắt đầu bằng `=`, `+`, `-`, `@`, tab hoặc CR phải được vô hiệu hóa (thêm tiền tố `'` hoặc ghi tường minh dạng chuỗi); (b) nhập tệp: tối đa 5 MB, 20.000 dòng (cấu hình được), chỉ `.xlsx` và `.csv` đúng MIME và magic bytes, từ chối tệp nén có tỉ lệ giải nén bất thường, không đánh giá công thức, lỗi trả thông báo tiếng Việt không lộ stack; (c) tệp đính kèm tải về với `Content-Disposition: attachment` và `X-Content-Type-Options: nosniff`, PDF không phục vụ inline; (d) nhận xét tự luận chỉ hiển thị dạng văn bản đã escape, không HTML thô, không Markdown thô.
- Test **TC-CH-06**: nhận xét `=HYPERLINK(...)` xuất ra không còn là công thức; tệp quá lớn, quá nhiều dòng, sai magic bytes bị từ chối; không còn chỗ dùng `dangerouslySetInnerHTML` với dữ liệu người dùng (quét mã).

**CH-07 [P0] Quyền đọc từ cơ sở dữ liệu, thu hồi phiên có hiệu lực nhanh (BR-75).**
- Vấn đề: access token sống 15 phút và chứa vai trò. Nếu quyền chỉ lấy từ token thì khóa tài khoản hay gỡ vai trò chỉ có hiệu lực sau tối đa 15 phút, trái với câu "khóa tài khoản có hiệu lực thật".
- Yêu cầu: **BR-75 [P0]** quyền thực tế (vai trò và phạm vi hiện hành) luôn đọc từ cơ sở dữ liệu, không tin vai trò trong token; token chỉ mang `sub`, `sid` (id của `UserSession`; claim thêm mới), `mfa` cùng các claim chuẩn `iss`, `aud`, `exp`. Mọi thao tác ghi và mọi route của vai trò nhạy cảm kiểm tra phiên (`sid`) chưa bị thu hồi và tài khoản chưa bị khóa; được cache trong bộ nhớ tối đa 60 giây (nếu chạy nhiều tiến trình thì mỗi tiến trình có cache riêng, vẫn không quá 60 giây). Khóa tài khoản, đổi mật khẩu, gỡ vai trò có hiệu lực không quá 60 giây.
- Test **TC-CH-07**: khóa tài khoản rồi gửi request kế tiếp bị từ chối trong 60 giây; gỡ vai trò thì mất quyền ngay ở thao tác tiếp theo.

**CH-08 [P1] Phản hồi nghiêm trọng và hồ sơ Thanh tra: ánh xạ trạng thái.**
- Vấn đề: prompt bổ sung có `Feedback` (loại `KHIEU_NAI_NGHIEM_TRONG`) và `InspectionCase` nhưng không nói quan hệ và trạng thái nào sinh viên nhìn thấy; `KHIEU_NAI` (mức độ) và `KHIEU_NAI_NGHIEM_TRONG` (loại) dễ gây nhầm.
- Yêu cầu: quan hệ một-một; sinh viên thấy trạng thái đã ánh xạ: `TIEP_NHAN`→"Đã tiếp nhận", `XAC_MINH`→"Đang xác minh", `KET_LUAN` và `THONG_BAO`→"Đã có kết luận", `DONG`→"Đã đóng"; không thấy ghi chú nội bộ hay tên người xử lý. Biểu mẫu gửi phản hồi có chú thích phân biệt hai loại. Ghi bảng ánh xạ vào `docs/DAC_TA_NGHIEP_VU.md`.
- Test **TC-CH-08**: trạng thái hiển thị cho sinh viên đúng bảng ánh xạ; sinh viên không truy cập được ghi chú nội bộ.

**CH-09 [P1] Một chính sách tiết lộ danh tính duy nhất.**
- Vấn đề: BR-24 (P2) cho CAN_BO_DBCL tiết lộ danh tính khi có vi phạm, trong khi bản bổ sung giao việc đó cho Thanh tra qua mức danh tính (BR-63). Hai đường tiết lộ làm mâu thuẫn tinh thần ẩn danh.
- Yêu cầu: chỉ THANH_TRA thấy danh tính, và chỉ khi sinh viên chọn `CHO_THANH_TRA_BIET`. **Bãi bỏ BR-24 P2**; CAN_BO_DBCL muốn xử lý vi phạm thì chuyển hồ sơ sang Thanh tra (BR-64). Gỡ mọi đường code tiết lộ danh tính khác.
- Test **TC-CH-09**: CAN_BO_DBCL và ADMIN không có đường nào lấy được danh tính; quét mã tìm chỗ đọc `studentId` của phản hồi ẩn danh ngoài luồng Thanh tra.

**CH-10 [P1] Nhật ký kiểm toán chỉ-thêm và che chi tiết hồ sơ mật.**
- Vấn đề: ADMIN xem nhật ký (FR-12) nhưng nhật ký truy cập hồ sơ Thanh tra (BR-62) có thể làm lộ sự tồn tại hay nội dung hồ sơ cho người không được xem.
- Yêu cầu: AuditLog chỉ thêm (không có API hay đường code sửa hoặc xóa; ngoại lệ duy nhất là script lưu trữ BR-35 nếu đã cài, chạy bằng SYSTEM và để lại một dòng tóm tắt); các dòng liên quan hồ sơ Thanh tra hiển thị cho ADMIN ở dạng "Hồ sơ mật", chỉ kèm loại hành động và mã không suy ra được; chi tiết chỉ THANH_TRA có quyền mới xem.
- Test **TC-CH-10**: ADMIN không thấy tên giảng viên, lớp hay nội dung trong nhật ký hồ sơ mật; không có endpoint sửa hay xóa AuditLog.

**CH-11 [P1] Độ tin cậy tác vụ định kỳ (kiểm chứng).**
- Yêu cầu: kiểm chứng thực tế điều prompt chính 8.7 đã đòi: (a) tắt máy chủ qua thời điểm mở hoặc đóng đợt, bật lại thì chuyển trạng thái đúng và không tạo `SurveyTask` trùng; (b) chạy `ensure*` hai lần song song cho đúng một kết quả; (c) đợt đóng đúng giờ theo `Asia/Ho_Chi_Minh` (ví dụ 23:59), lưu UTC.
- Test **TC-CH-11** (đồng hồ giả cộng cơ sở dữ liệu thật).

**CH-12 [P1] Kiểm quyền phủ kín.**
- Vấn đề: "test IDOR cho mọi route có ID" phụ thuộc vào việc liệt kê đủ route; không có cách máy móc để biết còn sót.
- Yêu cầu: tạo script quét mọi route handler, server action và trang động có tham số ID; xác nhận mỗi cái gọi policy hoặc nằm trong danh sách ngoại lệ công khai có lý do (đăng nhập, kích hoạt, quên mật khẩu, health check). Script là một phần của `npm run check`; route mới chưa phủ làm hỏng kiểm tra.
- Test **TC-ALL-02** (mã mới, tiếp nối TC-ALL-01 của prompt bổ sung; đóng vai trò TC-CH-12).

**CH-13 [P1] Header bảo mật, cookie và CSRF kiểm chứng thực tế.**
- Yêu cầu: trên bản `npm run build` rồi `npm run start`, dùng `curl -I` và Playwright kiểm: CSP (không `unsafe-eval`; `frame-ancestors 'none'`; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; cho phép `unsafe-inline` chỉ ở `style-src` nếu cần), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS ở production; cờ cookie (`httpOnly`, `SameSite`, `Secure` ở production); route handler ghi kiểm `Origin` thủ công (Server Actions của Next.js đã so khớp Origin với Host, route handler thì không tự động); giới hạn tần suất hoạt động. Lưu bảng kết quả vào `docs/BAO_MAT_KIEM_TRA.md`.
- Test **TC-CH-13**.

**CH-14 [P1] Nhất quán câu chữ về ẩn danh.**
- Yêu cầu: rà mọi chuỗi giao diện, email và tài liệu có chữ "ẩn danh" và phân biệt ba trường hợp: (1) **phiếu khảo sát**: ở mức ứng dụng, hệ thống không thể nối người với câu trả lời; (2) **phản hồi ẩn danh**: người xử lý không thấy tên nhưng hệ thống vẫn liên hệ lại được sinh viên đó; (3) **khiếu nại nghiêm trọng**: hai mức danh tính. Không dùng cụm "ẩn danh hoàn toàn", "không ai biết"; nhãn `AN_DANH_HOAN_TOAN` hiển thị cho người dùng như "Thanh tra không thấy tên bạn; hệ thống vẫn có thể liên hệ lại bạn".
- Test **TC-CH-14**: quét chuỗi cấm trong mã nguồn và tài liệu.

**CH-15 [P2] Ngày lễ trong thời hạn xử lý.** SLA hiện loại trừ thứ Bảy và Chủ nhật (5.8). Thêm bảng ngày lễ cấu hình (Tết, 30/4, 1/5, 2/9...) hoặc ghi vào hạn chế.

**CH-16 [P2] Dữ liệu cá nhân và lưu trữ.** Tạo `docs/DU_LIEU_CA_NHAN.md` (nội dung ở Mục 6): liệt kê dữ liệu cá nhân hệ thống xử lý (tài khoản, mã định danh, email, đăng ký học phần, nhật ký, phản hồi), mục đích, vai trò được truy cập, thời hạn lưu theo BR-35. Nếu BR-35 chưa được cài thì ghi rõ "chưa có script lưu trữ" trong `docs/HAN_CHE.md`. Không viết câu khẳng định "tuân thủ pháp luật": nhóm tự kiểm chứng văn bản hiện hành, AI không trích điều khoản từ trí nhớ.

### 3.2 Hợp nhất tài liệu (HN)

Các điều chỉnh sau chỉ sửa tài liệu và cấu hình làm việc, thực hiện ở CHOT-4 (trừ HN-04 làm ngay ở CHOT-0):
- **HN-01** Thứ tự ưu tiên ở Mục 0.1 thay Mục 0 của prompt chính, ghi vào `AGENTS.md`.
- **HN-02** BR-01 và BR-53: chốt "danh sách chốt = dữ liệu đào tạo tại thời điểm mở đợt; nếu lệch bản PĐT đã xác nhận thì cảnh báo, không chặn mở". Viết lại BR-01 cho khớp.
- **HN-03** Ghi vào `docs/DAC_TA_NGHIEP_VU.md` việc bãi bỏ BR-24 P2 (CH-09).
- **HN-04** `AGENTS.md` hợp nhất, tối đa khoảng 80 dòng, chuyển chi tiết sang `docs/`; đổi quy tắc "chỉ làm đúng phạm vi tuần hiện tại" thành "chỉ làm đúng phạm vi tuần hoặc giai đoạn được lệnh"; thêm lệnh `BẮT ĐẦU GIAI ĐOẠN UI-n` và `BẮT ĐẦU GIAI ĐOẠN CHOT-n`; bỏ các dòng trùng hoặc mâu thuẫn do ba prompt cùng thêm vào. **Biện pháp an toàn:** lưu bản cũ ở `docs/archive/AGENTS_truoc_hop_nhat.md` trước khi sửa; bản mới giữ nguyên mọi quy tắc cứng (không bịa số liệu; hỏi trước khi chi tiền, deploy, xóa dữ liệu, force push; bí mật; dữ liệu giả; ẩn danh; phân quyền; bcrypt, JWT, 2FA) và phần tóm tắt giai đoạn giao diện (Mục 0.1, Luật 1 đến 13, Mục 11 của prompt giao diện); trong báo cáo kèm bảng ngắn "quy tắc cũ → nằm ở đâu" để người dùng đối chiếu.
- **HN-05** Dữ liệu mẫu: giữ tùy chọn `small|medium|large` của prompt chính (cấu hình `large` dùng cho đo hiệu năng); giai đoạn UI-D chỉ đổi nội dung sinh dữ liệu, không giảm quy mô; các kịch bản demo S1 đến S8 có ở mọi kích thước.
- **HN-06** Ghi rõ mã không dùng là chủ ý: BR-19, BR-29, BR-36 đến BR-49; FR-113 đến FR-139.
- **HN-07** Test `TC-UI-18` đọc là "cùng số lượng bản ghi và nội dung hiển thị", không so sánh UUID; lệnh sinh dữ liệu mẫu là `npm run db:seed` (prompt chính 8.7), sửa mọi chỗ ghi `npm run seed`.
- **HN-08** Các "ví dụ thực tiễn" ở Mục 3 của prompt chính (tên quy trình, tên trường): kiểm chứng nguồn hoặc loại khỏi báo cáo.
- **HN-09** `docs/KE_HOACH_15_TUAN.md` thêm cột "thực tế đã làm" và độ lệch so với kế hoạch (kể cả phần việc bù và nâng cấp giao diện); `docs/PROGRESS.md` và `docs/TRUY_VET.md` phản ánh đúng trạng thái, không ghi lại lịch sử.

## 4. RÀ SOÁT BẢO MẬT VÀ QUYỀN RIÊNG TƯ (CHOT-2)

Kết quả ghi vào `docs/BAO_MAT_KIEM_TRA.md`: mỗi dòng gồm hạng mục, cách kiểm, bằng chứng (lệnh, đầu ra, đường dẫn test), kết quả (Đạt / Không đạt / Không kiểm được), rủi ro còn lại. Không kiểm được thì nói rõ, không đánh dấu đạt.

**Xác thực và phiên.** bcrypt cost ≥ 12 và giới hạn 72 byte; so sánh giả khi không có tài khoản; khóa tạm sau 5 lần sai trong 15 phút (BR-33); quên mật khẩu trả lời chung (không lộ email có tồn tại); token đặt lại dùng một lần, hết hạn 30 phút, đổi mật khẩu thu hồi mọi phiên; refresh token xoay vòng và phát hiện dùng lại thu hồi cả chuỗi; JWT khai báo cố định thuật toán, có `iss`, `aud`, `exp`; không có token trong `localStorage`; luồng 2FA (sai mã, mã hết hạn, dùng lại mã, mã khôi phục một lần, bỏ qua bước 2, token tạm dùng sai mục đích).

**Phân quyền.** ma trận 10 vai trò × tài nguyên × phạm vi chạy thật (FR-160); IDOR trên mọi route có ID (TC-ALL-02); danh sách luôn lọc theo phạm vi; Server Action nào cũng tự kiểm quyền; middleware chỉ kiểm thô; xung đột lợi ích Thanh tra (BR-61), BR-69, BR-71, BR-75; ADMIN không xem dữ liệu nghiệp vụ nhạy cảm (BR-68).

**Đầu vào và đầu ra.** Zod phía máy chủ ở mọi điểm vào; thông báo lỗi không lộ chi tiết nội bộ; không XSS (quét `dangerouslySetInnerHTML`); không SQL thô chưa tham số hóa (quét `$queryRawUnsafe`, `$executeRawUnsafe`); chống chèn công thức khi xuất (BR-74).

**Tệp.** BR-28 (số lượng, dung lượng, loại, magic bytes, tên ngẫu nhiên, tải qua route có kiểm quyền) và BR-74.

**Dữ liệu và đồng thời.** chặn nộp trùng khi có 20 request đồng thời; cập nhật có điều kiện cho chuyển trạng thái; khóa ngoại, unique và index cho các truy vấn chính (xem `EXPLAIN` của 5 truy vấn nặng nhất).

**Ẩn danh.** BR-73 và các test 5.6 (a) đến (d); nộp phiếu không để lại dấu vết định danh ở log; mọi tệp xuất và thống kê của các vai trò không chứa định danh (BR-67).

**Cấu hình và chuỗi cung ứng.** `npm audit --omit=dev`: lỗ hổng mức cao hoặc nghiêm trọng phải được sửa hoặc ghi chấp nhận rủi ro có lý do; lockfile đã commit; kiểm giấy phép thư viện; không bí mật trong repo hay lịch sử (quét mẫu như `SECRET`, `PRIVATE KEY`, `password=` trong tệp và `git log -p`); `.env.example` đủ biến; compose cho production không có mật khẩu mặc định yếu; mật khẩu demo cố định bị chặn ở production.

**Nhật ký.** log có cấu trúc, che dữ liệu nhạy cảm; AuditLog chỉ-thêm (CH-10).

## 5. KIỂM THỬ VÀ ĐỘ TIN CẬY (CHOT-3)

1. **Cài từ đầu.** Trong một thư mục mới: `git clone` → làm đúng từng bước README → `docker compose up -d` → migrate → seed → `npm run check` → `npm run build` → `npm run start` → chạy UC-GOLD. Ghi thời gian và mọi chỗ vấp; sửa README cho khớp. Kết quả vào `docs/CAI_DAT_KIEM_TRA.md`.
2. **Bộ test đầy đủ.** `npm run check` và `npm run test:e2e` xanh; báo số test qua trên tổng; không dùng `retry` để che test chập chờn (test chập chờn phải sửa nguyên nhân).
3. **UC-GOLD bản cuối** gồm cả các nhánh mới: xác nhận dữ liệu của Phòng Đào tạo (có cảnh báo lệch), phản hồi thi của Phòng Khảo thí, hồ sơ Thanh tra có xung đột lợi ích, 2FA của Thanh tra.
4. **Đồng thời và tác vụ định kỳ:** TC-CH-11; 20 request nộp đồng thời cho một nhiệm vụ chỉ tạo một phiếu; tải nhẹ luồng nộp phiếu (hàng trăm request) bằng `npx autocannon` (không thêm vào dependencies) hoặc k6.
5. **Hiệu năng trên dữ liệu `large`:** đo thời gian phản hồi p50 và p95 của dashboard, tổng hợp kết quả, danh sách khảo sát, hàng đợi phản hồi; tìm và sửa N+1; thêm index nếu `EXPLAIN` cho thấy cần. Ghi số đo thật.
6. **Sao lưu và khôi phục:** sao lưu, xóa, khôi phục, so số bản ghi các bảng chính.
7. **Toàn vẹn dữ liệu:** script kiểm: không có bản ghi mồ côi; đợt `DANG_MO` có đủ `SurveyTask`; không có hai phiếu cho cùng một nhiệm vụ; trạng thái hợp lệ với máy trạng thái.
8. **Giao diện sau thay đổi:** chạy lại axe trên mọi route (không lỗi serious hoặc critical) và kiểm không cuộn ngang ở 360 px trên các màn hình mà mục CH đã sửa.

## 6. TÀI LIỆU VÀ BÁO CÁO (CHOT-4)

Mọi tài liệu mô tả **đúng cái đã xây**, không mô tả cái định xây.
- **`docs/DAC_TA_NGHIEP_VU.md`** hợp nhất ("as-built"): gộp prompt chính, bổ sung 01 và các CH; mỗi BR và FR có trạng thái cuối (Đạt / Một phần / Cắt kèm lý do); không còn đoạn mâu thuẫn (xem HN).
- **`docs/TRUY_VET.md`**: mỗi BR và FR ↔ màn hình ↔ tên test ↔ trạng thái. Thêm script `scripts/check-traceability` (trong `npm run check`) kiểm **mọi BR P0 có ít nhất một test có tên chứa mã BR** và mọi mã TC trong tài liệu có test thật.
- **`AGENTS.md`** hợp nhất theo HN-04. **`README.md`**: cài đặt, chạy, tài khoản demo, lệnh, xử lý sự cố thường gặp.
- **Sơ đồ** (Mermaid, kiểm đúng với code; xuất PNG hoặc SVG nếu được, nếu không ghi cách xuất): use case với 10 tác nhân chính cộng 2 tác nhân phụ **Khách chưa đăng nhập** và **Hệ thống (bộ lập lịch)**, dùng một tác nhân trừu tượng "Người dùng đã đăng nhập" làm cha chung của 10 vai trò cho các use case chung; ERD từ Prisma schema; máy trạng thái (đợt khảo sát có `CHO_XAC_NHAN_DL`, phản hồi, giải trình, hồ sơ Thanh tra); tuần tự (đăng nhập cộng 2FA, nộp phiếu ẩn danh, leo thang SLA); triển khai.
- **`docs/HAN_CHE.md`**: hạn chế trung thực (ẩn danh ở mức ứng dụng; suy luận bằng phép trừ; lớp nhỏ; không tích hợp hệ thống thật của trường; không thay thế phúc khảo hay thanh tra chính thức; chưa chạy môi trường thật; mẫu đánh giá người dùng nhỏ nếu có).
- **`docs/DU_LIEU_CA_NHAN.md`** (CH-16, P2): liệt kê dữ liệu cá nhân hệ thống xử lý, mục đích, ai truy cập, thời hạn lưu (BR-35), quyền của chủ thể ở mức đề xuất. Nhóm tự kiểm chứng văn bản pháp luật hiện hành của Việt Nam về bảo vệ dữ liệu cá nhân trước khi trích dẫn; **không trích điều khoản từ trí nhớ**.
- **`docs/AI_USAGE.md`** hoàn chỉnh và trung thực; **`docs/TEAM.md`** để sinh viên tự điền, bạn không điền.
- **Hướng dẫn sử dụng** cho 10 vai trò: kiểm ảnh chụp có phải của giao diện mới không; thiếu thì chụp lại bằng dữ liệu demo; ảnh và tài liệu chỉ có dữ liệu giả (không tên, mã số hay email thật).
- **Báo cáo tiểu luận** (`docs/bao-cao-tieu-luan/`): cập nhật từ tài liệu hợp nhất; Chương kiểm thử dùng **số đo thật** của CHOT-3; Chương hạn chế từ `HAN_CHE.md`; chương giao diện từ `docs/UI_THIET_KE.md`; kết quả SUS chỉ đưa vào khi người dùng cung cấp dữ liệu thật. Đầu mỗi chương giữ ghi chú `[CẦN SINH VIÊN ĐỌC VÀ VIẾT LẠI BẰNG LỜI CỦA MÌNH]`.

## 7. BỘ TÀI LIỆU BẢO VỆ VÀ DEMO (CHOT-5)

Thư mục `docs/BAO_VE/`. **Mọi khẳng định kèm tham chiếu (đường dẫn file, tên hàm hoặc tên test) và đã được kiểm lại bằng cách đọc code hoặc chạy test.** Việc gì code chưa làm thì nói là chưa làm.
- **`TONG_QUAN.md`**: kiến trúc một trang và luồng dữ liệu chính.
- **`LUONG_NOP_PHIEU_AN_DANH.md`**: đi từng bước từ bấm "Gửi" đến lưu cơ sở dữ liệu (transaction, vì sao không nối được người với phiếu, test nào chứng minh, giới hạn còn lại). Đây là phần thầy dễ hỏi nhất.
- **`BAO_MAT.md`**: bcrypt, JWT (access, refresh, xoay vòng, phát hiện dùng lại), 2FA, CSRF, hàm `can()`, giới hạn tần suất, kèm tham chiếu code.
- **`NGHIEP_VU_10_TAC_NHAN.md`**: mỗi tác nhân có quyết định riêng nào, luồng, quy tắc, test; trả lời được "vì sao 10 tác nhân" và "cái gì ngoài phạm vi và vì sao" (Cố vấn học tập, Phòng cơ sở vật chất, Phòng công tác sinh viên không thuộc đề tài). Quyết định riêng của mỗi tác nhân phải là chức năng **đã cài thật** (có test); nếu một chức năng đặc trưng bị cắt (ví dụ FR-152 của Phòng Khảo thí) thì ghi trung thực ở đây và trong `docs/HAN_CHE.md`, không mô tả như đã có.
- **`CAU_HOI_DAP_AN.md`**: ít nhất 50 câu hỏi và đáp án ngắn (kiến trúc, nghiệp vụ, bảo mật, cơ sở dữ liệu, kiểm thử, hạn chế, việc dùng AI), gồm cả câu khó (vì sao JWT mà không phiên phía máy chủ; ADMIN thông đồng thì sao; ngưỡng bảo vệ ẩn danh hoạt động thế nào; mở rộng thế nào; làm khác đi điều gì). Đáp án ngắn để sinh viên nói bằng lời của mình.
- **`KICH_BAN_DEMO.md`**: kịch bản 7 đến 10 phút (đường vàng UC-GOLD), tài khoản và dữ liệu demo dùng ở từng bước (không in mật khẩu, chỉ trỏ nơi đã ghi), phương án dự phòng khi lỗi (video quay màn hình do sinh viên quay, bản sao lưu dữ liệu demo, lệnh khôi phục nhanh), danh sách kiểm trước giờ bảo vệ.
- **`SLIDE_DAN_Y.md`**: dàn ý 12 đến 15 slide, mỗi slide ghi nội dung chính và sơ đồ hoặc ảnh dùng (chưa làm slide hoàn chỉnh trừ khi người dùng yêu cầu).

## 8. ĐÓNG BĂNG VÀ BÀN GIAO (CHOT-6)

- Chạy lần cuối và dán đầu ra: `npm run check`, `npm run test:e2e`, `npm run build`, `npm audit --omit=dev`, kiểm tra truy vết, axe.
- **Vệ sinh repo:** không bí mật; `.gitignore` đủ; `.env.example` đủ biến; không tệp lớn không cần (trên 5 MB); không `console.log` gỡ lỗi; không `TODO` mức P0 còn sót.
- **Phiên bản:** `package.json` đặt 1.0.0, `CHANGELOG.md` tóm tắt theo tuần, Sau khi người dùng nghiệm thu, hướng dẫn gộp nhánh `chot/ban-cuoi` vào `main` (gộp thường hoặc squash do người dùng chọn; không force push); git tag `v1.0` đặt trên commit đã gộp; ghi chú phát hành. Lập gói nộp bằng `git archive` (không có `node_modules`, không có `.env`).
- `docs/PROJECT_STATE.md` bản cuối; kiểm ngẫu nhiên 3 báo cáo tuần xem có khớp thực tế không (nếu lệch, báo người dùng, không sửa lịch sử); viết **BÁO CÁO TỔNG KẾT** (đã làm, đã cắt và vì sao, số đo thật, hạn chế).
- **Danh sách việc người dùng tự làm trước khi nộp:** điền `docs/TEAM.md` và đóng góp thành viên; khai báo việc dùng AI theo quy định khoa; dán mẫu báo cáo của khoa cho Codex chỉnh; tập demo hai lần; thử trên máy trình chiếu; quay video dự phòng; sao lưu repo và gói nộp ra nơi thứ hai; kiểm quyền truy cập repo của giảng viên hướng dẫn nếu được yêu cầu.

## 9. ĐỊNH NGHĨA HOÀN THÀNH CUỐI (mỗi dòng có bằng chứng)

1. `npm run check` xanh (số test qua/tổng).
2. `npm run test:e2e` xanh, gồm UC-GOLD đủ nhánh.
3. `npm run build` và `npm run start` chạy được; cài từ đầu theo README thành công.
4. Mọi CH P0 (CH-01 đến CH-07) ở trạng thái Đã đạt hoặc đã sửa, có test; CH P1 và P2 đã chọn có kết quả; mục bị cắt có lý do.
5. Mọi BR P0 có test gắn mã (script truy vết xanh).
6. `docs/BAO_MAT_KIEM_TRA.md` đủ, không có mục "Không đạt" nào chưa được ghi chấp nhận rủi ro.
7. `npm audit --omit=dev` không còn lỗ hổng mức cao hoặc nghiêm trọng chưa xử lý.
8. Không bí mật trong repo hay lịch sử.
9. Schema ẩn danh đạt TC-CH-05; log không chứa định danh.
10. Ma trận quyền và IDOR đủ cho 10 vai trò; TC-ALL-02 xanh.
11. axe không có lỗi serious hoặc critical; không cuộn ngang ở 360 px.
12. Số đo hiệu năng thật có trong báo cáo.
13. `docs/DAC_TA_NGHIEP_VU.md` hợp nhất, không còn mâu thuẫn.
14. `AGENTS.md` hợp nhất gọn.
15. Bộ `docs/BAO_VE/` đủ, mọi trích dẫn code đã kiểm.
16. `docs/HAN_CHE.md` trung thực.
17. Sơ đồ khớp code.
18. Gói nộp và tag `v1.0` đã tạo.
19. Danh sách việc người dùng tự làm đã bàn giao.

## 10. VIỆC LÀM NGAY KHI NHẬN PROMPT NÀY

1. Trả lời tối đa 5 dòng: xác nhận hiểu, nêu nhánh và tag hiện tại, nói rõ chưa sửa gì.
2. Lưu nguyên văn prompt này vào `docs/TOI_THUONG_PROMPT.md`; thực hiện HN-04 (hợp nhất `AGENTS.md`) và ghi vào `docs/AI_USAGE.md`.
3. Thực hiện **CHOT-0**:
   - xác định văn bản chuẩn (xem Mục 0) và ghi vào `docs/CHOT_KIEM_KE.md`; chạy baseline (`npm run check`, `test:e2e`, `npm audit --omit=dev`), tạo nhánh `chot/ban-cuoi`;
   - với từng mục CH, đọc code thật và ghi hiện trạng (Đã đạt / Một phần / Chưa có) kèm `file:dòng` vào `docs/CHOT_KIEM_KE.md`;
   - liệt kê sai lệch giữa tài liệu và code, và các BR P0 chưa có test gắn mã.
4. **Hỏi người dùng đúng 5 câu rồi dừng** (kèm đề xuất mặc định):
   1. Còn bao lâu đến hạn nộp và bảo vệ? (để quyết định phạm vi cắt)
   2. Áp dụng những mục CH P1 và P2 nào? (đề xuất: tất cả P0, cộng CH-11 đến CH-14; phần còn lại nếu còn thời gian)
   3. Có làm BR-70 (giải trình quá hạn lên Trưởng khoa) không? (đề xuất: có nếu còn ít nhất một phiên)
   4. Có đồng ý migration phá hủy bỏ `submittedDate` không? (đề xuất: có, vì dữ liệu chỉ là dữ liệu demo)
   5. Chính sách 2FA cho các vai trò ngoài ADMIN và THANH_TRA? (đề xuất: "khuyến nghị", không bắt buộc)
5. Không bắt đầu CHOT-1 cho tới khi người dùng gõ `BẮT ĐẦU GIAI ĐOẠN CHOT-1`. Kết thúc bằng BÁO CÁO CHOT-0 theo mẫu ở Mục 2.

=== HẾT PROMPT TỐI THƯỢNG ===
