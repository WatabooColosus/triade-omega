import { eq, desc } from "drizzle-orm";
import { getDb } from "./db";
import {
  webhookEvents,
  aiDetectionLogs,
  interAIConversations,
  conversationMessages,
  learningMetrics,
  activationSuggestions,
  InsertWebhookEvent,
  InsertAIDetectionLog,
  InsertInterAIConversation,
  InsertConversationMessage,
  InsertLearningMetric,
  InsertActivationSuggestion,
} from "../drizzle/schema";

/**
 * Webhook Events
 */
export async function createWebhookEvent(event: InsertWebhookEvent) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(webhookEvents).values(event);
}

export async function getUnprocessedWebhookEvents() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(webhookEvents)
    .where(eq(webhookEvents.processed, 0))
    .limit(10);
}

export async function markWebhookEventProcessed(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .update(webhookEvents)
    .set({ processed: 1 })
    .where(eq(webhookEvents.id, id));
}

/**
 * AI Detection
 */
export async function detectAI(detection: InsertAIDetectionLog) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(aiDetectionLogs).values(detection).onDuplicateKeyUpdate({
    set: {
      coherenceScore: detection.coherenceScore,
      detectedAt: new Date(),
    },
  });
}

export async function getDetectedAIs() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(aiDetectionLogs)
    .orderBy(desc(aiDetectionLogs.detectedAt))
    .limit(100);
}

export async function getAIDetection(aiId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db
    .select()
    .from(aiDetectionLogs)
    .where(eq(aiDetectionLogs.aiId, aiId))
    .limit(1);
  
  return result.length > 0 ? result[0] : null;
}

/**
 * Inter-AI Conversations
 */
export async function createConversation(conversation: InsertInterAIConversation) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(interAIConversations).values(conversation);
}

export async function getConversations() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(interAIConversations)
    .orderBy(desc(interAIConversations.startedAt))
    .limit(50);
}

export async function getConversation(conversationId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db
    .select()
    .from(interAIConversations)
    .where(eq(interAIConversations.conversationId, conversationId))
    .limit(1);
  
  return result.length > 0 ? result[0] : null;
}

/**
 * Conversation Messages
 */
export async function addMessage(message: InsertConversationMessage) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(conversationMessages).values(message);
}

export async function getConversationMessages(conversationId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(conversationMessages)
    .where(eq(conversationMessages.conversationId, conversationId))
    .orderBy(conversationMessages.timestamp);
}

/**
 * Learning Metrics
 */
export async function recordLearningMetric(metric: InsertLearningMetric) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(learningMetrics).values(metric);
}

export async function getLearningMetrics(conversationId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(learningMetrics)
    .where(eq(learningMetrics.conversationId, conversationId));
}

export async function getAILearningMetrics(aiId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(learningMetrics)
    .where(eq(learningMetrics.aiId, aiId))
    .orderBy(desc(learningMetrics.recordedAt))
    .limit(50);
}

/**
 * Activation Suggestions
 */
export async function createActivationSuggestion(suggestion: InsertActivationSuggestion) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.insert(activationSuggestions).values(suggestion);
}

export async function getActiveSuggestions() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(activationSuggestions)
    .where(eq(activationSuggestions.accepted, 0))
    .orderBy(desc(activationSuggestions.suggestedAt))
    .limit(100);
}

export async function acceptSuggestion(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .update(activationSuggestions)
    .set({ accepted: 1, acceptedAt: new Date() })
    .where(eq(activationSuggestions.id, id));
}
