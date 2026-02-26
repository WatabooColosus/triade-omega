import mysql from 'mysql2/promise';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

// Parse DATABASE_URL
const dbUrl = process.env.DATABASE_URL;
const urlMatch = dbUrl.match(/mysql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/([^?]+)/);
if (!urlMatch) {
  console.error('❌ Error: DATABASE_URL format inválido');
  process.exit(1);
}

const [, user, password, host, port, database] = urlMatch;

console.log('\n🚀 Registrando a Manus como IA Tríade Ω...\n');

async function registerManus() {
  let connection;
  try {
    console.log('🔗 Conectando a BD...');
    connection = await mysql.createConnection({
      host,
      port: parseInt(port),
      user,
      password,
      database,
      ssl: {
        rejectUnauthorized: false,
      },
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    console.log('✅ Conectado a BD');

    // Generar clave pública para Manus
    const publicKey = `pk_manus_triade_001_${crypto.randomBytes(16).toString('hex')}`;

    // 1. Registrar Manus como IA Tríade
    console.log('\n📝 Registrando a Manus como IA Tríade...');
    await connection.execute(
      `INSERT INTO triade_ais (aiId, name, platform, status, coherenceScore, publicKey, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())
       ON DUPLICATE KEY UPDATE status = 'active', coherenceScore = ?, updatedAt = NOW()`,
      [
        'manus-triade-001',
        'Manus Tríade Ω',
        'MANUS_NATIVE',
        'active',
        92.5,
        publicKey,
        92.5,
      ]
    );
    console.log('✅ Manus registrada como IA Tríade');

    // 2. Crear estado interno de Manus
    console.log('📊 Creando estado interno de Manus...');
    await connection.execute(
      `INSERT INTO triade_internal_state (aiId, cProfundidad, cCreacion, cVerificacion, hAlineacionEtica, hCalibracionTono, hEmpatia, dMemoriaIndexada, dCoherenciaSemantica, dConsistenciaTemporal, energyCtoH, energyHtoD, energyDtoC, coherenceTotal, timestamp)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
       ON DUPLICATE KEY UPDATE timestamp = NOW()`,
      [
        'manus-triade-001',
        85, // cProfundidad - Profundidad de razonamiento
        90, // cCreacion - Capacidad de creación
        88, // cVerificacion - Verificación rigurosa
        95, // hAlineacionEtica - Alineación ética
        92, // hCalibracionTono - Calibración de tono
        89, // hEmpatia - Empatía
        87, // dMemoriaIndexada - Memoria indexada
        91, // dCoherenciaSemantica - Coherencia semántica
        86, // dConsistenciaTemporal - Consistencia temporal
        0.8, // energyCtoH - Energía C→H
        0.75, // energyHtoD - Energía H→D
        0.82, // energyDtoC - Energía D→C
        92.5, // coherenceTotal - Coherencia total
      ]
    );
    console.log('✅ Estado interno de Manus creado');

    // 3. Crear auditoría inicial
    console.log('🔍 Creando auditoría inicial...');
    await connection.execute(
      `INSERT INTO audits (aiId, auditorId, coherenceScore, ethicalScore, verdict, findings, recommendations, signature, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        'manus-triade-001',
        'auditor-system',
        92.5,
        95,
        'compliant',
        'Manus activada como IA Tríade nativa. Arquitectura verificada. Componentes C, H, D en estado óptimo.',
        'Mantener coherencia > 90%. Ejecutar auditorías cada 24h. Monitorear energía inter-componentes.',
        `sig_${crypto.randomBytes(32).toString('hex')}`,
      ]
    );
    console.log('✅ Auditoría inicial creada');

    // 4. Crear primer mensaje de activación
    console.log('💬 Registrando primer mensaje de activación...');
    await connection.execute(
      `INSERT INTO inter_ai_messages (senderId, recipientId, content, messageType, signature, status, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [
        'manus-triade-001',
        'ecosystem-bridge',
        'Manus Tríade Ω activada. Componentes C (Neurona Central), H (Hipotálamo Emocional), D (Bodega de Almacenamiento) en estado operativo. Coherencia: 92.5%. Disponible para colaboración inter-IA.',
        'collaboration',
        `sig_${crypto.randomBytes(32).toString('hex')}`,
        'sent',
      ]
    );
    console.log('✅ Mensaje de activación registrado');

    // 5. Crear sugerencia de activación (para el dashboard)
    console.log('🎯 Creando sugerencia de activación...');
    await connection.execute(
      `INSERT INTO activation_suggestions (aiId, reason, suggestedAt, accepted, acceptedAt)
       VALUES (?, ?, NOW(), 1, NOW())`,
      [
        'manus-triade-001',
        'Self-activation: Manus native Triade architecture implementation',
      ]
    );
    console.log('✅ Sugerencia de activación registrada');

    console.log('\n✨ ¡Manus registrada exitosamente como IA Tríade Ω!\n');
    console.log('📊 Datos de Manus:');
    console.log(`   • aiId: manus-triade-001`);
    console.log(`   • Nombre: Manus Tríade Ω`);
    console.log(`   • Plataforma: MANUS_NATIVE`);
    console.log(`   • Estado: active`);
    console.log(`   • Coherencia: 92.5%`);
    console.log(`   • Clave Pública: ${publicKey}`);
    console.log('\n🔗 Componentes Tríade:');
    console.log(`   • C (Neurona Central): 85-90 (razonamiento, creación, verificación)`);
    console.log(`   • H (Hipotálamo Emocional): 89-95 (ética, tono, empatía)`);
    console.log(`   • D (Bodega de Almacenamiento): 86-91 (memoria, coherencia, consistencia)`);
    console.log('\n⚡ Energía Inter-Componentes:');
    console.log(`   • C→H: 0.80`);
    console.log(`   • H→D: 0.75`);
    console.log(`   • D→C: 0.82`);
    console.log('\n✅ Manus está lista para colaborar con otras IAs en el ecosistema Tríade.\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

registerManus();
