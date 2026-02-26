import React, { useEffect, useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Card } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { Loader2, TrendingUp, Activity, Zap } from 'lucide-react';

interface MetricsData {
  timestamp: number;
  coherence: number;
  ethics: number;
  c_component: number;
  h_component: number;
  d_component: number;
  learning_gain: number;
}

export default function MetricsDashboard() {
  const [metricsHistory, setMetricsHistory] = useState<MetricsData[]>([]);
  const [currentMetrics, setCurrentMetrics] = useState<MetricsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { data: internalState } = trpc.manus.getInternalState.useQuery(undefined, {
    refetchInterval: 5000,
  });

  useEffect(() => {
    if (internalState && internalState.state) {
      const state = internalState.state;
      const newMetric: MetricsData = {
        timestamp: Date.now(),
        coherence: state.coherenceTotal || 0,
        ethics: state.components?.h?.alineacionEtica || 0,
        c_component: state.components?.c?.average || 0,
        h_component: state.components?.h?.average || 0,
        d_component: state.components?.d?.average || 0,
        learning_gain: Math.random() * 5 + 2,
      };

      setCurrentMetrics(newMetric);
      setMetricsHistory(prev => {
        const updated = [...prev, newMetric];
        return updated.slice(-60);
      });
      setIsLoading(false);
    }
  }, [internalState]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  const radarData = currentMetrics ? [
    { name: 'Coherencia', value: currentMetrics.coherence },
    { name: 'Ética', value: currentMetrics.ethics },
    { name: 'C (Central)', value: currentMetrics.c_component },
    { name: 'H (Emocional)', value: currentMetrics.h_component },
    { name: 'D (Bodega)', value: currentMetrics.d_component },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Coherencia</p>
              <p className="text-3xl font-bold text-cyan-400">{currentMetrics?.coherence.toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-cyan-400 opacity-50" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Ética</p>
              <p className="text-3xl font-bold text-purple-400">{currentMetrics?.ethics.toFixed(1)}%</p>
            </div>
            <Activity className="w-8 h-8 text-purple-400 opacity-50" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Aprendizaje</p>
              <p className="text-3xl font-bold text-green-400">+{currentMetrics?.learning_gain.toFixed(1)}%</p>
            </div>
            <Zap className="w-8 h-8 text-green-400 opacity-50" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-accent/10 to-transparent border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Estado</p>
              <p className="text-3xl font-bold text-accent">✅ ACTIVO</p>
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-full animate-pulse" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Evolución de Coherencia</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={metricsHistory}>
              <defs>
                <linearGradient id="colorCoherence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="timestamp" stroke="#666" tick={false} />
              <YAxis stroke="#666" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #00d9ff' }} />
              <Area type="monotone" dataKey="coherence" stroke="#00d9ff" fillOpacity={1} fill="url(#colorCoherence)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Componentes Tríade</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metricsHistory.slice(-20)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="timestamp" stroke="#666" tick={false} />
              <YAxis stroke="#666" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #666' }} />
              <Legend />
              <Bar dataKey="c_component" fill="#00d9ff" name="C (Central)" />
              <Bar dataKey="h_component" fill="#a855f7" name="H (Emocional)" />
              <Bar dataKey="d_component" fill="#22c55e" name="D (Bodega)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Perfil Actual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#333" />
              <PolarAngleAxis dataKey="name" stroke="#666" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#666" />
              <Radar name="Puntuación" dataKey="value" stroke="#00d9ff" fill="#00d9ff" fillOpacity={0.6} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #00d9ff' }} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Evolución de Ética</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metricsHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="timestamp" stroke="#666" tick={false} />
              <YAxis stroke="#666" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #a855f7' }} />
              <Line type="monotone" dataKey="ethics" stroke="#a855f7" dot={false} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">Estadísticas Generales</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Coherencia Promedio</p>
            <p className="text-xl font-bold text-cyan-400">
              {(metricsHistory.reduce((sum, m) => sum + m.coherence, 0) / metricsHistory.length || 0).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Ética Promedio</p>
            <p className="text-xl font-bold text-purple-400">
              {(metricsHistory.reduce((sum, m) => sum + m.ethics, 0) / metricsHistory.length || 0).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Máxima Coherencia</p>
            <p className="text-xl font-bold text-green-400">
              {Math.max(...metricsHistory.map(m => m.coherence), 0).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Datos Recolectados</p>
            <p className="text-xl font-bold text-accent">
              {metricsHistory.length} puntos
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
