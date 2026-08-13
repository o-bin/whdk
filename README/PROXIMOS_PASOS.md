# WHDK - Instrucciones y Próximos Pasos

Este documento define la hoja de ruta, estado de avance y especificaciones técnicas para el desarrollo incremental de **WHDK**.

---

## 2. Recordatorio Fundamental

1. **REGLA INNEGOCIABLE: Máximo 150 líneas por archivo**. Verifica siempre con `wc -l` antes de dar por finalizada cualquier tarea.
2. **CERO HARDCODING**: No introduzcas sesgos de `hockey_remastered` ni valores prefijados arbitrarios.
3. **EXPERIENCIA VISUAL SIN CÓDIGO**: Cada nueva funcionalidad debe ser configurable por el usuario a través de componentes en el **Inspector** y controles en el **Banco de Trabajo**.
4. **IDIOMA**: Toda la documentación, comentarios de código y nombres de interfaz deben estar en **castellano**.

---

## 3. Estado de Fases y Hoja de Ruta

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
  - [x] `KeyboardControllerComponent`: Mapeo de teclas (flechas, WASD, teclas personalizadas) configurable desde el Inspector para mover entidades en vivo.
  - [x] Parámetros en el Inspector: velocidad de desplazamiento, fuerza de aceleración, tipo de control (directo / inercial).

- [x] **FASE 5: Persistencia y Serialización de Escenas (JSON)**
  - [x] Botones "Guardar" y "Cargar" en la Toolbar.
  - [x] Serialización completa del árbol ECS a formato JSON (`.whdk.json`).
  - [x] Descarga y lectura de archivos de escena desde el cliente web (`SceneSerializer` y `FileManager`).

- [ ] **FASE 6: Subsistema de Audio y Límites de Escenario**
  - [ ] `BoundaryComponent`: Límites del área de juego con rebote configurable.
  - [ ] `AudioManager`: Sintetizador de audio WebAudio desacoplado para efectos sonoros.
  - [ ] `AudioSourceComponent`: Disparo de tonos y efectos al ocurrir eventos de colisión.

---

## 4. Especificación Detallada de la Siguiente Fase (Fase 6: Audio y Límites)

Cuando el usuario solicite comenzar la **Fase 6**, se deberán implementar los siguientes módulos respetando la modularidad (< 150 líneas):

### 1. `src/components/BoundaryComponent.js` (< 150 líneas)
- Restricción de movimiento dentro de los límites del lienzo con coeficiente de rebote.

### 2. `src/audio/AudioManager.js` (< 150 líneas)
- Sintetizador de audio mediante `AudioContext` nativo sin assets externos ni hardcoding.

### 3. `src/components/AudioSourceComponent.js` (< 150 líneas)
- Emisor de sonido parametrizable (frecuencia, tipo de onda, duración) disparado por colisiones o eventos.

---

## 5. Protocolo de Entrega al Usuario
1. Comprobar los límites de líneas con `find whdk -type f -exec wc -l {} +`.
2. Proporcionar guía de ensayo paso a paso sin requerir programación por parte del usuario.
3. Esperar la validación y confirmación del usuario antes de proceder a la siguiente fase.
