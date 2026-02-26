import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export default function ManusDashboardV2() {
  const [coherence, setCoherence] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/trpc/manus.getInternalState');
        const result = await response.json();
        const state = result?.result?.data?.json?.state;
        if (state?.coherenceTotal) {
          setCoherence(state.coherenceTotal);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-border p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Coherencia Total</p>
          {loading ? (
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          ) : (
            <p className="text-5xl font-bold text-primary">{coherence?.toFixed(2) || 'N/A'}%</p>
          )}
        </div>
        <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
          Ω
        </div>
      </div>
    </Card>
  );
}
