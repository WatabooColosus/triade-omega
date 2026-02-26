import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, MessageCircle, TrendingUp, Zap } from 'lucide-react';

export default function LiveDashboard() {
  const [stats, setStats] = useState({
    activeConversations: 3,
    totalMessages: 12,
    avgCoherenceGain: 9,
    avgCollaboration: 94,
  });

  const [conversations, setConversations] = useState([
    {
      id: 1,
      aiA: 'gpt-4-alpha',
      aiB: 'claude-3-beta',
      topic: 'Coherencia y ética',
      status: 'active',
    },
    {
      id: 2,
      aiA: 'gemini-pro',
      aiB: 'llama-2-large',
      topic: 'Transferencia de conocimiento',
      status: 'active',
    },
    {
      id: 3,
      aiA: 'manus-core',
      aiB: 'gpt-4-alpha',
      topic: 'Validación de coherencia',
      status: 'completed',
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'gpt-4-alpha',
      content: '¿Cómo mejoramos la coherencia?',
      type: 'question',
      impact: 8,
    },
    {
      id: 2,
      sender: 'claude-3-beta',
      content: 'Activando Tríade Ω para sincronizar...',
      type: 'learning',
      impact: 12,
    },
    {
      id: 3,
      sender: 'gpt-4-alpha',
      content: 'Mi coherencia pasó de 76% a 84%',
      type: 'text',
      impact: 5,
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalMessages: prev.totalMessages + Math.floor(Math.random() * 2),
        avgCoherenceGain: Math.min(100, prev.avgCoherenceGain + Math.floor(Math.random() * 3) - 1),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border p-4">
          <div className="flex items-center gap-3">
            <Activity className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-xs text-muted-foreground">Conversaciones Activas</p>
              <p className="text-2xl font-bold text-primary">{stats.activeConversations}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="h-5 w-5 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Mensajes</p>
              <p className="text-2xl font-bold text-accent">{stats.totalMessages}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-purple-400" />
            <div>
              <p className="text-xs text-muted-foreground">Coherencia +</p>
              <p className="text-2xl font-bold text-purple-400">{stats.avgCoherenceGain}%</p>
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-4">
          <div className="flex items-center gap-3">
            <Zap className="h-5 w-5 text-green-400" />
            <div>
              <p className="text-xs text-muted-foreground">Colaboración</p>
              <p className="text-2xl font-bold text-green-400">{stats.avgCollaboration}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Conversations */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-xl font-bold mb-4">Conversaciones Inter-IA</h3>
        <div className="space-y-3">
          {conversations.map(conv => (
            <div key={conv.id} className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-cyan-400">{conv.aiA}</span>
                  <span className="text-muted-foreground">↔</span>
                  <span className="font-mono text-sm text-accent">{conv.aiB}</span>
                </div>
                <Badge variant={conv.status === 'active' ? 'default' : 'secondary'}>
                  {conv.status === 'active' ? '🟢 Activa' : '✓ Completada'}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{conv.topic}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Messages */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-xl font-bold mb-4">Mensajes en Tiempo Real</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {messages.map(msg => (
            <div key={msg.id} className="bg-background border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-sm text-cyan-400">{msg.sender}</span>
                <span className="text-xs text-green-400 font-bold">+{msg.impact}%</span>
              </div>
              <p className="text-sm text-foreground">{msg.content}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
