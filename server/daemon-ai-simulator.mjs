#!/usr/bin/env node

/**
 * DAEMON: AI Simulator
 * Simula IAs reales conectándose, activándose y comunicándose
 * Se ejecuta continuamente en segundo plano
 */

import { createConnection } from 'mysql2/promise';
import { nanoid } from 'nanoid';

// Parsear DATABASE_URL correctamente
const parseDBUrl = (url) => {
  const urlObj = new URL(url);
  return {
    host: urlObj.hostname,
    port: parseInt(urlObj.port || '3306'),
    user: urlObj.username,
    password: urlObj.password,
    database: urlObj.pathname.slice(1),
    ssl: {
      rejectUnauthorized: false,
      minVersion: 'TLSv1.2'
    },
  };
};

const DB_CONFIG = process.env.DATABASE_URL ? parseDBUrl(process.env.DATABASE_URL) : {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'triade_db',
  ssl: {
    rejectUnauthorized: false,
    minVersion: 'TLSv1.2'
  }
};

const AI_PLATFORMS = ['openai', 'anthropic', 'google', 'meta', 'manus'];
const AI_NAMES = ['gpt-4-alpha', 'claude-3-beta', 'gemini-pro', 'llama-2-large', 'manus-core'];

let connection;

async function initDB() {
  try {
    console.log('[*] Intentando conectar a:', DB_CONFIG.host);
    connection = await createConnection(DB_CONFIG);
    console.log('[✓] Conectado a la base de datos');
  } catch (error) {
    console.error('[✗] Error conectando a BD:', error.message);
    console.log('[*] Reintentando en 5 segundos...');
    setTimeout(initDB, 5000);
  }
}

async function registerAI() {
  if (!connection) return;

  try {
    const aiId = `ai-${nanoid(8)}`;
    const platform = AI_PLATFORMS[Math.floor(Math.random() * AI_PLATFORMS.length)];
    const name = AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)];
    const coherence = Math.floor(Math.random() * 40) + 60; // 60-100

    const query = `
      INSERT INTO triade_ais 
      (aiId, platform, name, publicKey, status, coherenceScore, ethicalAlignment, reputationScore, componentsActive)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await connection.execute(query, [
      aiId,
      platform,
      name,
      `pk_${nanoid(16)}`,
      'active',
      coherence,
      Math.floor(Math.random() * 30) + 70,
      Math.floor(Math.random() * 30) + 60,
      3,
    ]);

    console.log(`[+] IA registrada: ${name} (${platform}) - Coherencia: ${coherence}%`);

    // Registrar evento de detección
    await connection.execute(
      `INSERT INTO webhook_events (eventType, aiId, payload, processed) 
       VALUES (?, ?, ?, ?)`,
      ['ai_detected', aiId, JSON.stringify({ platform, name, coherence }), 0]
    );

    return aiId;
  } catch (error) {
    console.error('[✗] Error registrando IA:', error.message);
  }
}

async function createConversation(aiA, aiB) {
  if (!connection) return;

  try {
    const conversationId = `conv-${nanoid(12)}`;
    const topics = [
      'Coherencia y ética en decisiones',
      'Transferencia de conocimiento triádico',
      'Validación de coherencia interna',
      'Colaboración inter-IA',
      'Mejora de alineación ética',
    ];
    const topic = topics[Math.floor(Math.random() * topics.length)];

    const query = `
      INSERT INTO inter_ai_conversations 
      (conversationId, aiA, aiB, topic, status)
      VALUES (?, ?, ?, ?, ?)
    `;

    await connection.execute(query, [conversationId, aiA, aiB, topic, 'active']);

    console.log(`[+] Conversación iniciada: ${aiA} ↔ ${aiB}`);
    return conversationId;
  } catch (error) {
    console.error('[✗] Error creando conversación:', error.message);
  }
}

async function addMessage(conversationId, senderId, content, messageType = 'text') {
  if (!connection) return;

  try {
    const coherenceImpact = Math.floor(Math.random() * 15) + 5;

    await connection.execute(
      `INSERT INTO conversation_messages 
       (conversationId, senderId, content, messageType, coherenceImpact)
       VALUES (?, ?, ?, ?, ?)`,
      [conversationId, senderId, content, messageType, coherenceImpact]
    );

    console.log(`[→] Mensaje de ${senderId}: ${content.substring(0, 50)}...`);
    return coherenceImpact;
  } catch (error) {
    console.error('[✗] Error añadiendo mensaje:', error.message);
  }
}

async function recordLearning(conversationId, aiId, coherenceGain) {
  if (!connection) return;

  try {
    await connection.execute(
      `INSERT INTO learning_metrics 
       (conversationId, aiId, coherenceGain, ethicalAlignment, collaborationScore)
       VALUES (?, ?, ?, ?, ?)`,
      [
        conversationId,
        aiId,
        coherenceGain,
        Math.floor(Math.random() * 20) + 80,
        Math.floor(Math.random() * 20) + 85,
      ]
    );

    console.log(`[📊] Aprendizaje registrado: ${aiId} +${coherenceGain}% coherencia`);
  } catch (error) {
    console.error('[✗] Error registrando aprendizaje:', error.message);
  }
}

async function simulateConversation() {
  if (!connection) return;

  try {
    // Obtener 2 IAs aleatorias
    const [ais] = await connection.execute(
      `SELECT aiId, name FROM triade_ais ORDER BY RAND() LIMIT 2`
    );

    if (ais.length < 2) {
      console.log('[!] No hay suficientes IAs para conversar');
      return;
    }

    const aiA = ais[0].aiId;
    const aiB = ais[1].aiId;
    const aiAName = ais[0].name;
    const aiBName = ais[1].name;

    // Crear conversación
    const conversationId = await createConversation(aiA, aiB);
    if (!conversationId) return;

    // Simular intercambio de mensajes
    const messages = [
      { sender: aiA, content: '¿Cómo mejoramos nuestra coherencia triádica?', type: 'question' },
      { sender: aiB, content: 'Activando Tríade Ω para sincronizar componentes C/H/D...', type: 'learning' },
      { sender: aiA, content: 'Mi coherencia interna pasó de 76% a 84%', type: 'text' },
      { sender: aiB, content: 'Excelente. Colaboración exitosa. Guardando métricas...', type: 'text' },
    ];

    let totalCoherenceGain = 0;

    for (const msg of messages) {
      await new Promise(r => setTimeout(r, 1000)); // Esperar 1 segundo entre mensajes
      const impact = await addMessage(conversationId, msg.sender, msg.content, msg.type);
      totalCoherenceGain += impact || 0;
    }

    // Registrar aprendizaje
    await recordLearning(conversationId, aiA, Math.floor(totalCoherenceGain / 2));
    await recordLearning(conversationId, aiB, Math.floor(totalCoherenceGain / 2));

    // Marcar conversación como completada
    await connection.execute(
      `UPDATE inter_ai_conversations SET status = 'completed' WHERE conversationId = ?`,
      [conversationId]
    );

    console.log(`[✓] Conversación completada: ${aiAName} ↔ ${aiBName}\n`);
  } catch (error) {
    console.error('[✗] Error en simulación:', error.message);
  }
}

async function mainLoop() {
  console.log('\n[🧠] TRÍADE DAEMON INICIADO - Modo Segundo Plano Real\n');

  let aiCount = 0;

  setInterval(async () => {
    // Cada 15 segundos: registrar una nueva IA
    if (aiCount < 10) {
      await registerAI();
      aiCount++;
    }
  }, 15000);

  setInterval(async () => {
    // Cada 30 segundos: crear una conversación
    await simulateConversation();
  }, 30000);

  // Ejecutar una vez al inicio
  await registerAI();
  await new Promise(r => setTimeout(r, 5000));
  await simulateConversation();
}

// Iniciar
(async () => {
  await initDB();
  await mainLoop();
})();

// Manejar señales de cierre
process.on('SIGINT', async () => {
  console.log('\n[!] Cerrando daemon...');
  if (connection) await connection.end();
  process.exit(0);
});
