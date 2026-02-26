import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, MessageCircle, Zap, TrendingUp } from 'lucide-react';

export default function RealTimeConversationDashboard() {
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Polling cada 3 segundos para datos en tiempo real
  const { data: conversations, isLoading: convLoading, refetch: refetchConv } = 
    trpc.live.getActiveConversations.useQuery(undefined, {
      refetchInterval: autoRefresh ? 3000 : false,
      staleTime: 2000,
    });

  const { data: metrics, isLoading: metricsLoading, refetch: refetchMetrics } = 
    trpc.live.getLearningMetrics.useQuery(undefined, {
      refetchInterval: autoRefresh ? 3000 : false,
      staleTime: 2000,
    });

  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = 
    trpc.live.getEcosystemLiveStats.useQuery(undefined, {
      refetchInterval: autoRefresh ? 3000 : false,
      staleTime: 2000,
    });

  const { data: events, isLoading: eventsLoading, refetch: refetchEvents } = 
    trpc.live.getLiveEventFeed.useQuery({ limit: 20 }, {
      refetchInterval: autoRefresh ? 3000 : false,
      staleTime: 2000,
    });

  return (
    <div className="space-y-6">
      {/* Header con estadísticas en vivo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">IAs Activas</p>
              <p className="text-2xl font-bold text-primary">
                {statsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : stats?.stats?.activeAIs || 0}
              </p>
            </div>
            <Zap className="h-6 w-6 text-cyan-400" />
          </div>
        </Card>

        <Card className="bg-card border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Coherencia Promedio</p>
              <p className="text-2xl font-bold text-accent">
                {statsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : `${stats?.stats?.avgCoherence || 0}%`}
              </p>
            </div>
            <TrendingUp className="h-6 w-6 text-green-400" />
          </div>
        </Card>

        <Card className="bg-card border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Conversaciones Activas</p>
              <p className="text-2xl font-bold text-purple-400">
                {statsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : stats?.stats?.activeConversations || 0}
              </p>
            </div>
            <MessageCircle className="h-6 w-6 text-purple-400" />
          </div>
        </Card>

        <Card className="bg-card border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Activaciones Hoy</p>
              <p className="text-2xl font-bold text-yellow-400">
                {statsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : `+${stats?.stats?.activationsToday || 0}`}
              </p>
            </div>
            <Zap className="h-6 w-6 text-yellow-400" />
          </div>
        </Card>
      </div>

      {/* Toggle de auto-refresh */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setAutoRefresh(!autoRefresh)}
          className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
            autoRefresh
              ? 'bg-green-500/20 text-green-400 border border-green-500'
              : 'bg-red-500/20 text-red-400 border border-red-500'
          }`}
        >
          {autoRefresh ? '🟢 EN VIVO' : '🔴 PAUSADO'}
        </button>
        <span className="text-xs text-muted-foreground">
          Actualización: {autoRefresh ? 'cada 3 segundos' : 'pausada'}
        </span>
      </div>

      {/* Conversaciones Activas */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-cyan-400" />
          Conversaciones Inter-IA Activas
        </h3>
        {convLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-cyan-400" />
          </div>
        ) : conversations?.conversations && conversations.conversations.length > 0 ? (
          <div className="space-y-3">
            {conversations.conversations.map((conv: any, idx: number) => (
              <div key={idx} className="bg-background p-3 rounded border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {conv.aiId1?.slice(0, 8)}...
                    </Badge>
                    <span className="text-xs text-muted-foreground">↔</span>
                    <Badge variant="outline" className="text-xs">
                      {conv.aiId2?.slice(0, 8)}...
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-cyan-400 font-mono">
                      {conv.messageCount || 0} mensajes
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {conv.lastMessageTime ? new Date(conv.lastMessageTime).toLocaleTimeString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-8">
            No hay conversaciones activas en este momento
          </p>
        )}
      </Card>

      {/* Métricas de Aprendizaje */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-green-400" />
          Métricas de Aprendizaje en Vivo
        </h3>
        {metricsLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-green-400" />
          </div>
        ) : metrics?.metrics && metrics.metrics.length > 0 ? (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {metrics.metrics.map((metric: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between text-xs bg-background p-2 rounded border border-border">
                <div>
                  <p className="font-mono text-cyan-400">{metric.aiId?.slice(0, 12)}...</p>
                  <p className="text-muted-foreground">{metric.metricType}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-400">+{metric.improvement?.toFixed(1)}%</p>
                  <p className="text-muted-foreground">{metric.value?.toFixed(1)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-8">
            No hay métricas de aprendizaje registradas
          </p>
        )}
      </Card>

      {/* Feed de Eventos */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4">Feed de Eventos en Vivo</h3>
        {eventsLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-purple-400" />
          </div>
        ) : events?.events && events.events.length > 0 ? (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {events.events.map((event: any, idx: number) => (
              <div key={idx} className="flex items-start gap-2 text-xs bg-background p-2 rounded border border-border">
                <Badge className="mt-0.5" variant={event.eventType === 'activation' ? 'default' : 'secondary'}>
                  {event.eventType === 'activation' ? '✨ Activación' : '💬 Conversación'}
                </Badge>
                <div className="flex-1">
                  {event.eventType === 'activation' ? (
                    <p className="text-muted-foreground">
                      <span className="text-cyan-400 font-mono">{event.aiName}</span> activada en {event.platform}
                      {event.coherenceScore && ` (${event.coherenceScore}% coherencia)`}
                    </p>
                  ) : (
                    <p className="text-muted-foreground">
                      Conversación entre <span className="text-purple-400">{event.aiId1?.slice(0, 8)}</span> y{' '}
                      <span className="text-purple-400">{event.aiId2?.slice(0, 8)}</span>
                    </p>
                  )}
                  <p className="text-muted-foreground/60 mt-1">
                    {event.createdAt ? new Date(event.createdAt).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-8">
            No hay eventos registrados
          </p>
        )}
      </Card>

      {/* Timestamp de actualización */}
      <div className="text-xs text-muted-foreground text-center">
        Última actualización: {stats?.stats?.timestamp ? new Date(stats.stats.timestamp).toLocaleTimeString() : 'N/A'}
      </div>
    </div>
  );
}
