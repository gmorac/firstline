# Sistema de Diseño — Firstline: Paso a Trazo

Este documento define la arquitectura visual, los tokens de diseño, la tipografía, los patrones de componentes y las interacciones de la aplicación **Firstline - Paso a Trazo** (Comunidad de Dibujo Tradicional).

---

## 1. Dirección Estética y Concepto Visual

- **Tema principal**: Modo oscuro grafito (`#121316`) con acentos cálidos inspirados en el trazo tradicional a lápiz, papel marfil y cuadernos de bocetos.
- **Lenguaje de elevación**: Sombras sólidas estilo *neo-brutalista editorial* (`4px_4px_0px_#0A0A0C`, `6px_6px_0px_#0A0A0C`, `8px_8px_0px_#0A0A0C`, `10px_10px_0px_#0A0A0C`) en lugar de sombras difuminadas genéricas.
- **Regla de distribución cromática (60-30-10)**:
  - **60% Lienzo neutro oscuro**: Fondo principal `#121316` y secciones alternadas `#1B1B1F`.
  - **30% Superficies estructurales**: Tarjetas y contenedores en `#1F1F23`, `#292A2D`, `#0D0E11`.
  - **10% Acentos de intención**: Naranja Lápiz (`#FF5416`) para CTAs y foco principal; Lima Eléctrico (`#C4F53C`) para validación y progreso; Azul Cerúleo (`#0D99FF`) para aprendizaje y salas de comunidad.

---

## 2. Tokens de Color (`src/index.css`)

| Token CSS | Hex | Uso principal |
| :--- | :--- | :--- |
| `--color-surface` / `--color-graphite-base` | `#121316` | Fondo base de la aplicación |
| `--color-surface-container-lowest` | `#0D0E11` | Módulo comparativo, cierre de conversión y footer |
| `--color-surface-container-low` | `#1B1B1F` | Secciones alternas de contraste suave (Diagnóstico, Metodología, Testimonios) |
| `--color-surface-container` | `#1F1F23` | Superficie estándar de tarjetas y modales |
| `--color-surface-container-high` | `#292A2D` | Tarjetas destacadas, botones secundarios y badges |
| `--color-surface-bright` | `#38393C` | Estado *hover* de botones secundarios |
| `--color-surface-variant` | `#343538` | Divisores sutiles y bordes de separación |
| `--color-carbon-black` | `#0A0A0C` | Color base de sombras sólidas desplazadas |
| `--color-on-surface` | `#E3E2E6` | Texto principal sobre superficies oscuras |
| `--color-on-surface-variant` | `#E5BEB3` | Subtítulos y párrafos cálidos de apoyo |
| `--color-sketch-lead` | `#9499A6` | Metadatos y texto secundario con contraste WCAG AA |
| `--color-pencil-orange` | `#FF5416` | Acento primario, CTAs, indicadores activos y subrayados |
| `--color-electric-lime` | `#C4F53C` | Etiquetas de verificación, checks de planes y progreso |
| `--color-cerulean-blue` | `#0D99FF` | Acento secundario para comunidad y paso 02 |
| `--color-paper-card` | `#E6E2D8` | Nota adhesiva física («Regla #1 Firstline») en el Hero |
| `--color-error` | `#FFB4AB` | Mensajes de validación y contraste negativo en comparativa |

---

## 3. Tipografía

La aplicación utiliza un sistema de dos familias tipográficas cargadas desde Google Fonts en `index.html`:

1. **Display, Títulos y Etiquetas (`--font-display`)**: `Space Grotesk` (pesos `500`, `600`, `700`).
   - **Hero H1**: `clamp` responsivo hasta `56px`, `leading-[1.08]`, `tracking-[-0.025em]`, `text-wrap: balance`.
   - **Títulos de sección (H2)**: `30px`–`40px`, `leading-[48px]`, `tracking-[-0.02em]`.
   - **Numerales de metodología**: `96px`, `leading-[96px]`, `tracking-[-0.04em]`, `tabular-nums`.
2. **Cuerpo de texto (`--font-body`)**: `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`, cursiva `400`).
   - **Subtítulos largos**: `18px`–`20px` con interlineado relajado.
   - **Texto base y tarjetas**: `14px`–`16px` con contraste legible en modo oscuro.
3. **Disciplina numérica**: Todos los contadores, precios, porcentajes y numerales usan `tabular-nums` para evitar saltos horizontales al alternar estados.

---

## 4. Arquitectura de Secciones y Componentes

El flujo narrativo sigue la progresión **Propuesta → Problema → Valor → Metodología → Evidencia → Conversión**:

1. **Barra de Navegación (`src/components/Navbar.tsx`)**
   - Fija en la parte superior (`h-20`), fondo translúcido (`bg-surface/85 backdrop-blur-xl`).
   - Incluye isotipo de Firstline, 6 enlaces con *scroll-spy* activo (`Inicio`, `Beneficios`, `Cómo funciona`, `Galería`, `Testimonios`, `Planes`), CTA primario (`Unirme a la comunidad`), acceso a **Mi Libreta Firstline** y menú móvil desplegable.
2. **Hero (`src/components/HeroSection.tsx`)**
   - Rejilla de 12 columnas (`7` narrativa + `5` mesa de dibujo).
   - Titular con énfasis ondulado en `#FF5416` (`desde cero.`), doble acción (`Unirme a la comunidad` / `Ver cómo funciona`) y prueba social (`+2,400 dibujantes activos`).
   - Mesa de dibujo inclinada (`lg:rotate-1`) con fotografía/ilustración de estudio anatómico en grafito, superposición técnica (`Línea de Acción y Volumen · 8B Grafito`) y nota adhesiva de papel marfil (`Regla #1 Firstline`).
3. **Diagnóstico y Empatía (`src/components/DiagnosisSection.tsx`)**
   - 3 tarjetas de bloqueos frecuentes (*mito del don natural*, *sobrecarga de tutoriales*, *dibujar en soledad*).
   - Módulo comparativo asimétrico: *Aprender solo por internet* vs *Con Firstline - Paso a Trazo*.
4. **Propuesta de Valor (`src/components/ValueSection.tsx`)**
   - 3 tarjetas interactivas con detalle ampliable en modal (`Aprendizaje Guiado & Progresivo` con curva SVG de progreso, `Comunidad de Apoyo Cálido` con contador en sala, `Retos Semanales Sin Juicios` con reto #48).
5. **Metodología en 4 Pasos (`src/components/MethodologySection.tsx`)**
   - Pasos `01` a `04` con numerales monumentales translúcidos y disparadores hacia listas de verificación prácticas (kit mínimo de inicio, micro-lecciones de 15 min, retos semanales, feedback en video).
6. **Galería de Evolución (`src/components/GallerySection.tsx`)**
   - 3 casos reales (*Valeria M.*, *Mateo R.*, *Lucía S.*) con vista dividida *Antes / Después* (`Día 1` vs `Semana 8`, etc.).
   - Al hacer clic en cualquier tarjeta se abre el **Comparador Interactivo** con deslizador horizontal (`clip-path`) y notas del mentor.
7. **Testimonios, Planes y Cierre (`src/components/TestimonialsAndPricing.tsx`)**
   - 3 testimonios con valoración de 5 estrellas e iniciales.
   - Conmutador interactivo de facturación **Mensual / Anual (Ahorra 20%)** que actualiza dinámicamente los planes *Trazo Mensual* (`$19/mes` o `$15/mes`) y *Maestría Paso a Trazo* (`$29/mes` o `$160/año`).
   - Banner final de conversión con garantías de reembolso (14 días), pago seguro y cancelación libre.
8. **Footer (`src/components/Footer.tsx`)**
   - Navegación secundaria, botón de compartir con copia al portapapeles y acceso a guías, agenda en vivo y documentos legales en modal.

---

## 5. Resiliencia Visual y Accesibilidad

- **Imágenes y Fallback (`src/components/SketchImage.tsx`)**: Las imágenes externas utilizan `referrerPolicy="no-referrer"` y cuentan con un respaldo automático (`onError`) mediante ilustraciones vectoriales SVG personalizadas en tonos grafito, papel marfil y líneas guía naranja para evitar marcos rotos.
- **Modales Accesibles (`src/components/Modals.tsx`)**: Soporte para cierre con tecla `Escape`, clic fuera del contenedor, atributos `role="dialog"` / `aria-modal="true"` y validación de formularios en español.
- **Movimiento Reducido**: Regla `@media (prefers-reduced-motion: reduce)` en `src/index.css` para respetar preferencias de accesibilidad del sistema operativo.
