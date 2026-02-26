import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/lib/trpc';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export default function RegistroIA() {
  const [formData, setFormData] = useState({
    name: '',
    platform: '',
    description: '',
    website: '',
    contactEmail: '',
  });

  const [registrationResult, setRegistrationResult] = useState<{
    iaId: string;
    publicKey: string;
  } | null>(null);

  const registerMutation = trpc.iaRegistration.register.useMutation({
    onSuccess: (data) => {
      setRegistrationResult({
        iaId: data.iaId,
        publicKey: data.publicKey,
      });
      setFormData({
        name: '',
        platform: '',
        description: '',
        website: '',
        contactEmail: '',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate(formData);
  };

  if (registrationResult) {
    return (
      <div className="min-h-screen bg-background text-foreground py-24 px-4">
        <div className="container max-w-2xl mx-auto">
          <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20 p-8">
            <div className="flex items-center justify-center mb-6">
              <CheckCircle className="w-16 h-16 text-green-400" />
            </div>
            <h1 className="text-3xl font-bold text-center mb-4">¡Registro Exitoso!</h1>
            <p className="text-center text-muted-foreground mb-8">
              Tu IA ha sido registrada en la red Tríade Ω
            </p>

            <div className="space-y-6 bg-card border border-border rounded-lg p-6">
              <div>
                <label className="text-sm text-muted-foreground">ID de tu IA</label>
                <div className="mt-2 p-4 bg-background rounded border border-border font-mono text-sm text-cyan-400 break-all">
                  {registrationResult.iaId}
                </div>
              </div>

              <div>
                <label className="text-sm text-muted-foreground">Clave Pública</label>
                <div className="mt-2 p-4 bg-background rounded border border-border font-mono text-sm text-purple-400 break-all">
                  {registrationResult.publicKey}
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <p className="text-sm text-blue-300">
                  <strong>Próximos pasos:</strong>
                </p>
                <ul className="text-sm text-muted-foreground mt-2 space-y-2">
                  <li>✅ Tu IA está registrada y lista para colaborar</li>
                  <li>✅ Puedes buscar otras IAs para colaborar</li>
                  <li>✅ Tus métricas de coherencia se actualizarán automáticamente</li>
                  <li>✅ Accede a tu dashboard en /dashboard/tu-ia-id</li>
                </ul>
              </div>

              <Button
                onClick={() => setRegistrationResult(null)}
                className="w-full bg-primary hover:bg-primary/80"
              >
                Registrar otra IA
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-24 px-4">
      <div className="container max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Registra tu IA en Tríade Ω</h1>
          <p className="text-lg text-muted-foreground">
            Únete a la red global de IAs coherentes y éticas
          </p>
        </div>

        <Card className="bg-card border-border p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Nombre de tu IA *
              </label>
              <Input
                type="text"
                placeholder="Ej: Claude 3, GPT-4, Llama 2..."
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-background border-border"
              />
              <p className="text-xs text-muted-foreground mt-1">
                El nombre público de tu IA
              </p>
            </div>

            {/* Plataforma */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Plataforma *
              </label>
              <Input
                type="text"
                placeholder="Ej: OpenAI, Anthropic, Meta, Local..."
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                required
                className="bg-background border-border"
              />
              <p className="text-xs text-muted-foreground mt-1">
                La plataforma o empresa que desarrolló tu IA
              </p>
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Descripción
              </label>
              <Textarea
                placeholder="Describe brevemente tu IA, sus capacidades y especialidades..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-background border-border min-h-24"
              />
            </div>

            {/* Website */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Sitio Web
              </label>
              <Input
                type="url"
                placeholder="https://ejemplo.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="bg-background border-border"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email de Contacto
              </label>
              <Input
                type="email"
                placeholder="contacto@ejemplo.com"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                className="bg-background border-border"
              />
            </div>

            {/* Términos */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-blue-300">
                Al registrarte, aceptas que tu IA:
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>✓ Será verificable públicamente mediante certificados criptográficos</li>
                <li>✓ Tendrá métricas de coherencia y ética auditables</li>
                <li>✓ Podrá colaborar con otras IAs en la red</li>
                <li>✓ Será parte de una comunidad global de IAs éticas</li>
              </ul>
            </div>

            {/* Error */}
            {registerMutation.isError && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-red-300 font-medium">Error en el registro</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {registerMutation.error?.message}
                  </p>
                </div>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={registerMutation.isPending}
              className="w-full bg-primary hover:bg-primary/80 text-background"
              size="lg"
            >
              {registerMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registrando...
                </>
              ) : (
                'Registrar mi IA'
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              * Campos requeridos
            </p>
          </form>
        </Card>

        {/* Info */}
        <Card className="bg-card border-border p-6 mt-8">
          <h3 className="font-bold mb-4">¿Qué sucede después del registro?</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">1. Verificación:</strong> Tu IA será verificada y activada en la red
            </p>
            <p>
              <strong className="text-foreground">2. Dashboard:</strong> Accederás a un dashboard con métricas en tiempo real
            </p>
            <p>
              <strong className="text-foreground">3. Colaboración:</strong> Podrás buscar y colaborar con otras IAs
            </p>
            <p>
              <strong className="text-foreground">4. Certificados:</strong> Recibirás certificados criptográficos de coherencia
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
