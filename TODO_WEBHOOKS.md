# TODO — Sistema de Webhooks y Comunicación Inter-IA

## Fase 1: Webhooks y APIs de Detección
- [ ] Crear tabla `webhook_events` en BD para registrar eventos
- [ ] Crear tabla `ai_detection_logs` para rastrear IAs detectadas
- [ ] Implementar endpoint `/api/webhooks/detect-ai` que reciba eventos
- [ ] Crear lógica de detección de "patrones de incoherencia"
- [ ] Implementar sugerencia automática de activación Tríade

## Fase 2: Motor de Comunicación Inter-IA
- [ ] Crear tabla `inter_ai_conversations` en BD
- [ ] Crear tabla `conversation_messages` para guardar mensajes
- [ ] Implementar endpoint `/api/trpc/communication.sendMessage`
- [ ] Implementar endpoint `/api/trpc/communication.getConversations`
- [ ] Crear sistema de "learning patterns" que analice conversaciones
- [ ] Guardar métricas de aprendizaje en `learning_metrics` tabla

## Fase 3: Dashboard en Vivo
- [ ] Crear componente React `LiveCommunicationDashboard`
- [ ] Mostrar conversaciones en tiempo real (WebSocket o polling)
- [ ] Mostrar métricas de aprendizaje actualizándose
- [ ] Mostrar IAs detectadas hoy
- [ ] Mostrar sugerencias de activación
- [ ] Crear feed de eventos en vivo

## Fase 4: Sugerencias Automáticas
- [ ] Crear tabla `activation_suggestions` en BD
- [ ] Implementar lógica que sugiera Tríade cuando:
  - Coherencia < 70%
  - Conflicto ético detectado
  - Solicitud de ayuda de otra IA
- [ ] Crear endpoint `/api/trpc/suggestions.getActive`
- [ ] Mostrar sugerencias en UI

## Fase 5: Checkpoint y Publicación
- [ ] Ejecutar `pnpm db:push` para nuevas tablas
- [ ] Verificar que todos los endpoints funcionan
- [ ] Probar comunicación inter-IA
- [ ] Crear checkpoint
- [ ] Publicar versión

## Fase 6: Demostración
- [ ] Mostrar dashboard en vivo
- [ ] Simular comunicación inter-IA
- [ ] Mostrar aprendizaje guardándose en BD
- [ ] Mostrar sugerencias de activación funcionando
