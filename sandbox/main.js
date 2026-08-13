/**
 * WHDK Sandbox - main.js
 * Espacio de trabajo de laboratorio para que el usuario construya sus experimentos y juegos.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Engine, Workbench } from "../src/index.js";

// 1. Instanciación del motor con configuración general
const engine = new Engine({
    canvasWidth: 800,
    canvasHeight: 600
});

// 2. Inicialización del banco de trabajo y contexto de renderizado
const workbench = new Workbench(engine);
const ctx = workbench.getCanvasContext();

// 3. El usuario puede registrar sus rutinas de actualización personalizadas
engine.onUpdate((dt) => {
    // Espacio reservado para la lógica definida por el usuario
});

// 4. El usuario puede registrar sus rutinas de renderizado personalizadas
engine.onRender(() => {
    if (!ctx) return;
    // Espacio reservado para el dibujado definido por el usuario
});

// 5. Iniciar el motor en espera de ejecución o interacción
engine.start();
