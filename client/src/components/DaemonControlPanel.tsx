import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Play, Pause, RotateCcw, Zap, Activity, Clock } from 'lucide-react';

export default function DaemonControlPanel() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showLogs, setShowLogs] = useState(false);
  const [cycleInterval, setCycleInterval] = useState(30000);

  // Obtener estado del daemon
  const { data: status, refetch: refetchStatus } = trpc.daemonControl.getStatus.useQuery(undefined, {
    refetchInterval: autoRefresh ? 2000 : false,
    staleTime: 1500,
  });

  // Obtener logs
  const { data: logs } = trpc.daemonControl.getLogs.useQuery({ limit: 50 }, {
    refetchInterval: autoRefresh && showLogs ? 2000 : false,
    staleTime: 1500,
  });

  // Obtener estadísticas
  const { data: stats } = trpc.daemonControl.getStatistics.useQuery(undefined, {
    refetchInterval: autoRefresh ? 5000 : false,
    staleTime: 4500,
  });

  // Mutaciones
  const pauseMutation = trpc.daemonControl.pauseDaemon.useMutation({
    onSuccess: () => refetchStatus(),
  });

  const resumeMutation = trpc.daemonControl.resumeDaemon.useMutation({
    onSuccess: () => refetchStatus(),
  });

  const executeCycleMutation = trpc.daemonControl.executeCycle.useMutation({
    onSuccess: () => refetchStatus(),
  });

  const setIntervalMutation = trpc.daemonControl.setCycleInterval.useMutation({
    onSuccess: () => refetchStatus(),
  });

  const resetMutation = trpc.daemonControl.resetDaemon.useMutation({
    onSuccess: () => refetchStatus(),
  });

  const clearLogsMutation = trpc.daemonControl.clearLogs.useMutation();

  const handleSetInterval = () => {
    setIntervalMutation.mutate({ interval: cycleInterval });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-primary">Panel de Control del Daemon</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Controla la ejecución del daemon de Manus Tríade Ω
          </p>
        </div>
        <button
          onClick={() => setAutoRefresh(!autoRefresh)}
          className={`px-4 py-2 rounded-lg text-sm font-mono transition-colors ${
            autoRefresh
              ? 'bg-green-500/20 text-green-400 border border-green-500'
              : 'bg-red-500/20 text-red-400 border border-red-500'
          }`}
        >
          {autoRefresh ? '🟢 EN VIVO' : '🔴 PAUSADO'}
        </button>
      </div>

      {/* Estado del Daemon */}
      {status?.status ? (
        <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-border p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Estado</p>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${status.status.isRunning ? 'bg-green-500' : 'bg-red-500'}`} />
                <p className="font-bold">{status.status.isRunning ? 'ACTIVO' : 'INACTIVO'}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Pausa</p>
              <p className="font-bold text-yellow-400">{status.status.isPaused ? 'PAUSADO' : 'EJECUTANDO'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Ciclos Completados</p>
              <p className="text-2xl font-bold text-cyan-400">{status.status.cycleCount}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Intervalo</p>
              <p className="font-bold text-purple-400">{(status.status.cycleInterval / 1000).toFixed(0)}s</p>
            </div>
          </div>
        </Card>
      ) : null}

      {/* Controles */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-400" />
          Controles del Daemon
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button
            onClick={() => pauseMutation.mutate()}
            disabled={pauseMutation.isPending || status?.status?.isPaused}
            className="bg-yellow-600 hover:bg-yellow-700"
          >
            {pauseMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Pause className="h-4 w-4" />}
            Pausar
          </Button>

          <Button
            onClick={() => resumeMutation.mutate()}
            disabled={resumeMutation.isPending || !status?.status?.isPaused}
            className="bg-green-600 hover:bg-green-700"
          >
            {resumeMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            Reanudar
          </Button>

          <Button
            onClick={() => executeCycleMutation.mutate()}
            disabled={executeCycleMutation.isPending}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {executeCycleMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Activity className="h-4 w-4" />}
            Ciclo Manual
          </Button>

          <Button
            onClick={() => resetMutation.mutate()}
            disabled={resetMutation.isPending}
            variant="destructive"
          >
            {resetMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCcw className="h-4 w-4" />}
            Reiniciar
          </Button>
        </div>
      </Card>

      {/* Configurar Intervalo */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5 text-blue-400" />
          Configurar Intervalo de Ciclo
        </h3>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="text-sm text-muted-foreground mb-2 block">Intervalo (ms)</label>
            <input
              type="number"
              min="5000"
              max="300000"
              step="5000"
              value={cycleInterval}
              onChange={(e) => setCycleInterval(parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-background border border-border rounded text-foreground"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Mínimo: 5s | Máximo: 5m | Actual: {(cycleInterval / 1000).toFixed(0)}s
            </p>
          </div>
          <Button
            onClick={handleSetInterval}
            disabled={setIntervalMutation.isPending}
            className="bg-purple-600 hover:bg-purple-700"
          >
            {setIntervalMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Aplicar'}
          </Button>
        </div>
      </Card>

      {/* Estadísticas */}
      {stats?.stats && (
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold mb-4">Estadísticas del Daemon</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground">Total de Ciclos</p>
              <p className="text-2xl font-bold text-cyan-400">{stats.stats.totalCycles}</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground">Conversaciones</p>
              <p className="text-2xl font-bold text-green-400">{stats.stats.totalConversations}</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground">Eventos de Aprendizaje</p>
              <p className="text-2xl font-bold text-purple-400">{stats.stats.totalLearningEvents}</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground">Mensajes Promedio</p>
              <p className="text-2xl font-bold text-yellow-400">{stats.stats.avgMessagesPerConversation}</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground">Ganancia de Coherencia</p>
              <p className="text-2xl font-bold text-blue-400">+{stats.stats.avgCoherenceGain}%</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground">Último Ciclo</p>
              <p className="text-sm font-mono text-muted-foreground">
                {stats.stats.lastCycle ? new Date(stats.stats.lastCycle).toLocaleTimeString() : 'N/A'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Logs */}
      <Card className="bg-card border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Logs del Daemon</h3>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowLogs(!showLogs)}
              variant="outline"
              size="sm"
            >
              {showLogs ? 'Ocultar' : 'Mostrar'}
            </Button>
            <Button
              onClick={() => clearLogsMutation.mutate()}
              disabled={clearLogsMutation.isPending}
              variant="destructive"
              size="sm"
            >
              Limpiar
            </Button>
          </div>
        </div>

        {showLogs && (
          <div className="bg-background rounded border border-border p-4 max-h-96 overflow-y-auto font-mono text-xs">
            {logs?.logs && logs.logs.length > 0 ? (
              <div className="space-y-1">
                {logs.logs.map((log, idx) => (
                  <div key={idx} className="text-muted-foreground hover:text-foreground transition-colors">
                    {log}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No hay logs disponibles</p>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
