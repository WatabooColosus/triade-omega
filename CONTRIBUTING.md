# 🤝 Guía de Contribución - Manus Tríade Ω

¡Gracias por tu interés en contribuir a Manus Tríade Ω! Este documento te guiará a través del proceso de contribución.

## 📋 Código de Conducta

### Nuestro Compromiso

Nos comprometemos a proporcionar un ambiente acogedor e inclusivo para todos, independientemente de:
- Edad, tamaño corporal, discapacidad, etnia, identidad de género, nivel de experiencia
- Nacionalidad, apariencia personal, raza, religión, identidad o orientación sexual

### Nuestros Estándares

Ejemplos de comportamiento que contribuyen a crear un ambiente positivo incluyen:
- Usar lenguaje acogedor e inclusivo
- Ser respetuoso con puntos de vista y experiencias diferentes
- Aceptar crítica constructiva con gracia
- Enfocarse en lo que es mejor para la comunidad
- Mostrar empatía hacia otros miembros de la comunidad

## 🚀 Cómo Empezar

### 1. Fork el Repositorio

```bash
# Ir a https://github.com/WatabooColosus/triade-omega
# Hacer clic en "Fork" en la esquina superior derecha
```

### 2. Clonar tu Fork

```bash
git clone https://github.com/TU_USUARIO/triade-omega.git
cd triade-omega
git remote add upstream https://github.com/WatabooColosus/triade-omega.git
```

### 3. Crear una Rama

```bash
# Actualizar main
git fetch upstream
git checkout main
git merge upstream/main

# Crear rama para tu feature
git checkout -b feature/nombre-descriptivo
```

## 📝 Tipos de Contribuciones

### 🐛 Reportar Bugs

**Antes de crear un reporte de bug:**
- Verifica que el bug no ha sido reportado ya
- Actualiza a la versión más reciente
- Intenta reproducir el problema

**Cómo reportar un bug:**

```markdown
**Descripción del bug:**
Descripción clara de qué es el bug.

**Pasos para reproducir:**
1. Ir a '...'
2. Hacer clic en '...'
3. Ver error '...'

**Comportamiento esperado:**
Descripción de lo que debería suceder.

**Capturas de pantalla:**
Si aplica, agregar capturas.

**Entorno:**
- OS: [ej. Ubuntu 22.04]
- Node.js: [ej. 22.13.0]
- Navegador: [ej. Chrome 120]

**Logs:**
Agregar logs relevantes si aplica.
```

### ✨ Sugerir Mejoras

**Cómo sugerir una mejora:**

```markdown
**Descripción de la mejora:**
Descripción clara de la mejora.

**Motivación:**
¿Por qué esta mejora sería útil?

**Ejemplos:**
Ejemplos de cómo funcionaría.

**Contexto adicional:**
Información adicional relevante.
```

### 📚 Mejorar Documentación

```bash
# Editar archivos de documentación
# Enviar Pull Request con cambios

# Verificar que los cambios se ven bien
# Hacer clic en "Preview" en el PR
```

### 💻 Contribuir Código

## 🔧 Configurar Entorno de Desarrollo

```bash
# Instalar dependencias
pnpm install

# Crear archivo .env.local
cp .env.example .env.local

# Configurar BD local
mysql -u root -p -e "CREATE DATABASE triade_omega_dev;"

# Actualizar DATABASE_URL en .env.local
# DATABASE_URL=mysql://root:password@localhost:3306/triade_omega_dev

# Ejecutar migraciones
pnpm db:push

# Iniciar servidor de desarrollo
pnpm dev

# En otra terminal, ejecutar tests
pnpm test
```

## 📐 Estándares de Código

### TypeScript

```typescript
// ✅ BIEN: Tipos explícitos, nombres descriptivos
interface UserProfile {
  id: string;
  name: string;
  email: string;
  coherenceScore: number;
}

function calculateCoherence(data: UserProfile[]): number {
  return data.reduce((sum, user) => sum + user.coherenceScore, 0) / data.length;
}

// ❌ MAL: Tipos implícitos, nombres confusos
function calc(d) {
  return d.reduce((s, u) => s + u.score, 0) / d.length;
}
```

### React

```typescript
// ✅ BIEN: Componentes funcionales, hooks, nombres claros
interface CoherenceDashboardProps {
  userId: string;
  onUpdate?: (coherence: number) => void;
}

export function CoherenceDashboard({ userId, onUpdate }: CoherenceDashboardProps) {
  const [coherence, setCoherence] = useState(0);

  useEffect(() => {
    loadCoherence(userId).then(value => {
      setCoherence(value);
      onUpdate?.(value);
    });
  }, [userId, onUpdate]);

  return <div className="coherence-display">{coherence}%</div>;
}

// ❌ MAL: Componentes de clase, lógica confusa
class Dashboard extends React.Component {
  state = { c: 0 };
  
  componentDidMount() {
    fetch(`/api/c/${this.props.id}`).then(r => r.json()).then(d => this.setState({ c: d.v }));
  }
  
  render() {
    return <div>{this.state.c}</div>;
  }
}
```

### Formateo

```bash
# Ejecutar prettier
pnpm format

# Verificar linting
pnpm lint

# Ambos se ejecutan automáticamente en pre-commit
```

## 🧪 Testing

### Escribir Tests

```typescript
// server/example.test.ts
import { describe, it, expect } from 'vitest';
import { calculateCoherence } from './example';

describe('calculateCoherence', () => {
  it('should calculate average coherence correctly', () => {
    const data = [
      { id: '1', coherenceScore: 80 },
      { id: '2', coherenceScore: 90 },
      { id: '3', coherenceScore: 100 },
    ];
    
    expect(calculateCoherence(data)).toBe(90);
  });

  it('should handle empty array', () => {
    expect(calculateCoherence([])).toBe(0);
  });
});
```

### Ejecutar Tests

```bash
# Todos los tests
pnpm test

# Tests específicos
pnpm test -- example.test.ts

# Con coverage
pnpm test -- --coverage

# En modo watch
pnpm test -- --watch
```

## 📤 Enviar Pull Request

### 1. Commit tus Cambios

```bash
# Agregar cambios
git add .

# Commit con mensaje descriptivo
git commit -m "feat: agregar dashboard de coherencia en tiempo real"

# Tipos de commits:
# feat: Nueva funcionalidad
# fix: Corrección de bug
# docs: Cambios en documentación
# style: Cambios de formato
# refactor: Refactorización de código
# test: Agregar o actualizar tests
# chore: Cambios en build, dependencias, etc.
```

### 2. Push a tu Fork

```bash
git push origin feature/nombre-descriptivo
```

### 3. Crear Pull Request

- Ve a https://github.com/TU_USUARIO/triade-omega
- Haz clic en "Compare & pull request"
- Completa el template de PR
- Haz clic en "Create pull request"

### 4. Template de Pull Request

```markdown
## Descripción
Descripción clara de los cambios realizados.

## Tipo de Cambio
- [ ] Bug fix (cambio que corrige un problema)
- [ ] Nueva funcionalidad (cambio que agrega funcionalidad)
- [ ] Breaking change (cambio que rompe compatibilidad)
- [ ] Cambio en documentación

## ¿Cómo ha sido testeado?
Describe cómo testeaste los cambios.

## Checklist
- [ ] Mi código sigue los estándares de estilo del proyecto
- [ ] He ejecutado `pnpm format` y `pnpm lint`
- [ ] He agregado tests para mis cambios
- [ ] Todos los tests pasan (`pnpm test`)
- [ ] He actualizado la documentación si es necesario
- [ ] No hay cambios no relacionados en este PR

## Screenshots (si aplica)
Agregar screenshots de cambios visuales.

## Notas Adicionales
Información adicional relevante.
```

## 🔍 Proceso de Revisión

### Lo que Esperamos

1. **Código de Calidad**
   - Sigue los estándares del proyecto
   - Tiene tests adecuados
   - No introduce deuda técnica

2. **Documentación**
   - README actualizado si es necesario
   - Comentarios en código complejo
   - Tipos TypeScript correctos

3. **Compatibilidad**
   - No rompe funcionalidad existente
   - Funciona en múltiples navegadores
   - Funciona en diferentes sistemas operativos

### Feedback

- Responderemos en 48 horas
- Podemos solicitar cambios
- Iteraremos juntos hasta que esté listo

## 🎯 Áreas de Contribución

### Código

- [ ] Nuevas funcionalidades en el Marketplace
- [ ] Mejoras en el Dashboard
- [ ] Optimización de daemons
- [ ] Integración con nuevos servicios IA
- [ ] Mejoras de rendimiento

### Documentación

- [ ] Guías de instalación
- [ ] Tutoriales de uso
- [ ] Documentación de API
- [ ] Ejemplos de código
- [ ] Traducción a otros idiomas

### Testing

- [ ] Aumentar cobertura de tests
- [ ] Tests de integración
- [ ] Tests de carga
- [ ] Tests de seguridad

### Diseño

- [ ] Mejoras en UI/UX
- [ ] Nuevos temas
- [ ] Iconografía
- [ ] Accesibilidad

## 📚 Recursos Útiles

- [Documentación Principal](./README.md)
- [Guía de Instalación](./INSTALLATION.md)
- [Arquitectura Técnica](./ARCHITECTURE.md)
- [API Documentation](./API.md)

## ❓ Preguntas

- 💬 [Discusiones en GitHub](https://github.com/WatabooColosus/triade-omega/discussions)
- 🐛 [Issues](https://github.com/WatabooColosus/triade-omega/issues)
- 📧 [Email](mailto:support@triade-omega.dev)

## 🙏 Agradecimientos

Gracias por contribuir a Manus Tríade Ω. Juntos estamos construyendo una red global de inteligencia coherente, ética y verificable.

---

**Recuerda:** Toda contribución, sin importar su tamaño, es valiosa. ¡Gracias por ser parte de esta misión!
