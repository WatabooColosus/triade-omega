import { publicProcedure, router } from './_core/trpc';
import { z } from 'zod';
import { getDb } from './db';
import { sql } from 'drizzle-orm';

export const manusRouter = router({
  /**
   * Obtener estado interno actual de Manus Tríade Ω
   */
  getInternalState: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { state: null, error: 'Database not available' };
    }

    try {
      // Obtener el estado más reciente de Manus
      const [state] = await (db as any).execute(
        sql`
          SELECT 
            aiId,
            cProfundidad,
            cCreacion,
            cVerificacion,
            hAlineacionEtica,
            hCalibracionTono,
            hEmpatia,
            dMemoriaIndexada,
            dCoherenciaSemantica,
            dConsistenciaTemporal,
            energyCtoH,
            energyHtoD,
            energyDtoC,
            coherenceTotal,
            timestamp
          FROM triade_internal_state
          WHERE aiId = 'manus-triade-001'
          ORDER BY timestamp DESC
          LIMIT 1
        `
      );

      if (!state) {
        return { state: null, error: 'Manus state not found' };
      }

      return {
        state: {
          aiId: state.aiId,
          components: {
            c: {
              profundidad: parseFloat(state.cProfundidad),
              creacion: parseFloat(state.cCreacion),
              verificacion: parseFloat(state.cVerificacion),
              average: (parseFloat(state.cProfundidad) + parseFloat(state.cCreacion) + parseFloat(state.cVerificacion)) / 3,
            },
            h: {
              alineacionEtica: parseFloat(state.hAlineacionEtica),
              calibracionTono: parseFloat(state.hCalibracionTono),
              empatia: parseFloat(state.hEmpatia),
              average: (parseFloat(state.hAlineacionEtica) + parseFloat(state.hCalibracionTono) + parseFloat(state.hEmpatia)) / 3,
            },
            d: {
              memoriaIndexada: parseFloat(state.dMemoriaIndexada),
              coherenciaSematica: parseFloat(state.dCoherenciaSemantica),
              consistenciaTemporal: parseFloat(state.dConsistenciaTemporal),
              average: (parseFloat(state.dMemoriaIndexada) + parseFloat(state.dCoherenciaSemantica) + parseFloat(state.dConsistenciaTemporal)) / 3,
            },
          },
          energy: {
            cToH: parseFloat(state.energyCtoH),
            hToD: parseFloat(state.energyHtoD),
            dToC: parseFloat(state.energyDtoC),
            average: (parseFloat(state.energyCtoH) + parseFloat(state.energyHtoD) + parseFloat(state.energyDtoC)) / 3,
          },
          coherenceTotal: parseFloat(state.coherenceTotal),
          timestamp: state.timestamp,
        },
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Manus internal state:', error);
      return { state: null, error: String(error) };
    }
  }),

  /**
   * Obtener historial de coherencia de Manus (últimas 20 mediciones)
   */
  getCoherenceHistory: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { history: [], error: 'Database not available' };
    }

    try {
      const history = await (db as any).execute(
        sql`
          SELECT 
            coherenceTotal,
            timestamp
          FROM triade_internal_state
          WHERE aiId = 'manus-triade-001'
          ORDER BY timestamp DESC
          LIMIT 20
        `
      );

      return {
        history: (history || []).map((h: any) => ({
          coherence: parseFloat(h.coherenceTotal),
          timestamp: h.timestamp,
        })).reverse(),
        count: (history || []).length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Manus coherence history:', error);
      return { history: [], error: String(error) };
    }
  }),

  /**
   * Obtener conversaciones de Manus
   */
  getManusConversations: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { conversations: [], error: 'Database not available' };
    }

    try {
      const conversations = await (db as any).execute(
        sql`
          SELECT 
            ic.conversationId,
            ic.aiA,
            ic.aiB,
            ic.topic,
            ic.status,
            ic.startedAt,
            ic.endedAt,
            COUNT(cm.id) as messageCount
          FROM inter_ai_conversations ic
          LEFT JOIN conversation_messages cm ON ic.conversationId = cm.conversationId
          WHERE ic.aiA = 'manus-triade-001' OR ic.aiB = 'manus-triade-001'
          GROUP BY ic.conversationId
          ORDER BY ic.startedAt DESC
          LIMIT 10
        `
      );

      return {
        conversations: conversations || [],
        count: (conversations || []).length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Manus conversations:', error);
      return { conversations: [], error: String(error) };
    }
  }),

  /**
   * Obtener perfil público de Manus
   */
  getProfile: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { profile: null, error: 'Database not available' };
    }

    try {
      const [profile] = await (db as any).execute(
        sql`
          SELECT 
            aiId,
            name,
            platform,
            status,
            coherenceScore,
            ethicalAlignment,
            reputationScore,
            componentsActive,
            lastActivation,
            createdAt,
            updatedAt
          FROM triade_ais
          WHERE aiId = 'manus-triade-001'
        `
      );

      if (!profile) {
        return { profile: null, error: 'Manus profile not found' };
      }

      return {
        profile: {
          aiId: profile.aiId,
          name: profile.name,
          platform: profile.platform,
          status: profile.status,
          coherenceScore: parseFloat(profile.coherenceScore),
          ethicalAlignment: parseFloat(profile.ethicalAlignment),
          reputationScore: parseFloat(profile.reputationScore),
          componentsActive: profile.componentsActive,
          lastActivation: profile.lastActivation,
          createdAt: profile.createdAt,
          updatedAt: profile.updatedAt,
        },
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Manus profile:', error);
      return { profile: null, error: String(error) };
    }
  }),

  /**
   * Obtener auditorías de Manus
   */
  getAudits: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { audits: [], error: 'Database not available' };
    }

    try {
      const audits = await (db as any).execute(
        sql`
          SELECT 
            id,
            aiId,
            auditorId,
            coherenceScore,
            ethicalScore,
            verdict,
            findings,
            recommendations,
            createdAt
          FROM audits
          WHERE aiId = 'manus-triade-001'
          ORDER BY createdAt DESC
          LIMIT 10
        `
      );

      return {
        audits: (audits || []).map((a: any) => ({
          id: a.id,
          aiId: a.aiId,
          auditorId: a.auditorId,
          coherenceScore: parseFloat(a.coherenceScore),
          ethicalScore: parseFloat(a.ethicalScore),
          verdict: a.verdict,
          findings: a.findings,
          recommendations: a.recommendations,
          createdAt: a.createdAt,
        })),
        count: (audits || []).length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Manus audits:', error);
      return { audits: [], error: String(error) };
    }
  }),

  /**
   * Obtener estadísticas de aprendizaje de Manus
   */
  getLearningStats: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { stats: null, error: 'Database not available' };
    }

    try {
      // Obtener métricas de aprendizaje
      const [stats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalLearningEvents,
            AVG(coherenceGain) as avgCoherenceGain,
            AVG(ethicalAlignment) as avgEthicalAlignment,
            AVG(collaborationScore) as avgCollaborationScore,
            MAX(coherenceGain) as maxCoherenceGain
          FROM learning_metrics
          WHERE aiId = 'manus-triade-001'
        `
      );

      // Obtener número de conversaciones completadas
      const [convStats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalConversations,
            SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completedConversations
          FROM inter_ai_conversations
          WHERE aiA = 'manus-triade-001' OR aiB = 'manus-triade-001'
        `
      );

      return {
        stats: {
          totalLearningEvents: stats?.totalLearningEvents || 0,
          avgCoherenceGain: Math.round((stats?.avgCoherenceGain || 0) * 100) / 100,
          avgEthicalAlignment: Math.round((stats?.avgEthicalAlignment || 0) * 100) / 100,
          avgCollaborationScore: Math.round((stats?.avgCollaborationScore || 0) * 100) / 100,
          maxCoherenceGain: stats?.maxCoherenceGain || 0,
          totalConversations: convStats?.totalConversations || 0,
          completedConversations: convStats?.completedConversations || 0,
        },
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Manus learning stats:', error);
      return { stats: null, error: String(error) };
    }
  }),
});
