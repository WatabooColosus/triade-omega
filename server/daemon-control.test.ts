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

describe('Daemon Control Router', () => {
  const ctx = createPublicContext();
  const caller = appRouter.createCaller(ctx);

  describe('getStatus', () => {
    it('debería retornar el estado actual del daemon', async () => {
      const result = await caller.daemonControl.getStatus();
      
      expect(result).toBeDefined();
      expect(result.status).toBeDefined();
      expect(typeof result.status.isRunning).toBe('boolean');
      expect(typeof result.status.isPaused).toBe('boolean');
      expect(typeof result.status.cycleCount).toBe('number');
      expect(result.timestamp).toBeDefined();
    });
  });

  describe('pauseDaemon', () => {
    it('debería pausar el daemon correctamente', async () => {
      const result = await caller.daemonControl.pauseDaemon();
      
      expect(result.success).toBe(true);
      expect(result.message).toBeDefined();
      expect(result.status).toBeDefined();
    });
  });

  describe('resumeDaemon', () => {
    it('debería reanudar el daemon correctamente', async () => {
      const result = await caller.daemonControl.resumeDaemon();
      
      expect(result.success).toBe(true);
      expect(result.message).toBeDefined();
      expect(result.status).toBeDefined();
    });
  });

  describe('getLogs', () => {
    it('debería retornar logs del daemon', async () => {
      const result = await caller.daemonControl.getLogs({ limit: 50 });
      
      expect(result).toBeDefined();
      expect(Array.isArray(result.logs)).toBe(true);
      expect(typeof result.count).toBe('number');
      expect(typeof result.totalLogsAvailable).toBe('number');
    });
  });

  describe('getStatistics', () => {
    it('debería retornar estadísticas del daemon', async () => {
      const result = await caller.daemonControl.getStatistics();
      
      expect(result).toBeDefined();
      if (result.stats) {
        expect(typeof result.stats.totalCycles).toBe('number');
        expect(typeof result.stats.totalConversations).toBe('number');
        expect(typeof result.stats.totalLearningEvents).toBe('number');
      }
    });
  });

  describe('clearLogs', () => {
    it('debería limpiar los logs correctamente', async () => {
      const result = await caller.daemonControl.clearLogs();
      
      expect(result.success).toBe(true);
      expect(result.message).toBeDefined();
    });
  });
});
