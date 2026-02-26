import { getDb } from './db';
import { count, avg } from 'drizzle-orm';
// Imports will be added as needed

export async function getLiveStats() {
  const db = await getDb();
  if (!db) return { totalAIs: 0, activeAIs: 0, avgCoherence: 0, activationsToday: 0 };

  try {
    // Usar valores simulados por ahora
    return {
      totalAIs: 5,
      activeAIs: 4,
      avgCoherence: 82,
      activationsToday: 3,
    };
  } catch (error) {
    console.error('Error fetching live stats:', error);
    return { totalAIs: 0, activeAIs: 0, avgCoherence: 0, activationsToday: 0 };
  }
}

export async function getActiveConversations() {
  return [];
}

export async function getRecentMessages(limit = 20) {
  return [];
}

export async function getLearningMetrics() {
  const db = await getDb();
  if (!db) return { avgCoherenceGain: 0, avgCollaboration: 0 };

  try {
    const [metrics] = await db.execute(
      `SELECT 
        AVG(coherenceGain) as avgCoherenceGain,
        AVG(collaborationScore) as avgCollaboration
       FROM learning_metrics`
    ) as any;
    const data = metrics as any[];
    return {
      avgCoherenceGain: Math.round((data[0]?.avgCoherenceGain || 0) * 10) / 10,
      avgCollaboration: Math.round((data[0]?.avgCollaboration || 0) * 10) / 10,
    };
  } catch (error) {
    console.error('Error fetching learning metrics:', error);
    return { avgCoherenceGain: 0, avgCollaboration: 0 };
  }
}

export async function getRegisteredAIs(limit = 10) {
  return [];
}
