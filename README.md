# WHDK (Web Hybrid Development Kit)

> **Motor de Videojuegos 2D y Banco de Trabajo de Laboratorio de Ingeniería de Precisión**

**WHDK** es un motor de videojuegos 2D de propósito general implementado en JavaScript vanilla (ES Modules), diseñado con arquitectura **ECS (Entity Component System)** y acompañado de una interfaz gráfica interactiva inspirada en un banco de trabajo de laboratorio científico.

Permite construir, inspeccionar, editar y simular entidades físicas y lógicas en tiempo real sin requerir programación manual durante la sesión de autoría.

---

## 🔬 Principios de Diseño y Filosofía

1. **Autoría Visual e Interactiva**: Creación, configuración de componentes y parametrización de entidades en vivo a través de la interfaz gráfica del Workbench.
2. **Desacoplamiento Estricto de Modos**:
   - **Modo Edición (`EDICIÓN`)**: El motor renderiza las entidades en reposo para permitir su edición e inspección sin aplicar física ni cinemática.
   - **Modo Simulación (`SIMULANDO`)**: Ejecución física y cinemática en tiempo real.
   - **Paso a Paso (`Paso`)**: Permite avanzar exactamente un fotograma ($1/60\text{ s}$) para depuración de colisiones e impulsos.
   - **Restauración por Instantáneas (`Snapshots`)**: Al pulsar `Reiniciar`, todas las entidades vuelven a su posición y estado exacto de edición.
3. **Cero Hardcoding**: Sin suposiciones ni dependencias de juegos específicos. Todas las propiedades (dimensiones, masas, fricciones, colores, teclas) son paramétricas y configurables.
4. **Modularidad Estricta**: Cada archivo tiene responsabilidad única y se mantiene modular y conciso (< 150 líneas por módulo).
5. **Estética de Laboratorio Clásica**: Interfaz plana, sobria y funcional basada en tonos grises de ingeniería (`#d4d0c8`, `#ece9d8`).
6. **Desarrollo en Castellano**: Código, comentarios, eventos e interfaz de usuario redactados íntegramente en español.

---

## 🧱 Arquitectura del Sistema

```
whdk/
├── index.html                   # Punto de entrada HTML del Workbench
├── app.js                       # Coordinador y arranque de la aplicación web
├── package.json                 # Configuración de módulos ES
├── css/                         # Hojas de estilo modulares de la interfaz
│   ├── workbench.css            # Layout base de laboratorio
│   ├── panels.css               # Estilos de botones, barras y controles
│   └── hierarchy_inspector.css  # Árbol de entidades y tarjetas del inspector
├── src/                         # Núcleo y subsistemas del motor
│   ├── index.js                 # Exportador central de la biblioteca
│   ├── core/                    # Ciclo maestro, tiempo, eventos y configuración
│   │   ├── Engine.js            # Bucle de juego desacoplado (Play, Pause, Step, Reset)
│   │   ├── Time.js              # Delta time, escala temporal, FPS y contador de fotogramas
│   │   ├── EventBus.js          # Bus de eventos pub/sub desacoplado
│   │   └── Config.js            # Contenedor de configuración general
│   ├── math/                    # Álgebra y utilidades matemáticas
│   │   ├── Vector2.js           # Vectores 2D (suma, normalización, rotación, producto punto)
│   │   └── MathUtils.js         # Funciones escalares (clamp, lerp, conversiones)
│   ├── ecs/                     # Arquitectura Entidad-Componente
│   │   ├── Entity.js            # Entidades con identificador único y registro de componentes
│   │   ├── Component.js         # Clase base con metadatos para inspección visual
│   │   ├── Scene.js             # Escena, gestión de entidades y snapshots
│   │   └── SceneManager.js      # Gestor de escena activa y transiciones
│   ├── components/              # Componentes funcionales del motor
│   │   ├── TransformComponent.js# Posición (X, Y), rotación y escala
│   │   ├── ShapeComponent.js    # Geometría visual (rectángulo, círculo, colores, bordes)
│   │   ├── MotionComponent.js   # Cinemática (velocidad, aceleración, fricción lineal)
│   │   ├── ColliderComponent.js # Cuerpos de colisión (caja, círculo, masa, restitución, trigger)
│   │   └── KeyboardControllerComponent.js # Control de movimiento por teclado (WASD, flechas, etc.)
│   ├── physics/                 # Motor de física y colisiones 2D
│   │   ├── CollisionDetector.js # Detección matemática y manifolds (Círculo-Círculo, AABB-AABB, Círculo-AABB)
│   │   ├── CollisionSolver.js   # Resolución de impulsos elásticos e inelásticos y corrección posicional
│   │   └── PhysicsWorld.js      # Coordinador del ciclo físico y recorrido por pares
│   ├── input/                   # Subsistema de entrada
│   │   └── InputManager.js      # Captura global de teclado y mouse con mapa de estados
│   ├── rendering/               # Renderizado sobre Canvas 2D
│   │   └── Renderer2D.js        # Dibujado de entidades, gizmos de selección y wireframes de colisión
│   ├── storage/                 # Persistencia y archivos
│   │   ├── SceneSerializer.js   # Serialización/deserialización ECS a JSON (.whdk.json)
│   │   └── FileManager.js       # Guardado y apertura de archivos de escena en navegador
│   └── ui/                      # Componentes visuales del Workbench
│       ├── Workbench.js         # Ensamblador general del banco de trabajo
│       ├── Toolbar.js           # Barra superior: Iniciar, Pausar, Paso, Reiniciar, Escala, Guardar/Cargar
│       ├── HierarchyPanel.js    # Árbol de entidades (añadir, seleccionar, eliminar)
│       ├── InspectorPanel.js    # Editor visual en vivo de propiedades y componentes
│       └── TelemetryPanel.js    # Telemetría en tiempo real (FPS, Delta Time, estado del motor)
└── sandbox/
    └── main.js                  # Espacio de pruebas aislado para prototipado
```

---

## 🚀 Instalación y Puesta en Marcha

WHDK es una aplicación web nativa basada en módulos ES estándar. No requiere pasos de compilación ni dependencias externas.

### Requisitos
- Un navegador web moderno compatible con ES Modules (Chrome, Firefox, Edge, Safari).
- Un servidor web local estático (debido a las políticas CORS de módulos ES).

### Ejecutar localmente

Puedes levantar un servidor local en el directorio del proyecto con cualquiera de las siguientes herramientas:

**Con Node.js (npx serve):**
```bash
npx serve .
```

**Con Python 3:**
```bash
python3 -m http.server 8000
```

**Con Live Server (VS Code / Extensiones):**
Abre la carpeta del proyecto y haz clic en *Go Live* sobre `index.html`.

Abre `http://localhost:8000` (o el puerto indicado) en tu navegador para comenzar a trabajar.

---

## 🛠️ Guía de Uso del Workbench

### 1. Barra de Control (Toolbar)
- **▶ Iniciar**: Activa el modo `SIMULANDO` e inicia la ejecución física y cinemática.
- **⏸ Pausar**: Detiene temporalmente la simulación conservando el estado actual.
- **⏭ Paso**: Avanza la simulación exactamente 1 frame ($16.67\text{ ms}$) y se pausa.
- **↺ Reiniciar**: Detiene la simulación y restaura las entidades al estado exacto previo al inicio.
- **Escala Temporal**: Control deslizante para desacelerar o acelerar la velocidad del tiempo simulado ($0.1\times$ a $3.0\times$).
- **💾 Guardar Escena**: Exporta la escena completa y sus componentes a un archivo `.whdk.json`.
- **📂 Cargar Escena**: Importa un archivo `.whdk.json` previamente guardado.

### 2. Panel de Jerarquía (Hierarchy)
- **+ Crear Entidad**: Crea una nueva entidad vacía en la escena.
- **Seleccionar Entidad**: Haz clic sobre cualquier elemento de la lista para abrir sus propiedades en el Inspector.
- **🗑 Eliminar**: Remueve la entidad seleccionada de la escena.

### 3. Panel Inspector
- **TransformComponent**: Ajusta la posición $(X, Y)$, rotación en grados y escala.
- **ShapeComponent**: Define la forma visual (`rectangulo` o `circulo`), color de relleno, color de trazo y grosor de línea.
- **MotionComponent**: Configura velocidad inicial $(v_x, v_y)$, aceleración y coeficiente de fricción.
- **ColliderComponent**: Habilita colisiones 2D con forma (`caja` o `circulo`), masa, restitución (rebote), fricción y opción de cuerpo estático (`isStatic`) o disparador (`isTrigger`).
- **KeyboardControllerComponent**: Mapea teclas de dirección (WASD, flechas o teclas personalizadas), velocidad de desplazamiento, aceleración y tipo de control (`directo` o `inercial`).
- **+ Añadir Componente**: Permite incorporar componentes adicionales a la entidad seleccionada.

### 4. Visor de Renderizado (Viewport)
- Muestra el renderizado en tiempo real a una resolución base de $800 \times 600$.
- Resalta la entidad seleccionada con una caja de selección.
- Dibuja el contorno punteado (*wireframe*) de los colisionadores para facilitar la depuración física.

---

## 📋 Estado del Proyecto y Hoja de Ruta

- [x] **Fase 1: Núcleo Matemático y Arquitectura ECS**
- [x] **Fase 2: Banco de Trabajo (Workbench) e Interfaz de Laboratorio**
- [x] **Fase 3: Subsistema de Colisiones y Física 2D**
- [x] **Fase 4: Subsistema de Control por Teclado e Interactividad**
- [x] **Fase 5: Persistencia y Serialización de Escenas (`.whdk.json`)**
- [ ] **Fase 6: Subsistema de Audio Sintético (WebAudio) y Límites de Escenario (`BoundaryComponent`)**

---

## 📜 Licencia

Proyecto de ingeniería y desarrollo de software con fines educativos y de investigación.
