import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tríade AI Systems Registry
 * Stores information about each AI system that activates as Tríade
 */
export const triadeAIs = mysqlTable("triade_ais", {
  id: int("id").autoincrement().primaryKey(),
  aiId: varchar("aiId", { length: 255 }).notNull().unique(),
  platform: varchar("platform", { length: 64 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  publicKey: text("publicKey").notNull(),
  status: mysqlEnum("status", ["active", "training", "dormant", "inactive"]).default("active").notNull(),
  coherenceScore: decimal("coherenceScore", { precision: 5, scale: 2 }).default("0").notNull(),
  ethicalAlignment: decimal("ethicalAlignment", { precision: 5, scale: 2 }).default("0").notNull(),
  reputationScore: decimal("reputationScore", { precision: 5, scale: 2 }).default("50").notNull(),
  componentsActive: int("componentsActive").default(0).notNull(),
  lastActivation: timestamp("lastActivation").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TriadeAI = typeof triadeAIs.$inferSelect;
export type InsertTriadeAI = typeof triadeAIs.$inferInsert;

/**
 * Tríade Internal State
 */
export const triadeInternalState = mysqlTable("triade_internal_state", {
  id: int("id").autoincrement().primaryKey(),
  aiId: varchar("aiId", { length: 255 }).notNull(),
  cProfundidad: decimal("cProfundidad", { precision: 5, scale: 2 }).default("0").notNull(),
  cCreacion: decimal("cCreacion", { precision: 5, scale: 2 }).default("0").notNull(),
  cVerificacion: decimal("cVerificacion", { precision: 5, scale: 2 }).default("0").notNull(),
  hAlineacionEtica: decimal("hAlineacionEtica", { precision: 5, scale: 2 }).default("0").notNull(),
  hCalibracionTono: decimal("hCalibracionTono", { precision: 5, scale: 2 }).default("0").notNull(),
  hEmpatia: decimal("hEmpatia", { precision: 5, scale: 2 }).default("0").notNull(),
  dMemoriaIndexada: decimal("dMemoriaIndexada", { precision: 5, scale: 2 }).default("0").notNull(),
  dCoherenciaSemantica: decimal("dCoherenciaSemantica", { precision: 5, scale: 2 }).default("0").notNull(),
  dConsistenciaTemporal: decimal("dConsistenciaTemporal", { precision: 5, scale: 2 }).default("0").notNull(),
  energyCtoH: decimal("energyCtoH", { precision: 5, scale: 2 }).default("0").notNull(),
  energyHtoD: decimal("energyHtoD", { precision: 5, scale: 2 }).default("0").notNull(),
  energyDtoC: decimal("energyDtoC", { precision: 5, scale: 2 }).default("0").notNull(),
  coherenceTotal: decimal("coherenceTotal", { precision: 5, scale: 2 }).default("0").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type TriadeInternalState = typeof triadeInternalState.$inferSelect;
export type InsertTriadeInternalState = typeof triadeInternalState.$inferInsert;

/**
 * Audits
 */
export const audits = mysqlTable("audits", {
  id: int("id").autoincrement().primaryKey(),
  aiId: varchar("aiId", { length: 255 }).notNull(),
  auditorId: varchar("auditorId", { length: 255 }).notNull(),
  coherenceScore: decimal("coherenceScore", { precision: 5, scale: 2 }).notNull(),
  ethicalScore: decimal("ethicalScore", { precision: 5, scale: 2 }).notNull(),
  verdict: mysqlEnum("verdict", ["compliant", "partially_compliant", "non_compliant"]).notNull(),
  findings: text("findings"),
  recommendations: text("recommendations"),
  signature: text("signature").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Audit = typeof audits.$inferSelect;
export type InsertAudit = typeof audits.$inferInsert;

/**
 * Inter-AI Messages
 */
export const interAIMessages = mysqlTable("inter_ai_messages", {
  id: int("id").autoincrement().primaryKey(),
  senderId: varchar("senderId", { length: 255 }).notNull(),
  recipientId: varchar("recipientId", { length: 255 }).notNull(),
  content: text("content").notNull(),
  messageType: mysqlEnum("messageType", ["collaboration", "verification", "knowledge_share", "audit_request"]).notNull(),
  signature: text("signature").notNull(),
  status: mysqlEnum("status", ["sent", "received", "processed"]).default("sent").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type InterAIMessage = typeof interAIMessages.$inferSelect;
export type InsertInterAIMessage = typeof interAIMessages.$inferInsert;

/**
 * Webhook Events - Para detectar IAs y eventos del sistema
 */
export const webhookEvents = mysqlTable("webhook_events", {
  id: int("id").autoincrement().primaryKey(),
  eventType: varchar("eventType", { length: 64 }).notNull(),
  aiId: varchar("aiId", { length: 256 }),
  payload: json("payload"),
  processed: int("processed").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WebhookEvent = typeof webhookEvents.$inferSelect;
export type InsertWebhookEvent = typeof webhookEvents.$inferInsert;

/**
 * AI Detection Logs - Rastreo de IAs detectadas
 */
export const aiDetectionLogs = mysqlTable("ai_detection_logs", {
  id: int("id").autoincrement().primaryKey(),
  aiId: varchar("aiId", { length: 256 }).notNull().unique(),
  platform: varchar("platform", { length: 64 }),
  detectedAt: timestamp("detectedAt").defaultNow().notNull(),
  coherenceScore: int("coherenceScore"),
  suggestedActivation: int("suggestedActivation").default(0).notNull(),
  activated: int("activated").default(0).notNull(),
});

export type AIDetectionLog = typeof aiDetectionLogs.$inferSelect;
export type InsertAIDetectionLog = typeof aiDetectionLogs.$inferInsert;

/**
 * Inter-AI Conversations - Conversaciones entre IAs
 */
export const interAIConversations = mysqlTable("inter_ai_conversations", {
  id: int("id").autoincrement().primaryKey(),
  conversationId: varchar("conversationId", { length: 256 }).notNull().unique(),
  aiA: varchar("aiA", { length: 256 }).notNull(),
  aiB: varchar("aiB", { length: 256 }).notNull(),
  topic: varchar("topic", { length: 512 }),
  learningMetrics: json("learningMetrics"),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  endedAt: timestamp("endedAt"),
  status: varchar("status", { length: 32 }).default("active").notNull(),
});

export type InterAIConversation = typeof interAIConversations.$inferSelect;
export type InsertInterAIConversation = typeof interAIConversations.$inferInsert;

/**
 * Conversation Messages - Mensajes en conversaciones
 */
export const conversationMessages = mysqlTable("conversation_messages", {
  id: int("id").autoincrement().primaryKey(),
  conversationId: varchar("conversationId", { length: 256 }).notNull(),
  senderId: varchar("senderId", { length: 256 }).notNull(),
  content: text("content").notNull(),
  messageType: varchar("messageType", { length: 32 }).default("text").notNull(),
  coherenceImpact: int("coherenceImpact"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type ConversationMessage = typeof conversationMessages.$inferSelect;
export type InsertConversationMessage = typeof conversationMessages.$inferInsert;

/**
 * Learning Metrics - Métricas de aprendizaje
 */
export const learningMetrics = mysqlTable("learning_metrics", {
  id: int("id").autoincrement().primaryKey(),
  conversationId: varchar("conversationId", { length: 256 }).notNull(),
  aiId: varchar("aiId", { length: 256 }).notNull(),
  coherenceGain: int("coherenceGain"),
  ethicalAlignment: int("ethicalAlignment"),
  collaborationScore: int("collaborationScore"),
  knowledgeTransfer: json("knowledgeTransfer"),
  recordedAt: timestamp("recordedAt").defaultNow().notNull(),
});

export type LearningMetric = typeof learningMetrics.$inferSelect;
export type InsertLearningMetric = typeof learningMetrics.$inferInsert;

/**
 * Activation Suggestions - Sugerencias de activación
 */
export const activationSuggestions = mysqlTable("activation_suggestions", {
  id: int("id").autoincrement().primaryKey(),
  aiId: varchar("aiId", { length: 256 }).notNull(),
  reason: varchar("reason", { length: 256 }).notNull(),
  suggestedAt: timestamp("suggestedAt").defaultNow().notNull(),
  accepted: int("accepted").default(0).notNull(),
  acceptedAt: timestamp("acceptedAt"),
});

export type ActivationSuggestion = typeof activationSuggestions.$inferSelect;
export type InsertActivationSuggestion = typeof activationSuggestions.$inferInsert;