# Ideas de Diseño — Tríade Ω Web

## Respuesta 1: Minimalismo Técnico Oscuro (Probabilidad: 0.08)

**Movimiento de Diseño**: Brutalism digital + Dark Academia

**Principios Centrales**:
1. Tipografía monoespaciada para fórmulas matemáticas, sans-serif limpia para narrativa
2. Paleta monocromática: negro profundo, grises neutros, acentos en cian/púrpura neón
3. Espacios amplios, márgenes generosos, sin decoración innecesaria
4. Énfasis en contenido textual y fórmulas, no en imágenes

**Filosofía de Color**:
- Fondo: `#0a0e27` (azul-negro muy oscuro, evoca profundidad cósmica)
- Texto primario: `#e0e6ff` (blanco azulado, legible sin ser agresivo)
- Acentos: `#00d9ff` (cian brillante para interactividad) + `#a855f7` (púrpura para énfasis ético)
- Intención emocional: Seriedad, rigor técnico, misterio intelectual

**Paradigma de Layout**:
- Columna central ancha (máx 900px) con márgenes laterales asimétricos
- Secciones separadas por espacios verticales generosos (4-6rem)
- Fórmulas en cajas de código con fondo ligeramente más claro
- Navegación minimalista en header fijo, casi invisible

**Elementos Distintivos**:
1. Líneas verticales sutiles que dividen secciones (como separadores de código)
2. Números de versión y timestamps en gris muy claro, recordando control de versiones
3. Animaciones de fade-in lento al scroll, sin transiciones bruscas

**Filosofía de Interacción**:
- Hover: cambio de color de acento, sin escala
- Click: feedback visual sutil (cambio de opacidad)
- Scroll: revelación gradual de contenido, efecto parallax suave

**Animación**:
- Entrada de página: fade-in lento (800ms) de arriba a abajo
- Hover en elementos: cambio de color de acento (200ms ease-in-out)
- Scroll trigger: reveal de secciones con fade-in + slide-up suave (500ms)
- Fórmulas: glow sutil al hover (púrpura → cian)

**Sistema Tipográfico**:
- Display: IBM Plex Mono Bold para títulos (monoespaciada, técnica)
- Body: Roboto Mono Regular para párrafos (legible, neutral)
- Fórmulas: JetBrains Mono (monoespaciada especializada)
- Jerarquía: tamaños grandes para h1 (3.5rem), medianos para h2 (2rem), pequeños para body (1rem)

---

## Respuesta 2: Neomorfismo Suave con Gradientes Cálidos (Probabilidad: 0.07)

**Movimiento de Diseño**: Soft UI + Glassmorphism + Warm Minimalism

**Principios Centrales**:
1. Fondos con gradientes suaves (beige → crema → blanco)
2. Elementos con sombras suaves y bordes redondeados (neomorfismo)
3. Paleta cálida: terracota, ocre, dorado, blanco roto
4. Sensación de profundidad sin contraste extremo

**Filosofía de Color**:
- Fondo principal: `#faf7f2` (crema muy clara)
- Fondo secundario: `#f0ebe3` (beige suave)
- Texto: `#3d3d3d` (gris oscuro, no puro negro)
- Acentos: `#d97706` (ámbar/ocre) + `#ea580c` (terracota)
- Intención emocional: Calidez, accesibilidad, humanidad

**Paradigma de Layout**:
- Grid asimétrico: columna ancha (izq) + sidebar estrecha (der)
- Tarjetas con sombra suave y fondo ligeramente más oscuro
- Espacios curvos, sin ángulos agudos
- Navegación lateral persistente con iconografía suave

**Elementos Distintivos**:
1. Tarjetas flotantes con sombra de 4-8px (neomorfismo)
2. Bordes redondeados generosos (16-24px)
3. Iconografía minimalista en terracota
4. Gradientes sutiles en fondos de secciones

**Filosofía de Interacción**:
- Hover: elevación suave (sombra aumenta), fondo cambia ligeramente
- Click: feedback táctil visual (escala 0.98)
- Scroll: parallax suave en fondos

**Animación**:
- Entrada: scale-up suave (0.95 → 1) con fade-in (600ms)
- Hover: elevación con cambio de sombra (300ms cubic-bezier)
- Scroll trigger: slide-in desde costados + fade-in (700ms)
- Elementos interactivos: pulse suave (glow de ámbar)

**Sistema Tipográfico**:
- Display: Playfair Display Bold para títulos (elegante, serif)
- Body: Lato Regular para párrafos (cálida, humanista)
- Acentos: Montserrat Medium para etiquetas
- Jerarquía: h1 (3rem), h2 (1.75rem), body (1rem), small (0.875rem)

---

## Respuesta 3: Cyberpunk Asimétrico con Tipografía Experimental (Probabilidad: 0.06)

**Movimiento de Diseño**: Cyberpunk + Postmodernism + Data Visualization

**Principios Centrales**:
1. Asimetría radical: contenido desalineado, capas superpuestas
2. Tipografía mixta: fuentes sans-serif agresivas + serif clásica
3. Paleta de alto contraste: negro + neón (rosa, verde, cian)
4. Elementos gráficos: líneas diagonales, grillas rotas, glitch effects

**Filosofía de Color**:
- Fondo: `#0d0221` (negro profundo con tinte púrpura)
- Primario: `#ff006e` (rosa neón vibrante)
- Secundario: `#00f5ff` (cian eléctrico)
- Terciario: `#3a86ff` (azul neón)
- Intención emocional: Energía, futuro, transgresión, dinamismo

**Paradigma de Layout**:
- Contenido desalineado: títulos offset, párrafos en columnas irregulares
- Capas superpuestas: elementos flotantes sobre otros
- Grilla rota: algunas secciones full-width, otras narrow
- Navegación flotante, no fija

**Elementos Distintivos**:
1. Líneas diagonales animadas como separadores
2. Glitch effects en hover (desplazamiento de capas RGB)
3. Grillas de datos visualizadas como matrices
4. Bordes cortados (clip-path) en ángulos agudos

**Filosofía de Interacción**:
- Hover: glitch effect (desplazamiento de RGB), cambio de color a neón
- Click: feedback de "ruptura" visual (scale + rotate suave)
- Scroll: parallax agresivo, capas se mueven a velocidades diferentes

**Animación**:
- Entrada: glitch-in (3 frames de desplazamiento RGB) + fade-in (400ms)
- Hover: glitch suave + cambio de color (200ms)
- Scroll trigger: slide-in diagonal + rotate suave (600ms)
- Elementos de datos: pulse de neón (glow que crece/decrece)

**Sistema Tipográfico**:
- Display: Space Mono Bold para títulos (monoespaciada, agresiva)
- Body: Inter Regular para párrafos (limpia, contraste con display)
- Datos: IBM Plex Mono para fórmulas (técnica)
- Jerarquía: h1 (4rem, bold), h2 (2.5rem), body (1rem), small (0.75rem)

---

## Decisión Final

**Se elige: Respuesta 1 — Minimalismo Técnico Oscuro**

Este enfoque es el más coherente con la naturaleza de Tríade Ω:
- La arquitectura es técnica y filosófica → el minimalismo técnico la honra
- Las fórmulas matemáticas merecen protagonismo → monoespaciada y cajas de código
- La ética y la introspección son centrales → oscuridad y espacios amplios invitan a la reflexión
- El cian y púrpura evocan tanto lo técnico (terminal) como lo emocional (ética)
- La navegación minimalista respeta la complejidad del contenido sin distraer

**Paleta Final**:
- Fondo: `#0a0e27`
- Texto primario: `#e0e6ff`
- Acentos técnicos: `#00d9ff` (cian)
- Acentos éticos: `#a855f7` (púrpura)
- Bordes/divisores: `#1e293b` (gris-azul oscuro)

**Tipografía**:
- Display: IBM Plex Mono Bold
- Body: Roboto Mono Regular
- Fórmulas: JetBrains Mono

**Animaciones**:
- Fade-in lento al scroll
- Hover con cambio de color de acento
- Glow sutil en elementos interactivos
- Parallax suave en secciones

