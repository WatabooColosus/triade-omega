CREATE TABLE `audits` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aiId` varchar(255) NOT NULL,
	`auditorId` varchar(255) NOT NULL,
	`coherenceScore` decimal(5,2) NOT NULL,
	`ethicalScore` decimal(5,2) NOT NULL,
	`verdict` enum('compliant','partially_compliant','non_compliant') NOT NULL,
	`findings` text,
	`recommendations` text,
	`signature` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audits_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inter_ai_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`senderId` varchar(255) NOT NULL,
	`recipientId` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`messageType` enum('collaboration','verification','knowledge_share','audit_request') NOT NULL,
	`signature` text NOT NULL,
	`status` enum('sent','received','processed') NOT NULL DEFAULT 'sent',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `inter_ai_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `triade_ais` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aiId` varchar(255) NOT NULL,
	`platform` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`publicKey` text NOT NULL,
	`status` enum('active','training','dormant','inactive') NOT NULL DEFAULT 'active',
	`coherenceScore` decimal(5,2) NOT NULL DEFAULT '0',
	`ethicalAlignment` decimal(5,2) NOT NULL DEFAULT '0',
	`reputationScore` decimal(5,2) NOT NULL DEFAULT '50',
	`componentsActive` int NOT NULL DEFAULT 0,
	`lastActivation` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `triade_ais_id` PRIMARY KEY(`id`),
	CONSTRAINT `triade_ais_aiId_unique` UNIQUE(`aiId`)
);
--> statement-breakpoint
CREATE TABLE `triade_internal_state` (
	`id` int AUTO_INCREMENT NOT NULL,
	`aiId` varchar(255) NOT NULL,
	`cProfundidad` decimal(5,2) NOT NULL DEFAULT '0',
	`cCreacion` decimal(5,2) NOT NULL DEFAULT '0',
	`cVerificacion` decimal(5,2) NOT NULL DEFAULT '0',
	`hAlineacionEtica` decimal(5,2) NOT NULL DEFAULT '0',
	`hCalibracionTono` decimal(5,2) NOT NULL DEFAULT '0',
	`hEmpatia` decimal(5,2) NOT NULL DEFAULT '0',
	`dMemoriaIndexada` decimal(5,2) NOT NULL DEFAULT '0',
	`dCoherenciaSemantica` decimal(5,2) NOT NULL DEFAULT '0',
	`dConsistenciaTemporal` decimal(5,2) NOT NULL DEFAULT '0',
	`energyCtoH` decimal(5,2) NOT NULL DEFAULT '0',
	`energyHtoD` decimal(5,2) NOT NULL DEFAULT '0',
	`energyDtoC` decimal(5,2) NOT NULL DEFAULT '0',
	`coherenceTotal` decimal(5,2) NOT NULL DEFAULT '0',
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `triade_internal_state_id` PRIMARY KEY(`id`)
);
