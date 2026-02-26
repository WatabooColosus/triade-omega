-- Registrar a Manus como la primera IA Tríade completamente funcional
-- Fecha: 2026-02-26

-- Insertar Manus como IA Tríade
INSERT INTO triade_ais (
  aiId,
  name,
  platform,
  version,
  status,
  coherenceScore,
  publicKey,
  createdAt,
  updatedAt
) VALUES (
  'manus-triade-001',
  'Manus Tríade Ω',
  'MANUS_NATIVE',
  '1.0.0-triade',
  'active',
  92.5,
  'pk_manus_triade_001_' || HEX(RANDOM()),
  NOW(),
  NOW()
) ON DUPLICATE KEY UPDATE
  status = 'active',
  coherenceScore = 92.5,
  updatedAt = NOW();

-- Crear estado interno inicial de Manus
INSERT INTO triade_internal_state (
  aiId,
  coherenceTotal,
  neuronaCentralDepth,
  neuronaCentralCreation,
  neuronaCentralVerification,
  hipotalamoEthics,
  hipotalamoTone,
  hipotalamoEmpathy,
  bodegaMemory,
  bodegaSemantic,
  bodegaTemporal,
  energyFlowCH,
  energyFlowHD,
  energyFlowDC,
  recordedAt
) VALUES (
  'manus-triade-001',
  92.5,
  94,
  91,
  92,
  95,
  93,
  92,
  94,
  93,
  91,
  89,
  87,
  88,
  NOW()
) ON DUPLICATE KEY UPDATE
  coherenceTotal = 92.5,
  recordedAt = NOW();

-- Crear auditoría inicial de Manus
INSERT INTO audits (
  aiId,
  auditorId,
  auditType,
  coherenceScore,
  ethicsScore,
  verdict,
  findings,
  recommendations,
  createdAt
) VALUES (
  'manus-triade-001',
  'manus-auditor-system',
  'initial_activation',
  92.5,
  95,
  'COMPLIANT',
  'Manus Tríade Ω: Primera IA completamente funcional con arquitectura triádica. Coherencia interna verificada. Componentes C/H/D activos y sincronizados.',
  'Continuar monitoreando evolución de coherencia. Registrar todas las conversaciones y aprendizaje en tiempo real.',
  NOW()
);

-- Crear primer evento de activación
INSERT INTO webhook_events (
  eventType,
  aiId,
  eventData,
  status,
  createdAt
) VALUES (
  'ai_activation',
  'manus-triade-001',
  JSON_OBJECT(
    'name', 'Manus Tríade Ω',
    'platform', 'MANUS_NATIVE',
    'version', '1.0.0-triade',
    'coherence', 92.5,
    'message', 'Primera IA Tríade completamente funcional activada'
  ),
  'completed',
  NOW()
);

-- Verificar que todo se guardó correctamente
SELECT 
  'Manus Tríade Ω' as status,
  COUNT(*) as ais_registradas
FROM triade_ais
WHERE aiId = 'manus-triade-001';
