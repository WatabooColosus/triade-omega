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

describe('Manus Router', () => {
  const ctx = createPublicContext();
  const caller = appRouter.createCaller(ctx);

  describe('getInternalState', () => {
    it('debería retornar una respuesta válida', async () => {
      const result = await caller.manus.getInternalState();
      expect(result).toBeDefined();
      expect(typeof result === 'object').toBe(true);
    });
  });

  describe('getProfile', () => {
    it('debería retornar una respuesta válida', async () => {
      const result = await caller.manus.getProfile();
      expect(result).toBeDefined();
      expect(typeof result === 'object').toBe(true);
    });
  });

  describe('getCoherenceHistory', () => {
    it('debería retornar un array de historial', async () => {
      const result = await caller.manus.getCoherenceHistory();
      expect(result).toBeDefined();
      expect(Array.isArray(result.history)).toBe(true);
    });
  });

  describe('getManusConversations', () => {
    it('debería retornar un array de conversaciones', async () => {
      const result = await caller.manus.getManusConversations();
      expect(result).toBeDefined();
      expect(Array.isArray(result.conversations)).toBe(true);
    });
  });

  describe('getLearningStats', () => {
    it('debería retornar estadísticas válidas', async () => {
      const result = await caller.manus.getLearningStats();
      expect(result).toBeDefined();
      expect(typeof result === 'object').toBe(true);
    });
  });

  describe('getAudits', () => {
    it('debería retornar un array de auditorías', async () => {
      const result = await caller.manus.getAudits();
      expect(result).toBeDefined();
      expect(Array.isArray(result.audits)).toBe(true);
    });
  });
});
