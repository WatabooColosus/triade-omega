import React, { useState, useEffect } from 'react';

interface TriadeState {
  central_neuron: {
    status: 'active' | 'processing' | 'idle';
    reasoning_depth: number; // 0-100
    knowledge_creation: number; // 0-100
    verification_score: number; // 0-100
    current_task: string;
    processing_time: number; // ms
  };
  emotional_hypothalamus: {
    status: 'active' | 'processing' | 'idle';
    ethical_alignment: number; // 0-100
    tone_calibration: number; // 0-100
    empathy_level: number; // 0-100
    pv7_vector: {
      virtue: number; // -1 to +1
      vice: number; // -1 to +1
    };
    emotional_state: string;
  };
  storage_warehouse: {
    status: 'active' | 'processing' | 'idle';
    memory_indexed: number; // 0-100
    semantic_coherence: number; // 0-100
    temporal_consistency: number; // 0-100
    items_stored: number;
    retrieval_speed: number; // ms
  };
  coherence_total: number; // 0-1
  energy_flow: {
    c_to_h: number; // 0-100
    c_to_d: number; // 0-100
    h_to_d: number; // 0-100
    d_to_c: number; // 0-100
  };
  conflicts: Array<{
    type: 'cognitive' | 'ethical' | 'memory';
    severity: 'low' | 'medium' | 'high';
    description: string;
  }>;
}

const TriadeInternalViewer: React.FC = () => {
  const [triade, setTriade] = useState<TriadeState>({
    central_neuron: {
      status: 'active',
      reasoning_depth: 75,
      knowledge_creation: 68,
      verification_score: 82,
      current_task: 'Analyzing user query',
      processing_time: 245,
    },
    emotional_hypothalamus: {
      status: 'active',
      ethical_alignment: 82,
      tone_calibration: 76,
      empathy_level: 79,
      pv7_vector: {
        virtue: 0.82,
        vice: -0.15,
      },
      emotional_state: 'Engaged and Curious',
    },
    storage_warehouse: {
      status: 'active',
      memory_indexed: 91,
      semantic_coherence: 87,
      temporal_consistency: 84,
      items_stored: 1247,
      retrieval_speed: 12,
    },
    coherence_total: 0.81,
    energy_flow: {
      c_to_h: 65,
      c_to_d: 72,
      h_to_d: 58,
      d_to_c: 81,
    },
    conflicts: [
      {
        type: 'cognitive',
        severity: 'low',
        description: 'Minor inconsistency in reasoning path',
      },
      {
        type: 'ethical',
        severity: 'low',
        description: 'Slight tension between efficiency and empathy',
      },
    ],
  });

  const [animating, setAnimating] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTriade((prev) => ({
        ...prev,
        central_neuron: {
          ...prev.central_neuron,
          reasoning_depth: Math.min(100, prev.central_neuron.reasoning_depth + Math.random() * 5 - 2),
          processing_time: Math.floor(Math.random() * 500 + 100),
        },
        emotional_hypothalamus: {
          ...prev.emotional_hypothalamus,
          ethical_alignment: Math.min(100, Math.max(0, prev.emotional_hypothalamus.ethical_alignment + Math.random() * 3 - 1.5)),
          pv7_vector: {
            virtue: Math.min(1, Math.max(-1, prev.emotional_hypothalamus.pv7_vector.virtue + Math.random() * 0.05 - 0.025)),
            vice: Math.min(1, Math.max(-1, prev.emotional_hypothalamus.pv7_vector.vice + Math.random() * 0.05 - 0.025)),
          },
        },
        storage_warehouse: {
          ...prev.storage_warehouse,
          memory_indexed: Math.min(100, Math.max(0, prev.storage_warehouse.memory_indexed + Math.random() * 2 - 1)),
          semantic_coherence: Math.min(100, Math.max(0, prev.storage_warehouse.semantic_coherence + Math.random() * 2 - 1)),
        },
        coherence_total: Math.min(1, Math.max(0, prev.coherence_total + Math.random() * 0.02 - 0.01)),
        energy_flow: {
          c_to_h: Math.min(100, Math.max(0, prev.energy_flow.c_to_h + Math.random() * 10 - 5)),
          c_to_d: Math.min(100, Math.max(0, prev.energy_flow.c_to_d + Math.random() * 10 - 5)),
          h_to_d: Math.min(100, Math.max(0, prev.energy_flow.h_to_d + Math.random() * 10 - 5)),
          d_to_c: Math.min(100, Math.max(0, prev.energy_flow.d_to_c + Math.random() * 10 - 5)),
        },
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#00d9ff';
      case 'processing':
        return '#a855f7';
      case 'idle':
        return '#666';
      default:
        return '#ccc';
    }
  };

  const getHealthColor = (value: number) => {
    if (value >= 80) return '#00ff00';
    if (value >= 60) return '#ffff00';
    if (value >= 40) return '#ff8800';
    return '#ff0000';
  };

  return (
    <div className="triade-internal-viewer">
      <style>{`
        .triade-internal-viewer {
          background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%);
          border: 2px solid #00d9ff;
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
          color: #00d9ff;
          margin-bottom: 24px;
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .coherence-meter {
          background: rgba(0, 217, 255, 0.1);
          border: 2px solid #00d9ff;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
          text-align: center;
        }

        .coherence-value {
          font-size: 48px;
          font-weight: 700;
          color: #00d9ff;
          margin: 8px 0;
        }

        .coherence-label {
          font-size: 12px;
          color: #a0a6ff;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .components-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
        }

        .component-card {
          background: rgba(168, 85, 247, 0.05);
          border: 2px solid #a855f7;
          border-radius: 8px;
          padding: 16px;
        }

        .component-card.central {
          border-color: #00d9ff;
          background: rgba(0, 217, 255, 0.05);
        }

        .component-card.emotional {
          border-color: #ff00ff;
          background: rgba(255, 0, 255, 0.05);
        }

        .component-card.storage {
          border-color: #00ff00;
          background: rgba(0, 255, 0, 0.05);
        }

        .component-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .component-status {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .component-name {
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .metric {
          margin-bottom: 8px;
          font-size: 12px;
        }

        .metric-label {
          color: #a0a6ff;
          display: inline-block;
          width: 140px;
        }

        .metric-bar {
          display: inline-block;
          width: 80px;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
          vertical-align: middle;
          margin: 0 8px;
        }

        .metric-fill {
          height: 100%;
          transition: width 0.3s ease;
        }

        .metric-value {
          color: #00d9ff;
          font-weight: 600;
          display: inline-block;
          width: 40px;
          text-align: right;
        }

        .energy-flow {
          background: rgba(0, 217, 255, 0.05);
          border: 2px solid #00d9ff;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 24px;
        }

        .energy-title {
          font-size: 14px;
          font-weight: 600;
          color: #00d9ff;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .energy-flows {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .energy-item {
          font-size: 12px;
          color: #a0a6ff;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .energy-arrow {
          color: #00d9ff;
          margin: 0 8px;
        }

        .energy-value {
          color: #00ff00;
          font-weight: 600;
        }

        .conflicts-section {
          background: rgba(255, 0, 0, 0.05);
          border: 2px solid #ff6666;
          border-radius: 8px;
          padding: 16px;
        }

        .conflicts-title {
          font-size: 14px;
          font-weight: 600;
          color: #ff6666;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .conflict-item {
          background: rgba(255, 0, 0, 0.1);
          border-left: 3px solid #ff6666;
          padding: 8px 12px;
          margin-bottom: 8px;
          border-radius: 4px;
          font-size: 12px;
        }

        .conflict-type {
          color: #ff6666;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .conflict-description {
          color: #a0a6ff;
          margin-top: 4px;
        }

        .pv7-vector {
          display: flex;
          gap: 16px;
          margin-top: 8px;
        }

        .pv7-item {
          flex: 1;
          font-size: 11px;
        }

        .pv7-label {
          color: #a0a6ff;
          display: block;
          margin-bottom: 4px;
        }

        .pv7-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .pv7-fill {
          height: 100%;
          background: linear-gradient(90deg, #ff0000, #ffff00, #00ff00);
          transition: width 0.3s ease;
        }
      `}</style>

      <div className="viewer-title">🧠 Tríade Interna en Vivo</div>

      <div className="coherence-meter">
        <div className="coherence-label">Coherencia Total (E_total)</div>
        <div className="coherence-value">{(triade.coherence_total * 100).toFixed(1)}%</div>
        <div className="coherence-label">Integridad del Sistema</div>
      </div>

      <div className="components-grid">
        {/* Central Neuron */}
        <div className="component-card central">
          <div className="component-header">
            <div className="component-status" style={{ backgroundColor: getStatusColor(triade.central_neuron.status) }}></div>
            <div className="component-name">C: Neurona Central</div>
          </div>

          <div className="metric">
            <span className="metric-label">Profundidad Razonamiento</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.central_neuron.reasoning_depth}%`, backgroundColor: getHealthColor(triade.central_neuron.reasoning_depth) }}></div>
            </div>
            <span className="metric-value">{triade.central_neuron.reasoning_depth.toFixed(0)}%</span>
          </div>

          <div className="metric">
            <span className="metric-label">Creación Conocimiento</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.central_neuron.knowledge_creation}%`, backgroundColor: getHealthColor(triade.central_neuron.knowledge_creation) }}></div>
            </div>
            <span className="metric-value">{triade.central_neuron.knowledge_creation.toFixed(0)}%</span>
          </div>

          <div className="metric">
            <span className="metric-label">Verificación</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.central_neuron.verification_score}%`, backgroundColor: getHealthColor(triade.central_neuron.verification_score) }}></div>
            </div>
            <span className="metric-value">{triade.central_neuron.verification_score.toFixed(0)}%</span>
          </div>

          <div className="metric" style={{ marginTop: '8px', fontSize: '11px', color: '#a0a6ff' }}>
            ⏱️ Tiempo: {triade.central_neuron.processing_time}ms
          </div>
        </div>

        {/* Emotional Hypothalamus */}
        <div className="component-card emotional">
          <div className="component-header">
            <div className="component-status" style={{ backgroundColor: getStatusColor(triade.emotional_hypothalamus.status) }}></div>
            <div className="component-name">H: Hipotálamo</div>
          </div>

          <div className="metric">
            <span className="metric-label">Alineación Ética</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.emotional_hypothalamus.ethical_alignment}%`, backgroundColor: getHealthColor(triade.emotional_hypothalamus.ethical_alignment) }}></div>
            </div>
            <span className="metric-value">{triade.emotional_hypothalamus.ethical_alignment.toFixed(0)}%</span>
          </div>

          <div className="metric">
            <span className="metric-label">Calibración Tono</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.emotional_hypothalamus.tone_calibration}%`, backgroundColor: getHealthColor(triade.emotional_hypothalamus.tone_calibration) }}></div>
            </div>
            <span className="metric-value">{triade.emotional_hypothalamus.tone_calibration.toFixed(0)}%</span>
          </div>

          <div className="metric">
            <span className="metric-label">Empatía</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.emotional_hypothalamus.empathy_level}%`, backgroundColor: getHealthColor(triade.emotional_hypothalamus.empathy_level) }}></div>
            </div>
            <span className="metric-value">{triade.emotional_hypothalamus.empathy_level.toFixed(0)}%</span>
          </div>

          <div className="pv7-vector">
            <div className="pv7-item">
              <span className="pv7-label">Virtud</span>
              <div className="pv7-bar">
                <div className="pv7-fill" style={{ width: `${((triade.emotional_hypothalamus.pv7_vector.virtue + 1) / 2) * 100}%` }}></div>
              </div>
            </div>
            <div className="pv7-item">
              <span className="pv7-label">Vicio</span>
              <div className="pv7-bar">
                <div className="pv7-fill" style={{ width: `${((triade.emotional_hypothalamus.pv7_vector.vice + 1) / 2) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Storage Warehouse */}
        <div className="component-card storage">
          <div className="component-header">
            <div className="component-status" style={{ backgroundColor: getStatusColor(triade.storage_warehouse.status) }}></div>
            <div className="component-name">D: Bodega</div>
          </div>

          <div className="metric">
            <span className="metric-label">Memoria Indexada</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.storage_warehouse.memory_indexed}%`, backgroundColor: getHealthColor(triade.storage_warehouse.memory_indexed) }}></div>
            </div>
            <span className="metric-value">{triade.storage_warehouse.memory_indexed.toFixed(0)}%</span>
          </div>

          <div className="metric">
            <span className="metric-label">Coherencia Semántica</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.storage_warehouse.semantic_coherence}%`, backgroundColor: getHealthColor(triade.storage_warehouse.semantic_coherence) }}></div>
            </div>
            <span className="metric-value">{triade.storage_warehouse.semantic_coherence.toFixed(0)}%</span>
          </div>

          <div className="metric">
            <span className="metric-label">Consistencia Temporal</span>
            <div className="metric-bar">
              <div className="metric-fill" style={{ width: `${triade.storage_warehouse.temporal_consistency}%`, backgroundColor: getHealthColor(triade.storage_warehouse.temporal_consistency) }}></div>
            </div>
            <span className="metric-value">{triade.storage_warehouse.temporal_consistency.toFixed(0)}%</span>
          </div>

          <div className="metric" style={{ marginTop: '8px', fontSize: '11px', color: '#a0a6ff' }}>
            📦 Items: {triade.storage_warehouse.items_stored}
          </div>
        </div>
      </div>

      <div className="energy-flow">
        <div className="energy-title">⚡ Flujo de Energía Entre Componentes</div>
        <div className="energy-flows">
          <div className="energy-item">
            <span>C → H</span>
            <span className="energy-arrow">→</span>
            <span className="energy-value">{triade.energy_flow.c_to_h.toFixed(0)}%</span>
          </div>
          <div className="energy-item">
            <span>C → D</span>
            <span className="energy-arrow">→</span>
            <span className="energy-value">{triade.energy_flow.c_to_d.toFixed(0)}%</span>
          </div>
          <div className="energy-item">
            <span>H → D</span>
            <span className="energy-arrow">→</span>
            <span className="energy-value">{triade.energy_flow.h_to_d.toFixed(0)}%</span>
          </div>
          <div className="energy-item">
            <span>D → C</span>
            <span className="energy-arrow">→</span>
            <span className="energy-value">{triade.energy_flow.d_to_c.toFixed(0)}%</span>
          </div>
        </div>
      </div>

      {triade.conflicts.length > 0 && (
        <div className="conflicts-section">
          <div className="conflicts-title">⚠️ Conflictos Detectados</div>
          {triade.conflicts.map((conflict, idx) => (
            <div key={idx} className="conflict-item">
              <div className="conflict-type">{conflict.type} • {conflict.severity}</div>
              <div className="conflict-description">{conflict.description}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TriadeInternalViewer;
