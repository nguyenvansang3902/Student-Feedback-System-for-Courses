# Bằng chứng ASTRA-1 tại 64fcb4b

Dấu vết văn bản giúp tìm nơi cần đọc. Tên test có mã BR/FR chưa đủ để xác nhận nghiệp vụ đạt. Hai mẫu đếm trên cùng một dòng có thể trùng nhau.
## Điểm vào HTTP

44 tệp route. Các route catch-all còn phân tiếp thành nhánh. Cột kiểm soát ghi tên hàm được gọi trực tiếp, kể cả khi helper kiểm tra thay cho route. Ô trống cần đọc lớp bên dưới.

| Route | HTTP | Phiên hoặc quyền | Kiểm đầu vào | Origin, CSRF hoặc helper ghi | Phản hồi lỗi |
| --- | --- | --- | --- | --- | --- |
| [src/app/api/admin/[[...path]]/route.ts](../../src/app/api/admin/%5B%5B...path%5D%5D/route.ts) | GET, POST | adminActor, getActor, authorizeAuthAction, authContext | parse, readAuthBody | assertSameOrigin, assertAdminCsrf | authJson, apiFailure, AuthError |
| [src/app/api/admin/survey-result-settings/route.ts](../../src/app/api/admin/survey-result-settings/route.ts) | GET, POST | getActor, authorizeAuthAction, authContext | parse, readSurveyResultsBody | assertSameOrigin, assertAdminCsrf | authJson, apiFailure, AuthError |
| [src/app/api/auth/[action]/route.ts](../../src/app/api/auth/%5Baction%5D/route.ts) | GET, POST | getActor, authContext | readAuthBody, parse | assertSameOrigin | authJson, AuthError |
| [src/app/api/campaigns/[[...path]]/route.ts](../../src/app/api/campaigns/%5B%5B...path%5D%5D/route.ts) | GET, POST | campaignActor, getActor, requireCan | parse, readCampaignBody, safeParse | assertSameOrigin, assertCampaignsCsrf | authJson, apiFailure, AuthError |
| [src/app/api/catalog/[[...path]]/route.ts](../../src/app/api/catalog/%5B%5B...path%5D%5D/route.ts) | GET, POST | catalogActor, getActor, requireCan | parse, readAuthBody | assertSameOrigin, assertCatalogCsrf | authJson, apiFailure, AuthError |
| [src/app/api/exam-recommendations/[[...path]]/route.ts](../../src/app/api/exam-recommendations/%5B%5B...path%5D%5D/route.ts) | GET, POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | authJson, apiFailure |
| [src/app/api/feedback/[id]/attachments/[attachmentId]/route.ts](../../src/app/api/feedback/%5Bid%5D/attachments/%5BattachmentId%5D/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure |
| [src/app/api/feedback/[id]/attachments/route.ts](../../src/app/api/feedback/%5Bid%5D/attachments/route.ts) | POST | feedbackActor, requireCan | noFeedbackQuery | feedbackActor(request, true | apiFailure, authJson, AuthError |
| [src/app/api/feedback/[id]/inspection-result/route.ts](../../src/app/api/feedback/%5Bid%5D/inspection-result/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/feedback/[id]/inspection-summary/route.ts](../../src/app/api/feedback/%5Bid%5D/inspection-summary/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/feedback/[id]/inspection-transfer/route.ts](../../src/app/api/feedback/%5Bid%5D/inspection-transfer/route.ts) | POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/[id]/messages/route.ts](../../src/app/api/feedback/%5Bid%5D/messages/route.ts) | POST | feedbackActor | noFeedbackQuery, parse, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/[id]/rating/route.ts](../../src/app/api/feedback/%5Bid%5D/rating/route.ts) | POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/[id]/reopen/route.ts](../../src/app/api/feedback/%5Bid%5D/reopen/route.ts) | POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/[id]/route.ts](../../src/app/api/feedback/%5Bid%5D/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/feedback/[id]/transition/route.ts](../../src/app/api/feedback/%5Bid%5D/transition/route.ts) | POST | feedbackActor | noFeedbackQuery, parse, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/csrf/route.ts](../../src/app/api/feedback/csrf/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/feedback/options/route.ts](../../src/app/api/feedback/options/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/feedback/route.ts](../../src/app/api/feedback/route.ts) | GET, POST | feedbackActor | parse, noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/settings/route.ts](../../src/app/api/feedback/settings/route.ts) | GET, POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/feedback/workflow-settings/route.ts](../../src/app/api/feedback/workflow-settings/route.ts) | GET, POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/health/route.ts](../../src/app/api/health/route.ts) | GET | — | — | — | Response.json |
| [src/app/api/improvements/[[...path]]/route.ts](../../src/app/api/improvements/%5B%5B...path%5D%5D/route.ts) | GET, POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | authJson, apiFailure |
| [src/app/api/inspection-cases/[id]/assign/route.ts](../../src/app/api/inspection-cases/%5Bid%5D/assign/route.ts) | POST | feedbackActor | noFeedbackQuery, parse, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/inspection-cases/[id]/notes/[noteId]/attachments/[attachmentId]/route.ts](../../src/app/api/inspection-cases/%5Bid%5D/notes/%5BnoteId%5D/attachments/%5BattachmentId%5D/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure |
| [src/app/api/inspection-cases/[id]/notes/route.ts](../../src/app/api/inspection-cases/%5Bid%5D/notes/route.ts) | POST | feedbackActor, requireCan | noFeedbackQuery | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/inspection-cases/[id]/route.ts](../../src/app/api/inspection-cases/%5Bid%5D/route.ts) | GET | feedbackActor, requireCan | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/inspection-cases/[id]/transition/route.ts](../../src/app/api/inspection-cases/%5Bid%5D/transition/route.ts) | POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/inspection-cases/route.ts](../../src/app/api/inspection-cases/route.ts) | GET | feedbackActor, requireCan | parse | — | apiFailure, authJson |
| [src/app/api/inspection-transfers/route.ts](../../src/app/api/inspection-transfers/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/notifications/csrf/route.ts](../../src/app/api/notifications/csrf/route.ts) | GET | notificationsActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/notifications/read-all/route.ts](../../src/app/api/notifications/read-all/route.ts) | POST | notificationsActor | noFeedbackQuery, readFeedbackBody | notificationsActor(request, true | apiFailure, authJson |
| [src/app/api/notifications/read/route.ts](../../src/app/api/notifications/read/route.ts) | POST | notificationsActor | noFeedbackQuery, parse, readFeedbackBody | notificationsActor(request, true | apiFailure, authJson |
| [src/app/api/notifications/route.ts](../../src/app/api/notifications/route.ts) | GET | notificationsActor | parse | — | apiFailure, authJson |
| [src/app/api/reports/[[...path]]/route.ts](../../src/app/api/reports/%5B%5B...path%5D%5D/route.ts) | GET, POST | reportsActor | parse, readReportsBody | — | authJson, apiFailure, AuthError |
| [src/app/api/student-surveys/[[...path]]/route.ts](../../src/app/api/student-surveys/%5B%5B...path%5D%5D/route.ts) | GET, POST | studentActor, getActor, requireCan | parse, readStudentSurveyBody | assertSameOrigin, assertStudentSurveysCsrf | authJson, apiFailure, AuthError |
| [src/app/api/survey-anomalies/[id]/review/route.ts](../../src/app/api/survey-anomalies/%5Bid%5D/review/route.ts) | POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/survey-anomalies/[id]/route.ts](../../src/app/api/survey-anomalies/%5Bid%5D/route.ts) | GET | feedbackActor | noFeedbackQuery | — | apiFailure, authJson |
| [src/app/api/survey-anomalies/route.ts](../../src/app/api/survey-anomalies/route.ts) | GET | feedbackActor, requireCan | parse | — | apiFailure, authJson |
| [src/app/api/survey-anomalies/settings/route.ts](../../src/app/api/survey-anomalies/settings/route.ts) | GET, POST | feedbackActor | noFeedbackQuery, readFeedbackBody | feedbackActor(request, true | apiFailure, authJson |
| [src/app/api/survey-results/[[...path]]/route.ts](../../src/app/api/survey-results/%5B%5B...path%5D%5D/route.ts) | GET, POST | resultsActor, getActor | parse, readSurveyResultsBody | assertSameOrigin, assertSurveyResultsCsrf | authJson, apiFailure, AuthError |
| [src/app/api/survey-settings/route.ts](../../src/app/api/survey-settings/route.ts) | GET, POST | settingsActor, getActor, requireCan, authContext | parse, readAuthBody | assertSameOrigin, assertAdminCsrf | authJson, apiFailure, AuthError |
| [src/app/api/templates/[[...path]]/route.ts](../../src/app/api/templates/%5B%5B...path%5D%5D/route.ts) | GET, POST | templateActor, getActor, requireCan | parse, readTemplateBody | assertSameOrigin, assertTemplatesCsrf | authJson, apiFailure, AuthError |
| [src/app/api/workspace/sections/[[...id]]/route.ts](../../src/app/api/workspace/sections/%5B%5B...id%5D%5D/route.ts) | GET | getActor | parse | — | authJson, AuthError, apiFailure |

## Trang

58 trang. Layout và component dùng chung có thể đảm nhiệm phân quyền và trạng thái tải. Bảng không thay thế phép đo thực tế trên trình duyệt.

| Trang | Thành phần trực tiếp |
| --- | --- |
| [src/app/bao-cao/cau-hinh/page.tsx](../../src/app/bao-cao/cau-hinh/page.tsx) | ReportsSettingsPanel |
| [src/app/bao-cao/page.tsx](../../src/app/bao-cao/page.tsx) | ReportsDashboardPanel |
| [src/app/bao-mat/chu-ky/page.tsx](../../src/app/bao-mat/chu-ky/page.tsx) | AuthShell, PeriodChangeForm |
| [src/app/bao-mat/thiet-lap/page.tsx](../../src/app/bao-mat/thiet-lap/page.tsx) | AuthShell, MfaForm |
| [src/app/bao-mat/xac-thuc/page.tsx](../../src/app/bao-mat/xac-thuc/page.tsx) | AuthShell, MfaForm |
| [src/app/chua-hoan-thanh/[campaignId]/page.tsx](../../src/app/chua-hoan-thanh/%5BcampaignId%5D/page.tsx) | ResultsShell, IncompletePanel |
| [src/app/dang-nhap/page.tsx](../../src/app/dang-nhap/page.tsx) | AuthShell, AuthForm |
| [src/app/danh-muc/[entity]/page.tsx](../../src/app/danh-muc/%5Bentity%5D/page.tsx) | CatalogPanel |
| [src/app/danh-muc/nhap-lieu/page.tsx](../../src/app/danh-muc/nhap-lieu/page.tsx) | ImportPanel |
| [src/app/danh-muc/page.tsx](../../src/app/danh-muc/page.tsx) | — |
| [src/app/dat-lai-mat-khau/page.tsx](../../src/app/dat-lai-mat-khau/page.tsx) | AuthShell, TokenForm |
| [src/app/dev/style-guide/page.tsx](../../src/app/dev/style-guide/page.tsx) | PageHeader, RoleIllustration, Card, RoleBadge, StatusBadge, Button |
| [src/app/doi-mat-khau/page.tsx](../../src/app/doi-mat-khau/page.tsx) | AuthShell, AuthForm |
| [src/app/dot-khao-sat/[id]/page.tsx](../../src/app/dot-khao-sat/%5Bid%5D/page.tsx) | CampaignDetail |
| [src/app/dot-khao-sat/moi/page.tsx](../../src/app/dot-khao-sat/moi/page.tsx) | NewCampaign |
| [src/app/dot-khao-sat/page.tsx](../../src/app/dot-khao-sat/page.tsx) | CampaignList |
| [src/app/giai-trinh/[id]/page.tsx](../../src/app/giai-trinh/%5Bid%5D/page.tsx) | ImprovementDetailPanel |
| [src/app/giai-trinh/page.tsx](../../src/app/giai-trinh/page.tsx) | ImprovementListPanel |
| [src/app/ket-qua/[campaignId]/lop/[sectionId]/page.tsx](../../src/app/ket-qua/%5BcampaignId%5D/lop/%5BsectionId%5D/page.tsx) | ResultsClassPanel |
| [src/app/ket-qua/[campaignId]/page.tsx](../../src/app/ket-qua/%5BcampaignId%5D/page.tsx) | ResultsDetailPanel |
| [src/app/ket-qua/page.tsx](../../src/app/ket-qua/page.tsx) | ResultsList |
| [src/app/khao-sat/[taskId]/da-nop/page.tsx](../../src/app/khao-sat/%5BtaskId%5D/da-nop/page.tsx) | AppShell, StudentSurveyConfirmation |
| [src/app/khao-sat/[taskId]/page.tsx](../../src/app/khao-sat/%5BtaskId%5D/page.tsx) | AppShell, StudentSurveyForm |
| [src/app/khao-sat/page.tsx](../../src/app/khao-sat/page.tsx) | AppShell, StudentSurveyList |
| [src/app/khong-co-quyen/page.tsx](../../src/app/khong-co-quyen/page.tsx) | StatusScreen |
| [src/app/khong-gian/[role]/page.tsx](../../src/app/khong-gian/%5Brole%5D/page.tsx) | AppShell, Link, WorkspaceSections |
| [src/app/kich-hoat/page.tsx](../../src/app/kich-hoat/page.tsx) | AuthShell, TokenForm |
| [src/app/kiem-duyet/[campaignId]/page.tsx](../../src/app/kiem-duyet/%5BcampaignId%5D/page.tsx) | ResultsShell, ModerationPanel |
| [src/app/kien-nghi/[id]/page.tsx](../../src/app/kien-nghi/%5Bid%5D/page.tsx) | RecommendationDetailPanel |
| [src/app/kien-nghi/gui/page.tsx](../../src/app/kien-nghi/gui/page.tsx) | RecommendationCreatePanel |
| [src/app/kien-nghi/page.tsx](../../src/app/kien-nghi/page.tsx) | RecommendationListPanel |
| [src/app/mau-phieu/[id]/page.tsx](../../src/app/mau-phieu/%5Bid%5D/page.tsx) | TemplateEditor |
| [src/app/mau-phieu/[id]/xem-truoc/page.tsx](../../src/app/mau-phieu/%5Bid%5D/xem-truoc/page.tsx) | TemplatePreview |
| [src/app/mau-phieu/moi/page.tsx](../../src/app/mau-phieu/moi/page.tsx) | TemplateEditor |
| [src/app/mau-phieu/page.tsx](../../src/app/mau-phieu/page.tsx) | TemplateList |
| [src/app/page.tsx](../../src/app/page.tsx) | Brand, ThemeToggle, Link, ArrowRight, PublicHero, Icon |
| [src/app/phan-hoi/[id]/page.tsx](../../src/app/phan-hoi/%5Bid%5D/page.tsx) | FeedbackDetailPanel |
| [src/app/phan-hoi/cau-hinh/bat-thuong/page.tsx](../../src/app/phan-hoi/cau-hinh/bat-thuong/page.tsx) | SurveyAnomalySettings |
| [src/app/phan-hoi/cau-hinh/page.tsx](../../src/app/phan-hoi/cau-hinh/page.tsx) | FeedbackSettingsPanel, WorkflowSettingsPanel |
| [src/app/phan-hoi/chuyen/[feedbackId]/page.tsx](../../src/app/phan-hoi/chuyen/%5BfeedbackId%5D/page.tsx) | TransferredInspectionSummaryPanel |
| [src/app/phan-hoi/gui/page.tsx](../../src/app/phan-hoi/gui/page.tsx) | FeedbackCreate |
| [src/app/phan-hoi/page.tsx](../../src/app/phan-hoi/page.tsx) | FeedbackListPanel, TransferredInspectionList |
| [src/app/quan-tri/cau-hinh-ket-qua/page.tsx](../../src/app/quan-tri/cau-hinh-ket-qua/page.tsx) | ResultSettingsPanel |
| [src/app/quan-tri/cau-hinh-khao-sat/page.tsx](../../src/app/quan-tri/cau-hinh-khao-sat/page.tsx) | SurveySettingsPanel |
| [src/app/quan-tri/chinh-sach-mfa/page.tsx](../../src/app/quan-tri/chinh-sach-mfa/page.tsx) | MfaPolicy |
| [src/app/quan-tri/nguoi-dung/[id]/page.tsx](../../src/app/quan-tri/nguoi-dung/%5Bid%5D/page.tsx) | UserEditor |
| [src/app/quan-tri/nguoi-dung/page.tsx](../../src/app/quan-tri/nguoi-dung/page.tsx) | UserList |
| [src/app/quan-tri/nguoi-dung/tao/page.tsx](../../src/app/quan-tri/nguoi-dung/tao/page.tsx) | UserEditor |
| [src/app/quan-tri/nhat-ky/page.tsx](../../src/app/quan-tri/nhat-ky/page.tsx) | AuditList |
| [src/app/quan-tri/page.tsx](../../src/app/quan-tri/page.tsx) | — |
| [src/app/quen-mat-khau/page.tsx](../../src/app/quen-mat-khau/page.tsx) | AuthShell, AuthForm |
| [src/app/suc-khoe/page.tsx](../../src/app/suc-khoe/page.tsx) | Link |
| [src/app/tai-khoan/page.tsx](../../src/app/tai-khoan/page.tsx) | AppShell, AccountDashboard |
| [src/app/thanh-tra/[id]/page.tsx](../../src/app/thanh-tra/%5Bid%5D/page.tsx) | InspectionDetailPanel |
| [src/app/thanh-tra/bat-thuong/[id]/page.tsx](../../src/app/thanh-tra/bat-thuong/%5Bid%5D/page.tsx) | SurveyAnomalyDetailPanel |
| [src/app/thanh-tra/bat-thuong/page.tsx](../../src/app/thanh-tra/bat-thuong/page.tsx) | SurveyAnomalyList |
| [src/app/thanh-tra/page.tsx](../../src/app/thanh-tra/page.tsx) | InspectionListPanel |
| [src/app/thong-bao/page.tsx](../../src/app/thong-bao/page.tsx) | AppShell, NotificationListPanel |

## Truy vết yêu cầu

Nguồn là đặc tả nghiệp vụ. Bảng tìm dấu vết trực tiếp trong mã, test và script kiểm thử độc lập với bảng truy vết cũ. Dấu gạch ngang có nghĩa chưa thấy nhãn trong nhóm tệp. Cột cuối chỉ nơi đọc nghiệp vụ kể cả khi tác giả không ghi mã. Một đường dẫn không chứng minh toàn bộ yêu cầu đạt.

| Yêu cầu | Mức | Dòng mã có nhãn | Dòng kiểm thử có nhãn | Số tệp kiểm thử | Điểm đọc theo nghiệp vụ |
| --- | --- | --- | --- | ---: | --- |
| BR-01 | P0 | `—` | `scripts/verify-week7.ts:889` | 6 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| BR-02 | P0 | `—` | `scripts/verify-week13-load.ts:511` | 5 | [`student-surveys.ts`](../../src/server/services/student-surveys.ts) |
| BR-03 | P0 | `—` | `scripts/verify-week8.ts:822` | 13 | [`student-surveys.ts`](../../src/server/services/student-surveys.ts) |
| BR-04 | P0 | `src/server/services/account-work-summary.ts:47` | `scripts/verify-week13-survey-locks.ts:575` | 8 | [`student-surveys.ts`](../../src/server/services/student-surveys.ts) |
| BR-05 | P0 | `—` | `scripts/verify-demo.ts:824` | 6 | [`templates.ts`](../../src/server/services/templates.ts) |
| BR-06 | P0 | `—` | `scripts/verify-week7.ts:1193` | 1 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| BR-07 | P0 | `—` | `scripts/verify-week9.ts:856` | 4 | [`survey-score.ts`](../../src/server/services/survey-score.ts) |
| BR-08 | P0 | `—` | `scripts/verify-week9.ts:692` | 2 | [`survey-results.ts`](../../src/server/services/survey-results.ts) |
| BR-09 | P1 | `—` | `scripts/verify-week9.ts:921` | 5 | [`survey-moderation.ts`](../../src/server/services/survey-moderation.ts) |
| BR-10 | P1 | `—` | `scripts/verify-week11-workflows.ts:351` | 4 | [`improvements.ts`](../../src/server/services/improvements.ts) |
| BR-11 | P0 | `src/server/services/survey-score.ts:244` | `scripts/verify-week9.ts:792` | 4 | [`survey-score.ts`](../../src/server/services/survey-score.ts) |
| BR-12 | P0 | `—` | `tests/survey-score.test.ts:266` | 1 | [`survey-score.ts`](../../src/server/services/survey-score.ts) |
| BR-13 | P1 | `—` | `scripts/verify-week9.ts:1082` | 3 | [`survey-reminders.ts`](../../src/server/services/survey-reminders.ts) |
| BR-15 | P1 | `—` | `—` | 0 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| BR-16 | P1 | `—` | `tests/student-surveys.test.ts:137` | 1 | [`student-surveys.ts`](../../src/server/services/student-surveys.ts) |
| BR-17 | P1 | `—` | `scripts/verify-week10.ts:808` | 12 | [`catalog.ts`](../../src/server/services/catalog.ts) |
| BR-18 | P0 | `—` | `scripts/verify-week10.ts:455` | 10 | [`can.ts`](../../src/server/policies/can.ts) |
| BR-20 | P0 | `—` | `scripts/verify-week10.ts:492` | 3 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-21 | P0 | `—` | `scripts/verify-week10.ts:594` | 2 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-22 | P0 | `—` | `scripts/verify-week10.ts:527` | 5 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-23 | P1 | `—` | `scripts/verify-week11-feedback.ts:284` | 4 | [`feedback-sla.ts`](../../src/server/services/feedback-sla.ts) |
| BR-24 | P0 | `—` | `scripts/verify-week10.ts:614` | 6 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-25 | P1 | `—` | `scripts/verify-week11-feedback.ts:226` | 2 | [`feedback-satisfaction.ts`](../../src/server/services/feedback-satisfaction.ts) |
| BR-26 | P1 | `—` | `scripts/verify-week10.ts:1213` | 3 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-27 | P1 | `—` | `—` | 0 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-28 | P0 | `src/server/feedback/attachment-files.ts:65` | `scripts/verify-week10.ts:1109` | 8 | [`feedback-attachments.ts`](../../src/server/services/feedback-attachments.ts) |
| BR-30 | P0 | `—` | `scripts/verify-auth.ts:495` | 17 | [`audit.ts`](../../src/server/services/audit.ts) |
| BR-31 | P0 | `—` | `scripts/verify-auth.ts:207` | 7 | [`auth.ts`](../../src/server/services/auth.ts) |
| BR-32 | P0 | `—` | `scripts/verify-week7-settings.ts:494` | 15 | [`mfa.ts`](../../src/server/services/mfa.ts) |
| BR-33 | P0 | `src/server/auth/rate-limit.ts:115` | `scripts/verify-week8.ts:1391` | 6 | [`auth.ts`](../../src/server/services/auth.ts) |
| BR-34 | P0 | `—` | `scripts/verify-week10.ts:573` | 22 | [`can.ts`](../../src/server/policies/can.ts) |
| BR-50 | P0 | `—` | `tests/student-surveys.test.ts:137` | 1 | [`catalog.ts`](../../src/server/services/catalog.ts) |
| BR-51 | P0 | `src/lib/mail.ts:99` | `tests/audit-week5.test.ts:136` | 1 | [`catalog.ts`](../../src/server/services/catalog.ts) |
| BR-52 | P0 | `—` | `scripts/verify-week7-settings.ts:605` | 3 | [`campaign-readiness.ts`](../../src/server/services/campaign-readiness.ts) |
| BR-53 | P0 | `—` | `tests/campaign-notifications.test.ts:115` | 1 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| BR-54 | P0 | `—` | `scripts/verify-week11-feedback.ts:315` | 2 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-55 | P1 | `—` | `—` | 0 | [`imports.ts`](../../src/server/services/imports.ts) (một phần, F-15) |
| BR-56 | P0 | `—` | `scripts/verify-week11-feedback.ts:362` | 1 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| BR-57 | P0 | `src/server/services/survey-score.ts:100` | `scripts/verify-week11-workflows.ts:507` | 6 | [`survey-results.ts`](../../src/server/services/survey-results.ts) |
| BR-58 | P1 | `—` | `scripts/verify-week11-workflows.ts:525` | 2 | [`exam-recommendations.ts`](../../src/server/services/exam-recommendations.ts) |
| BR-59 | P1 | `—` | `tests/reports-metrics.test.ts:38` | 1 | [`reports.ts`](../../src/server/services/reports.ts) |
| BR-60 | P0 | `—` | `scripts/verify-week11-feedback.ts:343` | 4 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| BR-61 | P0 | `—` | `scripts/verify-week10.ts:953` | 7 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| BR-62 | P0 | `—` | `scripts/verify-week11-inspection.ts:484` | 3 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| BR-63 | P0 | `—` | `scripts/verify-week11-inspection.ts:316` | 3 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| BR-64 | P1 | `—` | `scripts/verify-week11-inspection.ts:560` | 2 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| BR-65 | P1 | `—` | `scripts/verify-week12-anomalies.ts:263` | 6 | [`survey-anomalies.ts`](../../src/server/services/survey-anomalies.ts) |
| BR-66 | P1 | `—` | `—` | 0 | [`reports.ts`](../../src/server/services/reports.ts) |
| BR-67 | P0 | `—` | `scripts/verify-week12-exports.ts:85` | 6 | [`reports.ts`](../../src/server/services/reports.ts) |
| BR-68 | P0 | `src/server/policies/can.ts:163` | `tests/rbac-policy.test.ts:156` | 3 | [`can.ts`](../../src/server/policies/can.ts) |
| FR-01 | P0 | `—` | `scripts/verify-auth.ts:227` | 2 | [`auth.ts`](../../src/server/services/auth.ts) |
| FR-02 | P0 | `—` | `scripts/verify-auth.ts:232` | 1 | [`auth.ts`](../../src/server/services/auth.ts) |
| FR-03 | P0 | `—` | `scripts/verify-auth.ts:307` | 1 | [`auth.ts`](../../src/server/services/auth.ts) |
| FR-04 | P1 | `—` | `scripts/verify-auth.ts:332` | 2 | [`account-recovery.ts`](../../src/server/services/account-recovery.ts) |
| FR-05 | P0 | `—` | `scripts/verify-auth.ts:282` | 3 | [`account-recovery.ts`](../../src/server/services/account-recovery.ts) |
| FR-06 | P0 | `—` | `scripts/verify-auth.ts:482` | 2 | [`auth.ts`](../../src/server/services/auth.ts) |
| FR-07 | P0 | `—` | `tests/auth-form-hydration.test.ts:22` | 5 | [`mfa.ts`](../../src/server/services/mfa.ts) |
| FR-08 | P1 | `src/server/auth/mfa-policy.ts:6` | `tests/auth-session-service.test.ts:165` | 2 | [`mfa.ts`](../../src/server/services/mfa.ts) |
| FR-10 | P0 | `—` | `tests/rbac-services.test.ts:111` | 1 | [`users.ts`](../../src/server/services/users.ts) |
| FR-11 | P0 | `—` | `tests/rbac-policy.test.ts:101` | 1 | [`can.ts`](../../src/server/policies/can.ts) |
| FR-12 | P0 | `—` | `tests/audit-week5.test.ts:4` | 1 | [`audit.ts`](../../src/server/services/audit.ts) |
| FR-20 | P0 | `—` | `scripts/verify-week5.ts:401` | 3 | [`catalog.ts`](../../src/server/services/catalog.ts) |
| FR-21 | P0 | `—` | `scripts/verify-week5.ts:572` | 3 | [`imports.ts`](../../src/server/services/imports.ts) |
| FR-22 | P0 | `—` | `scripts/verify-week5.ts:546` | 1 | [`imports.ts`](../../src/server/services/imports.ts) |
| FR-30 | P0 | `—` | `scripts/verify-week6.ts:608` | 4 | [`templates.ts`](../../src/server/services/templates.ts) |
| FR-31 | P0 | `—` | `—` | 0 | [`templates.ts`](../../src/server/services/templates.ts) |
| FR-32 | P0 | `—` | `—` | 0 | [`templates.ts`](../../src/server/services/templates.ts) |
| FR-33 | P0 | `—` | `scripts/verify-week6.ts:1126` | 1 | [`templates.ts`](../../src/server/services/templates.ts) |
| FR-34 | P1 | `—` | `scripts/verify-week6.ts:966` | 1 | [`templates.ts`](../../src/server/services/templates.ts) |
| FR-35 | P1 | `—` | `scripts/verify-demo.ts:824` | 3 | [`seed-template-default.ts`](../../src/server/services/seed-template-default.ts) |
| FR-40 | P0 | `—` | `scripts/verify-week7.ts:629` | 4 | [`campaigns.ts`](../../src/server/services/campaigns.ts) |
| FR-41 | P0 | `—` | `—` | 0 | [`campaigns.ts`](../../src/server/services/campaigns.ts) |
| FR-42 | P0 | `—` | `scripts/verify-week7.ts:774` | 2 | [`campaigns.ts`](../../src/server/services/campaigns.ts) |
| FR-43 | P0 | `—` | `scripts/verify-week7.ts:842` | 2 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| FR-44 | P0 | `—` | `scripts/verify-week7.ts:1127` | 1 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| FR-45 | P1 | `—` | `scripts/verify-week7-settings.ts:960` | 3 | [`campaigns.ts`](../../src/server/services/campaigns.ts) |
| FR-46 | P0 | `—` | `scripts/verify-week7.ts:927` | 2 | [`campaigns.ts`](../../src/server/services/campaigns.ts) |
| FR-47 | P1 | `—` | `—` | 0 | [`survey-reminders.ts`](../../src/server/services/survey-reminders.ts) |
| FR-50 | P0 | `—` | `tests/e2e/accessibility.spec.ts:397` | 1 | [`student-surveys.ts`](../../src/server/services/student-surveys.ts) |
| FR-51 | P0 | `—` | `—` | 0 | [`survey-form.tsx`](../../src/components/student-surveys/survey-form.tsx) |
| FR-52 | P1 | `—` | `tests/student-survey-draft.test.ts:88` | 1 | [`survey-draft.ts`](../../src/components/student-surveys/survey-draft.ts) |
| FR-53 | P0 | `—` | `—` | 0 | [`student-surveys.ts`](../../src/server/services/student-surveys.ts) |
| FR-54 | P0 | `—` | `scripts/verify-week8.ts:773` | 1 | [`survey-form.tsx`](../../src/components/student-surveys/survey-form.tsx) |
| FR-60 | P0 | `—` | `tests/survey-results-mutations.test.ts:224` | 3 | [`survey-score.ts`](../../src/server/services/survey-score.ts) |
| FR-61 | P0 | `—` | `—` | 0 | [`survey-score.ts`](../../src/server/services/survey-score.ts) |
| FR-62 | P0 | `—` | `tests/survey-results-mutations.test.ts:301` | 1 | [`survey-results-mutations.ts`](../../src/server/services/survey-results-mutations.ts) |
| FR-63 | P0 | `—` | `—` | 0 | [`survey-results.ts`](../../src/server/services/survey-results.ts) |
| FR-64 | P1 | `src/server/services/survey-score.ts:553` | `scripts/verify-week9.ts:956` | 3 | [`survey-results.ts`](../../src/server/services/survey-results.ts) |
| FR-65 | P1 | `—` | `—` | 0 | [`survey-moderation.ts`](../../src/server/services/survey-moderation.ts) |
| FR-66 | P1 | `—` | `—` | 0 | [`improvements.ts`](../../src/server/services/improvements.ts) |
| FR-70 | P0 | `—` | `scripts/verify-week10.ts:573` | 7 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-71 | P0 | `—` | `tests/feedback-policy.test.ts:59` | 2 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-72 | P0 | `—` | `tests/feedback-policy.test.ts:297` | 2 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-73 | P0 | `—` | `—` | 0 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-74 | P1 | `—` | `—` | 0 | [`feedback-sla.ts`](../../src/server/services/feedback-sla.ts) |
| FR-75 | P1 | `—` | `—` | 0 | [`feedback-satisfaction.ts`](../../src/server/services/feedback-satisfaction.ts) |
| FR-76 | P0 | `—` | `—` | 0 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-80 | P0 | `—` | `scripts/verify-week11-workflows.ts:625` | 6 | [`notifications.ts`](../../src/server/services/notifications.ts) |
| FR-81 | P1 | `—` | `tests/notifications.test.ts:187` | 1 | [`notifications.ts`](../../src/server/services/notifications.ts) |
| FR-82 | P1 | `—` | `scripts/verify-week11-workflows.ts:471` | 2 | [`campaign-notifications.ts`](../../src/server/services/campaign-notifications.ts) |
| FR-90 | P0 | `—` | `tests/e2e/accessibility.spec.ts:330` | 7 | [`reports.ts`](../../src/server/services/reports.ts) |
| FR-91 | P1 | `—` | `—` | 0 | [`reports.ts`](../../src/server/services/reports.ts) |
| FR-92 | P0 | `—` | `tests/reports-client.test.ts:22` | 2 | [`reports-export.ts`](../../src/server/services/reports-export.ts) |
| FR-93 | P1 | `—` | `scripts/verify-week12-exports.ts:138` | 1 | [`reports-export.ts`](../../src/server/services/reports-export.ts) |
| FR-94 | P1 | `—` | `tests/reports-metrics.test.ts:38` | 1 | [`reports.ts`](../../src/server/services/reports.ts) |
| FR-100 | P0 | `—` | `scripts/verify-week7-settings.ts:457` | 2 | [`survey-settings.ts`](../../src/server/services/survey-settings.ts) |
| FR-101 | P0 | `—` | `tests/demo-survey-seed.test.ts:88` | 2 | [`demo-seed.ts`](../../src/server/services/demo-seed.ts) |
| FR-102 | P0 | `—` | `—` | 0 | [`route.ts`](../../src/app/api/health/route.ts) |
| FR-103 | P1 | `—` | `—` | 0 | [`database-backup.mjs`](../../scripts/database-backup.mjs) |
| FR-140 | P0 | `—` | `—` | 0 | [`catalog.ts`](../../src/server/services/catalog.ts) |
| FR-141 | P0 | `—` | `scripts/verify-week5.ts:965` | 1 | [`catalog.ts`](../../src/server/services/catalog.ts) |
| FR-142 | P0 | `—` | `—` | 0 | [`campaign-readiness.ts`](../../src/server/services/campaign-readiness.ts) |
| FR-143 | P0 | `—` | `—` | 0 | [`campaigns.ts`](../../src/server/services/campaigns.ts) |
| FR-144 | P0 | `—` | `—` | 0 | [`campaign-lifecycle.ts`](../../src/server/services/campaign-lifecycle.ts) |
| FR-145 | P1 | `—` | `—` | 0 | [`imports.ts`](../../src/server/services/imports.ts) (một phần, F-15) |
| FR-146 | P0 | `—` | `tests/feedback-policy.test.ts:59` | 1 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-147 | P1 | `—` | `—` | 0 | [`reports.ts`](../../src/server/services/reports.ts) |
| FR-148 | P0 | `—` | `—` | 0 | [`seed-template-default.ts`](../../src/server/services/seed-template-default.ts) |
| FR-149 | P0 | `—` | `tests/feedback-policy.test.ts:59` | 1 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-150 | P0 | `—` | `—` | 0 | [`survey-results.ts`](../../src/server/services/survey-results.ts) |
| FR-151 | P1 | `—` | `—` | 0 | [`reports.ts`](../../src/server/services/reports.ts) |
| FR-152 | P1 | `—` | `—` | 0 | [`exam-recommendations.ts`](../../src/server/services/exam-recommendations.ts) |
| FR-153 | P0 | `—` | `scripts/verify-week10.ts:1213` | 3 | [`feedback.ts`](../../src/server/services/feedback.ts) |
| FR-154 | P0 | `—` | `scripts/verify-week11-inspection.ts:370` | 5 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| FR-155 | P0 | `—` | `tests/feedback-policy.test.ts:204` | 1 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| FR-156 | P0 | `—` | `scripts/verify-week11-inspection.ts:484` | 1 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| FR-157 | P1 | `—` | `scripts/verify-week11-inspection.ts:560` | 1 | [`inspection-workflow.ts`](../../src/server/services/inspection-workflow.ts) |
| FR-158 | P1 | `—` | `—` | 0 | [`survey-anomalies.ts`](../../src/server/services/survey-anomalies.ts) |
| FR-159 | P1 | `—` | `—` | 0 | [`reports.ts`](../../src/server/services/reports.ts) |
| FR-160 | P0 | `—` | `tests/week13-role-matrix.test.ts:201` | 1 | [`can.ts`](../../src/server/policies/can.ts) |

Có 130 mã P0/P1. P0 chưa thấy nhãn trực tiếp: FR-31, FR-32, FR-41, FR-51, FR-53, FR-61, FR-63, FR-73, FR-76, FR-102, FR-140, FR-142, FR-143, FR-144, FR-148, FR-150. 12 trong 124 tệp kiểm thử chưa ghi mã BR/FR/TC.

## Mốc Git

Nhóm chưa xác định mốc chuyển model. Số lần xuất hiện của tên tệp được tính trên diff từng commit.

| Đoạn | Số commit | Ba tệp xuất hiện nhiều nhất |
| --- | ---: | --- |
| T1 2026-10-01 → trước 2026-11-01 | 43 | docs/AI_USAGE.md (26), docs/PROJECT_STATE.md (25), docs/TRUY_VET.md (24) |
| T2 2026-11-01 → trước 2026-11-12 | 19 | docs/PROJECT_STATE.md (11), README.md (10), docs/AI_USAGE.md (10) |
| T3 2026-11-12 → trước 2026-11-24 | 30 | docs/PROJECT_STATE.md (8), docs/AI_USAGE.md (7), docs/PROGRESS.md (6) |
| T4 2026-11-24 → trước 2026-12-01 | 11 | docs/AI_USAGE.md (6), docs/PROGRESS.md (6), docs/PROJECT_STATE.md (6) |

## 17 mối quan tâm

Cột quyết định được cập nhật ngày 03/12/2026 sau ASTRA-3. Các con số A/B là số đo tại ASTRA-1. Đơn vị là dòng khớp mẫu, trừ hàng tên tệp. Mốc ngày là commit đầu tiên chứa thay đổi khớp mẫu A. Mẫu lớn hơn trong cặp chỉ nói về hai dấu hiệu đã đo. Quyết định giữ không yêu cầu chỉnh mã. Thay đổi chính sách phải duyệt ở G1.

| Mối quan tâm | Mẫu A và B | Số A/B | Ví dụ A/B | Mốc A | Quyết định |
| --- | --- | --- | --- | --- | --- |
| Phân quyền | `requireCan\(` / `roles\.includes\(` | 172/35 | `src/app/api/campaigns/[[...path]]/route.ts:46` / `src/app/bao-mat/thiet-lap/page.tsx:26` | 2026-10-22 | F-04 đồng bộ phạm vi. ASTRA-3 thêm TC-ALL-02 vào check, đối chiếu 44 API và 18 trang động với điểm kiểm quyền và tệp test. |
| Đầu vào | `\.parse\(` / `\.safeParse\(` | 111/25 | `src/app/api/admin/[[...path]]/route.ts:76` / `src/app/api/campaigns/[[...path]]/route.ts:114` | 2026-10-22 | Giữ Zod. |
| Lỗi HTTP | `apiFailure\(` / `ok: false` | 58/19 | `src/app/api/admin/[[...path]]/route.ts:86` / `src/app/api/admin/[[...path]]/route.ts:61` | 2026-10-22 | Giữ helper lỗi chung và 404 tường minh. |
| DB | `getDb\(\)` / `tx\.[a-zA-Z]+\.find` | 101/271 | `src/lib/db.ts:9` / `src/server/services/access.ts:29` | 2026-10-22 | Giữ giao dịch trong service. |
| Ngày giờ | `new Date\(` / `Intl\.DateTimeFormat` | 214/6 | `src/app/api/student-surveys/[[...path]]/route.ts:54` / `src/components/account/account-dashboard.tsx:133` | 2026-10-22 | TC-CH-11 kiểm mốc 23:59 giờ Việt Nam, lưu UTC, chạy bù và chạy đồng thời trên MySQL. |
| Phân trang | `skip:\|take:` / `\.slice\(\(page\|\.slice\(\(data\.page` | 52/3 | `src/server/services/audit.ts:282` / `src/components/catalog/import-panel.tsx:297` | 2026-10-22 | Đo chi phí của phân trang trong bộ nhớ. |
| Nhật ký | `auditLog\.create\(` / `audit\(tx` | 77/11 | `src/server/services/account-recovery.ts:90` / `src/server/services/campaigns.ts:616` | 2026-10-22 | Giữ F-03 trước phân trang. |
| Thông báo | `enqueue[A-Za-z]+Notice\(` / `notification\.create\|emailOutbox\.create` | 27/4 | `src/server/services/campaign-lifecycle.ts:180` / `src/server/services/campaign-notifications.ts:59` | 2026-10-29 | Giữ ghi trong giao dịch. |
| Log | `console\.error\(` / `console\.log\(` | 0/0 | `—` / `—` | — | Giữ log tối thiểu. |
| Biểu mẫu | `onSubmit=` / `useActionState\|useForm\(` | 47/0 | `src/components/admin/audit.tsx:54` / `—` | 2026-10-22 | Giữ luồng hiện có. |
| Tải dữ liệu | `fetch\(` / `useEffect\(` | 17/21 | `src/components/admin/admin-client.ts:13` / `src/components/admin/admin-client.ts:73` | 2026-10-22 | Giữ phân quyền trên máy chủ. |
| Trạng thái | `đang tải` / `không có\|chưa có` | 46/105 | `src/app/dev/style-guide/page.tsx:147` / `src/app/api/catalog/[[...path]]/route.ts:59` | — | Kiểm theo màn hình. |
| Thuật ngữ | `sinh viên` / `tài khoản` | 98/101 | `src/app/chua-hoan-thanh/[campaignId]/page.tsx:9` / `src/app/api/admin/[[...path]]/route.ts:162` | 2026-10-02 | TC-CH-14 phân biệt phiếu khảo sát, phản hồi ẩn tên và hai lựa chọn khiếu nại. Quét câu chữ trong check. |
| Tên tệp | Tên có gạch nối / tất cả tệp TS, TSX | 174/333 | [src/app/global-error.tsx](../../src/app/global-error.tsx) | T1–T4 | Giữ quy ước hiện tại. |
| Fixture | `vi\.mock\(` / `expect\(\|assert\.` | 122/4247 | `tests/account-recovery.test.ts:26` / `scripts/verify-admin-console.ts:68` | 2026-10-22 | F-09 kiểm đúng các lựa chọn đã lưu. F-11 nối 16 FR P0 với ca hiện có. F-13 lấy SMTP và HTTP theo cùng dịch vụ Mailpit. |
| Cấu hình | `getAuthConfig\(` / `process\.env\.` | 17/25 | `src/instrumentation.ts:4` / `src/app/dev/style-guide/page.tsx:42` | 2026-10-22 | Giữ schema cấu hình. CH-13 đã kiểm cookie, header và Origin qua HTTPS trên bản production cục bộ. |
| Nhập/xuất | `MAX_IMPORT\|MAX_ATTACHMENT` / `Content-Disposition\|attachmentDownloadHeaders` | 29/9 | `src/app/api/catalog/[[...path]]/route.ts:27` / `src/app/api/catalog/[[...path]]/route.ts:150` | 2026-10-22 | Giữ giới hạn dữ liệu. |

## Tín hiệu tĩnh

- any · 0 dòng
- tsIgnore · 0 dòng
- eslintDisable · 2 dòng · `src/components/auth/mfa-form.tsx:618`
- TODO · 0 dòng
- console · 0 dòng
- unsafeSql · 0 dòng
- sharedCache · 0 dòng
- inlineStyle · 4 dòng · `src/components/reports/report-view.tsx:222`
- arbitraryColor · 0 dòng
- serverActions · 0 dòng


## Điều hướng theo quyền

Kết quả gọi hàm `getAppNavigation` của ứng dụng với mười hồ sơ giả, mỗi hồ sơ có một vai trò, phạm vi hợp lệ và phiên đã xác thực hai bước. Bảng thể hiện menu. Các trang chi tiết theo tài nguyên vẫn cần quyết định của máy chủ. Ảnh ba chiều rộng của từng vai trò nằm ở [phép đo](PHEP_DO_ASTRA_1.md).

| Đích trong menu | Vai trò thấy mục này |
| --- | --- |
| `/tai-khoan` | Cả 10 vai trò |
| `/thong-bao` | Cả 10 vai trò |
| `/khong-gian/[role]` | SINH_VIEN, GIANG_VIEN, TRUONG_BO_MON, TRUONG_KHOA, CAN_BO_DBCL, LANH_DAO, PHONG_DAO_TAO |
| `/khao-sat` | SINH_VIEN |
| `/bao-cao` | Cả 10 vai trò |
| `/phan-hoi` | SINH_VIEN, GIANG_VIEN, TRUONG_BO_MON, TRUONG_KHOA, CAN_BO_DBCL, LANH_DAO, PHONG_DAO_TAO, PHONG_KHAO_THI, THANH_TRA |
| `/phan-hoi/gui` | SINH_VIEN |
| `/ket-qua` | GIANG_VIEN, TRUONG_BO_MON, TRUONG_KHOA, CAN_BO_DBCL, LANH_DAO, PHONG_KHAO_THI |
| `/giai-trinh` | GIANG_VIEN, TRUONG_BO_MON, TRUONG_KHOA, CAN_BO_DBCL, LANH_DAO |
| `/kien-nghi` | TRUONG_BO_MON, TRUONG_KHOA, PHONG_KHAO_THI |
| `/dot-khao-sat` | CAN_BO_DBCL, LANH_DAO, PHONG_DAO_TAO |
| `/mau-phieu` | CAN_BO_DBCL |
| `/danh-muc/hoc-ky` | CAN_BO_DBCL, PHONG_DAO_TAO |
| `/danh-muc/khoa` | CAN_BO_DBCL, ADMIN, PHONG_DAO_TAO |
| `/danh-muc/bo-mon` | CAN_BO_DBCL, ADMIN, PHONG_DAO_TAO |
| `/danh-muc/mon-hoc` | CAN_BO_DBCL, PHONG_DAO_TAO |
| `/danh-muc/lop-hoc-phan` | CAN_BO_DBCL, PHONG_DAO_TAO |
| `/danh-muc/phan-cong` | CAN_BO_DBCL, PHONG_DAO_TAO |
| `/phan-hoi/cau-hinh` | CAN_BO_DBCL |
| `/phan-hoi/cau-hinh/bat-thuong` | CAN_BO_DBCL |
| `/bao-cao/cau-hinh` | CAN_BO_DBCL |
| `/thanh-tra` | LANH_DAO, THANH_TRA |
| `/quan-tri/nguoi-dung` | ADMIN |
| `/quan-tri/nhat-ky` | ADMIN |
| `/quan-tri/chinh-sach-mfa` | ADMIN |
| `/quan-tri/cau-hinh-khao-sat` | ADMIN |
| `/quan-tri/cau-hinh-ket-qua` | ADMIN |
| `/danh-muc/nhap-lieu` | PHONG_DAO_TAO |
| `/thanh-tra/bat-thuong` | THANH_TRA |
