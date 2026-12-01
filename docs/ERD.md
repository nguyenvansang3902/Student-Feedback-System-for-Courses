# ERD toàn hệ thống — Tuần 12: báo cáo và cảnh báo khảo sát

<!-- Tự sinh bởi scripts/export-erd.mjs. Sửa schema rồi generate và chạy exporter; không sửa tay phần sinh. -->

Thiết kế khởi tạo **21/10/2026**, cập nhật Tuần 12 ngày **03/11/2026** theo yêu cầu người dùng. Bổ sung dashboard, thống kê và xuất báo cáo theo quyền, cờ bất thường khảo sát cùng lịch sử xem xét của Thanh tra. Phiếu ẩn danh vẫn không có liên kết người dùng. ERD thể hiện cấu trúc và phạm vi mã nguồn; nghiệm thu chức năng và bằng chứng chạy thật được kiểm riêng, không suy từ hình.

Nguồn: DMMF thật được Prisma sinh từ `prisma/design.prisma` (**47 model thiết kế**), đối chiếu `prisma/schema.prisma` runtime (**45 model**, gồm 7 model chức năng phản hồi/tệp/hồ sơ tiếp nhận của Tuần 10). **2 model còn chỉ thiết kế**, chưa migrate. Tuần 10 thêm Attachment/InspectionCase/InspectionCaseEvent và hiện thực bốn bảng Feedback trước đây chỉ seed; không còn model chỉ seed. SHA-256 DMMF thiết kế: `6dc8189d1dd420e64c8944eb97d6ca9ed651623b28f09b551d59f288a421e050`.

## Cách đọc và tái tạo

- Tuần 2 có chín model nền; Tuần 3–4 thêm xác thực, MFA và cấu hình, tổng 16. Tuần 5 thêm 15 model seed demo theo quyền người dùng ngày 22/10/2026, tổng 31 runtime / 39 thiết kế. Tuần 6 hiện thực 4 bảng mẫu; G1 giữ 31 runtime, thêm 10 vai trò/cờ nhóm và thiết kế 46 model. Tuần 7 promote CampaignDataConfirmation, Notification và EmailOutbox vào runtime, thành34 runtime/46thiết kế/12model chưa migrate. Tuần 10 thêm ba model tệp/hồ sơ tiếp nhận, thành37 runtime/46thiết kế/9model chưa migrate. Tuần 11 thêm sáu model, thành43 runtime/46thiết kế/3model chưa migrate. Tuần 12 thêm SurveyAnomalyFlag và SurveyAnomalyReviewEvent, thành **45 runtime / 47 thiết kế / 2 model chưa migrate**. Báo cáo/gallery các tuần trước giữ nguyên bằng chứng lịch sử.
- 4 bảng mẫu phiếu thuộc Tuần 6: SurveyTemplate, CriterionGroup, Question, QuestionOption. **7 bảng thuộc chức năng Tuần 7:** SurveyCampaign, CampaignSection, CampaignHistory, SurveyTask, CampaignDataConfirmation, Notification, EmailOutbox. **2 bảng phiếu thuộc chức năng Tuần 8:** SurveyResponse, SurveyAnswer. SurveyTask dùng cho quyền và cập nhật PENDING → DONE cùng transaction chèn phiếu. **AggregateResult thuộc chức năng Tuần 9:** số đếm, tổng/phân bố và ảnh chụp mẫu/ngưỡng xếp mức/giảng viên nội bộ trong JSON; không nội dung hoặc ID phiếu/đáp án/sinh viên. **7 model chức năng Tuần 10:** Feedback, FeedbackRecipient, FeedbackMessage, FeedbackHistory, Attachment, InspectionCase, InspectionCaseEvent.
- SurveyTemplate.version là phiên bản nghiệp vụ trong familyId; revision là số sửa để CAS chống ghi đè. CriterionGroup.isAssessmentGroup do ĐBCL đặt ở form nhóm, được giữ khi nhân bản/tạo phiên bản; cây mẫu khóa cũ không tự đổi. Tuần 9 chỉ chiếu nhóm có cờ trong kết quả gộp Khảo thí sau công bố/lưu trữ và đủ ngưỡng BR-57; không trả lớp/GV/TEXT. Không tạo liên kết từ SurveyResponse/SurveyAnswer sang danh tính.
- SurveyCampaign.revision/updatedAt phục vụ CAS; openedAt/openedSnapshotHash/dataDriftDetected ghi thời điểm chốt thực tế và phát hiện lệch. CampaignDataConfirmation lưu hash, số lớp/cặp và revision của lần PĐT xác nhận/trả về; CampaignHistory thêm action/requestId/requestHash/campaignRevision cho truy vết và chống lặp, không sửa lịch sử cũ.
- Notification/EmailOutbox dùng cho thông báo đợt Tuần 7, nhắc khảo sát Tuần 9 và trung tâm thông báo/SLA Tuần 11. EmailOutbox có idempotencyKey/lease, worker kiểm lại quyền; nhắc thủ công/tự động dùng khóa chung theo ngày Việt Nam để không vượt một lần/ngày/SV/đợt. SurveyReminder vẫn chỉ thiết kế: dùng hàng chờ hiện có, không tạo quan hệ tới vùng phiếu ẩn danh.
- Tuần 8 xác minh owner/task, phiên mới, học kỳ chưa khóa, đợt DANG_MO trong khoảng đóng [startsAt, endsAt], mẫu khóa và giá trị đúng câu/option trước khi ghi. Cập nhật task có điều kiện phải ảnh hưởng đúng một hàng rồi mới chèn Response/Answer UUID; lỗi rollback cả ba phần. doneDate/submittedDate cùng ngày Asia/Ho_Chi_Minh, không có mốc giờ chính xác trong vùng phiếu. Nháp chỉ nằm ở trình duyệt; xác nhận không trả ID hoặc nội dung phiếu. Không thêm FK, audit/log/queue hoặc model ánh xạ nối danh tính với phiếu.
- Feedback có tác giả nội bộ để đối thoại đúng sinh viên, không phải vùng phiếu khảo sát ẩn danh. DTO che danh tính theo lựa chọn và quyền. Tệp Attachment lưu tên khóa ngẫu nhiên/SHA256 trong kho riêng, tải xuống qua kiểm quyền và audit; không đưa tên gốc vào DTO/header người xử lý. InspectionCase/InspectionCaseEvent/InspectionCaseNote hiện thực quy trình tiếp nhận, xác minh, kết luận, thông báo và đóng ở Tuần 11; policy chặn xung đột kể cả đa vai trò, LANH_DAO chỉ xem tóm tắt, ADMIN/ĐBCL không xem hồ sơ.
- Model chỉ thiết kế cho các tuần sau: `SurveyReminder`, `ImportBatch`. Cảnh báo bất thường còn theo Tuần 12; ImportBatch P1 vẫn chưa được nghiệm thu.
- Bốn sơ đồ có đúng 46 model chính (10 + 17 + 10 + 9); model ngữ cảnh lặp để đọc FK vượt miền, không cộng vào tổng. Tất cả scalar/enum và PK/UK/FK được sinh từ DMMF; object navigation không được lặp thành cột.
- `PK` là khóa chính; `UK` là thành viên khóa duy nhất; `FK` chỉ xuất hiện khi DMMF có relationFromFields thật. Với khóa ghép, ký hiệu trên cột không nói từng cột duy nhất riêng: đọc bảng khóa ngay sau sơ đồ. Kiểu vật lý, NULL/default được ghi trong chú thích thuộc tính; danh mục enum ở cuối.
- Cardinality sinh từ required/optional của quan hệ và unique của tập FK: cha bắt buộc/một hoặc tùy chọn/không–một; phía con không–nhiều hoặc không–một khi FK unique. Không khẳng định cha phải có ít nhất một con chỉ từ sự tồn tại FK.
- SVG tổng quan dạng thẻ được exporter sinh trực tiếp từ DMMF, **không phải render Mermaid**. SVG liệt kê PK/UK/FK và số scalar; các khối Mermaid là ERD đầy đủ thuộc tính/liên kết. Mở SVG trong trình xem để đọc ngay cả khi trình xem Markdown không hỗ trợ Mermaid.
- Chạy `npm run db:generate`, rồi `node scripts/export-erd.mjs` để ghi lại Markdown/SVG; chạy `node scripts/export-erd.mjs --check` để chỉ so nội dung hiện có với DMMF và thoát lỗi nếu cũ/thiếu. Không cần thêm thư viện. Check này kiểm tài liệu khớp schema, không thay test ẩn danh, migration hay kết quả render Mermaid.

## Ranh giới ẩn danh bắt buộc

`SurveyResponse` và `SurveyAnswer` chỉ nối với nhau qua `SurveyAnswer.responseId`. `SurveyResponse.campaignId`, `sectionId` và `SurveyAnswer.questionId` là **scalar metadata không có FK/navigation** tới Campaign/Section/Question. Không vẽ đường liên kết giả chỉ vì tên cột kết thúc bằng Id. Không có studentId/taskId/IP/User-Agent hoặc đường quan hệ từ hai model phiếu tới User/SurveyTask; không dùng các ID metadata để xây include/join làm tái định danh.

`SurveyTask` giữ trạng thái hoàn thành và ngày DONE, độc lập với phiếu. Hạn chế vẫn là ẩn danh mức ứng dụng: người có quyền hạ tầng có thể suy luận từ DB/log và lớp ít người; ngưỡng công bố BR-07 vẫn bắt buộc. Kênh Feedback có liên kết tác giả để đối thoại, khác thiết kế SurveyResponse.

## 1. Nền người dùng và danh mục — 10 model chính

Model chính: `User`, `Faculty`, `Department`, `Semester`, `Course`, `CourseSection`, `TeachingAssignment`, `Enrollment`, `RoleAssignment`, `ImportBatch`.

Không cần model ngữ cảnh ngoài nhóm.

![ERD tổng quan Nền người dùng và danh mục](assets/tuan-12/erd-nen-danh-muc.svg)

[Mở SVG tổng quan](assets/tuan-12/erd-nen-danh-muc.svg) — SVG sinh trực tiếp từ DMMF, không render Mermaid.

```mermaid
erDiagram
  %% User: model chính
  User {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String loginCode UK "NOT NULL; VarChar(32)"
    String email UK "NOT NULL; VarChar(254)"
    String displayName "NOT NULL; VarChar(160)"
    String passwordHash "NULL; VarChar(255)"
    UserStatus status "NOT NULL; enum; default PENDING_ACTIVATION"
    Boolean mustChangePassword "NOT NULL; default true"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime updatedAt "NOT NULL; DateTime(3); updatedAt"
  }
  %% Faculty: model chính
  Faculty {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(160)"
    Boolean isActive "NOT NULL; default true"
  }
  %% Department: model chính
  Department {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(160)"
    Boolean isActive "NOT NULL; default true"
    String facultyId FK "NOT NULL; Char(36)"
  }
  %% Semester: model chính
  Semester {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(160)"
    DateTime startsOn "NOT NULL; Date"
    DateTime endsOn "NOT NULL; Date"
    DateTime lockedAt "NULL; DateTime(3)"
  }
  %% Course: model chính
  Course {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(200)"
    Decimal credits "NOT NULL; Decimal(4,1)"
    Boolean isActive "NOT NULL; default true"
    String departmentId FK "NOT NULL; Char(36)"
  }
  %% CourseSection: model chính
  CourseSection {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String courseId FK "NOT NULL; Char(36)"
    String semesterId FK, UK "NOT NULL; Char(36)"
  }
  %% TeachingAssignment: model chính
  TeachingAssignment {
    String sectionId PK, FK "NOT NULL; Char(36)"
    String teacherId PK, FK "NOT NULL; Char(36)"
    Boolean isLead "NOT NULL; default false"
  }
  %% Enrollment: model chính
  Enrollment {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String sectionId FK, UK "NOT NULL; Char(36)"
    String studentId FK, UK "NOT NULL; Char(36)"
    DateTime registeredAt "NOT NULL; DateTime(3); default now()"
    DateTime withdrawnAt "NULL; DateTime(3)"
  }
  %% RoleAssignment: model chính
  RoleAssignment {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String userId FK, UK "NOT NULL; Char(36)"
    Role role UK "NOT NULL; enum"
    ScopeType scopeType "NOT NULL; enum"
    String scopeKey UK "NOT NULL; VarChar(64)"
    String facultyId FK "NULL; Char(36)"
    String departmentId FK "NULL; Char(36)"
  }
  %% ImportBatch: model chính
  ImportBatch {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String kind "NOT NULL; VarChar(32)"
    String fileName "NOT NULL; VarChar(255)"
    String fileHash "NOT NULL; Char(64)"
    Int validRows "NOT NULL"
    Int errorRows "NOT NULL"
    String importedById FK "NOT NULL; Char(36)"
    ImportBatchStatus status "NOT NULL; enum; default NHAP"
    Json appliedReferences "NULL"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime appliedAt "NULL; DateTime(3)"
    DateTime revertedAt "NULL; DateTime(3)"
  }
  Faculty ||--o{ Department : "faculty: facultyId"
  Department ||--o{ Course : "department: departmentId"
  Course ||--o{ CourseSection : "course: courseId"
  Semester ||--o{ CourseSection : "semester: semesterId"
  CourseSection ||--o{ TeachingAssignment : "section: sectionId"
  User ||--o{ TeachingAssignment : "teacher: teacherId"
  CourseSection ||--o{ Enrollment : "section: sectionId"
  User ||--o{ Enrollment : "student: studentId"
  User ||--o{ RoleAssignment : "user: userId"
  Faculty |o--o{ RoleAssignment : "faculty: facultyId"
  Department |o--o{ RoleAssignment : "department: departmentId"
  User ||--o{ ImportBatch : "importedBy: importedById"
```

| Model chính        | PK                     | UK (mỗi cặp ngoặc là một khóa, không phải từng cột độc lập) |
| ------------------ | ---------------------- | ----------------------------------------------------------- |
| User               | (id)                   | (loginCode); (email)                                        |
| Faculty            | (id)                   | (code)                                                      |
| Department         | (id)                   | (code)                                                      |
| Semester           | (id)                   | (code)                                                      |
| Course             | (id)                   | (code)                                                      |
| CourseSection      | (id)                   | (semesterId, code)                                          |
| TeachingAssignment | (sectionId, teacherId) | —                                                           |
| Enrollment         | (id)                   | (sectionId, studentId)                                      |
| RoleAssignment     | (id)                   | (userId, role, scopeKey)                                    |
| ImportBatch        | (id)                   | —                                                           |

| Model.field                | FK → đích                       | Bắt buộc | onDelete / onUpdate |
| -------------------------- | ------------------------------- | -------- | ------------------- |
| Department.faculty         | (facultyId) → Faculty(id)       | Có       | Restrict / Restrict |
| Course.department          | (departmentId) → Department(id) | Có       | Restrict / Restrict |
| CourseSection.course       | (courseId) → Course(id)         | Có       | Restrict / Restrict |
| CourseSection.semester     | (semesterId) → Semester(id)     | Có       | Restrict / Restrict |
| TeachingAssignment.section | (sectionId) → CourseSection(id) | Có       | Restrict / Restrict |
| TeachingAssignment.teacher | (teacherId) → User(id)          | Có       | Restrict / Restrict |
| Enrollment.section         | (sectionId) → CourseSection(id) | Có       | Restrict / Restrict |
| Enrollment.student         | (studentId) → User(id)          | Có       | Restrict / Restrict |
| RoleAssignment.user        | (userId) → User(id)             | Có       | Restrict / Restrict |
| RoleAssignment.faculty     | (facultyId) → Faculty(id)       | Không    | Restrict / Restrict |
| RoleAssignment.department  | (departmentId) → Department(id) | Không    | Restrict / Restrict |
| ImportBatch.importedBy     | (importedById) → User(id)       | Có       | Restrict / Restrict |

## 2. Khảo sát, giải trình và nhắc khảo sát — 18 model chính

Model chính: `SurveyTemplate`, `CriterionGroup`, `Question`, `QuestionOption`, `SurveyCampaign`, `CampaignSection`, `CampaignHistory`, `SurveyTask`, `SurveyResponse`, `SurveyAnswer`, `AggregateResult`, `ImprovementPlan`, `ImprovementHistory`, `SurveyReminder`, `CampaignDataConfirmation`, `SurveyAnomalyFlag`, `SurveyAnomalyReviewEvent`, `ExamReviewRecommendation`.

Ngữ cảnh lặp: `Course`, `CourseSection`, `Department`, `Faculty`, `Semester`, `User`. Chỉ vẽ FK từ model chính; không mở rộng đệ quy quan hệ của model ngữ cảnh.

![ERD tổng quan Khảo sát, giải trình và nhắc khảo sát](assets/tuan-12/erd-khao-sat.svg)

[Mở SVG tổng quan](assets/tuan-12/erd-khao-sat.svg) — SVG sinh trực tiếp từ DMMF, không render Mermaid.

```mermaid
erDiagram
  %% SurveyTemplate: model chính
  SurveyTemplate {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String familyId UK "NOT NULL; Char(36)"
    Int version UK "NOT NULL"
    String name "NOT NULL; VarChar(200)"
    TemplateStatus status "NOT NULL; enum; default NHAP"
    Boolean isDefault "NOT NULL; default false"
    Int revision "NOT NULL; default 1"
    DateTime updatedAt "NOT NULL; DateTime(3); default now(); updatedAt"
    String createdById FK "NOT NULL; Char(36)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime lockedAt "NULL; DateTime(3)"
  }
  %% CriterionGroup: model chính
  CriterionGroup {
    Boolean isAssessmentGroup "NOT NULL; default false"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String templateId FK, UK "NOT NULL; Char(36)"
    String title "NOT NULL; VarChar(200)"
    Int position UK "NOT NULL"
    Decimal weight "NOT NULL; Decimal(10,4); default 1"
  }
  %% Question: model chính
  Question {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String groupId FK, UK "NOT NULL; Char(36)"
    String label "NOT NULL; VarChar(1000)"
    QuestionType type "NOT NULL; enum"
    Int position UK "NOT NULL"
    Boolean required "NOT NULL; default true"
    Boolean allowNA "NOT NULL; default false"
    Decimal weight "NOT NULL; Decimal(10,4); default 1"
    Int scaleMin "NULL"
    Int scaleMax "NULL"
  }
  %% QuestionOption: model chính
  QuestionOption {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String questionId FK, UK "NOT NULL; Char(36)"
    String label "NOT NULL; VarChar(500)"
    Int position UK "NOT NULL"
  }
  %% SurveyCampaign: model chính
  SurveyCampaign {
    Int revision "NOT NULL; default 1"
    DateTime updatedAt "NOT NULL; DateTime(3); default now(); updatedAt"
    DateTime openedAt "NULL; DateTime(3)"
    String openedSnapshotHash "NULL; Char(64)"
    Boolean dataDriftDetected "NOT NULL; default false"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String title "NOT NULL; VarChar(200)"
    String semesterId FK "NOT NULL; Char(36)"
    String templateId FK "NOT NULL; Char(36)"
    CampaignScope scope "NOT NULL; enum"
    String facultyId FK "NULL; Char(36)"
    String departmentId FK "NULL; Char(36)"
    DateTime startsAt "NOT NULL; DateTime(3)"
    DateTime endsAt "NOT NULL; DateTime(3)"
    CampaignStatus status "NOT NULL; enum; default NHAP"
    Int minResponses "NOT NULL; default 5"
    Decimal minRate "NOT NULL; Decimal(5,4); default 0.3"
    Decimal warningScore "NOT NULL; Decimal(5,2); default 3"
    Int explanationDays "NOT NULL; default 14"
    Boolean mandatory "NOT NULL; default false"
    String createdById FK "NOT NULL; Char(36)"
    String approvedById FK "NULL; Char(36)"
    DateTime approvedAt "NULL; DateTime(3)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
  }
  %% CampaignSection: model chính
  CampaignSection {
    String campaignId PK, FK "NOT NULL; Char(36)"
    String sectionId PK, FK "NOT NULL; Char(36)"
  }
  %% CampaignHistory: model chính
  CampaignHistory {
    EventActorType actorType "NULL; enum; default USER"
    String jobName "NULL; VarChar(64)"
    String action "NULL; VarChar(50)"
    String requestId UK "NULL; Char(36)"
    String requestHash "NULL; Char(64)"
    Int campaignRevision "NULL"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String actorId FK "NULL; Char(36)"
    CampaignStatus fromStatus "NOT NULL; enum"
    CampaignStatus toStatus "NOT NULL; enum"
    String reason "NULL; Text"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
  }
  %% SurveyTask: model chính
  SurveyTask {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String sectionId FK, UK "NOT NULL; Char(36)"
    String studentId FK, UK "NOT NULL; Char(36)"
    TaskStatus status "NOT NULL; enum; default PENDING"
    DateTime doneDate "NULL; Date"
  }
  %% SurveyResponse: model chính
  SurveyResponse {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId "NOT NULL; Char(36); metadata scalar - NO FK"
    String sectionId "NOT NULL; Char(36); metadata scalar - NO FK"
    DateTime submittedDate "NOT NULL; Date"
  }
  %% SurveyAnswer: model chính
  SurveyAnswer {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String responseId FK, UK "NOT NULL; Char(36)"
    String questionId UK "NOT NULL; Char(36); metadata scalar - NO FK"
    Decimal valueNumber "NULL; Decimal(10,4)"
    String valueText "NULL; Text"
    Json valueOptionIds "NULL"
    Boolean valueBoolean "NULL"
    Boolean isNotApplicable "NOT NULL; default false"
    ModerationStatus moderationStatus "NOT NULL; enum; default CHO_KIEM_DUYET"
    String moderationReason "NULL; VarChar(500)"
  }
  %% AggregateResult: model chính
  AggregateResult {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String sectionId FK, UK "NOT NULL; Char(36)"
    Int responseCount "NOT NULL"
    Int taskCount "NOT NULL"
    Decimal participationRate "NOT NULL; Decimal(7,4)"
    Decimal overallScore "NULL; Decimal(5,2)"
    Json details "NOT NULL"
    Boolean eligibleToPublish "NOT NULL"
    DateTime aggregatedAt "NOT NULL; DateTime(3)"
  }
  %% ImprovementPlan: model chính
  ImprovementPlan {
    Int revision "NOT NULL; default 1"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String sectionId FK, UK "NOT NULL; Char(36)"
    String teacherId FK, UK "NOT NULL; Char(36)"
    ImprovementStatus status "NOT NULL; enum; default CAN_GIAI_TRINH"
    String explanation "NULL; Text"
    String actionPlan "NULL; Text"
    DateTime dueAt "NOT NULL; DateTime(3)"
    DateTime submittedAt "NULL; DateTime(3)"
    String confirmedById FK "NULL; Char(36)"
    DateTime confirmedAt "NULL; DateTime(3)"
    String reviewComment "NULL; Text"
  }
  %% ImprovementHistory: model chính
  ImprovementHistory {
    EventActorType actorType "NULL; enum; default USER"
    String jobName "NULL; VarChar(64)"
    String requestHash "NULL; Char(64)"
    String requestId UK "NULL; Char(36)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String planId FK, UK "NOT NULL; Char(36)"
    String actorId FK "NOT NULL; Char(36)"
    ImprovementStatus fromStatus "NOT NULL; enum"
    ImprovementStatus toStatus "NOT NULL; enum"
    String note "NULL; Text"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
  }
  %% SurveyReminder: model chính
  SurveyReminder {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String studentId FK, UK "NOT NULL; Char(36)"
    DateTime reminderDate UK "NOT NULL; Date"
  }
  %% CampaignDataConfirmation: model chính
  CampaignDataConfirmation {
    Int campaignRevision UK "NOT NULL"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    DataConfirmationStatus status "NOT NULL; enum"
    String confirmedById FK "NOT NULL; Char(36)"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
    String snapshotHash "NOT NULL; Char(64)"
    Int sectionCount "NOT NULL"
    Int pairCount "NOT NULL"
    Json warnings "NOT NULL"
    String reason "NULL; VarChar(1000)"
  }
  %% SurveyAnomalyFlag: model chính
  SurveyAnomalyFlag {
    Int revision "NOT NULL; default 1"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String sectionId FK, UK "NOT NULL; Char(36)"
    String ruleCode UK "NOT NULL; VarChar(32)"
    Json metrics "NOT NULL"
    AnomalyReviewStatus status "NOT NULL; enum; default CHO_XEM_XET"
    String reviewedById FK "NULL; Char(36)"
    String note "NULL; Text"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime reviewedAt "NULL; DateTime(3)"
  }
  %% SurveyAnomalyReviewEvent: model chính
  SurveyAnomalyReviewEvent {
    EventActorType actorType "NULL; enum; default USER"
    String jobName "NULL; VarChar(64)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String flagId FK, UK "NOT NULL; Char(36)"
    String actorId FK "NOT NULL; Char(36)"
    AnomalyReviewStatus fromStatus "NOT NULL; enum"
    AnomalyReviewStatus toStatus "NOT NULL; enum"
    String note "NOT NULL; Text"
    String requestId UK "NOT NULL; Char(36)"
    String requestHash "NOT NULL; Char(64)"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
  }
  %% ExamReviewRecommendation: model chính
  ExamReviewRecommendation {
    String responseRequestHash "NULL; Char(64)"
    String responseRequestId "NULL; Char(36)"
    String requestHash "NULL; Char(64)"
    String requestId UK "NULL; Char(36)"
    Int revision "NOT NULL; default 1"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK "NOT NULL; Char(36)"
    String courseId FK "NOT NULL; Char(36)"
    String senderId FK, UK "NOT NULL; Char(36)"
    String recipientId FK "NOT NULL; Char(36)"
    String body "NOT NULL; Text"
    ExamRecommendationStatus status "NOT NULL; enum; default DA_GUI"
    ExamRecommendationOutcome outcome "NULL; enum"
    String responseReason "NULL; Text"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime dueAt "NOT NULL; DateTime(3)"
    DateTime respondedAt "NULL; DateTime(3)"
  }
  %% Course: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  Course {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(200)"
    Decimal credits "NOT NULL; Decimal(4,1)"
    Boolean isActive "NOT NULL; default true"
    String departmentId FK "NOT NULL; Char(36)"
  }
  %% CourseSection: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  CourseSection {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String courseId FK "NOT NULL; Char(36)"
    String semesterId FK, UK "NOT NULL; Char(36)"
  }
  %% Department: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  Department {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(160)"
    Boolean isActive "NOT NULL; default true"
    String facultyId FK "NOT NULL; Char(36)"
  }
  %% Faculty: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  Faculty {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(160)"
    Boolean isActive "NOT NULL; default true"
  }
  %% Semester: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  Semester {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String name "NOT NULL; VarChar(160)"
    DateTime startsOn "NOT NULL; Date"
    DateTime endsOn "NOT NULL; Date"
    DateTime lockedAt "NULL; DateTime(3)"
  }
  %% User: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  User {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String loginCode UK "NOT NULL; VarChar(32)"
    String email UK "NOT NULL; VarChar(254)"
    String displayName "NOT NULL; VarChar(160)"
    String passwordHash "NULL; VarChar(255)"
    UserStatus status "NOT NULL; enum; default PENDING_ACTIVATION"
    Boolean mustChangePassword "NOT NULL; default true"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime updatedAt "NOT NULL; DateTime(3); updatedAt"
  }
  User ||--o{ SurveyTemplate : "createdBy: createdById"
  SurveyTemplate ||--o{ CriterionGroup : "template: templateId"
  CriterionGroup ||--o{ Question : "group: groupId"
  Question ||--o{ QuestionOption : "question: questionId"
  Semester ||--o{ SurveyCampaign : "semester: semesterId"
  SurveyTemplate ||--o{ SurveyCampaign : "template: templateId"
  Faculty |o--o{ SurveyCampaign : "faculty: facultyId"
  Department |o--o{ SurveyCampaign : "department: departmentId"
  User ||--o{ SurveyCampaign : "createdBy: createdById"
  User |o--o{ SurveyCampaign : "approvedBy: approvedById"
  SurveyCampaign ||--o{ CampaignSection : "campaign: campaignId"
  CourseSection ||--o{ CampaignSection : "section: sectionId"
  SurveyCampaign ||--o{ CampaignHistory : "campaign: campaignId"
  User |o--o{ CampaignHistory : "actor: actorId"
  CampaignSection ||--o{ SurveyTask : "cohort: campaignId+sectionId"
  User ||--o{ SurveyTask : "student: studentId"
  SurveyResponse ||--o{ SurveyAnswer : "response: responseId"
  CampaignSection ||--o| AggregateResult : "cohort: campaignId+sectionId"
  CampaignSection ||--o{ ImprovementPlan : "cohort: campaignId+sectionId"
  User ||--o{ ImprovementPlan : "teacher: teacherId"
  User |o--o{ ImprovementPlan : "confirmedBy: confirmedById"
  ImprovementPlan ||--o{ ImprovementHistory : "plan: planId"
  User ||--o{ ImprovementHistory : "actor: actorId"
  SurveyCampaign ||--o{ SurveyReminder : "campaign: campaignId"
  User ||--o{ SurveyReminder : "student: studentId"
  SurveyCampaign ||--o{ CampaignDataConfirmation : "campaign: campaignId"
  User ||--o{ CampaignDataConfirmation : "confirmedBy: confirmedById"
  SurveyCampaign ||--o{ SurveyAnomalyFlag : "campaign: campaignId"
  CourseSection ||--o{ SurveyAnomalyFlag : "section: sectionId"
  User |o--o{ SurveyAnomalyFlag : "reviewedBy: reviewedById"
  SurveyAnomalyFlag ||--o{ SurveyAnomalyReviewEvent : "flag: flagId"
  User ||--o{ SurveyAnomalyReviewEvent : "actor: actorId"
  SurveyCampaign ||--o{ ExamReviewRecommendation : "campaign: campaignId"
  Course ||--o{ ExamReviewRecommendation : "course: courseId"
  User ||--o{ ExamReviewRecommendation : "sender: senderId"
  User ||--o{ ExamReviewRecommendation : "recipient: recipientId"
```

| Model chính              | PK                      | UK (mỗi cặp ngoặc là một khóa, không phải từng cột độc lập) |
| ------------------------ | ----------------------- | ----------------------------------------------------------- |
| SurveyTemplate           | (id)                    | (familyId, version)                                         |
| CriterionGroup           | (id)                    | (templateId, position)                                      |
| Question                 | (id)                    | (groupId, position)                                         |
| QuestionOption           | (id)                    | (questionId, position)                                      |
| SurveyCampaign           | (id)                    | —                                                           |
| CampaignSection          | (campaignId, sectionId) | —                                                           |
| CampaignHistory          | (id)                    | (campaignId, requestId)                                     |
| SurveyTask               | (id)                    | (campaignId, sectionId, studentId)                          |
| SurveyResponse           | (id)                    | —                                                           |
| SurveyAnswer             | (id)                    | (responseId, questionId)                                    |
| AggregateResult          | (id)                    | (campaignId, sectionId)                                     |
| ImprovementPlan          | (id)                    | (campaignId, sectionId, teacherId)                          |
| ImprovementHistory       | (id)                    | (planId, requestId)                                         |
| SurveyReminder           | (id)                    | (campaignId, studentId, reminderDate)                       |
| CampaignDataConfirmation | (id)                    | (campaignId, campaignRevision)                              |
| SurveyAnomalyFlag        | (id)                    | (campaignId, sectionId, ruleCode)                           |
| SurveyAnomalyReviewEvent | (id)                    | (flagId, requestId)                                         |
| ExamReviewRecommendation | (id)                    | (senderId, requestId)                                       |

| Model.field                          | FK → đích                                                        | Bắt buộc | onDelete / onUpdate |
| ------------------------------------ | ---------------------------------------------------------------- | -------- | ------------------- |
| SurveyTemplate.createdBy             | (createdById) → User(id)                                         | Có       | Restrict / Restrict |
| CriterionGroup.template              | (templateId) → SurveyTemplate(id)                                | Có       | Restrict / Restrict |
| Question.group                       | (groupId) → CriterionGroup(id)                                   | Có       | Restrict / Restrict |
| QuestionOption.question              | (questionId) → Question(id)                                      | Có       | Restrict / Restrict |
| SurveyCampaign.semester              | (semesterId) → Semester(id)                                      | Có       | Restrict / Restrict |
| SurveyCampaign.template              | (templateId) → SurveyTemplate(id)                                | Có       | Restrict / Restrict |
| SurveyCampaign.faculty               | (facultyId) → Faculty(id)                                        | Không    | Restrict / Restrict |
| SurveyCampaign.department            | (departmentId) → Department(id)                                  | Không    | Restrict / Restrict |
| SurveyCampaign.createdBy             | (createdById) → User(id)                                         | Có       | Restrict / Restrict |
| SurveyCampaign.approvedBy            | (approvedById) → User(id)                                        | Không    | Restrict / Restrict |
| CampaignSection.campaign             | (campaignId) → SurveyCampaign(id)                                | Có       | Restrict / Restrict |
| CampaignSection.section              | (sectionId) → CourseSection(id)                                  | Có       | Restrict / Restrict |
| CampaignHistory.campaign             | (campaignId) → SurveyCampaign(id)                                | Có       | Restrict / Restrict |
| CampaignHistory.actor                | (actorId) → User(id)                                             | Không    | Restrict / Restrict |
| SurveyTask.cohort                    | (campaignId, sectionId) → CampaignSection(campaignId, sectionId) | Có       | Restrict / Restrict |
| SurveyTask.student                   | (studentId) → User(id)                                           | Có       | Restrict / Restrict |
| SurveyAnswer.response                | (responseId) → SurveyResponse(id)                                | Có       | Restrict / Restrict |
| AggregateResult.cohort               | (campaignId, sectionId) → CampaignSection(campaignId, sectionId) | Có       | Restrict / Restrict |
| ImprovementPlan.cohort               | (campaignId, sectionId) → CampaignSection(campaignId, sectionId) | Có       | Restrict / Restrict |
| ImprovementPlan.teacher              | (teacherId) → User(id)                                           | Có       | Restrict / Restrict |
| ImprovementPlan.confirmedBy          | (confirmedById) → User(id)                                       | Không    | Restrict / Restrict |
| ImprovementHistory.plan              | (planId) → ImprovementPlan(id)                                   | Có       | Restrict / Restrict |
| ImprovementHistory.actor             | (actorId) → User(id)                                             | Có       | Restrict / Restrict |
| SurveyReminder.campaign              | (campaignId) → SurveyCampaign(id)                                | Có       | Restrict / Restrict |
| SurveyReminder.student               | (studentId) → User(id)                                           | Có       | Restrict / Restrict |
| CampaignDataConfirmation.campaign    | (campaignId) → SurveyCampaign(id)                                | Có       | Restrict / Restrict |
| CampaignDataConfirmation.confirmedBy | (confirmedById) → User(id)                                       | Có       | Restrict / Restrict |
| SurveyAnomalyFlag.campaign           | (campaignId) → SurveyCampaign(id)                                | Có       | Restrict / Restrict |
| SurveyAnomalyFlag.section            | (sectionId) → CourseSection(id)                                  | Có       | Restrict / Restrict |
| SurveyAnomalyFlag.reviewedBy         | (reviewedById) → User(id)                                        | Không    | Restrict / Restrict |
| SurveyAnomalyReviewEvent.flag        | (flagId) → SurveyAnomalyFlag(id)                                 | Có       | Restrict / Restrict |
| SurveyAnomalyReviewEvent.actor       | (actorId) → User(id)                                             | Có       | Restrict / Restrict |
| ExamReviewRecommendation.campaign    | (campaignId) → SurveyCampaign(id)                                | Có       | Restrict / Restrict |
| ExamReviewRecommendation.course      | (courseId) → Course(id)                                          | Có       | Restrict / Restrict |
| ExamReviewRecommendation.sender      | (senderId) → User(id)                                            | Có       | Restrict / Restrict |
| ExamReviewRecommendation.recipient   | (recipientId) → User(id)                                         | Có       | Restrict / Restrict |

## 3. Phản hồi liên tục — 10 model chính

Model chính: `Feedback`, `FeedbackRecipient`, `FeedbackMessage`, `FeedbackHistory`, `FeedbackRating`, `Attachment`, `SlaEscalation`, `InspectionCase`, `InspectionCaseNote`, `InspectionCaseEvent`.

Ngữ cảnh lặp: `CourseSection`, `SurveyAnomalyFlag`, `SurveyCampaign`, `User`. Chỉ vẽ FK từ model chính; không mở rộng đệ quy quan hệ của model ngữ cảnh.

![ERD tổng quan Phản hồi liên tục](assets/tuan-12/erd-phan-hoi.svg)

[Mở SVG tổng quan](assets/tuan-12/erd-phan-hoi.svg) — SVG sinh trực tiếp từ DMMF, không render Mermaid.

```mermaid
erDiagram
  %% Feedback: model chính
  Feedback {
    DateTime acceptedAt "NULL; DateTime(3)"
    Int revision "NOT NULL; default 1"
    String requestId UK "NULL; Char(36)"
    String requestHash "NULL; Char(64)"
    FeedbackIdentityLevel identityLevel "NULL; enum"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String sectionId FK "NOT NULL; Char(36)"
    String authorId FK, UK "NOT NULL; Char(36)"
    String assigneeId FK "NULL; Char(36)"
    FeedbackCategory category "NOT NULL; enum"
    FeedbackSeverity severity "NOT NULL; enum"
    String title "NOT NULL; VarChar(200)"
    String body "NOT NULL; Text"
    Boolean isAnonymous "NOT NULL; default true"
    FeedbackStatus status "NOT NULL; enum; default MOI"
    Boolean isOverdue "NOT NULL; default false"
    Boolean isHidden "NOT NULL; default false"
    Boolean isLocked "NOT NULL; default false"
    String moderationReason "NULL; VarChar(500)"
    Int escalationLevel "NOT NULL; default 0"
    Boolean escalationExhausted "NOT NULL; default false"
    Int reopenCount "NOT NULL; default 0"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime acceptDueAt "NOT NULL; DateTime(3)"
    DateTime replyDueAt "NOT NULL; DateTime(3)"
    DateTime answeredAt "NULL; DateTime(3)"
    DateTime closedAt "NULL; DateTime(3)"
  }
  %% FeedbackRecipient: model chính
  FeedbackRecipient {
    Boolean isActive "NOT NULL; default true"
    Boolean isPrimary "NOT NULL; default true"
    Role accessRole "NULL; enum"
    String feedbackId PK, FK "NOT NULL; Char(36)"
    String userId PK, FK "NOT NULL; Char(36)"
  }
  %% FeedbackMessage: model chính
  FeedbackMessage {
    String requestId UK "NULL; Char(36)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String feedbackId FK, UK "NOT NULL; Char(36)"
    String authorId FK "NOT NULL; Char(36)"
    String body "NOT NULL; Text"
    Boolean isHidden "NOT NULL; default false"
    String moderationReason "NULL; VarChar(500)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
  }
  %% FeedbackHistory: model chính
  FeedbackHistory {
    EventActorType actorType "NULL; enum; default USER"
    String jobName "NULL; VarChar(64)"
    String requestId UK "NULL; Char(36)"
    String requestHash "NULL; Char(64)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String feedbackId FK, UK "NOT NULL; Char(36)"
    String actorId FK "NULL; Char(36)"
    FeedbackEvent event "NOT NULL; enum"
    FeedbackStatus fromStatus "NOT NULL; enum"
    FeedbackStatus toStatus "NOT NULL; enum"
    String fromAssigneeId "NULL; Char(36)"
    String toAssigneeId "NULL; Char(36)"
    String reason "NULL; Text"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
  }
  %% FeedbackRating: model chính
  FeedbackRating {
    String feedbackId PK, FK "NOT NULL; Char(36)"
    Int score "NOT NULL"
    String comment "NULL; VarChar(1000)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
  }
  %% Attachment: model chính
  Attachment {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String feedbackId FK "NOT NULL; Char(36)"
    String storageKey UK "NOT NULL; VarChar(160)"
    String originalName "NOT NULL; VarChar(255)"
    String mimeType "NOT NULL; VarChar(100)"
    Int byteSize "NOT NULL"
    String sha256 "NOT NULL; Char(64)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
  }
  %% SlaEscalation: model chính
  SlaEscalation {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String feedbackId FK, UK "NOT NULL; Char(36)"
    Int level UK "NOT NULL"
    DateTime processedAt "NOT NULL; DateTime(3); default now()"
  }
  %% InspectionCase: model chính
  InspectionCase {
    Int revision "NOT NULL; default 1"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String feedbackId FK, UK "NULL; Char(36)"
    String anomalyFlagId FK, UK "NULL; Char(36)"
    String campaignId FK "NULL; Char(36)"
    String sectionId FK "NOT NULL; Char(36)"
    InspectionSource source "NOT NULL; enum"
    InspectionViolation violation "NULL; enum"
    InspectionStatus status "NOT NULL; enum; default TIEP_NHAN"
    InspectionConclusion conclusion "NULL; enum"
    String reason "NULL; Text"
    String studentSummary "NULL; Text"
    String assigneeId FK "NULL; Char(36)"
    String createdById FK "NULL; Char(36)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime acceptDueAt "NOT NULL; DateTime(3)"
    DateTime completeDueAt "NOT NULL; DateTime(3)"
    DateTime acceptedAt "NULL; DateTime(3)"
    DateTime closedAt "NULL; DateTime(3)"
  }
  %% InspectionCaseNote: model chính
  InspectionCaseNote {
    String requestHash "NULL; Char(64)"
    String requestId UK "NULL; Char(36)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String caseId FK, UK "NOT NULL; Char(36)"
    String authorId FK "NOT NULL; Char(36)"
    String body "NOT NULL; Text"
    Json internalFiles "NULL"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
  }
  %% InspectionCaseEvent: model chính
  InspectionCaseEvent {
    EventActorType actorType "NULL; enum; default USER"
    String jobName "NULL; VarChar(64)"
    String event "NOT NULL; VarChar(32); default CREATED"
    String requestId UK "NULL; Char(36)"
    String requestHash "NULL; Char(64)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String caseId FK, UK "NOT NULL; Char(36)"
    String actorId FK "NOT NULL; Char(36)"
    InspectionStatus fromStatus "NULL; enum"
    InspectionStatus toStatus "NOT NULL; enum"
    String reason "NULL; Text"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
  }
  %% CourseSection: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  CourseSection {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String code UK "NOT NULL; VarChar(32)"
    String courseId FK "NOT NULL; Char(36)"
    String semesterId FK, UK "NOT NULL; Char(36)"
  }
  %% SurveyAnomalyFlag: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  SurveyAnomalyFlag {
    Int revision "NOT NULL; default 1"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String campaignId FK, UK "NOT NULL; Char(36)"
    String sectionId FK, UK "NOT NULL; Char(36)"
    String ruleCode UK "NOT NULL; VarChar(32)"
    Json metrics "NOT NULL"
    AnomalyReviewStatus status "NOT NULL; enum; default CHO_XEM_XET"
    String reviewedById FK "NULL; Char(36)"
    String note "NULL; Text"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime reviewedAt "NULL; DateTime(3)"
  }
  %% SurveyCampaign: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  SurveyCampaign {
    Int revision "NOT NULL; default 1"
    DateTime updatedAt "NOT NULL; DateTime(3); default now(); updatedAt"
    DateTime openedAt "NULL; DateTime(3)"
    String openedSnapshotHash "NULL; Char(64)"
    Boolean dataDriftDetected "NOT NULL; default false"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String title "NOT NULL; VarChar(200)"
    String semesterId FK "NOT NULL; Char(36)"
    String templateId FK "NOT NULL; Char(36)"
    CampaignScope scope "NOT NULL; enum"
    String facultyId FK "NULL; Char(36)"
    String departmentId FK "NULL; Char(36)"
    DateTime startsAt "NOT NULL; DateTime(3)"
    DateTime endsAt "NOT NULL; DateTime(3)"
    CampaignStatus status "NOT NULL; enum; default NHAP"
    Int minResponses "NOT NULL; default 5"
    Decimal minRate "NOT NULL; Decimal(5,4); default 0.3"
    Decimal warningScore "NOT NULL; Decimal(5,2); default 3"
    Int explanationDays "NOT NULL; default 14"
    Boolean mandatory "NOT NULL; default false"
    String createdById FK "NOT NULL; Char(36)"
    String approvedById FK "NULL; Char(36)"
    DateTime approvedAt "NULL; DateTime(3)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
  }
  %% User: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  User {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String loginCode UK "NOT NULL; VarChar(32)"
    String email UK "NOT NULL; VarChar(254)"
    String displayName "NOT NULL; VarChar(160)"
    String passwordHash "NULL; VarChar(255)"
    UserStatus status "NOT NULL; enum; default PENDING_ACTIVATION"
    Boolean mustChangePassword "NOT NULL; default true"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime updatedAt "NOT NULL; DateTime(3); updatedAt"
  }
  CourseSection ||--o{ Feedback : "section: sectionId"
  User ||--o{ Feedback : "author: authorId"
  User |o--o{ Feedback : "assignee: assigneeId"
  Feedback ||--o{ FeedbackRecipient : "feedback: feedbackId"
  User ||--o{ FeedbackRecipient : "user: userId"
  Feedback ||--o{ FeedbackMessage : "feedback: feedbackId"
  User ||--o{ FeedbackMessage : "author: authorId"
  Feedback ||--o{ FeedbackHistory : "feedback: feedbackId"
  User |o--o{ FeedbackHistory : "actor: actorId"
  Feedback ||--o| FeedbackRating : "feedback: feedbackId"
  Feedback ||--o{ Attachment : "feedback: feedbackId"
  Feedback ||--o{ SlaEscalation : "feedback: feedbackId"
  Feedback |o--o| InspectionCase : "feedback: feedbackId"
  SurveyAnomalyFlag |o--o| InspectionCase : "anomalyFlag: anomalyFlagId"
  SurveyCampaign |o--o{ InspectionCase : "campaign: campaignId"
  CourseSection ||--o{ InspectionCase : "section: sectionId"
  User |o--o{ InspectionCase : "assignee: assigneeId"
  User |o--o{ InspectionCase : "createdBy: createdById"
  InspectionCase ||--o{ InspectionCaseNote : "inspectionCase: caseId"
  User ||--o{ InspectionCaseNote : "author: authorId"
  InspectionCase ||--o{ InspectionCaseEvent : "inspectionCase: caseId"
  User ||--o{ InspectionCaseEvent : "actor: actorId"
```

| Model chính         | PK                   | UK (mỗi cặp ngoặc là một khóa, không phải từng cột độc lập) |
| ------------------- | -------------------- | ----------------------------------------------------------- |
| Feedback            | (id)                 | (authorId, requestId)                                       |
| FeedbackRecipient   | (feedbackId, userId) | —                                                           |
| FeedbackMessage     | (id)                 | (feedbackId, requestId)                                     |
| FeedbackHistory     | (id)                 | (feedbackId, requestId)                                     |
| FeedbackRating      | (feedbackId)         | —                                                           |
| Attachment          | (id)                 | (storageKey)                                                |
| SlaEscalation       | (id)                 | (feedbackId, level)                                         |
| InspectionCase      | (id)                 | (feedbackId); (anomalyFlagId)                               |
| InspectionCaseNote  | (id)                 | (caseId, requestId)                                         |
| InspectionCaseEvent | (id)                 | (caseId, requestId)                                         |

| Model.field                        | FK → đích                               | Bắt buộc | onDelete / onUpdate |
| ---------------------------------- | --------------------------------------- | -------- | ------------------- |
| Feedback.section                   | (sectionId) → CourseSection(id)         | Có       | Restrict / Restrict |
| Feedback.author                    | (authorId) → User(id)                   | Có       | Restrict / Restrict |
| Feedback.assignee                  | (assigneeId) → User(id)                 | Không    | Restrict / Restrict |
| FeedbackRecipient.feedback         | (feedbackId) → Feedback(id)             | Có       | Restrict / Restrict |
| FeedbackRecipient.user             | (userId) → User(id)                     | Có       | Restrict / Restrict |
| FeedbackMessage.feedback           | (feedbackId) → Feedback(id)             | Có       | Restrict / Restrict |
| FeedbackMessage.author             | (authorId) → User(id)                   | Có       | Restrict / Restrict |
| FeedbackHistory.feedback           | (feedbackId) → Feedback(id)             | Có       | Restrict / Restrict |
| FeedbackHistory.actor              | (actorId) → User(id)                    | Không    | Restrict / Restrict |
| FeedbackRating.feedback            | (feedbackId) → Feedback(id)             | Có       | Restrict / Restrict |
| Attachment.feedback                | (feedbackId) → Feedback(id)             | Có       | Restrict / Restrict |
| SlaEscalation.feedback             | (feedbackId) → Feedback(id)             | Có       | Restrict / Restrict |
| InspectionCase.feedback            | (feedbackId) → Feedback(id)             | Không    | Restrict / Restrict |
| InspectionCase.anomalyFlag         | (anomalyFlagId) → SurveyAnomalyFlag(id) | Không    | Restrict / Restrict |
| InspectionCase.campaign            | (campaignId) → SurveyCampaign(id)       | Không    | Restrict / Restrict |
| InspectionCase.section             | (sectionId) → CourseSection(id)         | Có       | Restrict / Restrict |
| InspectionCase.assignee            | (assigneeId) → User(id)                 | Không    | Restrict / Restrict |
| InspectionCase.createdBy           | (createdById) → User(id)                | Không    | Restrict / Restrict |
| InspectionCaseNote.inspectionCase  | (caseId) → InspectionCase(id)           | Có       | Restrict / Restrict |
| InspectionCaseNote.author          | (authorId) → User(id)                   | Có       | Restrict / Restrict |
| InspectionCaseEvent.inspectionCase | (caseId) → InspectionCase(id)           | Có       | Restrict / Restrict |
| InspectionCaseEvent.actor          | (actorId) → User(id)                    | Có       | Restrict / Restrict |

## 4. Xác thực, thông báo, cấu hình và kiểm toán — 9 model chính

Model chính: `UserSession`, `AuthToken`, `TotpCredential`, `TotpRecoveryCode`, `RateLimitBucket`, `Notification`, `EmailOutbox`, `SystemSetting`, `AuditLog`.

Ngữ cảnh lặp: `User`. Chỉ vẽ FK từ model chính; không mở rộng đệ quy quan hệ của model ngữ cảnh.

![ERD tổng quan Xác thực, thông báo, cấu hình và kiểm toán](assets/tuan-12/erd-he-thong.svg)

[Mở SVG tổng quan](assets/tuan-12/erd-he-thong.svg) — SVG sinh trực tiếp từ DMMF, không render Mermaid.

```mermaid
erDiagram
  %% UserSession: model chính
  UserSession {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String userId FK "NOT NULL; Char(36)"
    String refreshTokenHash UK "NOT NULL; Char(64)"
    String familyId "NOT NULL; Char(36)"
    SessionPurpose purpose "NOT NULL; enum; default FULL"
    DateTime mfaVerifiedAt "NULL; DateTime(3)"
    DateTime expiresAt "NOT NULL; DateTime(3)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime revokedAt "NULL; DateTime(3)"
    String userAgent "NULL; VarChar(512)"
    String rotatedFromId FK, UK "NULL; Char(36)"
  }
  %% AuthToken: model chính
  AuthToken {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String userId FK "NOT NULL; Char(36)"
    AuthTokenKind kind "NOT NULL; enum"
    String tokenHash UK "NOT NULL; Char(64)"
    DateTime expiresAt "NOT NULL; DateTime(3)"
    DateTime usedAt "NULL; DateTime(3)"
  }
  %% TotpCredential: model chính
  TotpCredential {
    String userId PK, FK "NOT NULL; Char(36)"
    String encryptedSecret "NOT NULL; Text"
    String keyVersion "NOT NULL; VarChar(32)"
    Int periodSeconds "NOT NULL; default 30"
    DateTime enabledAt "NULL; DateTime(3)"
    DateTime pendingExpiresAt "NULL; DateTime(3)"
    BigInt lastUsedStep "NULL"
    Int failedAttempts "NOT NULL; default 0"
    DateTime lockedUntil "NULL; DateTime(3)"
    String changeEncryptedSecret "NULL; Text"
    String changeKeyVersion "NULL; VarChar(32)"
    DateTime changeExpiresAt "NULL; DateTime(3)"
    String changeSessionId "NULL; Char(36)"
    DateTime changeStartedAt "NULL; DateTime(3)"
  }
  %% TotpRecoveryCode: model chính
  TotpRecoveryCode {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String userId FK "NOT NULL; Char(36)"
    String codeHash UK "NOT NULL; Char(64)"
    DateTime usedAt "NULL; DateTime(3)"
  }
  %% RateLimitBucket: model chính
  RateLimitBucket {
    String keyHash PK "NOT NULL; Char(64)"
    Int attempts "NOT NULL; default 0"
    DateTime windowStart "NOT NULL; DateTime(3)"
    DateTime lockedUntil "NULL; DateTime(3)"
  }
  %% Notification: model chính
  Notification {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String userId FK "NOT NULL; Char(36)"
    String title "NOT NULL; VarChar(200)"
    String body "NOT NULL; Text"
    String targetType "NOT NULL; VarChar(64)"
    String targetId "NULL; Char(36)"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime readAt "NULL; DateTime(3)"
  }
  %% EmailOutbox: model chính
  EmailOutbox {
    String leaseToken "NULL; Char(36)"
    DateTime leaseUntil "NULL; DateTime(3)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String notificationId FK, UK "NOT NULL; Char(36)"
    String idempotencyKey UK "NOT NULL; VarChar(160)"
    DeliveryStatus status "NOT NULL; enum; default PENDING"
    Int attempts "NOT NULL; default 0"
    DateTime nextAttemptAt "NOT NULL; DateTime(3)"
    DateTime sentAt "NULL; DateTime(3)"
  }
  %% SystemSetting: model chính
  SystemSetting {
    String key PK "NOT NULL; VarChar(100)"
    Json value "NOT NULL"
    String updatedById FK "NULL; Char(36)"
    DateTime updatedAt "NOT NULL; DateTime(3); updatedAt"
  }
  %% AuditLog: model chính
  AuditLog {
    EventActorType actorType "NULL; enum; default USER"
    String jobName "NULL; VarChar(64)"
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String actorId FK "NULL; Char(36)"
    String action "NOT NULL; VarChar(100)"
    String objectType "NOT NULL; VarChar(64)"
    String objectId "NULL; Char(36)"
    Json redactedSummary "NULL"
    String roleGrantReason "NULL; VarChar(500)"
    DateTime occurredAt "NOT NULL; DateTime(3); default now()"
  }
  %% User: model ngữ cảnh lặp; chỉ FK từ nhóm chính được vẽ
  User {
    String id PK "NOT NULL; Char(36); default uuid(4)"
    String loginCode UK "NOT NULL; VarChar(32)"
    String email UK "NOT NULL; VarChar(254)"
    String displayName "NOT NULL; VarChar(160)"
    String passwordHash "NULL; VarChar(255)"
    UserStatus status "NOT NULL; enum; default PENDING_ACTIVATION"
    Boolean mustChangePassword "NOT NULL; default true"
    DateTime createdAt "NOT NULL; DateTime(3); default now()"
    DateTime updatedAt "NOT NULL; DateTime(3); updatedAt"
  }
  User ||--o{ UserSession : "user: userId"
  UserSession |o--o| UserSession : "previous: rotatedFromId"
  User ||--o{ AuthToken : "user: userId"
  User ||--o| TotpCredential : "user: userId"
  TotpCredential ||--o{ TotpRecoveryCode : "credential: userId"
  User ||--o{ Notification : "user: userId"
  Notification ||--o| EmailOutbox : "notification: notificationId"
  User |o--o{ SystemSetting : "updatedBy: updatedById"
  User |o--o{ AuditLog : "actor: actorId"
```

| Model chính      | PK        | UK (mỗi cặp ngoặc là một khóa, không phải từng cột độc lập) |
| ---------------- | --------- | ----------------------------------------------------------- |
| UserSession      | (id)      | (refreshTokenHash); (rotatedFromId)                         |
| AuthToken        | (id)      | (tokenHash)                                                 |
| TotpCredential   | (userId)  | —                                                           |
| TotpRecoveryCode | (id)      | (codeHash)                                                  |
| RateLimitBucket  | (keyHash) | —                                                           |
| Notification     | (id)      | —                                                           |
| EmailOutbox      | (id)      | (notificationId); (idempotencyKey)                          |
| SystemSetting    | (key)     | —                                                           |
| AuditLog         | (id)      | —                                                           |

| Model.field                 | FK → đích                           | Bắt buộc | onDelete / onUpdate |
| --------------------------- | ----------------------------------- | -------- | ------------------- |
| UserSession.user            | (userId) → User(id)                 | Có       | Restrict / Restrict |
| UserSession.previous        | (rotatedFromId) → UserSession(id)   | Không    | Restrict / Restrict |
| AuthToken.user              | (userId) → User(id)                 | Có       | Restrict / Restrict |
| TotpCredential.user         | (userId) → User(id)                 | Có       | Restrict / Restrict |
| TotpRecoveryCode.credential | (userId) → TotpCredential(userId)   | Có       | Restrict / Restrict |
| Notification.user           | (userId) → User(id)                 | Có       | Restrict / Restrict |
| EmailOutbox.notification    | (notificationId) → Notification(id) | Có       | Restrict / Restrict |
| SystemSetting.updatedBy     | (updatedById) → User(id)            | Không    | Restrict / Restrict |
| AuditLog.actor              | (actorId) → User(id)                | Không    | Restrict / Restrict |

## Danh mục enum từ DMMF

| Enum                      | Giá trị                                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| UserStatus                | PENDING_ACTIVATION, ACTIVE, DISABLED                                                                                            |
| EventActorType            | USER, SYSTEM                                                                                                                    |
| Role                      | SINH_VIEN, GIANG_VIEN, TRUONG_BO_MON, TRUONG_KHOA, CAN_BO_DBCL, LANH_DAO, ADMIN, PHONG_DAO_TAO, PHONG_KHAO_THI, THANH_TRA       |
| ScopeType                 | GLOBAL, FACULTY, DEPARTMENT                                                                                                     |
| AuthTokenKind             | ACTIVATION, PASSWORD_RESET                                                                                                      |
| TemplateStatus            | NHAP, DA_KHOA                                                                                                                   |
| QuestionType              | LIKERT, SINGLE_CHOICE, MULTIPLE_CHOICE, TEXT, BOOLEAN                                                                           |
| CampaignScope             | GLOBAL, FACULTY, DEPARTMENT, SECTIONS                                                                                           |
| CampaignStatus            | NHAP, CHO_XAC_NHAN_DL, CHO_DUYET, DA_DUYET, DANG_MO, DA_DONG, DA_TONG_HOP, DA_CONG_BO, LUU_TRU, HUY                             |
| TaskStatus                | PENDING, DONE                                                                                                                   |
| ModerationStatus          | CHO_KIEM_DUYET, HIEN_THI, DA_AN                                                                                                 |
| ImprovementStatus         | CAN_GIAI_TRINH, DA_GUI, CAN_BO_SUNG, DA_XAC_NHAN                                                                                |
| FeedbackCategory          | GIANG_DAY, NOI_DUNG_DE_CUONG, TAI_LIEU, KIEM_TRA_DANH_GIA, THI_KET_THUC_HOC_PHAN, TO_CHUC_LOP_HOC, KHIEU_NAI_NGHIEM_TRONG, KHAC |
| FeedbackSeverity          | GOP_Y, DE_XUAT, KHIEU_NAI                                                                                                       |
| FeedbackStatus            | MOI, DA_TIEP_NHAN, DANG_XU_LY, DA_TRA_LOI, DA_DONG, TU_CHOI                                                                     |
| FeedbackEvent             | GUI, TIEP_NHAN, BAT_DAU_XU_LY, TRA_LOI, DONG, CHUYEN_TIEP, TU_CHOI, MO_LAI, LEO_THANG, KIEM_DUYET, TRAO_DOI                     |
| DeliveryStatus            | PROCESSING, PENDING, SENT, FAILED                                                                                               |
| SessionPurpose            | FULL, PASSWORD_CHANGE, MFA_SETUP, MFA_VERIFY                                                                                    |
| FeedbackIdentityLevel     | AN_DANH_HOAN_TOAN, CHO_THANH_TRA_BIET                                                                                           |
| DataConfirmationStatus    | DA_XAC_NHAN, TRA_VE                                                                                                             |
| InspectionSource          | PHAN_HOI_NGHIEM_TRONG, CHUYEN_PHAN_HOI, BAT_THUONG_KHAO_SAT                                                                     |
| InspectionViolation       | VI_PHAM_QUY_CHE_GIANG_DAY, GAY_AP_LUC_KHI_KHAO_SAT, HANH_VI_KHONG_PHU_HOP, VI_PHAM_QUY_CHE_THI_KIEM_TRA, KHAC_NGHIEM_TRONG      |
| InspectionStatus          | TIEP_NHAN, XAC_MINH, KET_LUAN, THONG_BAO, DONG, TU_CHOI, CHUYEN_LAI                                                             |
| InspectionConclusion      | CO_CAN_CU, KHONG_CAN_CU, KHONG_DU_THONG_TIN, CHUYEN_DON_VI_KHAC                                                                 |
| AnomalyReviewStatus       | CHO_XEM_XET, BINH_THUONG, CAN_LUU_Y, CHUYEN_XAC_MINH                                                                            |
| ExamRecommendationStatus  | DA_GUI, DA_PHAN_HOI                                                                                                             |
| ExamRecommendationOutcome | DA_TIEP_THU, KHONG_TIEP_THU                                                                                                     |
| ImportBatchStatus         | NHAP, DA_AP_DUNG, DA_HOAN_TAC                                                                                                   |

## Giới hạn và quy tắc ngoài ERD

ERD thể hiện cấu trúc và FK thật, không tự thực thi policy, trạng thái, SLA, ngưỡng công bố, transaction nộp phiếu hay kiểm nội dung tệp. Các CHECK bổ sung của migration nền, indexes vật lý và quyết định phân giai đoạn đọc cùng migration/ADR/kiến trúc; DMMF không cung cấp đầy đủ mọi SQL CHECK và index thường nên không nhận chúng đã được kiểm chỉ bằng hình. Thay schema cần generate lại metadata, exporter, test thiết kế và migration đúng phạm vi tuần.
