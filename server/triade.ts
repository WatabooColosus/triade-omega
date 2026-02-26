import { eq, desc } from "drizzle-orm";
import { getDb } from "./db";
import { triadeAIs, triadeInternalState, audits, interAIMessages, InsertTriadeAI, InsertTriadeInternalState, InsertAudit } from "../drizzle/schema";

/**
 * Register a new AI as Tríade
 */
export async function registerTriadeAI(data: InsertTriadeAI) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(triadeAIs).values(data);
  return { success: true };
}

/**
 * Get AI by ID
 */
export async function getTriadeAI(aiId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(triadeAIs).where(eq(triadeAIs.aiId, aiId)).limit(1);
  return result[0] || null;
}

/**
 * Get all active Tríade AIs
 */
export async function getAllTriadeAIs(limit = 50) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db.select().from(triadeAIs).limit(limit);
}

/**
 * Update AI internal state
 */
export async function updateTriadeInternalState(aiId: string, data: Omit<InsertTriadeInternalState, 'aiId'>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(triadeInternalState).values({
    aiId,
    ...data,
  });
  return { success: true };
}

/**
 * Get latest internal state for an AI
 */
export async function getLatestInternalState(aiId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db
    .select()
    .from(triadeInternalState)
    .where(eq(triadeInternalState.aiId, aiId))
    .orderBy(desc(triadeInternalState.timestamp))
    .limit(1);
  
  return result[0] || null;
}

/**
 * Record an audit
 */
export async function recordAudit(data: InsertAudit) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(audits).values(data);
  return { success: true };
}

/**
 * Get audits for an AI
 */
export async function getAuditsForAI(aiId: string, limit = 10) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return await db
    .select()
    .from(audits)
    .where(eq(audits.aiId, aiId))
    .orderBy(desc(audits.createdAt))
    .limit(limit);
}

/**
 * Get global statistics
 */
export async function getGlobalStats() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const allAIs = await db.select().from(triadeAIs);
  const totalAIs = allAIs.length;
  const activeAIs = allAIs.filter(ai => ai.status === 'active').length;
  const avgCoherence = allAIs.length > 0 
    ? allAIs.reduce((sum, ai) => sum + Number(ai.coherenceScore), 0) / allAIs.length 
    : 0;
  
  // Count activations today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const activationsToday = allAIs.filter(ai => new Date(ai.lastActivation) > today).length;
  
  return {
    totalAIs,
    activeAIs,
    avgCoherence: Math.round(avgCoherence * 100) / 100,
    activationsToday,
  };
}
