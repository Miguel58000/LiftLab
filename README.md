# LiftLab

> **Languages / Idiomas:** [English](#liftlab) · [Español](#liftlab)

LiftLab is a next-generation fitness routine analyzer and tracking application. It helps users design their training splits day by day, provides smart suggestions and metrics (like weekly sets per muscle group, balance score, and efficiency score), estimates training durations, and calculates nutritional recommendations (macros) based on workout volume.


---

## Key Features

- **Workout Builder**: Easily build and organize your routine days (e.g., Push, Pull, Legs) with custom sets, reps, weight, and rest durations.
- **Session Persistence (Save & Resume)**: Pause your workout at any time and resume exactly where you left off later.
- **Dynamic Routine Adjustment**: Add, edit, delete, or reorder exercises and individual sets directly from the tracker during a live session.
- **On-the-fly Custom Exercises**: Create new exercises in your database without leaving the active workout.
- **Automatic Rest Timer**: Real-time rest tracking triggered automatically after finishing a set.
- **Analysis Dashboard**: Real-time analysis of weekly muscle group volume (including primary/secondary muscle load contributions), muscle balance radar charts, and muscle heatmap fatigue distribution.
- **Smart Optimizer Assistant**: Walks you through generating a personalized, balanced routine day split matching your strong points and priority muscles.
- **Progress Tracking**: Log workout sessions with advanced metrics like Weight per Rep and Speed Deviation (cardio consistency), and review trends in efficiency and intensity.
- **Mobile-First Data Entry**: Intelligent UI with manual decimal support (dot/comma), exercise-specific numeric keyboards, and type-validation for fast, precise logging during training.
- **Smart PR Alerts**: Real-time detection of Personal Records (PRs) that cross-references your entire training history to celebrate genuine strength milestones.
- **Dynamic Exercise Context**: An intelligent UI that adapts terminology (e.g., "Intervals" vs. "Sets") and tracking metrics based on the type of exercise (Cardio vs. Strength).
- **Warm-up & Feeder Sets**: Support for marking preparation sets to distinguish them from effective working sets in volume analytics.
- **Nutritional Guidance**: Built-in macro calculator estimating daily calories, protein, carbs, and fat requirements tailored to your profile goals (bulking, cutting, or maintenance).
- **Unilateral Exercises & Imbalance Testing**: Mark exercises as unilateral, define your stronger side, and run in-session side-to-side test sets. The system records weaker-side performance and automatically applies the weaker side weight to all subsequent sets until you mark the sides as compensated or rerun a new test.
- **Bodyweight Exercise Tracking**: Full support for bodyweight exercises with automatic effective load calculations based on body weight. Includes dedicated columns for external load (+) and assistance (-) in the tracker.
- **Bilingual Custom Exercises**: Create custom exercises with separate English and Spanish names for better multilingual support.
- **Total Reps & Kg per Rep**: Workout summary now displays total reps and kg per rep as separate intensity metrics.
- **Cross-Device Syncing**: Integrated Firebase Auth & Firestore database to store and sync your user profiles and workouts securely.

---

## Tech Stack

- **Framework**: Next.js 16.2 (App Router with Turbopack)
- **Language**: TypeScript
- **State Management**: Zustand (with localStorage persistence)
- **Styling**: Tailwind CSS & Lucide Icons
- **UI Components**: Base UI & custom components
- **Backend / Sync**: Firebase Auth & Cloud Firestore
- **Data Visualization**: Recharts (radar charts, bar charts)

---

## Project Structure

```text
LiftLab/
├── package.json          # Root scripts runner (delegates to LiftLab/)
├── LiftLab/           # Main Next.js project folder
│   ├── src/
│   │   ├── app/          # App Router pages and page-specific layouts
│   │   ├── components/   # UI elements (buttons, inputs, dialogs)
│   │   ├── lib/          # Analysis logic, macros formulas, and exercises database
│   │   └── store/        # Zustand global state persistence
│   ├── package.json      # Dependencies and build settings
│   └── firestore.rules   # Firebase security rules
└── README.md             # This documentation
```

---

## Getting Started

You can run the application directly from the **workspace root** using the delegated scripts.

### Installation

First, navigate to the `LiftLab` directory and install the dependencies:

```bash
cd LiftLab
npm install
```

### Run the Development Server

You can start the dev server from the **root directory** (thanks to root-level npm delegation):

```bash
npm run dev
```

Or run directly inside the `LiftLab` folder:

```bash
cd LiftLab
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build and Start for Production

```bash
npm run build
npm run start
```

---

## Version History

### `v1.8.0` (Current Release - 2026-07-10)

* **Bodyweight Exercise Support**: Full bodyweight exercise tracking with automatic effective load calculations based on body weight. Includes a built-in database of 55+ bodyweight exercises with load factors, plus support for external load (weighted vests, bands) and assistance (rubber bands).
* **Effective Load in Analytics**: Volume, PRs, efficiency scores, and trend calculations now account for bodyweight load factors instead of treating bodyweight exercises as zero load.
* **Extra Load & Assistance Columns**: Bodyweight exercises in the tracker now display dedicated input columns for external load (+) and assistance (-).
* **Bilingual Custom Exercises**: Custom exercises now support separate English and Spanish names.
* **Auto Bodyweight Detection**: Creating a custom exercise with a bodyweight exercise name automatically detects and configures the bodyweight profile.
* **Bodyweight Profile Editing**: Edit bodyweight settings (exercise type, external load allowance, assistance allowance) directly from the tracker and builder.
* **New Exercise Categories**: Added Plyometrics, Soft Cardio, Moderate Cardio, and Intense Cardio categories.
* **Total Reps & Kg per Rep**: Workout summary now displays total reps and kg per rep as separate metrics.
* **Firestore Sync for Bodyweight**: Bodyweight profiles sync correctly across devices.

### `v1.7.0` (Previous Release - 2026-07-08)

* **Unilateral Exercises and Imbalance Tests**: You can now mark an exercise as unilateral, specify your stronger side, and run a comparison test within the same session. The system automatically identifies the weaker side and applies that weight to subsequent sets until you mark both sides as balanced again or start a new test.
* **Rest Timer Fix**: If you uncheck a completed set, the rest timer now resets to `00:00` and stops running.
* **Inline Unilateral Selector in the Tracker**: Each exercise in the tracker now includes a compact control to enable/disable Unilateral mode and choose the stronger side without leaving the session.
* **Unilateral Setup When Creating Exercises**: The custom exercise creation dialogs (Builder and Tracker) now include the Unilateral option and stronger-side selection from the moment the exercise is created.
* **Firestore Persistence**: Unilateral states now sync correctly across devices.

### `v1.6.0` (Previous Release - 2026-07-01)
- **Optimized Protein in Deficit**: Added a visual indicator and option to keep the user's chosen base protein intake during calorie deficit phases.
- **Global Exercise Sync Fix**: Fixed a critical bug where editing a custom exercise name or category in the tracker failed to persist across all routine days. Now correctly uses `updateExercisesByExerciseId`.
- **Recharts Optimization**: Added `minWidth={0}` and `minHeight={0}` to all `ResponsiveContainer` elements across tracker and dashboard, eliminating browser console warnings about zero-dimension charts.
- **Tailwind CSS v4 Compliance**: Migrated deprecated `bg-gradient-to-*` classes to the new `bg-linear-to-*` syntax in the dashboard.
- **Unused Import Cleanup**: Removed unused `Bell` import from the tracker page.

### `v1.5.0` (Previous Release - 2026-06-27)

- **Rest Timer Stability**: The rest timer banner no longer disappears when clicked or touched — it only resets when a new set is completed. Replaced internal `useState` with `useRef` for the alert flag to eliminate cascading renders.
- **Global Exercise Sync Fix**: Fixed a critical bug where editing a custom exercise name or category in the tracker failed to persist across all routine days. Now correctly uses `updateExercisesByExerciseId` instead of the broken `updateExerciseGlobal`.
- **Recharts Optimization**: Added `minWidth={0}` and `minHeight={0}` to all `ResponsiveContainer` elements across tracker and dashboard, eliminating browser console warnings about zero-dimension charts.
- **Tailwind CSS v4 Compliance**: Migrated deprecated `bg-gradient-to-*` classes to the new `bg-linear-to-*` syntax in the dashboard.
- **Unused Import Cleanup**: Removed unused `Bell` import from the tracker page.

### `v1.4.0` (Previous Release - 2026-06-27)

- **Rest Timer Alerts**: The rest timer now turns red and emits an audio beep and vibration when the target rest duration is met, while allowing the timer to keep counting up.
- **Partial Reps**: Added support for decimal repetitions (e.g., 8.5 reps) using the +/- buttons or manual entry for better tracking precision.
- **Inline Custom Exercises**: Added a mobile-optimized dialog directly inside the active workout tracker to create and insert new custom exercises without navigating away.
- **Architecture Refactoring**: Decoupled core workout logic into `workout-logic.ts` pure utility functions, dramatically reducing component complexity and improving testability.

### `v1.3.0` (Previous Release - 2026-06-20)

- **Set Deletion**: Added the ability to delete individual sets (series) in the active workout tracker. It shifts input states properly and maintains a minimum of 1 set per exercise.
- **Exercise Reordering in Tracker**: Added move up/down chevron controllers in active workout tracker card headers to reorder exercises dynamically, aligning with the Workout Builder.
- **Documentation & UI Versioning**: Updated README features and layout footer information to keep references synchronized.

### `v1.2.0` (Previous Release - 2026-06-18)

- **Workout Interactivity**: Added the ability to add, delete, and rename exercises directly within an active session.
- **Smart Rest Timer**: Implemented a rest chronometer that activates automatically when a set is marked as completed.
- **Pause & Resume Persistence**: Session progress is now saved globally, allowing users to exit the app and resume their workout later.
- **In-Workout Creation**: Users can now create and define new custom exercises while tracking a workout.
- **Exit Confirmation**: New custom dialog for exiting sessions with options to save progress or discard.

### `v1.1.0` (Previous Release - 2026-06-07)

- **Advanced Progress Metrics**: Integrated Sets, Weight per Rep, and Speed Deviation (Cardio Consistency) into charts and data tables.
- **Warm-up Set Logic**: Integrated a "Warm-up" toggle for sets, allowing users to track preparation without inflating effective volume metrics.
- **Contextual Terminology**: Dynamic UI labels that switch between "Intervals" (cardio) and "Sets" (strength) across the entire app.
- **Smart PR Logic**: Refined Personal Record detection that cross-references current session data and history to prevent duplicate alerts.
- **Improved Data Entry**: Manual decimal support (dot/comma) with mobile-optimized numeric keyboards and exercise-type specific validation.
- **Builder Enhancements**: Fully localized counters ("5 días") and units, improving the user experience for multi-language support.
- **Quality of Life**: Replaced total reps with Weight per Rep for better intensity tracking in strength exercises.

### `v1.0.0` (Initial Release - 2026-05-25)

- **Initial Release**: Full implementation of the Next.js client-side application.
- **State Management**: Implemented Zustand storage for offline usability and state persistence.
- **Integrations**: Firebase Authentication and Firestore database backup and recovery.
- **Layout Refinements**: Added a responsive, clean, theme-aware footer with versioning information.
- **Bug Fixes**: Resolved the DialogTrigger nested button hydration issue on next-themes and header layouts.
- **Quality Enhancements**: Unified type definitions for muscle groups (`Tibialis`, `Brachialis`, `Psoas`) and cleaned up redundant typecasts.

---

---

# LiftLab

> **Idiomas / Languages:** [Español](#liftlab) · [English](#liftlab)

LiftLab es una aplicación de análisis y seguimiento de rutinas de entrenamiento de próxima generación. Permite a los usuarios diseñar su división de entrenamiento día a día, ofrece sugerencias inteligentes y métricas clave (como series semanales por grupo muscular, puntuación de balance y puntuación de eficiencia), estima la duración del entrenamiento y calcula recomendaciones nutricionales (macros) en función del volumen de entrenamiento.

El proyecto está estructurado con la aplicación Next.js dentro del subdirectorio `/LiftLab`, con scripts de ejecución disponibles en la raíz del workspace.

---

## Funcionalidades Principales

- **Constructor de Rutinas**: Armá y organizá fácilmente tus días de entrenamiento (ej. Empuje, Tirón, Piernas) con series, repeticiones, peso y tiempos de descanso personalizados.
- **Persistencia de Sesión (Guardar y Reanudar)**: Pausá tu entrenamiento en cualquier momento y retomalo exactamente donde lo dejaste.
- **Ajuste Dinámico de Rutina**: Añadí, editá, eliminá o reordená ejercicios y series individuales directamente desde el tracker durante una sesión en vivo.
- **Creación de Ejercicios en Vivo**: Creá nuevos ejercicios en tu base de datos sin salir del entrenamiento activo.
- **Cronómetro de Descanso Automático**: Seguimiento en tiempo real del descanso activado automáticamente al finalizar una serie.
- **Panel de Análisis**: Análisis en tiempo real del volumen semanal por grupo muscular (incluyendo la contribución de músculos primarios y secundarios), gráficos radar de balance muscular y mapa de calor de distribución de fatiga.
- **Asistente de Optimización**: Te guía para generar una división de rutina personalizada y equilibrada según tus puntos fuertes y músculos prioritarios.
- **Seguimiento de Progreso**: Registrá tus sesiones con métricas avanzadas como Peso por Repetición y Desvío de Velocidad (consistencia), y revisá tendencias de eficiencia e intensidad.
- **Entrada de Datos Optimizada**: Interfaz inteligente con soporte para decimales, teclados numéricos específicos por ejercicio y validación de tipos para un registro rápido y preciso.
- **Alertas de PR Inteligentes**: Detección en tiempo real de Récords Personales (PR) que cruza datos con todo tu historial para celebrar hitos de fuerza reales.
- **Contexto Dinámico de Ejercicios**: Una interfaz inteligente que adapta la terminología (ej. "Intervalos" vs "Series") y las métricas de seguimiento según el tipo de ejercicio (Cardio vs Fuerza).
- **Series de Aproximación**: Soporte para marcar series de preparación para distinguirlas de las series efectivas en el análisis de volumen.
- **Guía Nutricional**: Calculadora de macros integrada que estima los requerimientos diarios de calorías, proteínas, carbohidratos y grasas según tus objetivos (volumen, definición o mantenimiento).
- **Ejercicios Unilaterales y Pruebas de Desbalance**: Marcá ejercicios como unilaterales, indicá tu lado más fuerte y realizá series de prueba comparativas dentro de la misma sesión. El sistema registra el rendimiento del lado débil y aplica automáticamente ese peso a las series siguientes hasta que marques los lados como compensados o hagas una nueva prueba.
- **Seguimiento de Ejercicios de Peso Corporal**: Soporte completo para ejercicios de peso corporal con cálculo automático de carga efectiva basada en el peso del usuario. Incluye columnas dedicadas para lastre externo (+) y asistencia (-) en el tracker.
- **Ejercicios Personalizados Bilingües**: Creá ejercicios personalizados con nombres separados en inglés y español para una mejor experiencia multilingüe.
- **Reps Totales y Kg por Rep**: El resumen del entrenamiento ahora muestra las repeticiones totales y los kg por rep como métricas de intensidad separadas.
- **Sincronización Multidispositivo**: Integración con Firebase Auth y Firestore para almacenar y sincronizar perfiles y entrenamientos de forma segura.

---

## Tecnologías Utilizadas

- **Framework**: Next.js 16.2 (App Router con Turbopack)
- **Lenguaje**: TypeScript
- **Gestión de Estado**: Zustand (con persistencia en localStorage)
- **Estilos**: Tailwind CSS & Lucide Icons
- **Componentes UI**: Base UI & componentes personalizados
- **Backend / Sincronización**: Firebase Auth & Cloud Firestore
- **Visualización de Datos**: Recharts (gráficos radar y de barras).

---

## Estructura del Proyecto

```text
LiftLab/
├── package.json          # Scripts raíz (delegan a LiftLab/)
├── LiftLab/           # Carpeta principal del proyecto Next.js
│   ├── src/
│   │   ├── app/          # Páginas y layouts del App Router
│   │   ├── components/   # Elementos UI (botones, inputs, diálogos)
│   │   ├── lib/          # Lógica de análisis, fórmulas de macros y base de ejercicios
│   │   └── store/        # Estado global persistente con Zustand
│   ├── package.json      # Dependencias y configuración de build
│   └── firestore.rules   # Reglas de seguridad de Firebase
└── README.md             # Esta documentación
```

---

## Cómo Empezar

Podés ejecutar la aplicación directamente desde la **raíz del workspace** usando los scripts delegados.

### Instalación

Primero, navegá al directorio `LiftLab` e instalá las dependencias:

```bash
cd LiftLab
npm install
```

### Servidor de Desarrollo

Podés iniciar el servidor desde el **directorio raíz** (gracias a la delegación npm de nivel raíz):

```bash
npm run dev
```

O ejecutarlo directamente dentro de la carpeta `LiftLab`:

```bash
cd LiftLab
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

### Build y Producción

```bash
npm run build
npm run start
```

---

### Historial de versiones

### `v1.8.0` (Lanzamiento Vigente - 2026-07-10)
- **Reps Totales y Kg por Rep**: El resumen del entrenamiento ahora muestra las repeticiones totales y los kg por rep como métricas separadas.
- **Sincronización de Peso Corporal en Firestore**: Los perfiles de peso corporal se sincronizan correctamente entre dispositivos.
- **Registro de Ejercicios Personalizados en el Tracker**: Ahora podés registrar ejercicios personalizados directamente desde el tracker (en lugar de solo desde el builder).

### `v1.7.0` (Lanzamiento Anterior - 2026-07-08)
- **Ejercicios Unilaterales y Pruebas de Desbalance**: Ahora podés marcar un ejercicio como unilateral, indicar tu lado más fuerte y realizar una prueba comparativa dentro de la misma sesión. El sistema registra automáticamente el lado débil y aplica ese peso a las series siguientes hasta que marques los lados como compensados o inicies una nueva prueba.
- **Corrección del Cronómetro de Descanso**: Si desmarcás una serie completada, el descanso ahora se resetea a `00:00` y el timer deja de correr.
- **Selector Inline de Unilateral en el Tracker**: Cada ejercicio en el tracker incluye un control compacto para activar/desactivar Unilateral y elegir el lado más fuerte sin salir de la sesión.
- **Unilateral al Crear Ejercicios**: Los diálogos de creación de ejercicios personalizados (Builder y Tracker) ahora incluyen la opción Unilateral y la selección de lado más fuerte desde el momento de la creación.
- **Persistencia en Firestore**: Los estados unilaterales se sincronizan correctamente entre dispositivos.

### `v1.6.0` (Versión anterior - 2026-07-01)

* **Proteína optimizada en déficit**: Se agregó un indicador visual y una opción para mantener la ingesta base de proteína elegida por el usuario durante las fases de déficit calórico.
* **Corrección de sincronización global de ejercicios**: Se solucionó un error crítico por el cual, al editar el nombre o la categoría de un ejercicio personalizado en el tracker, los cambios no se persistían en todos los días de la rutina. Ahora se utiliza correctamente `updateExercisesByExerciseId`.
* **Optimización de Recharts**: Se agregó `minWidth={0}` y `minHeight={0}` a todos los elementos `ResponsiveContainer` en el tracker y el dashboard, eliminando las advertencias en la consola del navegador sobre gráficos con dimensiones cero.
* **Compatibilidad con Tailwind CSS v4**: Se migraron las clases obsoletas `bg-gradient-to-*` a la nueva sintaxis `bg-linear-to-*` en el dashboard.
* **Limpieza de imports no utilizados**: Se eliminó el import no utilizado de `Bell` de la página del tracker.

### `v1.5.0` (Lanzamiento anterior - 2026-06-27)
- **Estabilidad del Cronómetro de Descanso**: El cartel del cronómetro ya no desaparece al hacer click o tocarlo — solo se reinicia cuando se completa una nueva serie. Se reemplazó el `useState` interno por `useRef` para el flag de alerta, eliminando renderizados en cascada.
- **Corrección de Sincronización Global de Ejercicios**: Se corrigió un bug crítico donde editar el nombre o categoría de un ejercicio personalizado en el tracker no se guardaba en todos los días de la rutina. Ahora usa correctamente `updateExercisesByExerciseId`.
- **Optimización de Recharts**: Se añadió `minWidth={0}` y `minHeight={0}` a todos los `ResponsiveContainer` del tracker y dashboard, eliminando advertencias de consola sobre gráficos con dimensiones nulas.
- **Compatibilidad con Tailwind CSS v4**: Se migraron las clases deprecadas `bg-gradient-to-*` a la nueva sintaxis `bg-linear-to-*` en el dashboard.
- **Limpieza de Imports**: Se eliminó el import no utilizado `Bell` de la página del tracker.

### `v1.4.0` (Lanzamiento Anterior - 27/06/2026)

- **Alertas del Timer de Descanso**: El timer de descanso ahora cambia a rojo y emite un sonido y vibración cuando se alcanza el objetivo de descanso, mientras sigue contando hacia arriba para saber el tiempo exacto que tomaste.
- **Repeticiones Parciales (Decimales)**: Se agregó soporte para repeticiones decimales (ej: 8.5 reps) usando los botones de +/- o ingresándolo manualmente.
- **Creación de Ejercicios Integrada**: Se agregó un diálogo optimizado para móviles directamente dentro del tracker activo para crear y agregar ejercicios personalizados sin abandonar la rutina.
- **Refactorización de Arquitectura**: La lógica pura matemática y de algoritmos de entrenamiento fue extraída a `workout-logic.ts`, reduciendo drásticamente el tamaño del componente principal y mejorando su mantenimiento.

### `v1.3.0` (Lanzamiento Anterior - 20/06/2026)

- **Eliminación de Series**: Posibilidad de eliminar series individuales dentro del tracker en vivo. Desplaza correctamente los inputs y asegura mantener al menos 1 serie por ejercicio.
- **Reordenar Ejercicios en el Tracker**: Añadido soporte para subir/bajar ejercicios dinámicamente en el tracker a través de flechas de control, igual que en el constructor de rutinas (Builder).
- **Sincronización de Versión**: Ajustado el readme y el footer de la aplicación para reflejar la versión actual.

### `v1.2.0` (Lanzamiento Anterior - 18/06/2026)

- **Interactividad en el Tracker**: Se añadió la posibilidad de agregar, eliminar y renombrar ejercicios directamente en una sesión activa.
- **Cronómetro de Descanso Inteligente**: Implementación de un cronómetro que se activa automáticamente al marcar una serie como completada.
- **Persistencia de Pausa**: El progreso de la sesión se guarda globalmente, permitiendo salir de la app y retomar el entreno más tarde.
- **Creación durante el Entreno**: Los usuarios pueden crear y definir nuevos ejercicios personalizados mientras trackean su sesión.
- **Confirmación de Salida**: Nuevo diálogo personalizado al cerrar sesiones con opciones para guardar progreso o descartar.

### `v1.1.0` (Lanzamiento anterior - 07/06/2026)

- **Métricas de Progreso Avanzadas**: Inclusión de Series, Peso por Repetición y Desvío de Velocidad (Consistencia) en gráficos y tablas de progreso.
- **Lógica de Series de Aproximación**: Implementación de un selector para series de calentamiento, permitiendo el registro sin inflar el volumen efectivo.
- **Terminología Contextual**: Adaptación dinámica de etiquetas ("Intervalos" para cardio, "Series" para fuerza) en toda la aplicación.
- **Optimización de PRs**: Nueva lógica de detección de Récords Personales que compara contra la sesión actual y el historial para eliminar notificaciones redundantes.
- **Entrada de Datos Flexibles**: Soporte para decimales (punto y coma) con teclados numéricos optimizados para móviles y validación de tipos de ejercicio.
- **Mejoras en el Constructor**: Localización completa de contadores ("5 días") y unidades, mejorando la experiencia en español.
- **Calidad de Vida**: Sustitución de repeticiones totales por "Peso por Repetición" para un mejor seguimiento de la intensidad.

### `v1.0.0` (Lanzamiento Inicial - 25/05/2026)

- **Lanzamiento Inicial**: Implementación completa de la aplicación cliente con Next.js.
- **Gestión de Estado**: Implementación de Zustand con persistencia para uso offline y continuidad de estado.
- **Integraciones**: Autenticación con Firebase y base de datos Firestore para backup y sincronización.
- **Ajustes de Layout**: Footer responsivo, limpio y con soporte de temas, con información de versión incluida.
- **Corrección de Errores**: Resuelto el error de hidratación por botón anidado en `DialogTrigger` con next-themes.
- **Mejoras de Calidad**: Definiciones de tipo unificadas para grupos musculares (`Tibialis`, `Brachialis`, `Psoas`) y eliminación de casteos redundantes.
