# Plan por Fases — MVP Navegable de FirstLine (Registro, Suscripción e Ingreso a Sesión)

Plan de implementación por fases para convertir el flujo de conversión actual en un MVP navegable de extremo a extremo: **Landing Page → Checkout y Registro → Bienvenida y Confirmación del Plan → Ingreso a Sesión de Formación**, usando exclusivamente datos mock realistas (3–5 ejemplos) y estados vacío y con datos, bajo el sistema de diseño definido en `design.md`.

---

## Revisión del Usuario y Decisiones Críticas

> [!IMPORTANT]
> Antes de ejecutar la Fase 1, confirma si estás de acuerdo con estas 3 definiciones sobre puntos potencialmente ambiguos (o indícanos tu preferencia):

1. **Integración de Registro + Pago en Checkout**:
   - *Propuesta por defecto*: Unificar **Registro del usuario** (nombre, correo, nivel inicial) y **Adquisición de suscripción** (selección/ajuste de plan, ciclo mensual o anual y método de pago simulado) dentro de la pantalla de **Checkout** en 2 bloques claros dentro de una sola vista navegable, evitando pasos innecesarios.
2. **Estado Vacío vs. Estado con Datos en la Sesión**:
   - *Propuesta por defecto*: Al confirmar el plan e ingresar a la sesión de formación, el usuario aterriza en el **estado inicial/vacío** de su libreta (sin bocetos subidos ni prácticas registradas aún, con CTA directo para iniciar su primera lección mock) e incluir un selector limpio en la vista de sesión para alternar entre **"Mi progreso inicial (Estado vacío)"** y **"Alumno activo de ejemplo (Estado con datos: 4 módulos/prácticas mock)"** para validar ambos estados sin salir del flujo.
3. **Alcance estricto de la Landing Page existente**:
   - *Propuesta por defecto*: Reutilizar las secciones ya construidas de la Landing Page y **retirar cualquier disparador extra que no pertenezca al flujo** (como el botón/portal independiente de cuenta o modales informativos secundarios), dejando únicamente el camino limpio hacia **Checkout → Bienvenida/Confirmación → Sesión**.

---

## 1. Visión General y Alcance del MVP

- **Objetivo**: Permitir que un visitante recorra el flujo completo desde la **Landing Page** hasta iniciar su formación como dibujante profesional dentro de su **Sesión**, sin backend ni base de datos real.
- **Pantallas del flujo**:
  1. **Landing Page**: Presentación del método y selección del plan (*Trazo Mensual* o *Maestría Paso a Trazo*, con ciclo Mensual o Anual).
  2. **Checkout (Registro + Suscripción)**: Captura y validación de datos del alumno + resumen de plan + confirmación simulada de pago.
  3. **Bienvenida y Confirmación del Plan**: Recibo de confirmación con el plan adquirido, datos del alumno registrado y botón principal para **Ingresar a mi sesión**.
  4. **Sesión de Formación**: Espacio de inicio del alumno con sus primeros módulos/lecciones mock (3–5 ejemplos), soportando **estado vacío** (recién registrado) y **estado con datos** (prácticas registradas).
- **Exclusiones estrictas**: Sin login/contraseña, sin pantalla de ajustes/perfil editable, sin backend ni endpoints inventados.

---

## 2. Experiencia de Usuario y Sistema de Diseño

Se respetarán **estrictamente** los tokens de color, elevación y tipografía de `design.md` sin agregar colores ni fuentes nuevas:

- **Colores**: Lienzo base `#121316`, secciones alternas `#1B1B1F`, tarjetas `#1F1F23` / `#292A2D`, contenedores de contraste `#0D0E11`, texto `#E3E2E6` / `#E5BEB3` / `#9499A6`, acento primario `#FF5416` (`pencil-orange`), verificación `#C4F53C` (`electric-lime`), acento secundario `#0D99FF` (`cerulean-blue`), errores `#FFB4AB`.
- **Sombras**: Elevación neo-brutalista sólida en `#0A0A0C` (`4px`, `6px`, `8px`, `10px`).
- **Tipografía**: `Space Grotesk` para títulos, etiquetas y numerales (`tabular-nums`); `Plus Jakarta Sans` para cuerpo y formularios.

---

## 3. Plan de Ejecución por Fases

### Fase 1 — Limpieza de Alcance y Modelo de Estado del Flujo
- Definir el enrutamiento de vistas por estado de flujo (`landing` → `checkout` → `welcome` → `session`) manteniendo una única fuente de verdad en memoria.
- Preparar el catálogo de **datos MOCK realistas** (4 lecciones/módulos iniciales de formación tradicional y 3–4 entregas de práctica de ejemplo para el estado con datos).
- Reutilizar los componentes actuales de la Landing y depurar controles fuera de alcance (sin acceso independiente de login/cuenta ni modales ajenos al flujo).

### Fase 2 — Pantalla de Checkout (Registro + Suscripción)
- Construir una pantalla dedicada de **Checkout** reutilizando tarjetas, inputs y botones del design system (`#1F1F23`, sombra `#0A0A0C`, CTA `#FF5416`).
- Incluir:
  - Formulario de registro con validación (nombre completo, correo electrónico, nivel inicial de dibujo).
  - Selector de plan y ciclo (Mensual / Anual `-20%`) sincronizado con lo elegido en la Landing.
  - Simulación realista de datos de pago (titular, número de tarjeta en formato mock, vencimiento/CVC con validación básica) y estado de procesamiento breve antes de confirmar.
  - Botón de retorno limpio hacia la Landing sin perder la selección.

### Fase 3 — Pantalla de Bienvenida y Confirmación del Plan
- Construir la vista de **Bienvenida y Confirmación** tras completar el Checkout.
- Mostrar resumen verificable: folio de orden mock, nombre del alumno registrado, plan activo, ciclo de facturación, fecha de inicio y kit inicial incluido.
- CTA único y dominante: **"Ingresar a mi sesión de formación"** que lleva directamente a la Sesión del alumno.

### Fase 4 — Sesión de Formación (Estado Vacío y Estado con Datos)
- Construir la pantalla de **Sesión** donde el usuario inicia su formación con los 4 módulos mock (ej. *Control de pulso y agarre*, *Construcción de volúmenes básicos*, *Escala tonal con grafito 2B–4B*, *Sombras proyectadas*).
- Implementar ambos estados requeridos:
  - **Estado vacío**: Recién ingresado; muestra que aún no tiene trazos completados ni entregas registradas, con mensaje claro y acción directa para comenzar la Lección 01.
  - **Estado con datos**: Muestra 3–4 prácticas mock ya registradas con su avance, módulo actual activo y capacidad de marcar la primera lección como iniciada/completada en memoria.
- Incluir un conmutador discreto en la barra superior de la sesión para alternar entre ambos estados con fines de revisión.

### Fase 5 — Verificación Integral del Flujo y Compilación
- Verificar transición completa: Landing → Checkout → Bienvenida/Confirmación → Sesión (estado vacío ↔ estado con datos).
- Validar contraste, alineación numérica (`tabular-nums`), ausencia de extras fuera de alcance y compilación limpia (`tsc --noEmit` y build).

---

## 4. Arquitectura de Flujo y Datos

```
┌──────────────────────────────────────────────────────────────────────┐
│                         ESTADO GLOBAL EN MEMORIA                     │
│  screen: 'landing' | 'checkout' | 'welcome' | 'session'              │
│  selectedPlan + billingCycle | registeredUser | sessionMode (empty/  │
│  populated) | activeLessonId                                         │
└───────────────┬──────────────────┬──────────────────┬────────────────┘
                │                  │                  │
                ▼                  ▼                  ▼
      ┌──────────────────┐ ┌──────────────┐ ┌────────────────────────┐
      │   LANDING PAGE   │ │   CHECKOUT   │ │ BIENVENIDA Y CONFIRMAC.│
      │ Selección plan + │─▶ Registro +   │─▶ Resumen de suscripción │
      │ ciclo mensual/   │ │ pago mock    │ │ + acceso a sesión      │
      │ anual            │ │ validado     │ │                        │
      └──────────────────┘ └──────────────┘ └───────────┬────────────┘
                                                        │
                                                        ▼
                                            ┌────────────────────────┐
                                            │  SESIÓN DE FORMACIÓN   │
                                            │  - Estado vacío        │
                                            │  - Estado con datos    │
                                            │    (3-5 mocks)         │
                                            └────────────────────────┘
```
