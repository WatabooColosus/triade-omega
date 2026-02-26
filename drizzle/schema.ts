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