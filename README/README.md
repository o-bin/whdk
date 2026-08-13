# WHDK (Web Hybrid Development Kit) - Manual y Directrices del Proyecto

## 1. Visión y Propósito
**WHDK** es un motor de videojuegos 2D de propósito general y una aplicación web estructurada como un **banco de trabajo y laboratorio de ingeniería de precisión**.

El objetivo final del proyecto es permitir que el usuario humano reconstruya de manera exclusiva y personalizada `hockey_remastered` utilizando este motor.

---

## 2. Reglas Innegociables y Directrices Estrictas

> [!IMPORTANT]
> Cualquier asistente de IA (Gemini / Antigravity) que trabaje en este repositorio **debe cumplir obligatoriamente** las siguientes pautas:

1. **Límite Estricto de Modularidad (< 150 líneas por archivo)**:
   - Ningún archivo de código fuente (`.js`, `.css`, `.html`) debe superar las **150 líneas de código**.
   - Si una funcionalidad crece, debe dividirse en submódulos especializados respetando el principio de responsabilidad única (*Single Responsibility Principle*).

2. **Cero Hardcoding y Neutralidad Absoluta**:
   - Está **estrictamente prohibido** hardcodear valores, objetos o suposiciones específicas de juegos (por ejemplo, colores prefijados, pelotas predeterminadas, dimensiones fijas o lógicas de juego específicas como hockey).
   - El motor debe mantenerse como una herramienta de ingeniería limpia, paramétrica y de propósito general.

3. **Herramienta de Autoría Visual e Interactiva**:
   - El usuario **no debe ser obligado a programar scripts manualmente** para crear o probar objetos.
   - Toda creación de entidades, asignación de componentes, edición de valores y ejecución se realiza a través de la interfaz gráfica del **Banco de Trabajo (Workbench)**.

4. **Desacoplamiento Estricto de Modos**:
   - **Modo Edición (`EDICIÓN`)**: El renderizado permanece activo para visualizar y modificar entidades en vivo en el visor, pero la simulación física/cinemática (`update`) se mantiene detenida.
   - **Modo Simulación (`SIMULANDO`)**: Se ejecuta únicamente tras pulsar `Iniciar`.
   - **Pausa y Paso a Paso**: `Pausar` congela el estado; `Paso` avanza exactamente un fotograma ($1/60\text{ s}$).
   - **Reinicio**: `Reiniciar` detiene la simulación y restaura automáticamente el estado y las posiciones de las entidades a su configuración de edición inicial (*Snapshot restoration*).

5. **Estética de Laboratorio de Ingeniería**:
   - Interfaz gráfica plana, sobria y clásica en tonos grises (`#d4d0c8`, `#ece9d8`), limpia, sin adornos innecesarios ni estética gamer distractora.

6. **Idioma**:
   - Todo el código, nombres de clases/métodos, comentarios, interfaz de usuario y documentación deben redactarse en **castellano**.

7. **Método Científico y Verificación por el Usuario**:
   - Los avances se implementan paso a paso de forma incremental.
   - El asistente nunca arranca ni valida el código por su cuenta de forma autónoma para sustituir al usuario; el usuario es quien prueba y verifica cada funcionalidad en su navegador.

---

## 3. Estructura Arquitectónica Actual

```text
/root/HOCKEY_APP/whdk/
├── index.html                   # Interfaz de entrada del banco de trabajo
├── app.js                       # Coordinador de arranque de la aplicación web
├── package.json                 # Configuración de módulos ES
├── css/
│   ├── workbench.css            # Estilos del layout clásico de laboratorio (#d4d0c8)
│   ├── panels.css               # Estilos de botones, inputs y barra de herramientas
│   └── hierarchy_inspector.css  # Estilos para árbol de entidades y tarjetas del inspector
├── src/
│   ├── index.js                 # Exportador maestro de la biblioteca del motor
│   ├── core/
│   │   ├── Engine.js            # Bucle maestro desacoplado (Play, Pause, Step, Reset)
│   │   ├── Time.js              # Delta time, escala temporal, conteo de fotogramas y FPS
│   │   ├── EventBus.js          # Bus de eventos pub/sub para desacoplamiento
│   │   └── Config.js            # Contenedor de configuración dinámica inyectable
│   ├── math/
│   │   ├── Vector2.js           # Álgebra vectorial 2D (suma, resta, normalización, rotación)
│   │   └── MathUtils.js         # Utilidades escalares (clamp, lerp, conversión angular)
│   ├── ecs/
│   │   ├── Entity.js            # Entidad con identificador único y registro de componentes
│   │   ├── Component.js         # Clase base con metadatos para inspección visual
│   │   ├── Scene.js             # Contenedor de entidades y sistema de snapshots
│   │   └── SceneManager.js      # Gestor de escena activa y transiciones
│   ├── components/
│   │   ├── TransformComponent.js# Posición X/Y, rotación y escala
│   │   ├── ShapeComponent.js    # Geometrías visuales (rectángulo, círculo, colores, trazos)
│   │   ├── MotionComponent.js   # Cinemática (velocidad X/Y, aceleración, fricción)
│   │   └── ColliderComponent.js # Áreas de colisión (caja, círculo), masa y restitución
│   ├── physics/
│   │   ├── CollisionDetector.js # Detección matemática (Círculo, AABB) y manifolds
│   │   ├── CollisionSolver.js   # Impulsos elásticos/inelásticos y corrección posicional
│   │   └── PhysicsWorld.js      # Coordinador del ciclo físico en pares
│   ├── rendering/
│   │   └── Renderer2D.js        # Dibujado sobre Canvas, selección y gizmos de colisión
│   ├── storage/
│   │   ├── SceneSerializer.js   # Serialización/deserialización de escenas ECS a JSON (.whdk.json)
│   │   └── FileManager.js       # Gestor de descarga y apertura de archivos en navegador
│   └── ui/
│       ├── Workbench.js         # Ensamblador de los paneles visuales
│       ├── Toolbar.js           # Barra de control: Iniciar, Pausar, Paso, Reiniciar, Escala
│       ├── HierarchyPanel.js    # Panel interactivo para crear, seleccionar y borrar entidades
│       ├── InspectorPanel.js    # Editor en vivo de campos, colores y componentes
│       └── TelemetryPanel.js    # Monitor de FPS, Delta time y estado (Edición/Simulación)
└── README/
    ├── README.md                # Este documento de contexto y reglas
    └── PROXIMOS_PASOS.md        # Hoja de ruta para las siguientes fases
```
