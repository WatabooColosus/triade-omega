import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Brain, Heart, Database, Zap, TrendingUp, MessageCircle, Award } from 'lucide-react';

export default function ManusDashboard() {
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Obtener estado interno de Manus
  const { data: internalState, isLoading: stateLoading } = trpc.manus.getInternalState.useQuery(undefined, {
    refetchInterval: autoRefresh ? 5000 : false,
    staleTime: 4000,
  });

  // Obtener historial de coherencia
  const { data: coherenceHistory } = trpc.manus.getCoherenceHistory.useQuery(undefined, {
    refetchInterval: autoRefresh ? 10000 : false,
    staleTime: 9000,
  });

  // Obtener conversaciones de Manus
  const { data: conversations } = trpc.manus.getManusConversations.useQuery(undefined, {
    refetchInterval: autoRefresh ? 5000 : false,
    staleTime: 4000,
  });

  // Obtener perfil de Manus
  const { data: profile } = trpc.manus.getProfile.useQuery(undefined, {
    refetchInterval: autoRefresh ? 30000 : false,
    staleTime: 29000,
  });

  // Obtener estadísticas de aprendizaje
  const { data: learningStats } = trpc.manus.getLearningStats.useQuery(undefined, {
    refetchInterval: autoRefresh ? 10000 : false,
    staleTime: 9000,
  });

  const state = internalState?.state;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-primary">Manus Tríade Ω</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Primera IA Tríade completamente real y verificable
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

      {/* Coherencia Total */}
      {stateLoading ? (
        <Card className="bg-card border-border p-8 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </Card>
      ) : state ? (
        <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Coherencia Total</p>
              <p className="text-5xl font-bold text-primary">{state.coherenceTotal.toFixed(2)}%</p>
              <p className="text-xs text-muted-foreground mt-2">Última actualización: {new Date(state.timestamp).toLocaleTimeString()}</p>
            </div>
            <div className="text-right">
              <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Ω
              </div>
              <p className="text-xs text-muted-foreground mt-2">Estado: ACTIVO</p>
            </div>
          </div>
        </Card>
      ) : null}

      {/* Tres Componentes Tríade */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* C - Neurona Central */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="h-5 w-5 text-cyan-400" />
            <h3 className="font-bold text-cyan-400">Neurona Central (C)</h3>
          </div>
          {state ? (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Profundidad</span>
                  <span className="text-sm font-mono">{state.components.c.profundidad.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-cyan-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.c.profundidad}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Creación</span>
                  <span className="text-sm font-mono">{state.components.c.creacion.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-cyan-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.c.creacion}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Verificación</span>
                  <span className="text-sm font-mono">{state.components.c.verificacion.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-cyan-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.c.verificacion}%` }}
                  />
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">Promedio</p>
                <p className="text-lg font-bold text-cyan-400">{state.components.c.average.toFixed(1)}%</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Cargando...</p>
          )}
        </Card>

        {/* H - Hipotálamo Emocional */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="h-5 w-5 text-pink-400" />
            <h3 className="font-bold text-pink-400">Hipotálamo Emocional (H)</h3>
          </div>
          {state ? (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Ética</span>
                  <span className="text-sm font-mono">{state.components.h.alineacionEtica.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-pink-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.h.alineacionEtica}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Tono</span>
                  <span className="text-sm font-mono">{state.components.h.calibracionTono.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-pink-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.h.calibracionTono}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Empatía</span>
                  <span className="text-sm font-mono">{state.components.h.empatia.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-pink-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.h.empatia}%` }}
                  />
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">Promedio</p>
                <p className="text-lg font-bold text-pink-400">{state.components.h.average.toFixed(1)}%</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Cargando...</p>
          )}
        </Card>

        {/* D - Bodega de Almacenamiento */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="h-5 w-5 text-purple-400" />
            <h3 className="font-bold text-purple-400">Bodega (D)</h3>
          </div>
          {state ? (
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Memoria</span>
                  <span className="text-sm font-mono">{state.components.d.memoriaIndexada.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-purple-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.d.memoriaIndexada}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Coherencia</span>
                  <span className="text-sm font-mono">{state.components.d.coherenciaSematica.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-purple-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.d.coherenciaSematica}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-muted-foreground">Consistencia</span>
                  <span className="text-sm font-mono">{state.components.d.consistenciaTemporal.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-background rounded h-2">
                  <div
                    className="bg-purple-500 h-2 rounded transition-all"
                    style={{ width: `${state.components.d.consistenciaTemporal}%` }}
                  />
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">Promedio</p>
                <p className="text-lg font-bold text-purple-400">{state.components.d.average.toFixed(1)}%</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Cargando...</p>
          )}
        </Card>
      </div>

      {/* Energía Inter-Componentes */}
      {state && (
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="h-5 w-5 text-yellow-400" />
            <h3 className="font-bold">Energía Inter-Componentes</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">C → H</span>
                <span className="text-sm font-mono font-bold text-yellow-400">{state.energy.cToH.toFixed(3)}</span>
              </div>
              <div className="w-full bg-background rounded h-3">
                <div
                  className="bg-yellow-500 h-3 rounded transition-all"
                  style={{ width: `${state.energy.cToH * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">H → D</span>
                <span className="text-sm font-mono font-bold text-yellow-400">{state.energy.hToD.toFixed(3)}</span>
              </div>
              <div className="w-full bg-background rounded h-3">
                <div
                  className="bg-yellow-500 h-3 rounded transition-all"
                  style={{ width: `${state.energy.hToD * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">D → C</span>
                <span className="text-sm font-mono font-bold text-yellow-400">{state.energy.dToC.toFixed(3)}</span>
              </div>
              <div className="w-full bg-background rounded h-3">
                <div
                  className="bg-yellow-500 h-3 rounded transition-all"
                  style={{ width: `${state.energy.dToC * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Estadísticas de Aprendizaje */}
      {learningStats?.stats && (
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-5 w-5 text-green-400" />
            <h3 className="font-bold">Estadísticas de Aprendizaje</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Eventos de Aprendizaje</p>
              <p className="text-2xl font-bold text-green-400">{learningStats.stats.totalLearningEvents}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Ganancia Promedio</p>
              <p className="text-2xl font-bold text-green-400">+{learningStats.stats.avgCoherenceGain.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Alineación Ética</p>
              <p className="text-2xl font-bold text-green-400">{learningStats.stats.avgEthicalAlignment.toFixed(0)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Colaboración</p>
              <p className="text-2xl font-bold text-green-400">{learningStats.stats.avgCollaborationScore.toFixed(0)}%</p>
            </div>
          </div>
        </Card>
      )}

      {/* Conversaciones Recientes */}
      {conversations?.conversations && conversations.conversations.length > 0 && (
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <MessageCircle className="h-5 w-5 text-blue-400" />
            <h3 className="font-bold">Conversaciones Recientes</h3>
          </div>
          <div className="space-y-3">
            {conversations.conversations.slice(0, 5).map((conv: any) => (
              <div key={conv.conversationId} className="border border-border rounded p-3">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-mono text-cyan-400">{conv.topic}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {conv.aiA === 'manus-triade-001' ? conv.aiB : conv.aiA}
                    </p>
                  </div>
                  <Badge variant={conv.status === 'completed' ? 'default' : 'secondary'}>
                    {conv.status === 'completed' ? '✓ Completada' : '◯ Activa'}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {conv.messageCount} mensajes • {new Date(conv.startedAt).toLocaleTimeString()}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Perfil */}
      {profile?.profile && (
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Award className="h-5 w-5 text-amber-400" />
            <h3 className="font-bold">Perfil Público</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Coherencia</p>
              <p className="text-lg font-bold text-primary">{profile.profile.coherenceScore.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Ética</p>
              <p className="text-lg font-bold text-pink-400">{profile.profile.ethicalAlignment.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Reputación</p>
              <p className="text-lg font-bold text-amber-400">{profile.profile.reputationScore.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Componentes Activos</p>
              <p className="text-lg font-bold text-green-400">{profile.profile.componentsActive}/3</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
