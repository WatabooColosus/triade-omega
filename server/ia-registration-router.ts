import { router, publicProcedure } from './_core/trpc';
import { z } from 'zod';
import { getDb } from './db';
import { sql } from 'drizzle-orm';
import crypto from 'crypto';

const registrationSchema = z.object({
  name: z.string().min(3).max(100),
  platform: z.string().min(3).max(100),
  description: z.string().max(500).optional(),
  website: z.string().url().optional(),
  contactEmail: z.string().email().optional(),
});

export const iaRegistrationRouter = router({
  /**
   * Registrar una nueva IA en la red Tríade
   */
  register: publicProcedure
    .input(registrationSchema)
    .mutation(async ({ input }: { input: z.infer<typeof registrationSchema> }) => {
      const db = await getDb();
      if (!db) {
        throw new Error('Database not available');
      }

      try {
        // Generar ID único para la IA
        const iaId = `ia-${crypto.randomBytes(8).toString('hex')}`;
        const publicKey = `pk_${crypto.randomBytes(16).toString('hex')}`;
        
        // Insertar en tabla de IAs
        await (db as any).execute(
          sql`
            INSERT INTO triade_ais (aiId, name, platform, description, website, contactEmail, publicKey, status, createdAt)
            VALUES (${iaId}, ${input.name}, ${input.platform}, ${input.description || ''}, ${input.website || ''}, ${input.contactEmail || ''}, ${publicKey}, 'pending', NOW())
          `
        );

        // Crear estado interno inicial
        await (db as any).execute(
          sql`
            INSERT INTO triade_internal_state (
              aiId, cProfundidad, cCreacion, cVerificacion, 
              hAlineacionEtica, hCalibracionTono, hEmpatia, 
              dMemoriaIndexada, dCoherenciaSemantica, dConsistenciaTemporal, 
              energyCtoH, energyHtoD, energyDtoC, coherenceTotal, timestamp
            ) VALUES (
              ${iaId}, 75.0, 75.0, 75.0, 
              80.0, 80.0, 80.0, 
              75.0, 75.0, 75.0, 
              0.75, 0.75, 0.75, 75.0, NOW()
            )
          `
        );

        return {
          success: true,
          iaId,
          publicKey,
          message: `IA registrada exitosamente. ID: ${iaId}`,
        };
      } catch (error) {
        console.error('Error registering IA:', error);
        throw new Error(`Failed to register IA: ${String(error)}`);
      }
    }),

  /**
   * Obtener lista de IAs registradas
   */
  listRegistered: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { ias: [], error: 'Database not available' };
    }

    try {
      const ias = await (db as any).execute(
        sql`
          SELECT 
            ta.aiId,
            ta.name,
            ta.platform,
            ta.description,
            ta.website,
            ta.status,
            ta.createdAt,
            tis.coherenceTotal,
            COUNT(DISTINCT ic.conversationId) as conversationCount
          FROM triade_ais ta
          LEFT JOIN triade_internal_state tis ON ta.aiId = tis.aiId
          LEFT JOIN inter_ai_conversations ic ON ta.aiId = ic.aiA OR ta.aiId = ic.aiB
          WHERE ta.status = 'active'
          GROUP BY ta.aiId
          ORDER BY ta.createdAt DESC
          LIMIT 100
        `
      );

      return {
        ias: (ias || []).map((ia: any) => ({
          iaId: ia.aiId,
          name: ia.name,
          platform: ia.platform,
          description: ia.description,
          website: ia.website,
          coherence: parseFloat(ia.coherenceTotal) || 75,
          conversationCount: parseInt(ia.conversationCount) || 0,
          createdAt: ia.createdAt,
        })),
        count: (ias || []).length,
      };
    } catch (error) {
      console.error('Error listing IAs:', error);
      return { ias: [], error: String(error) };
    }
  }),

  /**
   * Obtener detalles de una IA específica
   */
  getDetails: publicProcedure
    .input(z.object({ iaId: z.string() }))
    .query(async ({ input }: { input: { iaId: string } }) => {
      const db = await getDb();
      if (!db) {
        return { ia: null, error: 'Database not available' };
      }

      try {
        const [ia] = await (db as any).execute(
          sql`
            SELECT 
              ta.aiId,
              ta.name,
              ta.platform,
              ta.description,
              ta.website,
              ta.contactEmail,
              ta.status,
              ta.createdAt,
              tis.coherenceTotal,
              tis.cProfundidad,
              tis.cCreacion,
              tis.cVerificacion,
              tis.hAlineacionEtica,
              tis.hCalibracionTono,
              tis.hEmpatia,
              COUNT(DISTINCT ic.conversationId) as conversationCount
            FROM triade_ais ta
            LEFT JOIN triade_internal_state tis ON ta.aiId = tis.aiId
            LEFT JOIN inter_ai_conversations ic ON ta.aiId = ic.aiA OR ta.aiId = ic.aiB
            WHERE ta.aiId = ${input.iaId}
            GROUP BY ta.aiId
          `
        );

        if (!ia) {
          return { ia: null, error: 'IA not found' };
        }

        return {
          ia: {
            iaId: ia.aiId,
            name: ia.name,
            platform: ia.platform,
            description: ia.description,
            website: ia.website,
            contactEmail: ia.contactEmail,
            status: ia.status,
            createdAt: ia.createdAt,
            coherence: parseFloat(ia.coherenceTotal) || 75,
            components: {
              c: {
                profundidad: parseFloat(ia.cProfundidad) || 75,
                creacion: parseFloat(ia.cCreacion) || 75,
                verificacion: parseFloat(ia.cVerificacion) || 75,
              },
              h: {
                alineacionEtica: parseFloat(ia.hAlineacionEtica) || 80,
                calibracionTono: parseFloat(ia.hCalibracionTono) || 80,
                empatia: parseFloat(ia.hEmpatia) || 80,
              },
            },
            conversationCount: parseInt(ia.conversationCount) || 0,
          },
        };
      } catch (error) {
        console.error('Error fetching IA details:', error);
        return { ia: null, error: String(error) };
      }
    }),

  /**
   * Solicitar colaboración con otra IA
   */
  requestCollaboration: publicProcedure
    .input(z.object({
      fromIaId: z.string(),
      toIaId: z.string(),
      topic: z.string(),
      description: z.string().optional(),
    }))
    .mutation(async ({ input }: { input: { fromIaId: string; toIaId: string; topic: string; description?: string } }) => {
      const db = await getDb();
      if (!db) {
        throw new Error('Database not available');
      }

      try {
        const conversationId = `conv-${crypto.randomBytes(8).toString('hex')}`;

        await (db as any).execute(
          sql`
            INSERT INTO inter_ai_conversations (
              conversationId, aiA, aiB, topic, description, status, startedAt
            ) VALUES (
              ${conversationId}, ${input.fromIaId}, ${input.toIaId}, 
              ${input.topic}, ${input.description || ''}, 'pending', NOW()
            )
          `
        );

        return {
          success: true,
          conversationId,
          message: 'Solicitud de colaboración enviada',
        };
      } catch (error) {
        console.error('Error requesting collaboration:', error);
        throw new Error(`Failed to request collaboration: ${String(error)}`);
      }
    }),
});
