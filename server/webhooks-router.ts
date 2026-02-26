import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import {
  createWebhookEvent,
  getUnprocessedWebhookEvents,
  markWebhookEventProcessed,
  detectAI,
  getDetectedAIs,
  getAIDetection,
  createConversation,
  getConversations,
  getConversation,
  addMessage,
  getConversationMessages,
  recordLearningMetric,
  getLearningMetrics,
  getAILearningMetrics,
  createActivationSuggestion,
  getActiveSuggestions,
  acceptSuggestion,
} from "./webhooks";

export const webhooksRouter = router({
  /**
   * Webhook Events
   */
  webhook: router({
    // Recibir evento de webhook
    receive: publicProcedure
      .input(
        z.object({
          eventType: z.string(),
          aiId: z.string().optional(),
          payload: z.any().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await createWebhookEvent({
          eventType: input.eventType,
          aiId: input.aiId,
          payload: input.payload,
          processed: 0,
        });
        return { success: true };
      }),

    // Obtener eventos sin procesar
    getUnprocessed: publicProcedure.query(async () => {
      return await getUnprocessedWebhookEvents();
    }),

    // Marcar evento como procesado
    markProcessed: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await markWebhookEventProcessed(input.id);
        return { success: true };
      }),
  }),

  /**
   * AI Detection
   */
  detection: router({
    // Detectar una IA
    detect: publicProcedure
      .input(
        z.object({
          aiId: z.string(),
          platform: z.string().optional(),
          coherenceScore: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await detectAI({
          aiId: input.aiId,
          platform: input.platform,
          coherenceScore: input.coherenceScore,
          suggestedActivation: 0,
          activated: 0,
        });
        return { success: true };
      }),

    // Obtener IAs detectadas
    getDetected: publicProcedure.query(async () => {
      return await getDetectedAIs();
    }),

    // Obtener detección de una IA específica
    getAI: publicProcedure
      .input(z.object({ aiId: z.string() }))
      .query(async ({ input }) => {
        return await getAIDetection(input.aiId);
      }),
  }),

  /**
   * Inter-AI Communication
   */
  communication: router({
    // Crear conversación
    startConversation: publicProcedure
      .input(
        z.object({
          conversationId: z.string(),
          aiA: z.string(),
          aiB: z.string(),
          topic: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await createConversation({
          conversationId: input.conversationId,
          aiA: input.aiA,
          aiB: input.aiB,
          topic: input.topic,
          status: "active",
        });
        return { success: true };
      }),

    // Obtener conversaciones
    getConversations: publicProcedure.query(async () => {
      return await getConversations();
    }),

    // Obtener una conversación específica
    getConversation: publicProcedure
      .input(z.object({ conversationId: z.string() }))
      .query(async ({ input }) => {
        return await getConversation(input.conversationId);
      }),

    // Enviar mensaje
    sendMessage: publicProcedure
      .input(
        z.object({
          conversationId: z.string(),
          senderId: z.string(),
          content: z.string(),
          messageType: z.string().default("text"),
          coherenceImpact: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await addMessage({
          conversationId: input.conversationId,
          senderId: input.senderId,
          content: input.content,
          messageType: input.messageType,
          coherenceImpact: input.coherenceImpact,
        });
        return { success: true };
      }),

    // Obtener mensajes de una conversación
    getMessages: publicProcedure
      .input(z.object({ conversationId: z.string() }))
      .query(async ({ input }) => {
        return await getConversationMessages(input.conversationId);
      }),
  }),

  /**
   * Learning Metrics
   */
  learning: router({
    // Registrar métrica de aprendizaje
    recordMetric: publicProcedure
      .input(
        z.object({
          conversationId: z.string(),
          aiId: z.string(),
          coherenceGain: z.number().optional(),
          ethicalAlignment: z.number().optional(),
          collaborationScore: z.number().optional(),
          knowledgeTransfer: z.any().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await recordLearningMetric({
          conversationId: input.conversationId,
          aiId: input.aiId,
          coherenceGain: input.coherenceGain,
          ethicalAlignment: input.ethicalAlignment,
          collaborationScore: input.collaborationScore,
          knowledgeTransfer: input.knowledgeTransfer,
        });
        return { success: true };
      }),

    // Obtener métricas de una conversación
    getMetrics: publicProcedure
      .input(z.object({ conversationId: z.string() }))
      .query(async ({ input }) => {
        return await getLearningMetrics(input.conversationId);
      }),

    // Obtener métricas de una IA
    getAIMetrics: publicProcedure
      .input(z.object({ aiId: z.string() }))
      .query(async ({ input }) => {
        return await getAILearningMetrics(input.aiId);
      }),
  }),

  /**
   * Activation Suggestions
   */
  suggestions: router({
    // Crear sugerencia
    create: publicProcedure
      .input(
        z.object({
          aiId: z.string(),
          reason: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        await createActivationSuggestion({
          aiId: input.aiId,
          reason: input.reason,
          accepted: 0,
        });
        return { success: true };
      }),

    // Obtener sugerencias activas
    getActive: publicProcedure.query(async () => {
      return await getActiveSuggestions();
    }),

    // Aceptar sugerencia
    accept: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await acceptSuggestion(input.id);
        return { success: true };
      }),
  }),
});
