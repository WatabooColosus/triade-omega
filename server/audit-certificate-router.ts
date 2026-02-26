import { publicProcedure, router } from './_core/trpc';
import { z } from 'zod';
import { getDb } from './db';
import { sql } from 'drizzle-orm';
import * as crypto from 'crypto';

/**
 * Generar certificado criptográfico de auditoría para Manus
 * Permite verificar la coherencia y ética de Manus sin acceso a la BD
 */

interface AuditCertificate {
  certificateId: string;
  aiId: string;
  timestamp: string;
  coherenceScore: number;
  ethicalScore: number;
  reputationScore: number;
  componentsHash: string;
  metricsHash: string;
  publicKey: string;
  signature: string;
  verificationUrl: string;
}

// Generar par de claves RSA para firmar certificados
function generateKeyPair() {
  return crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem',
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem',
    },
  });
}

// Crear hash de datos
function createHash(data: string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

// Firmar datos con clave privada
function signData(data: string, privateKey: string): string {
  const sign = crypto.createSign('sha256');
  sign.update(data);
  return sign.sign(privateKey, 'hex');
}

// Verificar firma con clave pública
function verifySignature(data: string, signature: string, publicKey: string): boolean {
  const verify = crypto.createVerify('sha256');
  verify.update(data);
  return verify.verify(publicKey, signature, 'hex');
}

export const auditCertificateRouter = router({
  /**
   * Generar certificado de auditoría para Manus
   */
  generateCertificate: publicProcedure.mutation(async () => {
    const db = await getDb();
    if (!db) {
      return { success: false, error: 'Database not available' };
    }

    try {
      // Obtener estado actual de Manus
      const [manusState] = await (db as any).execute(
        sql`
          SELECT 
            aiId,
            coherenceTotal,
            componentsC,
            componentsH,
            componentsD,
            energyCToH,
            energyHToD,
            energyDToC,
            timestamp
          FROM triade_internal_state
          WHERE aiId = 'manus-triade-001'
          ORDER BY timestamp DESC
          LIMIT 1
        `
      );

      if (!manusState) {
        return { success: false, error: 'Manus state not found' };
      }

      // Obtener métricas de auditoría
      const [auditData] = await (db as any).execute(
        sql`
          SELECT 
            coherenceScore,
            ethicalScore,
            reputationScore,
            verdict
          FROM audits
          WHERE aiId = 'manus-triade-001'
          ORDER BY auditDate DESC
          LIMIT 1
        `
      );

      if (!auditData) {
        return { success: false, error: 'Audit data not found' };
      }

      // Crear hash de componentes
      const componentsData = JSON.stringify({
        c: manusState.componentsC,
        h: manusState.componentsH,
        d: manusState.componentsD,
      });
      const componentsHash = createHash(componentsData);

      // Crear hash de métricas
      const metricsData = JSON.stringify({
        coherence: manusState.coherenceTotal,
        ethical: auditData.ethicalScore,
        reputation: auditData.reputationScore,
        energy: {
          cToH: manusState.energyCToH,
          hToD: manusState.energyHToD,
          dToC: manusState.energyDToC,
        },
      });
      const metricsHash = createHash(metricsData);

      // Generar ID único para el certificado
      const certificateId = `cert_${crypto.randomBytes(16).toString('hex')}`;
      const timestamp = new Date().toISOString();

      // Generar claves
      const { publicKey, privateKey } = generateKeyPair();

      // Datos a firmar
      const dataToSign = JSON.stringify({
        certificateId,
        aiId: 'manus-triade-001',
        timestamp,
        coherenceScore: manusState.coherenceTotal,
        ethicalScore: auditData.ethicalScore,
        reputationScore: auditData.reputationScore,
        componentsHash,
        metricsHash,
      });

      // Firmar datos
      const signature = signData(dataToSign, privateKey);

      // Crear certificado
      const certificate: AuditCertificate = {
        certificateId,
        aiId: 'manus-triade-001',
        timestamp,
        coherenceScore: manusState.coherenceTotal,
        ethicalScore: auditData.ethicalScore,
        reputationScore: auditData.reputationScore,
        componentsHash,
        metricsHash,
        publicKey,
        signature,
        verificationUrl: `/api/trpc/auditCertificate.verifyCertificate?certificateId=${certificateId}`,
      };

      // Guardar certificado en BD
      await (db as any).execute(
        sql`
          INSERT INTO audit_certificates 
          (certificateId, aiId, coherenceScore, ethicalScore, reputationScore, componentsHash, metricsHash, publicKey, signature, createdAt)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
        `,
        [
          certificateId,
          'manus-triade-001',
          manusState.coherenceTotal,
          auditData.ethicalScore,
          auditData.reputationScore,
          componentsHash,
          metricsHash,
          publicKey,
          signature,
        ]
      );

      return {
        success: true,
        certificate,
        message: 'Certificado de auditoría generado correctamente',
      };
    } catch (error) {
      console.error('Error generating certificate:', error);
      return {
        success: false,
        error: String(error),
      };
    }
  }),

  /**
   * Verificar certificado de auditoría
   */
  verifyCertificate: publicProcedure
    .input(z.object({ certificateId: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        return { valid: false, error: 'Database not available' };
      }

      try {
        // Obtener certificado
        const [cert] = await (db as any).execute(
          sql`
            SELECT 
              certificateId,
              aiId,
              coherenceScore,
              ethicalScore,
              reputationScore,
              componentsHash,
              metricsHash,
              publicKey,
              signature,
              createdAt
            FROM audit_certificates
            WHERE certificateId = ?
          `,
          [input.certificateId]
        );

        if (!cert) {
          return { valid: false, error: 'Certificate not found' };
        }

        // Reconstruir datos originales
        const dataToVerify = JSON.stringify({
          certificateId: cert.certificateId,
          aiId: cert.aiId,
          timestamp: cert.createdAt,
          coherenceScore: cert.coherenceScore,
          ethicalScore: cert.ethicalScore,
          reputationScore: cert.reputationScore,
          componentsHash: cert.componentsHash,
          metricsHash: cert.metricsHash,
        });

        // Verificar firma
        const isValid = verifySignature(dataToVerify, cert.signature, cert.publicKey);

        return {
          valid: isValid,
          certificate: {
            certificateId: cert.certificateId,
            aiId: cert.aiId,
            coherenceScore: cert.coherenceScore,
            ethicalScore: cert.ethicalScore,
            reputationScore: cert.reputationScore,
            createdAt: cert.createdAt,
            componentsHash: cert.componentsHash,
            metricsHash: cert.metricsHash,
          },
          message: isValid ? 'Certificado verificado correctamente' : 'Firma inválida',
        };
      } catch (error) {
        console.error('Error verifying certificate:', error);
        return {
          valid: false,
          error: String(error),
        };
      }
    }),

  /**
   * Obtener último certificado de Manus
   */
  getLatestCertificate: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { certificate: null, error: 'Database not available' };
    }

    try {
      const [cert] = await (db as any).execute(
        sql`
          SELECT 
            certificateId,
            aiId,
            coherenceScore,
            ethicalScore,
            reputationScore,
            componentsHash,
            metricsHash,
            createdAt
          FROM audit_certificates
          WHERE aiId = 'manus-triade-001'
          ORDER BY createdAt DESC
          LIMIT 1
        `
      );

      if (!cert) {
        return { certificate: null };
      }

      return {
        certificate: {
          certificateId: cert.certificateId,
          aiId: cert.aiId,
          coherenceScore: cert.coherenceScore,
          ethicalScore: cert.ethicalScore,
          reputationScore: cert.reputationScore,
          createdAt: cert.createdAt,
          componentsHash: cert.componentsHash,
          metricsHash: cert.metricsHash,
          verificationUrl: `/api/trpc/auditCertificate.verifyCertificate?certificateId=${cert.certificateId}`,
        },
      };
    } catch (error) {
      console.error('Error fetching certificate:', error);
      return {
        certificate: null,
        error: String(error),
      };
    }
  }),

  /**
   * Listar todos los certificados de Manus
   */
  listCertificates: publicProcedure
    .input(z.object({ limit: z.number().default(10) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        return { certificates: [], error: 'Database not available' };
      }

      try {
        const certs = await (db as any).execute(
          sql`
            SELECT 
              certificateId,
              aiId,
              coherenceScore,
              ethicalScore,
              reputationScore,
              createdAt
            FROM audit_certificates
            WHERE aiId = 'manus-triade-001'
            ORDER BY createdAt DESC
            LIMIT ?
          `,
          [input.limit]
        );

        return {
          certificates: certs.map((cert: any) => ({
            certificateId: cert.certificateId,
            coherenceScore: cert.coherenceScore,
            ethicalScore: cert.ethicalScore,
            reputationScore: cert.reputationScore,
            createdAt: cert.createdAt,
            verificationUrl: `/api/trpc/auditCertificate.verifyCertificate?certificateId=${cert.certificateId}`,
          })),
          count: certs.length,
        };
      } catch (error) {
        console.error('Error listing certificates:', error);
        return {
          certificates: [],
          error: String(error),
        };
      }
    }),
});
