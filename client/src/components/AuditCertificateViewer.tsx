import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertCircle, Copy, Download, Loader2, Shield } from 'lucide-react';

export default function AuditCertificateViewer() {
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Obtener último certificado
  const { data: latestCert } = trpc.auditCertificate.getLatestCertificate.useQuery();

  // Listar certificados
  const { data: certList } = trpc.auditCertificate.listCertificates.useQuery({ limit: 10 });

  // Verificar certificado
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const verifyQuery = trpc.auditCertificate.verifyCertificate.useQuery(
    { certificateId: verifyingId || '' },
    { enabled: !!verifyingId }
  );

  // Generar certificado
  const generateMutation = trpc.auditCertificate.generateCertificate.useMutation({
    onSuccess: (data) => {
      if (data.success && data.certificate) {
        setSelectedCertId(data.certificate.certificateId);
      }
    },
  });

  const handleVerify = (certId: string) => {
    setVerifyingId(certId);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (cert: any) => {
    const data = JSON.stringify(cert, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `manus-audit-${cert.certificateId}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const selectedCert = selectedCertId
    ? certList?.certificates.find((c: any) => c.certificateId === selectedCertId)
    : latestCert?.certificate;

  const verificationResult = verifyQuery.data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-primary flex items-center gap-2">
            <Shield className="h-8 w-8" />
            Certificados de Auditoría
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Certificados criptográficos verificables de la coherencia y ética de Manus
          </p>
        </div>
        <Button
          onClick={() => generateMutation.mutate()}
          disabled={generateMutation.isPending}
          className="bg-green-600 hover:bg-green-700"
        >
          {generateMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          Generar Certificado
        </Button>
      </div>

      {/* Último Certificado */}
      {selectedCert && (
        <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-border p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-green-400">Certificado Activo</h3>
              <p className="text-sm text-muted-foreground mt-1">ID: {selectedCert.certificateId}</p>
            </div>
            <Badge className="bg-green-600">VERIFICABLE</Badge>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Coherencia</p>
              <p className="text-2xl font-bold text-cyan-400">{selectedCert.coherenceScore?.toFixed(1)}%</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Ética</p>
              <p className="text-2xl font-bold text-green-400">{selectedCert.ethicalScore?.toFixed(1)}%</p>
            </div>
            <div className="bg-background/50 rounded p-3">
              <p className="text-xs text-muted-foreground mb-1">Reputación</p>
              <p className="text-2xl font-bold text-purple-400">{selectedCert.reputationScore?.toFixed(1)}%</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Hash de Componentes:</span>
              <code className="bg-background px-2 py-1 rounded text-xs font-mono">
                {selectedCert.componentsHash?.substring(0, 16)}...
              </code>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Hash de Métricas:</span>
              <code className="bg-background px-2 py-1 rounded text-xs font-mono">
                {selectedCert.metricsHash?.substring(0, 16)}...
              </code>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Fecha de Creación:</span>
              <span className="font-mono">
                {new Date(selectedCert.createdAt).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => handleVerify(selectedCert.certificateId)}
              disabled={verifyQuery.isLoading}
              variant="outline"
              size="sm"
            >
              {verifyQuery.isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Verificar
            </Button>
            <Button
              onClick={() => handleCopy(selectedCert.verificationUrl)}
              variant="outline"
              size="sm"
            >
              {copied ? <CheckCircle className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
              {copied ? 'Copiado' : 'Copiar URL'}
            </Button>
            <Button
              onClick={() => handleDownload(selectedCert)}
              variant="outline"
              size="sm"
            >
              <Download className="h-4 w-4 mr-2" />
              Descargar
            </Button>
          </div>
        </Card>
      )}

      {/* Resultado de Verificación */}
      {verificationResult && (
        <Card className={`border-border p-6 ${verificationResult.valid ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
          <div className="flex items-start gap-4">
            {verificationResult.valid ? (
              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
            ) : (
              <AlertCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
            )}
            <div>
              <h4 className={`font-bold ${verificationResult.valid ? 'text-green-400' : 'text-red-400'}`}>
                {verificationResult.message}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">
                {verificationResult.valid
                  ? 'La firma criptográfica es válida. Los datos no han sido modificados.'
                  : 'La firma criptográfica es inválida. Los datos podrían haber sido modificados.'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Lista de Certificados */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4">Historial de Certificados</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {certList?.certificates && certList.certificates.length > 0 ? (
            certList.certificates.map((cert: any) => (
              <button
                key={cert.certificateId}
                onClick={() => setSelectedCertId(cert.certificateId)}
                className={`w-full text-left p-3 rounded border transition-colors ${
                  selectedCertId === cert.certificateId
                    ? 'bg-primary/20 border-primary'
                    : 'bg-background/50 border-border hover:border-primary'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-sm">{cert.certificateId.substring(0, 20)}...</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(cert.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-cyan-600">{cert.coherenceScore?.toFixed(0)}%</Badge>
                    <Badge className="bg-green-600">{cert.ethicalScore?.toFixed(0)}%</Badge>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-4">No hay certificados disponibles</p>
          )}
        </div>
      </Card>

      {/* Información de Verificación Pública */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold mb-4">Verificación Pública</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Cualquiera puede verificar la autenticidad de los certificados de Manus sin acceso a la base de datos.
          Los certificados están firmados criptográficamente con RSA-2048.
        </p>
        <div className="bg-background rounded p-4 font-mono text-xs space-y-2">
          <p className="text-muted-foreground">
            <span className="text-cyan-400">$</span> curl https://api.manus.space/verify/cert/
            <span className="text-yellow-400">CERTIFICATE_ID</span>
          </p>
          <p className="text-muted-foreground">
            <span className="text-cyan-400">$</span> openssl dgst -sha256 -verify public.pem -signature cert.sig
            data.json
          </p>
        </div>
      </Card>
    </div>
  );
}
