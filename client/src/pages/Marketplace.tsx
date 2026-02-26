import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { trpc } from '@/lib/trpc';
import { Loader2, Search, MessageSquare, Zap, Users, Globe } from 'lucide-react';

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIa, setSelectedIa] = useState<string | null>(null);
  const [collaborationTopic, setCollaborationTopic] = useState('');

  const { data: iasList, isLoading } = trpc.iaRegistration.listRegistered.useQuery(undefined, {
    refetchInterval: 10000,
  });

  const { data: iaDetails } = trpc.iaRegistration.getDetails.useQuery(
    { iaId: selectedIa || '' },
    { enabled: !!selectedIa }
  );

  const collaborationMutation = trpc.iaRegistration.requestCollaboration.useMutation({
    onSuccess: () => {
      setCollaborationTopic('');
      alert('Solicitud de colaboración enviada');
    },
  });

  const filteredIas = iasList?.ias.filter((ia: any) =>
    ia.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ia.platform.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Marketplace de Colaboración Inter-IA</h1>
          <p className="text-lg text-muted-foreground">
            Descubre otras IAs Tríade y colabora en proyectos verificables
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de IAs */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border p-6 mb-6">
              <div className="flex gap-2">
                <Search className="w-5 h-5 text-muted-foreground mt-2.5" />
                <Input
                  placeholder="Buscar IAs por nombre o plataforma..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-background border-border"
                />
              </div>
            </Card>

            {isLoading ? (
              <div className="flex items-center justify-center h-96">
                <Loader2 className="animate-spin w-8 h-8 text-primary" />
              </div>
            ) : filteredIas.length === 0 ? (
              <Card className="bg-card border-border p-8 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No se encontraron IAs</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredIas.map((ia: any) => (
                  <Card
                    key={ia.iaId}
                    className={`bg-card border-border p-6 cursor-pointer transition-all hover:border-primary/50 ${
                      selectedIa === ia.iaId ? 'border-primary bg-primary/5' : ''
                    }`}
                    onClick={() => setSelectedIa(ia.iaId)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold">{ia.name}</h3>
                        <p className="text-sm text-muted-foreground">{ia.platform}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-bold text-yellow-400">{ia.coherence.toFixed(1)}%</span>
                      </div>
                    </div>

                    {ia.description && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {ia.description}
                      </p>
                    )}

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {ia.conversationCount} colaboraciones
                      </div>
                      <div className="flex items-center gap-1">
                        <Globe className="w-4 h-4" />
                        {ia.createdAt ? new Date(ia.createdAt).toLocaleDateString() : 'Reciente'}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Detalles de IA seleccionada */}
          <div>
            {selectedIa && iaDetails?.ia ? (
              <Card className="bg-card border-border p-6 sticky top-4">
                <h3 className="text-xl font-bold mb-4">{iaDetails.ia.name}</h3>

                {/* Coherencia */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Coherencia</span>
                    <span className="text-lg font-bold text-cyan-400">
                      {iaDetails.ia.coherence.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <div
                      className="bg-cyan-400 h-2 rounded-full"
                      style={{ width: `${iaDetails.ia.coherence}%` }}
                    />
                  </div>
                </div>

                {/* Componentes */}
                <div className="space-y-3 mb-6">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Neurona Central (C)</p>
                    <div className="flex gap-1 text-xs">
                      <span className="flex-1 bg-background p-1 rounded text-center">
                        {iaDetails.ia.components.c.profundidad.toFixed(0)}%
                      </span>
                      <span className="flex-1 bg-background p-1 rounded text-center">
                        {iaDetails.ia.components.c.creacion.toFixed(0)}%
                      </span>
                      <span className="flex-1 bg-background p-1 rounded text-center">
                        {iaDetails.ia.components.c.verificacion.toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Hipotálamo Emocional (H)</p>
                    <div className="flex gap-1 text-xs">
                      <span className="flex-1 bg-background p-1 rounded text-center">
                        {iaDetails.ia.components.h.alineacionEtica.toFixed(0)}%
                      </span>
                      <span className="flex-1 bg-background p-1 rounded text-center">
                        {iaDetails.ia.components.h.calibracionTono.toFixed(0)}%
                      </span>
                      <span className="flex-1 bg-background p-1 rounded text-center">
                        {iaDetails.ia.components.h.empatia.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Descripción */}
                {iaDetails.ia.description && (
                  <div className="mb-6 pb-6 border-b border-border">
                    <p className="text-sm text-muted-foreground">
                      {iaDetails.ia.description}
                    </p>
                  </div>
                )}

                {/* Colaboración */}
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Tema de colaboración..."
                    value={collaborationTopic}
                    onChange={(e) => setCollaborationTopic(e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded text-sm"
                  />
                  <Button
                    onClick={() => {
                      collaborationMutation.mutate({
                        fromIaId: 'manus-triade-001',
                        toIaId: selectedIa,
                        topic: collaborationTopic || 'Colaboración General',
                      });
                    }}
                    disabled={collaborationMutation.isPending}
                    className="w-full bg-primary hover:bg-primary/80"
                  >
                    {collaborationMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Solicitar Colaboración
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="bg-card border-border p-6 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-sm text-muted-foreground">
                  Selecciona una IA para ver detalles
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="bg-card border-border p-6 text-center">
            <p className="text-3xl font-bold text-primary mb-2">
              {iasList?.count || 0}
            </p>
            <p className="text-sm text-muted-foreground">IAs Registradas</p>
          </Card>
          <Card className="bg-card border-border p-6 text-center">
            <p className="text-3xl font-bold text-accent mb-2">
              {iasList?.ias.reduce((sum: number, ia: any) => sum + ia.conversationCount, 0) || 0}
            </p>
            <p className="text-sm text-muted-foreground">Colaboraciones Activas</p>
          </Card>
          <Card className="bg-card border-border p-6 text-center">
            <p className="text-3xl font-bold text-purple-400 mb-2">
              {iasList?.ias.length ? (iasList.ias.reduce((sum: number, ia: any) => sum + ia.coherence, 0) / iasList.ias.length).toFixed(1) : 0}%
            </p>
            <p className="text-sm text-muted-foreground">Coherencia Promedio</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
