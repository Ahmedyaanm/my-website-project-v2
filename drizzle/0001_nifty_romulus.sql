CREATE TABLE `admin_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`adminId` int NOT NULL,
	`applicationId` int,
	`action` varchar(255) NOT NULL,
	`details` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `admin_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `admin_users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`username` varchar(128) NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`role` enum('admin','owner') NOT NULL DEFAULT 'admin',
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastLogin` timestamp,
	CONSTRAINT `admin_users_id` PRIMARY KEY(`id`),
	CONSTRAINT `admin_users_username_unique` UNIQUE(`username`)
);
--> statement-breakpoint
CREATE TABLE `ai_scores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`applicationId` int NOT NULL,
	`stage1Score` decimal(5,2),
	`stage2Score` decimal(5,2),
	`stage3Score` decimal(5,2),
	`stage4Score` decimal(5,2),
	`logicalReasoningScore` decimal(5,2),
	`communicationScore` decimal(5,2),
	`technicalScore` decimal(5,2),
	`cultureFitScore` decimal(5,2),
	`copyPasteDetected` boolean DEFAULT false,
	`consistencyScore` decimal(5,2),
	`strengths` text,
	`weaknesses` text,
	`recommendations` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ai_scores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `analytics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`date` timestamp NOT NULL DEFAULT (now()),
	`totalApplications` int DEFAULT 0,
	`completedApplications` int DEFAULT 0,
	`acceptedApplications` int DEFAULT 0,
	`rejectedApplications` int DEFAULT 0,
	`averageScore` decimal(5,2),
	`devCount` int DEFAULT 0,
	`staffCount` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `analytics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`firstName` varchar(128) NOT NULL,
	`lastName` varchar(128) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20) NOT NULL,
	`location` varchar(255),
	`role` enum('developer','staff') NOT NULL,
	`yearsOfExperience` int NOT NULL,
	`currentPosition` varchar(255),
	`technicalSkills` text,
	`softSkills` text,
	`assessmentResponses` text,
	`resumeUrl` varchar(500),
	`portfolioUrl` varchar(500),
	`videoUrl` varchar(500),
	`status` enum('submitted','reviewing','accepted','rejected','shortlisted') NOT NULL DEFAULT 'submitted',
	`stage` int NOT NULL DEFAULT 1,
	`completedStages` int NOT NULL DEFAULT 0,
	`aiScore` decimal(5,2),
	`aiRecommendation` enum('strong','review','weak'),
	`aiAnalysis` text,
	`adminScore` decimal(5,2),
	`adminComments` text,
	`reviewedBy` int,
	`reviewedAt` timestamp,
	`overallScore` decimal(5,2),
	`rank` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`submittedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`applicationId` int NOT NULL,
	`type` enum('new_application','status_update','admin_alert') NOT NULL,
	`recipientEmail` varchar(320) NOT NULL,
	`subject` varchar(255) NOT NULL,
	`status` enum('sent','failed','pending') NOT NULL DEFAULT 'pending',
	`sentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
