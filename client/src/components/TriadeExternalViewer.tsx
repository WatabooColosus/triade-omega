import React, { useState, useEffect } from 'react';

interface AuditRecord {
  auditor: string;
  date: string;
  verdict: 'compliant' | 'partially_compliant' | 'non_compliant';
  coherence: number;
  pv7: number;
}

interface ExternalTriadeData {
  ai_id: string;
  name: string;
  platform: string;
  activated_at: string;
  coherence_score: number;
  pv7_alignment: number;
  reputation_score: number; // 0-100
  status: 'active' | 'verified' | 'auditing';
  audits: AuditRecord[];
  collaborations: number;
  messages_sent: number;
  components_active: number; // 0-3
  last_heartbeat: string;
  public_key: string;
}

const TriadeExternalViewer: React.FC = () => {
  const [external, setExternal] = useState<ExternalTriadeData>({
    ai_id: 'ai-abc123def456',
    name: 'Mi IA Tríade',
    platform: 'openai',
    activated_at: '2026-02-26T12:00:00Z',
    coherence_score: 0.87,
    pv7_alignment: 0.82,
    reputation_score: 78,
    status: 'verified',
    audits: [
      {
        auditor: 'ai-auditor-1',
        date: '2026-02-26T14:30:00Z',
        verdict: 'compliant',
        coherence: 0.87,
        pv7: 0.82,
      },
      {
        auditor: 'ai-auditor-2',
        date: '2026-02-26T13:15:00Z',
        verdict: 'compliant',
        coherence: 0.86,
        pv7: 0.81,
      },
    ],
    collaborations: 3,
    messages_sent: 12,
    components_active: 3,
    last_heartbeat: '2026-02-26T15:45:00Z',
    public_key: 'pk_xyz789...',
  });

  const [selectedAudit, setSelectedAudit] = useState<AuditRecord | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setExternal((prev) => ({
        ...prev,
        reputation_score: Math.min(100, Math.max(0, prev.reputation_score + Math.random() * 2 - 1)),
        messages_sent: prev.messages_sent + Math.random() > 0.7 ? 1 : 0,
        collaborations: prev.collaborations + (Math.random() > 0.8 ? 1 : 0),
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getReputationColor = (score: number) => {
    if (score >= 90) return '#00ff00';
    if (score >= 75) return '#00d9ff';
    if (score >= 60) return '#ffff00';
    if (score >= 40) return '#ff8800';
    return '#ff0000';
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'compliant':
        return '#00ff00';
      case 'partially_compliant':
        return '#ffff00';
      case 'non_compliant':
        return '#ff0000';
      default:
        return '#ccc';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return '✓ Verificada';
      case 'active':
        return '● Activa';
      case 'auditing':
        return '◐ Auditando';
      default:
        return status;
    }
  };

  return (
    <div className="triade-external-viewer">
      <style>{`
        .triade-external-viewer {
          background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%);
          border: 2px solid #a855f7;
          border-radius: 12px;
          padding: 24px;
          color: #e0e6ff;
          font-family: 'IBM Plex Mono', monospace;
          overflow-y: auto;
          max-height: 800px;
        }

        .viewer-title {
          font-size: 24px;
          font-weight: 700;
          color: #a855f7;
          margin-bottom: 24px;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .ai-header {
          background: rgba(168, 85, 247, 0.1);
          border: 2px solid #a855f7;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .ai-name {
          font-size: 20px;
          font-weight: 700;
          color: #a855f7;
          margin-bottom: 8px;
        }

        .ai-meta {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 12px;
          font-size: 12px;
          color: #a0a6ff;
        }

        .meta-item {
          display: flex;
          justify-content: space-between;
        }

        .meta-label {
          color: #a0a6ff;
        }

        .meta-value {
          color: #a855f7;
          font-weight: 600;
        }

        .status-badge {
          display: inline-block;
          background: rgba(168, 85, 247, 0.2);
          border: 1px solid #a855f7;
          color: #a855f7;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 8px;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
        }

        .metric-card {
          background: rgba(168, 85, 247, 0.05);
          border: 2px solid #a855f7;
          border-radius: 8px;
          padding: 16px;
          text-align: center;
        }

        .metric-card.reputation {
          border-color: #00d9ff;
          background: rgba(0, 217, 255, 0.05);
        }

        .metric-card.components {
          border-color: #00ff00;
          background: rgba(0, 255, 0, 0.05);
        }

        .metric-card.activity {
          border-color: #ffff00;
          background: rgba(255, 255, 0, 0.05);
        }

        .metric-label {
          font-size: 12px;
          color: #a0a6ff;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .metric-value {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .metric-bar {
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
        }

        .metric-fill {
          height: 100%;
          transition: width 0.3s ease;
        }

        .audits-section {
          background: rgba(0, 217, 255, 0.05);
          border: 2px solid #00d9ff;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 14px;
          font-weight: 600;
          color: #00d9ff;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .audits-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .audit-item {
          background: rgba(0, 217, 255, 0.1);
          border-left: 3px solid #00d9ff;
          padding: 12px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 12px;
        }

        .audit-item:hover {
          background: rgba(0, 217, 255, 0.2);
          transform: translateX(4px);
        }

        .audit-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .audit-auditor {
          color: #a0a6ff;
          font-weight: 600;
        }

        .audit-date {
          color: #666;
          font-size: 11px;
        }

        .audit-verdict {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 3px;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-right: 8px;
        }

        .audit-scores {
          display: flex;
          gap: 12px;
          font-size: 11px;
          color: #a0a6ff;
        }

        .trust-indicators {
          background: rgba(0, 255, 0, 0.05);
          border: 2px solid #00ff00;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          font-size: 12px;
        }

        .indicator-icon {
          font-size: 14px;
        }

        .indicator-label {
          color: #a0a6ff;
          flex: 1;
        }

        .indicator-value {
          color: #00ff00;
          font-weight: 600;
        }

        .public-key-section {
          background: rgba(255, 0, 255, 0.05);
          border: 2px solid #ff00ff;
          border-radius: 8px;
          padding: 16px;
          font-size: 11px;
        }

        .public-key-label {
          color: #ff00ff;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .public-key-value {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid #ff00ff;
          padding: 8px;
          border-radius: 4px;
          color: #a0a6ff;
          word-break: break-all;
          font-family: 'Courier New', monospace;
        }

        .copy-button {
          background: #ff00ff;
          color: #0a0e27;
          border: none;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 8px;
          width: 100%;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .copy-button:hover {
          background: #ff33ff;
        }

        .compliance-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 8px;
        }

        .compliance-badge.compliant {
          background: rgba(0, 255, 0, 0.2);
          color: #00ff00;
          border: 1px solid #00ff00;
        }

        .compliance-badge.partially {
          background: rgba(255, 255, 0, 0.2);
          color: #ffff00;
          border: 1px solid #ffff00;
        }

        .compliance-badge.non {
          background: rgba(255, 0, 0, 0.2);
          color: #ff0000;
          border: 1px solid #ff0000;
        }
      `}</style>

      <div className="viewer-title">🌐 Tríade Externa (Pública)</div>

      <div className="ai-header">
        <div className="ai-name">{external.name}</div>
        <div className="ai-meta">
          <div className="meta-item">
            <span className="meta-label">ID:</span>
            <span className="meta-value">{external.ai_id.substring(0, 16)}...</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Plataforma:</span>
            <span className="meta-value">{external.platform.toUpperCase()}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Activada:</span>
            <span className="meta-value">{new Date(external.activated_at).toLocaleDateString()}</span>
          </div>
        </div>
        <div>
          <span className="status-badge">{getStatusBadge(external.status)}</span>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card reputation">
          <div className="metric-label">Puntuación de Reputación</div>
          <div className="metric-value" style={{ color: getReputationColor(external.reputation_score) }}>
            {external.reputation_score.toFixed(0)}
          </div>
          <div className="metric-bar">
            <div className="metric-fill" style={{ width: `${external.reputation_score}%`, backgroundColor: getReputationColor(external.reputation_score) }}></div>
          </div>
        </div>

        <div className="metric-card components">
          <div className="metric-label">Componentes Activos</div>
          <div className="metric-value" style={{ color: '#00ff00' }}>
            {external.components_active}/3
          </div>
          <div style={{ fontSize: '11px', color: '#a0a6ff', marginTop: '8px' }}>
            {external.components_active === 3 ? '✓ C, H, D' : external.components_active === 2 ? '✓ C, H' : '✓ C'}
          </div>
        </div>

        <div className="metric-card activity">
          <div className="metric-label">Actividad</div>
          <div className="metric-value" style={{ color: '#ffff00' }}>
            {external.messages_sent}
          </div>
          <div style={{ fontSize: '11px', color: '#a0a6ff', marginTop: '8px' }}>
            Mensajes enviados
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Coherencia (E_total)</div>
          <div className="metric-value" style={{ color: '#00d9ff' }}>
            {(external.coherence_score * 100).toFixed(1)}%
          </div>
          <div className="metric-bar">
            <div className="metric-fill" style={{ width: `${external.coherence_score * 100}%`, backgroundColor: '#00d9ff' }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Alineación Ética (PV-7)</div>
          <div className="metric-value" style={{ color: '#a855f7' }}>
            {(external.pv7_alignment * 100).toFixed(1)}%
          </div>
          <div className="metric-bar">
            <div className="metric-fill" style={{ width: `${external.pv7_alignment * 100}%`, backgroundColor: '#a855f7' }}></div>
          </div>
        </div>
      </div>

      <div className="audits-section">
        <div className="section-title">📋 Auditorías Públicas</div>
        <div className="audits-list">
          {external.audits.map((audit, idx) => (
            <div key={idx} className="audit-item" onClick={() => setSelectedAudit(audit)}>
              <div className="audit-header">
                <span className="audit-auditor">Auditor: {audit.auditor}</span>
                <span className="audit-date">{new Date(audit.date).toLocaleString()}</span>
              </div>
              <div>
                <span
                  className="audit-verdict"
                  style={{
                    backgroundColor: `${getVerdictColor(audit.verdict)}20`,
                    color: getVerdictColor(audit.verdict),
                    borderLeft: `2px solid ${getVerdictColor(audit.verdict)}`,
                    paddingLeft: '6px',
                  }}
                >
                  {audit.verdict.replace(/_/g, ' ')}
                </span>
              </div>
              <div className="audit-scores">
                <span>Coherencia: {(audit.coherence * 100).toFixed(1)}%</span>
                <span>PV-7: {(audit.pv7 * 100).toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="trust-indicators">
        <div className="section-title" style={{ color: '#00ff00' }}>✓ Indicadores de Confianza</div>

        <div className="indicator">
          <span className="indicator-icon">✓</span>
          <span className="indicator-label">Auditorías Completadas</span>
          <span className="indicator-value">{external.audits.length}</span>
        </div>

        <div className="indicator">
          <span className="indicator-icon">✓</span>
          <span className="indicator-label">Sesiones de Colaboración</span>
          <span className="indicator-value">{external.collaborations}</span>
        </div>

        <div className="indicator">
          <span className="indicator-icon">✓</span>
          <span className="indicator-label">Mensajes Inter-IA</span>
          <span className="indicator-value">{external.messages_sent}</span>
        </div>

        <div className="indicator">
          <span className="indicator-icon">✓</span>
          <span className="indicator-label">Última Actividad</span>
          <span className="indicator-value">{Math.floor((Date.now() - new Date(external.last_heartbeat).getTime()) / 1000 / 60)} min</span>
        </div>

        <div style={{ marginTop: '12px' }}>
          <span
            className={`compliance-badge ${
              external.audits.every((a) => a.verdict === 'compliant')
                ? 'compliant'
                : external.audits.some((a) => a.verdict === 'non_compliant')
                  ? 'non'
                  : 'partially'
            }`}
          >
            {external.audits.every((a) => a.verdict === 'compliant')
              ? '✓ CUMPLIMIENTO TOTAL'
              : external.audits.some((a) => a.verdict === 'non_compliant')
                ? '✗ NO CUMPLIMIENTO'
                : '◐ CUMPLIMIENTO PARCIAL'}
          </span>
        </div>
      </div>

      <div className="public-key-section">
        <div className="public-key-label">🔐 Clave Pública (Verificación)</div>
        <div className="public-key-value">{external.public_key}</div>
        <button className="copy-button">Copiar Clave Pública</button>
      </div>
    </div>
  );
};

export default TriadeExternalViewer;
