/**
 * WHDK - Time.js
 * Subsistema de medición del tiempo, delta time, escala temporal y FPS.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class Time {
    constructor(options = {}) {
        this.deltaTime = 0;
        this.unscaledDeltaTime = 0;
        this.totalTime = 0;
        this.unscaledTotalTime = 0;
        this.timeScale = options.initialTimeScale !== undefined ? Number(options.initialTimeScale) : 1.0;
        this.fps = 0;
        this.frameCount = 0;

        this.lastTime = 0;
        this.fpsTimer = 0;
        this.fpsFrames = 0;
        this.maxDeltaTime = options.maxDeltaTime !== undefined ? Number(options.maxDeltaTime) : 0.1;
        this.fpsUpdateInterval = options.fpsUpdateInterval !== undefined ? Number(options.fpsUpdateInterval) : 0.5;
    }

    update(currentTimeMs) {
        if (this.lastTime === 0) {
            this.lastTime = currentTimeMs;
            return;
        }

        const rawDelta = (currentTimeMs - this.lastTime) / 1000;
        this.lastTime = currentTimeMs;

        // Limitar delta time para estabilidad numérica según configuración
        this.unscaledDeltaTime = Math.min(rawDelta, this.maxDeltaTime);
        this.deltaTime = this.unscaledDeltaTime * this.timeScale;

        this.unscaledTotalTime += this.unscaledDeltaTime;
        this.fpsFrames++;
        this.fpsTimer += this.unscaledDeltaTime;

        if (this.fpsTimer >= this.fpsUpdateInterval) {
            this.fps = Math.round((this.fpsFrames / this.fpsTimer));
            this.fpsFrames = 0;
            this.fpsTimer = 0;
        }
    }

    tickSimulation(dt) {
        this.totalTime += dt;
        this.frameCount++;
    }

    setTimeScale(scale) {
        this.timeScale = Math.max(0, Number(scale));
    }

    reset() {
        this.deltaTime = 0;
        this.unscaledDeltaTime = 0;
        this.totalTime = 0;
        this.unscaledTotalTime = 0;
        this.frameCount = 0;
        this.lastTime = 0;
        this.fpsTimer = 0;
        this.fpsFrames = 0;
        this.fps = 0;
    }
}
