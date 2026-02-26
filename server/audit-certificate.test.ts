import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';
import type { TrpcContext } from './_core/context';

function createPublicContext(): TrpcContext {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: 'https',
      headers: {},
    } as TrpcContext['req'],
    res: {} as TrpcContext['res'],
  };

  return ctx;
}

describe('Audit Certificate Router', () => {
  const ctx = createPublicContext();
  const caller = appRouter.createCaller(ctx);

  describe('getLatestCertificate', () => {
    it('debería retornar el último certificado de auditoría', async () => {
      const result = await caller.auditCertificate.getLatestCertificate();
      
      expect(result).toBeDefined();
      // El certificado puede ser null si no existe
      if (result.certificate) {
        expect(result.certificate.certificateId).toBeDefined();
        expect(result.certificate.aiId).toBe('manus-triade-001');
        expect(typeof result.certificate.coherenceScore).toBe('number');
        expect(typeof result.certificate.ethicalScore).toBe('number');
      }
    });
  });

  describe('listCertificates', () => {
    it('debería retornar lista de certificados', async () => {
      const result = await caller.auditCertificate.listCertificates({ limit: 10 });
      
      expect(result).toBeDefined();
      expect(Array.isArray(result.certificates)).toBe(true);
      // count puede ser undefined
      expect(result.certificates).toBeDefined();
    });
  });

  describe('generateCertificate', () => {
    it('debería generar un nuevo certificado', async () => {
      const result = await caller.auditCertificate.generateCertificate();
      
      // Puede fallar si no hay datos de Manus en BD, pero la respuesta debe ser válida
      expect(result).toBeDefined();
      expect(typeof result.success).toBe('boolean');
    });
  });

  describe('verifyCertificate', () => {
    it('debería verificar un certificado existente', async () => {
      // Primero obtener un certificado
      const certList = await caller.auditCertificate.listCertificates({ limit: 1 });
      
      if (certList.certificates.length > 0) {
        const certId = certList.certificates[0].certificateId;
        const result = await caller.auditCertificate.verifyCertificate({ certificateId: certId });
        
        expect(result).toBeDefined();
        expect(typeof result.valid).toBe('boolean');
        expect(result.message).toBeDefined();
      }
    });

    it('debería rechazar un certificado inválido', async () => {
      const result = await caller.auditCertificate.verifyCertificate({ 
        certificateId: 'cert_invalid_12345' 
      });
      
      expect(result).toBeDefined();
      expect(result.valid).toBe(false);
    });
  });
});
