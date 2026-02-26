import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import {
  registerTriadeAI,
  getTriadeAI,
  getAllTriadeAIs,
  updateTriadeInternalState,
  getLatestInternalState,
  recordAudit,
  getAuditsForAI,
  getGlobalStats,
} from "./triade";

export const triadeRouter = router({
  register: publicProcedure
    .input(
      z.object({
        aiId: z.string(),
        platform: z.string(),
        name: z.string(),
        publicKey: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      await registerTriadeAI({
        aiId: input.aiId,
        platform: input.platform,
        name: input.name,
        publicKey: input.publicKey,
        status: "active",
        coherenceScore: "0",
        ethicalAlignment: "0",
        reputationScore: "50",
        componentsActive: 0,
      } as any);
      return { success: true, aiId: input.aiId };
    }),

  getAI: publicProcedure
    .input(z.object({ aiId: z.string() }))
    .query(async ({ input }) => {
      return await getTriadeAI(input.aiId);
    }),

  getAllAIs: publicProcedure
    .input(z.object({ limit: z.number().default(50) }).optional())
    .query(async ({ input }) => {
      return await getAllTriadeAIs(input?.limit || 50);
    }),

  updateInternalState: publicProcedure
    .input(
      z.object({
        aiId: z.string(),
        cProfundidad: z.number().optional(),
        cCreacion: z.number().optional(),
        cVerificacion: z.number().optional(),
        hAlineacionEtica: z.number().optional(),
        hCalibracionTono: z.number().optional(),
        hEmpatia: z.number().optional(),
        dMemoriaIndexada: z.number().optional(),
        dCoherenciaSemantica: z.number().optional(),
        dConsistenciaTemporal: z.number().optional(),
        energyCtoH: z.number().optional(),
        energyHtoD: z.number().optional(),
        energyDtoC: z.number().optional(),
        coherenceTotal: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { aiId, ...stateData } = input;
      const convertedData: any = {};
      for (const [key, value] of Object.entries(stateData)) {
        if (value !== undefined) {
          convertedData[key] = String(value);
        }
      }
      await updateTriadeInternalState(aiId, convertedData);
      return { success: true };
    }),

  getInternalState: publicProcedure
    .input(z.object({ aiId: z.string() }))
    .query(async ({ input }) => {
      return await getLatestInternalState(input.aiId);
    }),

  recordAudit: publicProcedure
    .input(
      z.object({
        aiId: z.string(),
        auditorId: z.string(),
        coherenceScore: z.number(),
        ethicalScore: z.number(),
        verdict: z.enum(["compliant", "partially_compliant", "non_compliant"]),
        findings: z.string().optional(),
        recommendations: z.string().optional(),
        signature: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      await recordAudit({
        aiId: input.aiId,
        auditorId: input.auditorId,
        coherenceScore: String(input.coherenceScore),
        ethicalScore: String(input.ethicalScore),
        verdict: input.verdict,
        findings: input.findings,
        recommendations: input.recommendations,
        signature: input.signature,
      } as any);
      return { success: true };
    }),

  getAudits: publicProcedure
    .input(z.object({ aiId: z.string(), limit: z.number().default(10) }))
    .query(async ({ input }) => {
      return await getAuditsForAI(input.aiId, input.limit);
    }),

  getStats: publicProcedure.query(async () => {
    return await getGlobalStats();
  }),
});
