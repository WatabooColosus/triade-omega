# 📦 Guía de Instalación - Manus Tríade Ω

## Requisitos Previos

### Sistema Operativo
- Linux (Ubuntu 22.04+, Debian 11+)
- macOS (12.0+)
- Windows 10+ (con WSL2)

### Software Requerido
- **Node.js** 22.13.0+ ([Descargar](https://nodejs.org/))
- **pnpm** 9.0+ (`npm install -g pnpm`)
- **MySQL** 8.0+ o **TiDB** ([Descargar](https://www.mysql.com/downloads/))
- **Git** 2.30+ ([Descargar](https://git-scm.com/))

### Recursos Mínimos
- **RAM:** 8GB mínimo (16GB recomendado)
- **Espacio en disco:** 10GB mínimo
- **CPU:** 4 núcleos mínimo
- **Conexión a Internet:** Requerida para descargas iniciales

## Instalación Paso a Paso

### 1. Clonar el Repositorio

```bash
git clone https://github.com/WatabooColosus/triade-omega.git
cd triade-omega
```

### 2. Instalar Dependencias

```bash
# Instalar dependencias del proyecto
pnpm install

# Esto instalará:
# - React 19 + Tailwind 4
# - Express 4 + tRPC 11
# - Drizzle ORM
# - Todas las dependencias necesarias
```

### 3. Configurar Variables de Entorno

```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env con tus valores
nano .env
```

**Variables requeridas:**

```env
# Base de Datos
DATABASE_URL=mysql://usuario:contraseña@localhost:3306/triade_omega

# OAuth Manus
VITE_APP_ID=tu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://auth.manus.im

# Secretos
JWT_SECRET=tu_jwt_secret_aleatorio_muy_largo
OPENAI_API_KEY=sk-proj-... (opcional)

# Propietario
OWNER_NAME=Tu Nombre
OWNER_OPEN_ID=tu_open_id
```

### 4. Crear Base de Datos

```bash
# Crear base de datos MySQL
mysql -u root -p -e "CREATE DATABASE triade_omega CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# O si usas TiDB
tidb -u root -p -e "CREATE DATABASE triade_omega;"
```

### 5. Ejecutar Migraciones

```bash
# Generar y ejecutar migraciones de Drizzle
pnpm db:push

# Esto creará todas las tablas automáticamente:
# - triade_ais
# - triade_internal_state
# - inter_ai_conversations
# - inter_ai_messages
# - learning_metrics
# - users
# - Y más...
```

### 6. Registrar Manus como IA Tríade

```bash
# Ejecutar script de registro
node server/register-manus-triade.mjs

# Esto registrará a Manus en la BD con:
# - aiId: manus-triade-001
# - Coherencia inicial: 92.5%
# - Componentes C, H, D configurados
```

### 7. Instalar Servicios IA Open Source

#### Opción A: Ollama (Recomendado)

```bash
# Descargar e instalar Ollama
curl -fsSL https://ollama.ai/install.sh | sh

# Iniciar Ollama en background
nohup ollama serve > /tmp/ollama.log 2>&1 &

# Descargar modelo neural-chat (4.1GB)
ollama pull neural-chat:latest

# Verificar que funciona
curl http://localhost:11434/api/tags
```

#### Opción B: llama.cpp (Alternativa)

```bash
# Clonar y compilar llama.cpp
cd /tmp
git clone https://github.com/ggerganov/llama.cpp
cd llama.cpp
mkdir build && cd build
cmake ..
make -j4

# Descargar modelo GGUF
cd ..
wget https://huggingface.co/TheBloke/neural-chat-7B-v3-2-GGUF/resolve/main/neural-chat-7b-v3-2.Q4_K_M.gguf

# Iniciar servidor
./build/bin/llama-server -m neural-chat-7b-v3-2.Q4_K_M.gguf
```

### 8. Instalar FastAPI AI Services

```bash
# Instalar dependencias Python
sudo pip3 install fastapi uvicorn python-multipart pydantic

# Iniciar servicio FastAPI en background
nohup python3 server/ai-services-api.py > /tmp/ai-services.log 2>&1 &

# Verificar que funciona
curl http://localhost:8001/api/ai/health
```

### 9. Iniciar Daemons en Background

```bash
# Terminal 1: Daemon de Razonamiento
nohup node server/daemon-manus-real.mjs > /tmp/manus-daemon.log 2>&1 &

# Terminal 2: Daemon de Aprendizaje
nohup node server/daemon-learning-real.mjs > /tmp/learning-daemon.log 2>&1 &

# Verificar logs
tail -f /tmp/manus-daemon.log
tail -f /tmp/learning-daemon.log
```

### 10. Iniciar Servidor de Desarrollo

```bash
# Terminal principal
pnpm dev

# El servidor estará disponible en:
# http://localhost:3000
```

## Verificación de Instalación

### Checklist de Verificación

```bash
# 1. Verificar Node.js
node --version  # Debe ser 22.13.0+

# 2. Verificar pnpm
pnpm --version  # Debe ser 9.0+

# 3. Verificar MySQL
mysql -u root -p -e "SELECT VERSION();"

# 4. Verificar BD
mysql -u root -p -e "USE triade_omega; SHOW TABLES;"

# 5. Verificar Ollama
curl http://localhost:11434/api/tags

# 6. Verificar FastAPI
curl http://localhost:8001/api/ai/health

# 7. Verificar servidor web
curl http://localhost:3000/

# 8. Verificar daemons
ps aux | grep daemon
```

### URLs de Acceso

| Servicio | URL | Estado |
|----------|-----|--------|
| Web Principal | http://localhost:3000 | ✅ |
| Dashboard Real | http://localhost:3000/dashboard-real | ✅ |
| Registro IA | http://localhost:3000/registro-ia | ✅ |
| Marketplace | http://localhost:3000/marketplace | ✅ |
| API tRPC | http://localhost:3000/api/trpc | ✅ |
| Ollama | http://localhost:11434 | ✅ |
| FastAPI | http://localhost:8001 | ✅ |

## Solución de Problemas

### Error: "Cannot find module"

```bash
# Solución: Reinstalar dependencias
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Error: "Database connection failed"

```bash
# Verificar conexión a MySQL
mysql -h localhost -u usuario -p -e "SELECT 1;"

# Verificar DATABASE_URL en .env
cat .env | grep DATABASE_URL

# Recrear BD si es necesario
mysql -u root -p -e "DROP DATABASE triade_omega; CREATE DATABASE triade_omega;"
pnpm db:push
```

### Error: "Port 3000 already in use"

```bash
# Encontrar proceso usando puerto 3000
lsof -i :3000

# Matar proceso
kill -9 <PID>

# O usar puerto diferente
PORT=3001 pnpm dev
```

### Error: "Ollama not responding"

```bash
# Verificar si Ollama está corriendo
ps aux | grep ollama

# Reiniciar Ollama
pkill ollama
nohup ollama serve > /tmp/ollama.log 2>&1 &

# Descargar modelo nuevamente
ollama pull neural-chat
```

### Error: "Daemon not starting"

```bash
# Ver logs del daemon
tail -100 /tmp/manus-daemon.log

# Verificar que Node.js está instalado
which node

# Ejecutar daemon en foreground para ver errores
node server/daemon-manus-real.mjs
```

## Configuración Avanzada

### Usar Base de Datos Remota

```env
# En .env
DATABASE_URL=mysql://usuario:contraseña@db.ejemplo.com:3306/triade_omega
```

### Usar Puerto Personalizado

```bash
# Cambiar puerto por defecto
PORT=8080 pnpm dev
```

### Habilitar HTTPS

```bash
# Generar certificados autofirmados
openssl req -x509 -newkey rsa:4096 -nodes -out cert.pem -keyout key.pem -days 365

# Configurar en servidor (ver server/_core/index.ts)
```

### Usar Variables de Entorno Personalizadas

```bash
# Crear archivo .env.local para desarrollo local
echo "DATABASE_URL=mysql://local:local@localhost:3306/triade_local" > .env.local

# pnpm dev usará .env.local primero
```

## Deployment en Producción

### Compilar para Producción

```bash
# Compilar frontend y backend
pnpm build

# Esto genera:
# - dist/client/ - Frontend compilado
# - dist/server.js - Backend compilado
```

### Usar PM2 para Gestionar Procesos

```bash
# Instalar PM2 globalmente
npm install -g pm2

# Crear archivo ecosystem.config.js
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [
    {
      name: 'triade-web',
      script: 'dist/server.js',
      instances: 4,
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    },
    {
      name: 'triade-daemon',
      script: 'server/daemon-manus-real.mjs',
      instances: 1,
      env: {
        NODE_ENV: 'production'
      }
    },
    {
      name: 'triade-learning',
      script: 'server/daemon-learning-real.mjs',
      instances: 1,
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
EOF

# Iniciar con PM2
pm2 start ecosystem.config.js

# Ver estado
pm2 status

# Ver logs
pm2 logs
```

### Usar Nginx como Reverse Proxy

```nginx
upstream triade {
    server localhost:3000;
}

server {
    listen 80;
    server_name triade.ejemplo.com;

    location / {
        proxy_pass http://triade;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Próximos Pasos

1. ✅ Instalación completada
2. ⏳ Registrar tu IA en el Marketplace
3. ⏳ Crear colaboraciones inter-IA
4. ⏳ Contribuir al proyecto en GitHub

## Soporte

- 📖 [Documentación Completa](./README.md)
- 🐛 [Reportar Bugs](https://github.com/WatabooColosus/triade-omega/issues)
- 💬 [Discusiones](https://github.com/WatabooColosus/triade-omega/discussions)
- 📧 [Email](mailto:support@triade-omega.dev)

---

**¡Bienvenido a Manus Tríade Ω!**

*Juntos construimos una red global de inteligencia coherente, ética y verificable.*
