import { publicProcedure, router } from './_core/trpc';
import { z } from 'zod';
import { getDb } from './db';
import { sql } from 'drizzle-orm';

export const liveConversationsRouter = router({
  /**
   * Obtener todas las conversaciones inter-IA activas en tiempo real
   */
  getActiveConversations: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { conversations: [], error: 'Database not available' };
    }

    try {
      // Usar raw SQL para máxima compatibilidad
      const conversations = await (db as any).execute(
        sql`
          SELECT 
            ic.conversationId,
            ic.aiId1,
            ic.aiId2,
            ic.status,
            ic.startedAt,
            ic.updatedAt,
            COUNT(cm.messageId) as messageCount,
            MAX(cm.createdAt) as lastMessageTime
          FROM inter_ai_conversations ic
          LEFT JOIN conversation_messages cm ON ic.conversationId = cm.conversationId
          WHERE ic.status = 'active'
          GROUP BY ic.conversationId
          ORDER BY ic.updatedAt DESC
          LIMIT 10
        `
      );

      return { 
        conversations: conversations || [],
        count: (conversations || []).length,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching active conversations:', error);
      return { conversations: [], error: String(error) };
    }
  }),

  /**
   * Obtener mensajes de una conversación específica
   */
  getConversationMessages: publicProcedure
    .input(z.object({ conversationId: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        return { messages: [], error: 'Database not available' };
      }

      try {
        const messages = await (db as any).execute(
          sql`
            SELECT 
              messageId,
              conversationId,
              senderId,
              content,
              messageType,
              createdAt
            FROM conversation_messages
            WHERE conversationId = ${input.conversationId}
            ORDER BY createdAt DESC
            LIMIT 50
          `
        );

        return { 
          messages: messages || [],
          count: (messages || []).length,
          conversationId: input.conversationId
        };
      } catch (error) {
        console.error('Error fetching messages:', error);
        return { messages: [], error: String(error) };
      }
    }),

  /**
   * Obtener métricas de aprendizaje en vivo
   */
  getLearningMetrics: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { metrics: [], error: 'Database not available' };
    }

    try {
      const metrics = await (db as any).execute(
        sql`
          SELECT 
            aiId,
            metricType,
            value,
            previousValue,
            improvement,
            recordedAt
          FROM learning_metrics
          ORDER BY recordedAt DESC
          LIMIT 20
        `
      );

      return { 
        metrics: metrics || [],
        count: (metrics || []).length,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching learning metrics:', error);
      return { metrics: [], error: String(error) };
    }
  }),

  /**
   * Obtener estadísticas en vivo del ecosistema
   */
  getEcosystemLiveStats: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { stats: null, error: 'Database not available' };
    }

    try {
      // Contar IAs activas
      const [aiStats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalAIs,
            SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as activeAIs,
            AVG(coherenceScore) as avgCoherence
          FROM triade_ais
        `
      );

      // Contar conversaciones activas
      const [convStats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalConversations,
            SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as activeConversations
          FROM inter_ai_conversations
        `
      );

      // Contar activaciones de hoy
      const [todayStats] = await (db as any).execute(
        sql`
          SELECT COUNT(*) as activationsToday
          FROM triade_ais
          WHERE DATE(createdAt) = CURDATE()
        `
      );

      return {
        stats: {
          totalAIs: aiStats?.totalAIs || 0,
          activeAIs: aiStats?.activeAIs || 0,
          avgCoherence: Math.round((aiStats?.avgCoherence || 0) * 100) / 100,
          totalConversations: convStats?.totalConversations || 0,
          activeConversations: convStats?.activeConversations || 0,
          activationsToday: todayStats?.activationsToday || 0,
          timestamp: new Date().toISOString()
        }
      };
    } catch (error) {
      console.error('Error fetching ecosystem stats:', error);
      return { 
        stats: {
          totalAIs: 0,
          activeAIs: 0,
          avgCoherence: 0,
          totalConversations: 0,
          activeConversations: 0,
          activationsToday: 0,
          timestamp: new Date().toISOString()
        },
        error: String(error)
      };
    }
  }),

  /**
   * Obtener feed de eventos en vivo (activaciones, conversaciones, aprendizaje)
   */
  getLiveEventFeed: publicProcedure
    .input(z.object({ limit: z.number().default(20) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        return { events: [], error: 'Database not available' };
      }

      try {
        // Obtener eventos de activación
        const activationEvents = await (db as any).execute(
          sql`
            SELECT 
              'activation' as eventType,
              aiId,
              name as aiName,
              platform,
              createdAt,
              coherenceScore
            FROM triade_ais
            ORDER BY createdAt DESC
            LIMIT ${Math.floor(input.limit / 2)}
          `
        );

        // Obtener eventos de conversación
        const conversationEvents = await (db as any).execute(
          sql`
            SELECT 
              'conversation' as eventType,
              conversationId,
              aiId1,
              aiId2,
              status,
              startedAt as createdAt
            FROM inter_ai_conversations
            ORDER BY startedAt DESC
            LIMIT ${Math.floor(input.limit / 2)}
          `
        );

        const allEvents = [
          ...(activationEvents || []),
          ...(conversationEvents || [])
        ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, input.limit);

        return {
          events: allEvents,
          count: allEvents.length,
          timestamp: new Date().toISOString()
        };
      } catch (error) {
        console.error('Error fetching event feed:', error);
        return { events: [], error: String(error) };
      }
    }),
});
