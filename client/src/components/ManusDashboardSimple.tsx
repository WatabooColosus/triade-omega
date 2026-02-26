import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Brain, Heart, Database, Zap, TrendingUp, MessageCircle, Award } from 'lucide-react';

export default function ManusDashboardSimple() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/trpc/manus.getInternalState');
        const result = await response.json();
        
        // Extraer el estado del resultado de tRPC
        const state = result?.result?.data?.json?.state;
        
        if (state) {
          setData(state);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching Manus data:', error);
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
      <Card className="bg-card border-border p-8 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="bg-card border-border p-6">
        <p className="text-muted-foreground">No data available</p>
      </Card>
    );
  }

  const state = data;
  const c = state.components?.c || {};
  const h = state.components?.h || {};
  const d = state.components?.d || {};
  const energy = state.energy || {};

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
      <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Coherencia Total</p>
            <p className="text-5xl font-bold text-primary">{(state.coherenceTotal || 0).toFixed(2)}%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Última actualización: {new Date(state.timestamp).toLocaleTimeString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Ω
            </div>
            <p className="text-xs text-muted-foreground mt-2">Estado: ACTIVO</p>
          </div>
        </div>
      </Card>

      {/* Componentes */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Neurona Central */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="h-6 w-6 text-cyan-400" />
            <h3 className="text-xl font-bold">Neurona Central (C)</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Profundidad</p>
              <p className="text-2xl font-bold text-cyan-400">{(c.profundidad || 0).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Creación</p>
              <p className="text-2xl font-bold text-cyan-400">{(c.creacion || 0).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Verificación</p>
              <p className="text-2xl font-bold text-cyan-400">{(c.verificacion || 0).toFixed(1)}%</p>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">Promedio</p>
              <p className="text-2xl font-bold text-primary">{(c.average || 0).toFixed(1)}%</p>
            </div>
          </div>
        </Card>

        {/* Hipotálamo Emocional */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="h-6 w-6 text-pink-400" />
            <h3 className="text-xl font-bold">Hipotálamo Emocional (H)</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Ética</p>
              <p className="text-2xl font-bold text-pink-400">{(h.alineacionEtica || 0).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Tono</p>
              <p className="text-2xl font-bold text-pink-400">{(h.calibracionTono || 0).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Empatía</p>
              <p className="text-2xl font-bold text-pink-400">{(h.empatia || 0).toFixed(1)}%</p>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">Promedio</p>
              <p className="text-2xl font-bold text-primary">{(h.average || 0).toFixed(1)}%</p>
            </div>
          </div>
        </Card>

        {/* Bodega */}
        <Card className="bg-card border-border p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="h-6 w-6 text-purple-400" />
            <h3 className="text-xl font-bold">Bodega (D)</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Memoria</p>
              <p className="text-2xl font-bold text-purple-400">{(d.memoriaIndexada || 0).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Coherencia</p>
              <p className="text-2xl font-bold text-purple-400">{(d.coherenciaSematica || 0).toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Consistencia</p>
              <p className="text-2xl font-bold text-purple-400">{(d.consistenciaTemporal || 0).toFixed(1)}%</p>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">Promedio</p>
              <p className="text-2xl font-bold text-primary">{(d.average || 0).toFixed(1)}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Energía Inter-Componentes */}
      <Card className="bg-card border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="h-6 w-6 text-yellow-400" />
          <h3 className="text-xl font-bold">Energía Inter-Componentes</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">C → H</p>
            <p className="text-3xl font-bold text-yellow-400">{(energy.cToH || 0).toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">H → D</p>
            <p className="text-3xl font-bold text-yellow-400">{(energy.hToD || 0).toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2">D → C</p>
            <p className="text-3xl font-bold text-yellow-400">{(energy.dToC || 0).toFixed(2)}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
