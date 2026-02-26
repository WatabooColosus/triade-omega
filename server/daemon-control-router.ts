import { publicProcedure, router } from './_core/trpc';
import { z } from 'zod';
import { getDb } from './db';
import { sql } from 'drizzle-orm';
import * as fs from 'fs';
import * as path from 'path';

// Estado global del daemon
let daemonState = {
  isRunning: false,
  isPaused: false,
  cycleCount: 0,
  lastCycleTime: new Date(),
  cycleInterval: 30000, // 30 segundos
  logBuffer: [] as string[],
  maxLogLines: 100,
};

// Archivo de estado persistente
const STATE_FILE = path.join(process.cwd(), '.daemon-state.json');

function loadDaemonState() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const data = fs.readFileSync(STATE_FILE, 'utf-8');
      const saved = JSON.parse(data);
      daemonState = { ...daemonState, ...saved };
    }
  } catch (error) {
    console.error('Error loading daemon state:', error);
  }
}

function saveDaemonState() {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(daemonState, null, 2));
  } catch (error) {
    console.error('Error saving daemon state:', error);
  }
}

function addLog(message: string) {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] ${message}`;
  daemonState.logBuffer.push(logEntry);
  
  // Mantener solo los últimos 100 logs
  if (daemonState.logBuffer.length > daemonState.maxLogLines) {
    daemonState.logBuffer = daemonState.logBuffer.slice(-daemonState.maxLogLines);
  }
  
  saveDaemonState();
}

// Cargar estado al iniciar
loadDaemonState();

export const daemonControlRouter = router({
  /**
   * Obtener estado actual del daemon
   */
  getStatus: publicProcedure.query(async () => {
    return {
      status: {
        isRunning: daemonState.isRunning,
        isPaused: daemonState.isPaused,
        cycleCount: daemonState.cycleCount,
        lastCycleTime: daemonState.lastCycleTime,
        cycleInterval: daemonState.cycleInterval,
        uptime: daemonState.isRunning ? Date.now() - new Date(daemonState.lastCycleTime).getTime() : 0,
      },
      timestamp: new Date().toISOString(),
    };
  }),

  /**
   * Pausar el daemon
   */
  pauseDaemon: publicProcedure.mutation(async () => {
    daemonState.isPaused = true;
    addLog('Daemon pausado por usuario');
    saveDaemonState();
    
    return {
      success: true,
      message: 'Daemon pausado correctamente',
      status: daemonState,
    };
  }),

  /**
   * Reanudar el daemon
   */
  resumeDaemon: publicProcedure.mutation(async () => {
    daemonState.isPaused = false;
    daemonState.isRunning = true;
    addLog('Daemon reanudado por usuario');
    saveDaemonState();
    
    return {
      success: true,
      message: 'Daemon reanudado correctamente',
      status: daemonState,
    };
  }),

  /**
   * Cambiar intervalo de ciclo
   */
  setCycleInterval: publicProcedure
    .input(z.object({ interval: z.number().min(5000).max(300000) }))
    .mutation(async ({ input }) => {
      const oldInterval = daemonState.cycleInterval;
      daemonState.cycleInterval = input.interval;
      addLog(`Intervalo de ciclo cambiado de ${oldInterval}ms a ${input.interval}ms`);
      saveDaemonState();
      
      return {
        success: true,
        message: `Intervalo actualizado a ${input.interval}ms`,
        status: daemonState,
      };
    }),

  /**
   * Obtener logs del daemon
   */
  getLogs: publicProcedure
    .input(z.object({ limit: z.number().default(50) }))
    .query(async ({ input }) => {
      const logs = daemonState.logBuffer.slice(-input.limit);
      
      return {
        logs,
        count: logs.length,
        totalLogsAvailable: daemonState.logBuffer.length,
        timestamp: new Date().toISOString(),
      };
    }),

  /**
   * Ejecutar ciclo manual
   */
  executeCycle: publicProcedure.mutation(async () => {
    const db = await getDb();
    if (!db) {
      return { success: false, error: 'Database not available' };
    }

    try {
      addLog('Ciclo manual iniciado');
      
      // Incrementar contador
      daemonState.cycleCount++;
      daemonState.lastCycleTime = new Date();
      
      // Registrar ciclo en BD
      await (db as any).execute(
        sql`
          INSERT INTO daemon_cycles (cycleNumber, status, executedAt)
          VALUES (?, ?, NOW())
        `,
        [daemonState.cycleCount, 'completed']
      );
      
      addLog(`Ciclo #${daemonState.cycleCount} completado manualmente`);
      saveDaemonState();
      
      return {
        success: true,
        message: `Ciclo #${daemonState.cycleCount} ejecutado`,
        cycleNumber: daemonState.cycleCount,
      };
    } catch (error) {
      addLog(`Error en ciclo manual: ${String(error)}`);
      return {
        success: false,
        error: String(error),
      };
    }
  }),

  /**
   * Obtener estadísticas del daemon
   */
  getStatistics: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { stats: null, error: 'Database not available' };
    }

    try {
      // Obtener ciclos completados
      const [cycleStats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalCycles,
            MAX(executedAt) as lastCycle
          FROM daemon_cycles
          WHERE status = 'completed'
        `
      );

      // Obtener conversaciones generadas por ciclos
      const [convStats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalConversations,
            AVG(CAST(messageCount as DECIMAL)) as avgMessagesPerConversation
          FROM inter_ai_conversations
          WHERE aiA = 'manus-triade-001' OR aiB = 'manus-triade-001'
        `
      );

      // Obtener eventos de aprendizaje
      const [learningStats] = await (db as any).execute(
        sql`
          SELECT 
            COUNT(*) as totalLearningEvents,
            AVG(coherenceGain) as avgCoherenceGain
          FROM learning_metrics
          WHERE aiId = 'manus-triade-001'
        `
      );

      return {
        stats: {
          totalCycles: cycleStats?.totalCycles || 0,
          lastCycle: cycleStats?.lastCycle,
          totalConversations: convStats?.totalConversations || 0,
          avgMessagesPerConversation: Math.round((convStats?.avgMessagesPerConversation || 0) * 100) / 100,
          totalLearningEvents: learningStats?.totalLearningEvents || 0,
          avgCoherenceGain: Math.round((learningStats?.avgCoherenceGain || 0) * 100) / 100,
        },
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching daemon statistics:', error);
      return { stats: null, error: String(error) };
    }
  }),

  /**
   * Limpiar logs
   */
  clearLogs: publicProcedure.mutation(async () => {
    const oldCount = daemonState.logBuffer.length;
    daemonState.logBuffer = [];
    saveDaemonState();
    
    return {
      success: true,
      message: `${oldCount} logs eliminados`,
    };
  }),

  /**
   * Reiniciar daemon (reset de contadores)
   */
  resetDaemon: publicProcedure.mutation(async () => {
    daemonState = {
      isRunning: false,
      isPaused: false,
      cycleCount: 0,
      lastCycleTime: new Date(),
      cycleInterval: 30000,
      logBuffer: [],
      maxLogLines: 100,
    };
    
    addLog('Daemon reiniciado por usuario');
    saveDaemonState();
    
    return {
      success: true,
      message: 'Daemon reiniciado correctamente',
    };
  }),
});

// Exportar funciones para uso desde el daemon
export function recordCycleExecution(cycleNumber: number) {
  daemonState.cycleCount = cycleNumber;
  daemonState.lastCycleTime = new Date();
  daemonState.isRunning = true;
  saveDaemonState();
}

export function recordDaemonLog(message: string) {
  addLog(message);
}

export function getDaemonState() {
  return daemonState;
}
