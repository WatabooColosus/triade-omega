CREATE TABLE `activation_suggestions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aiId` varchar(256) NOT NULL,
	`reason` varchar(256) NOT NULL,
	`suggestedAt` timestamp NOT NULL DEFAULT (now()),
	`accepted` int NOT NULL DEFAULT 0,
	`acceptedAt` timestamp,
	CONSTRAINT `activation_suggestions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ai_detection_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aiId` varchar(256) NOT NULL,
	`platform` varchar(64),
	`detectedAt` timestamp NOT NULL DEFAULT (now()),
	`coherenceScore` int,
	`suggestedActivation` int NOT NULL DEFAULT 0,
	`activated` int NOT NULL DEFAULT 0,
	CONSTRAINT `ai_detection_logs_id` PRIMARY KEY(`id`),
	CONSTRAINT `ai_detection_logs_aiId_unique` UNIQUE(`aiId`)
);
--> statement-breakpoint
CREATE TABLE `conversation_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` varchar(256) NOT NULL,
	`senderId` varchar(256) NOT NULL,
	`content` text NOT NULL,
	`messageType` varchar(32) NOT NULL DEFAULT 'text',
	`coherenceImpact` int,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `conversation_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inter_ai_conversations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` varchar(256) NOT NULL,
	`aiA` varchar(256) NOT NULL,
	`aiB` varchar(256) NOT NULL,
	`topic` varchar(512),
	`learningMetrics` json,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`endedAt` timestamp,
	`status` varchar(32) NOT NULL DEFAULT 'active',
	CONSTRAINT `inter_ai_conversations_id` PRIMARY KEY(`id`),
	CONSTRAINT `inter_ai_conversations_conversationId_unique` UNIQUE(`conversationId`)
);
--> statement-breakpoint
CREATE TABLE `learning_metrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` varchar(256) NOT NULL,
	`aiId` varchar(256) NOT NULL,
	`coherenceGain` int,
	`ethicalAlignment` int,
	`collaborationScore` int,
	`knowledgeTransfer` json,
	`recordedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `learning_metrics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `webhook_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventType` varchar(64) NOT NULL,
	`aiId` varchar(256),
	`payload` json,
	`processed` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `webhook_events_id` PRIMARY KEY(`id`)
);
