/**
 * WHDK - app.js
 * Punto de entrada principal para ejecutar la aplicación web interactiva del motor.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Engine } from "./src/core/Engine.js";
import { SceneManager } from "./src/ecs/SceneManager.js";
import { Renderer2D } from "./src/rendering/Renderer2D.js";
import { Workbench } from "./src/ui/Workbench.js";
import { PhysicsWorld } from "./src/physics/PhysicsWorld.js";
import { InputManager } from "./src/input/InputManager.js";
import { TouchController } from "./src/input/TouchController.js";

// 1. Instanciación del motor con configuración general
const engine = new Engine({
    canvasWidth: 800,
    canvasHeight: 600
});

// 2. Administrador de escenas
const sceneManager = new SceneManager(engine);

// 3. Subsistema de física 2D
const physicsWorld = new PhysicsWorld(engine);

// 4. Subsistema global de entrada
const inputManager = InputManager.getInstance();

// 5. Montaje del banco de trabajo interactivo
const workbench = new Workbench(engine, sceneManager);

// 6. Subsistema de renderizado 2D
const renderer = new Renderer2D(workbench.canvas);

// 7. Subsistema modular de control táctil para smartphones
const touchController = new TouchController(workbench.canvas, engine, sceneManager, inputManager);

// 8. Conexión del ciclo de actualización del motor con la escena, física e input
engine.onUpdate((dt) => {
    sceneManager.update(dt);
    physicsWorld.step(sceneManager.getActiveScene(), dt);
    inputManager.update();
});

// 9. Reiniciar estados de entrada al resetear el motor
engine.events.on("engine:reset", () => {
    inputManager.reset();
});

// 10. Conexión del ciclo de renderizado del motor con el lienzo
engine.onRender(() => {
    renderer.renderScene(sceneManager.getActiveScene());
});

// 11. Arrancar el bucle del motor
engine.start();
