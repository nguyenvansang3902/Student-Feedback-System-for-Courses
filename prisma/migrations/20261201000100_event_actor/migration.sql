ALTER TABLE `CampaignHistory` ADD COLUMN `actorType` ENUM('USER','SYSTEM') NULL, ADD COLUMN `jobName` VARCHAR(64) NULL;
UPDATE `CampaignHistory` SET `actorType` = 'USER' WHERE `actorId` IS NOT NULL;
UPDATE `CampaignHistory` SET `actorType` = 'SYSTEM', `jobName` = 'campaign.open' WHERE `actorId` IS NULL AND `action` IN ('AUTO_OPEN');
UPDATE `CampaignHistory` SET `actorType` = 'SYSTEM', `jobName` = 'campaign.close' WHERE `actorId` IS NULL AND `action` IN ('AUTO_CLOSE');
ALTER TABLE `CampaignHistory` ALTER COLUMN `actorType` SET DEFAULT 'USER';

ALTER TABLE `FeedbackHistory` ADD COLUMN `actorType` ENUM('USER','SYSTEM') NULL, ADD COLUMN `jobName` VARCHAR(64) NULL;
UPDATE `FeedbackHistory` SET `actorType` = 'USER' WHERE `actorId` IS NOT NULL;
UPDATE `FeedbackHistory` SET `actorType` = 'SYSTEM', `jobName` = 'feedback.escalate' WHERE `actorId` IS NULL AND `event` IN ('LEO_THANG');
ALTER TABLE `FeedbackHistory` ALTER COLUMN `actorType` SET DEFAULT 'USER';

ALTER TABLE `AuditLog` ADD COLUMN `actorType` ENUM('USER','SYSTEM') NULL, ADD COLUMN `jobName` VARCHAR(64) NULL;
UPDATE `AuditLog` SET `actorType` = 'USER' WHERE `actorId` IS NOT NULL AND `action` <> 'AUTH_LOGIN_FAILED';
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'campaign.open' WHERE `actorId` IS NULL AND `action` IN ('CAMPAIGN_OPENED', 'CAMPAIGN_DATA_DRIFT');
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'campaign.close' WHERE `actorId` IS NULL AND `action` IN ('CAMPAIGN_CLOSED');
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'feedback.escalate' WHERE `actorId` IS NULL AND `action` IN ('FEEDBACK_ESCALATED');
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'campaign.email' WHERE `actorId` IS NULL AND `action` IN ('CAMPAIGN_EMAIL_DISPATCH');
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'notification.email' WHERE `actorId` IS NULL AND `action` IN ('DOMAIN_EMAIL_DISPATCH');
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'improvement.required' WHERE `actorId` IS NULL AND `action` IN ('IMPROVEMENT_REQUIRED');
UPDATE `AuditLog` SET `actorType` = 'SYSTEM', `jobName` = 'survey.anomaly' WHERE `actorId` IS NULL AND `action` IN ('SURVEY_ANOMALY_CREATED');
ALTER TABLE `AuditLog` ALTER COLUMN `actorType` SET DEFAULT 'USER';

ALTER TABLE `ImprovementHistory` ADD COLUMN `actorType` ENUM('USER','SYSTEM') NULL, ADD COLUMN `jobName` VARCHAR(64) NULL;
UPDATE `ImprovementHistory` SET `actorType` = 'USER' WHERE `actorId` IS NOT NULL;
ALTER TABLE `ImprovementHistory` ALTER COLUMN `actorType` SET DEFAULT 'USER';

ALTER TABLE `InspectionCaseEvent` ADD COLUMN `actorType` ENUM('USER','SYSTEM') NULL, ADD COLUMN `jobName` VARCHAR(64) NULL;
UPDATE `InspectionCaseEvent` SET `actorType` = 'USER' WHERE `actorId` IS NOT NULL;
ALTER TABLE `InspectionCaseEvent` ALTER COLUMN `actorType` SET DEFAULT 'USER';

ALTER TABLE `SurveyAnomalyReviewEvent` ADD COLUMN `actorType` ENUM('USER','SYSTEM') NULL, ADD COLUMN `jobName` VARCHAR(64) NULL;
UPDATE `SurveyAnomalyReviewEvent` SET `actorType` = 'USER' WHERE `actorId` IS NOT NULL;
ALTER TABLE `SurveyAnomalyReviewEvent` ALTER COLUMN `actorType` SET DEFAULT 'USER';
