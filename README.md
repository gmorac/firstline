# Firstline · Paso a Trazo

> Prototipo UX/UI de una comunidad guiada para aprender dibujo tradicional desde cero, con lápiz, grafito y carboncillo.

![Estado](https://img.shields.io/badge/estado-prototipo-orange)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

## Descripción

**Firstline** es una aplicación web que enseña a dibujar y ayuda a retomar la pasión por el dibujo tradicional. El prototipo recorre el viaje completo del estudiante: descubre la propuesta, se autodiagnostica, elige un plan, completa un checkout simulado y entra a una sesión de práctica guiada por módulos.

> ⚠️ **Prototipo de diseño.** El checkout **no procesa pagos reales** y el progreso de la sesión vive solo en el estado de React: al recargar la página se reinicia. No hay backend ni autenticación.

## Funcionalidades

- **Landing page** con hero, diagnóstico inicial, propuesta de valor, metodología paso a paso, galería de evolución, testimonios y planes de precios.
- **Galería comparativa** con modal tipo lightbox para ver el antes y el después de cada estudiante.
- **Checkout simulado** que recibe el plan y el ciclo de facturación elegidos, valida los datos del formulario y genera una orden de suscripción de ejemplo.
- **Pantalla de bienvenida** con el resumen del estudiante y su pedido.
- **Sesión de práctica** con cuatro módulos y ejercicios de muestra; al completarlos se registran avances en el estado local.
- **Diseño oscuro y responsive** con navegación por anclas, foco visible y enlace "saltar al contenido".

## Stack

| Área | Tecnología |
| --- | --- |
| UI | React 19 + TypeScript |
| Build y dev server | Vite 8 |
| Estilos | Tailwind CSS 4 |
| Animaciones | Motion |
| Iconos | Lucide React |
| IA (opcional) | `@google/genai` |

## Estructura del proyecto

```
.
├── index.html                     # Punto de entrada HTML
├── src/
│   ├── App.tsx                    # Máquina de estados de pantallas (landing → checkout → welcome → session)
│   ├── main.tsx                   # Montaje de React
│   ├── index.css                  # Tokens de diseño y estilos base de Tailwind
│   ├── components/                # Secciones y pantallas
│   └── data/firstlineData.ts      # Contenido y datos de ejemplo (planes, testimonios, módulos)
├── design/                        # Referencia visual original
├── design.md                      # Sistema de diseño: tokens, tipografía y componentes
├── diagrama-estructura-flujo.html # Diagrama de estructura y flujo (autocontenido)
├── .env.example                   # Variables de entorno de referencia (sin secretos)
└── vite.config.ts
```

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior (probado con Node 26)
- npm 10 o superior

## Puesta en marcha

```bash
# 1. Clonar el repositorio
git clone https://github.com/gmorac/firstline.git
cd firstline

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

La app queda disponible en <http://localhost:3000>.

> No abras `index.html` directamente en el navegador: Vite compila TypeScript y Tailwind en tiempo de ejecución, así que el archivo suelto no funciona.

## Scripts disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente en el puerto 3000 |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de `dist/` |
| `npm run lint` | Verifica los tipos con `tsc --noEmit` |
| `npm run clean` | Elimina `dist/` y `server.js` |

## Variables de entorno

El proyecto funciona sin configuración adicional. Si vas a usar la API de Gemini, copia el archivo de ejemplo y completa tu clave:

```bash
cp .env.example .env.local
```

| Variable | Uso |
| --- | --- |
| `GEMINI_API_KEY` | Clave de la API de Gemini (opcional en este prototipo) |
| `APP_URL` | URL pública donde se aloja la app |

Los archivos `.env` y `.env.*` están excluidos por `.gitignore`; solo se versiona `.env.example` con valores de ejemplo. **Nunca subas claves reales.**

## Documentación de diseño

- [`design.md`](design.md) — arquitectura visual, tokens de color, elevación, tipografía y patrones de componentes.
- [`diagrama-estructura-flujo.html`](diagrama-estructura-flujo.html) — diagrama de estructura y flujo de pantallas (ábrelo en el navegador, no requiere dependencias).
- [`design/`](design/) — referencia visual original de la landing.

## Despliegue

El build es estático, así que puede publicarse en cualquier hosting de sitios estáticos (GitHub Pages, Netlify, Vercel). Para GitHub Pages falta añadir el workflow de despliegue y ajustar la opción `base` de Vite a `/firstline/`.

## Autor

**Giovanny Mora** — UX/UI Product Designer
GitHub: [@gmorac](https://github.com/gmorac) · Sitio: [giovannymora9.wixsite.com/giovanny-mora](https://giovannymora9.wixsite.com/giovanny-mora)

## Licencia

Proyecto de prototipo con fines de portafolio y demostración. Todos los derechos reservados.
