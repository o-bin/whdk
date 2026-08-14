# WHDK — Instrucciones y Próximos Pasos

Este documento define la hoja de ruta, estado de avance y especificaciones técnicas para el desarrollo incremental de **WHDK**, basado en las características de **GameMaker 8.1** como referencia.

---

## 1. Referencia Técnica

La documentación de referencia de GM 8.1 se encuentra en [`README/GM81_REF/`](./GM81_REF/00_INDEX.md).  
Las especificaciones de cada fase se encuentran en [`README/FASES/`](./FASES/).

---

## 2. Recordatorio Fundamental

1. **REGLA INNEGOCIABLE: Máximo 150 líneas por archivo**. Verifica siempre con `wc -l` antes de dar por finalizada cualquier tarea.
2. **CERO HARDCODING**: No introduzcas sesgos de `hockey_remastered` ni valores prefijados arbitrarios.
3. **EXPERIENCIA VISUAL SIN CÓDIGO**: Cada nueva funcionalidad debe ser configurable por el usuario a través de componentes en el **Inspector** y controles en el **Banco de Trabajo**.
4. **IDIOMA**: Toda la documentación, comentarios de código y nombres de interfaz deben estar en **castellano**.
5. **SIN GML**: No se implementará un sub-lenguaje de scripting. Toda la lógica se configura mediante componentes ECS desde el Inspector.
6. **SPRITES DT1**: Los sprites usan el formato inline DT1 (draw_tex) en lugar de archivos de imagen externos.

---

## 3. Estado de Fases y Hoja de Ruta

### Fases Completadas

- [x] **FASE 1: Núcleo Matemático y Arquitectura ECS**
  - [x] Motor base (`Engine`), bucle de tiempo (`Time`), bus de eventos (`EventBus`).
  - [x] Contenedor de entidades y componentes (`Entity`, `Component`, `Scene`, `SceneManager`).
  - [x] Álgebra 2D (`Vector2`, `MathUtils`).

- [x] **FASE 2: Banco de Trabajo (Workbench) e Interfaz de Laboratorio**
  - [x] Barra de herramientas (`Toolbar`: Iniciar, Pausar, Paso, Reiniciar, Escala temporal).
  - [x] Árbol de entidades (`HierarchyPanel`) y monitor de rendimiento (`TelemetryPanel`).
  - [x] Editor en tiempo real (`InspectorPanel`) y renderizado 2D (`Renderer2D`).
  - [x] Restauración de estado por instantáneas (*Snapshot restoration*).

- [x] **FASE 3: Subsistema de Colisiones y Física 2D**
  - [x] Componente `ColliderComponent` (Caja, Círculo, masa, restitución, `isStatic`, `isTrigger`, capas/máscaras).
  - [x] Detección geométrica `CollisionDetector` (`circleVsCircle`, `aabbVsAabb`, `circleVsAabb`).
  - [x] Resolución de impulsos y corrección de penetración `CollisionSolver`.
  - [x] Coordinador del ciclo físico `PhysicsWorld` e integración en el bucle del motor.
  - [x] Renderizado de contornos punteados de colisión (*wireframes*) en el visor.

- [x] **FASE 4: Subsistema de Control por Teclado e Interactividad (Input Visual)**
  - [x] `InputManager`: Captura global de eventos de teclado y mouse con mapa de estados.
  - [x] `KeyboardControllerComponent`: Mapeo de teclas configurable desde el Inspector.
  - [x] Parámetros en el Inspector: velocidad, aceleración, tipo de control (directo / inercial).

- [x] **FASE 5: Persistencia y Serialización de Escenas (JSON)**
  - [x] Botones "Guardar" y "Cargar" en la Toolbar.
  - [x] Serialización completa del árbol ECS a formato JSON (`.whdk.json`).
  - [x] Descarga y lectura de archivos de escena desde el cliente web.

### Fases Pendientes (Inspiradas en GM 8.1)

- [ ] **FASE 6: Sistema de Eventos** → [`FASES/FASE_06_EVENTOS.md`](./FASES/FASE_06_EVENTOS.md)
  - Eventos por entidad: Create, Step, Destroy, Collision, Keyboard, Mouse.
  - Orden de ejecución por frame siguiendo el ciclo de GM 8.1.

- [ ] **FASE 7: Sprites DT1** → [`FASES/FASE_07_SPRITES.md`](./FASES/FASE_07_SPRITES.md)
  - `SpriteComponent` con soporte para cadenas DT1 (draw_tex).
  - `DT1Decoder` con caché de sprites decodificados.

- [ ] **FASE 8: Rooms Múltiples** → [`FASES/FASE_08_ROOMS.md`](./FASES/FASE_08_ROOMS.md)
  - Multi-escena con navegación (siguiente, anterior, ir a).
  - Propiedades por escena: dimensiones, velocidad, persistencia.
  - Panel de lista de escenas en el Workbench.

- [ ] **FASE 9: Fondos y Vistas (Cámara)** → [`FASES/FASE_09_FONDOS_VISTAS.md`](./FASES/FASE_09_FONDOS_VISTAS.md)
  - Fondos con colores sólidos y patrones DT1 con tiling.
  - Sistema de cámara con seguimiento de entidad y scroll.

- [ ] **FASE 10: Puntuación y Estado Global** → [`FASES/FASE_10_PUNTUACION.md`](./FASES/FASE_10_PUNTUACION.md)
  - Variables globales: score, lives, health.
  - Componentes HUD para visualización en pantalla.

- [ ] **FASE 11: Texto y Fuentes** → [`FASES/FASE_11_TEXTO.md`](./FASES/FASE_11_TEXTO.md)
  - `TextComponent` con renderizado nativo de Canvas 2D.
  - Fuentes CSS, alineación, word wrap.

- [ ] **FASE 12: Alarmas y Temporizadores** → [`FASES/FASE_12_ALARMAS.md`](./FASES/FASE_12_ALARMAS.md)
  - 12 alarmas por entidad (countdown timers).
  - Integración con el sistema de eventos.

- [ ] **FASE 13: Trayectorias (Paths)** → [`FASES/FASE_13_TRAYECTORIAS.md`](./FASES/FASE_13_TRAYECTORIAS.md)
  - Rutas de puntos de control con interpolación suave.
  - Acciones al finalizar: detener, reiniciar, invertir, destruir.

- [ ] **FASE 14: Timelines** → [`FASES/FASE_14_TIMELINES.md`](./FASES/FASE_14_TIMELINES.md)
  - Secuencias de acciones programadas por número de step.
  - Editor de momentos en el Inspector.

---

## 4. Protocolo de Entrega al Usuario
1. Comprobar los límites de líneas con `find whdk -type f -exec wc -l {} +`.
2. Proporcionar guía de ensayo paso a paso sin requerir programación por parte del usuario.
3. Esperar la validación y confirmación del usuario antes de proceder a la siguiente fase.