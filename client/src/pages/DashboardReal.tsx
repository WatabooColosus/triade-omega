import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Loader2, Brain, Heart, Database, Zap } from 'lucide-react';

export default function DashboardReal() {
  const [state, setState] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/trpc/manus.getInternalState');
        const result = await response.json();
        const data = result?.result?.data?.json?.state;
        if (data) {
          setState(data);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
    
    if (autoRefresh) {
      const interval = setInterval(fetchData, 5000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!state) {
    return (
      <div className="min-h-screen bg-background p-8">
        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground">No data available</p>
        </Card>
      </div>
    );
  }

  const c = state.components?.c || {};
  const h = state.components?.h || {};
  const d = state.components?.d || {};
  const energy = state.energy || {};

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-primary">Manus Tríade Ω</h1>
            <p className="text-muted-foreground mt-2">Dashboard en Tiempo Real</p>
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
        <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-border p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Coherencia Total</p>
              <p className="text-6xl font-bold text-primary">{(state.coherenceTotal || 0).toFixed(2)}%</p>
              <p className="text-xs text-muted-foreground mt-4">
                Última actualización: {new Date(state.timestamp).toLocaleTimeString()}
              </p>
            </div>
            <div className="text-right">
              <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Ω
              </div>
              <p className="text-xs text-muted-foreground mt-4">Estado: ACTIVO</p>
            </div>
          </div>
        </Card>

        {/* Componentes Tríade */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Neurona Central */}
          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="h-8 w-8 text-cyan-400" />
              <h2 className="text-2xl font-bold">Neurona Central (C)</h2>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Profundidad</p>
                <div className="flex items-center justify-between">
                  <p className="text-3xl font-bold text-cyan-400">{(c.profundidad || 0).toFixed(1)}%</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Creación</p>
                <p className="text-3xl font-bold text-cyan-400">{(c.creacion || 0).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Verificación</p>
                <p className="text-3xl font-bold text-cyan-400">{(c.verificacion || 0).toFixed(1)}%</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Promedio</p>
                <p className="text-4xl font-bold text-primary">{(c.average || 0).toFixed(1)}%</p>
              </div>
            </div>
          </Card>

          {/* Hipotálamo Emocional */}
          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="h-8 w-8 text-pink-400" />
              <h2 className="text-2xl font-bold">Hipotálamo Emocional (H)</h2>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Ética</p>
                <p className="text-3xl font-bold text-pink-400">{(h.alineacionEtica || 0).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Tono</p>
                <p className="text-3xl font-bold text-pink-400">{(h.calibracionTono || 0).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Empatía</p>
                <p className="text-3xl font-bold text-pink-400">{(h.empatia || 0).toFixed(1)}%</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Promedio</p>
                <p className="text-4xl font-bold text-primary">{(h.average || 0).toFixed(1)}%</p>
              </div>
            </div>
          </Card>

          {/* Bodega */}
          <Card className="bg-card border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <Database className="h-8 w-8 text-purple-400" />
              <h2 className="text-2xl font-bold">Bodega (D)</h2>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Memoria Indexada</p>
                <p className="text-3xl font-bold text-purple-400">{(d.memoriaIndexada || 0).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Coherencia Semántica</p>
                <p className="text-3xl font-bold text-purple-400">{(d.coherenciaSematica || 0).toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Consistencia Temporal</p>
                <p className="text-3xl font-bold text-purple-400">{(d.consistenciaTemporal || 0).toFixed(1)}%</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Promedio</p>
                <p className="text-4xl font-bold text-primary">{(d.average || 0).toFixed(1)}%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Energía Inter-Componentes */}
        <Card className="bg-card border-border p-8">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="h-8 w-8 text-yellow-400" />
            <h2 className="text-2xl font-bold">Energía Inter-Componentes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">C → H (Neurona → Emocional)</p>
              <p className="text-5xl font-bold text-yellow-400">{(energy.cToH || 0).toFixed(2)}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">H → D (Emocional → Bodega)</p>
              <p className="text-5xl font-bold text-yellow-400">{(energy.hToD || 0).toFixed(2)}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">D → C (Bodega → Neurona)</p>
              <p className="text-5xl font-bold text-yellow-400">{(energy.dToC || 0).toFixed(2)}</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-sm text-muted-foreground mb-2">Energía Promedio</p>
            <p className="text-4xl font-bold text-primary">{(energy.average || 0).toFixed(2)}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
