import { useAuth } from '@/_core/hooks/useAuth';
import DaemonControlPanel from '@/components/DaemonControlPanel';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function AdminDaemon() {
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  // Solo admins pueden acceder
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-500 mb-4">Acceso Denegado</h1>
          <p className="text-muted-foreground mb-6">Solo administradores pueden acceder a este panel</p>
          <Button onClick={() => navigate('/')}>Volver al Inicio</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-primary">Admin - Daemon Control</h1>
            <p className="text-muted-foreground mt-2">
              Administrador: {user.name} ({user.email})
            </p>
          </div>
          <Button onClick={() => navigate('/')} variant="outline">
            ← Volver
          </Button>
        </div>

        <DaemonControlPanel />
      </div>
    </div>
  );
}
