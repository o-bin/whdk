/**
 * WHDK - Engine.js
 * Núcleo del motor de videojuegos y orquestador del bucle principal.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Time } from "./Time.js";
import { EventBus } from "./EventBus.js";
import { Config } from "./Config.js";

export class Engine {
    constructor(userConfig = {}) {
        this.config = new Config(userConfig);
        this.time = new Time(this.config.get("timeOptions", {}));
        this.events = new EventBus();

        this.isPlaying = false;
        this.isPaused = false;
        this.stepRequested = false;
        this.animationFrameId = null;

        this.updateCallbacks = new Set();
        this.renderCallbacks = new Set();
        this.loop = this.loop.bind(this);
    }

    start() {
        if (this.animationFrameId === null) {
            this.time.reset();
            if (typeof requestAnimationFrame === "function") {
                this.animationFrameId = requestAnimationFrame(this.loop);
            }
        }
    }

    play() {
        if (!this.isPlaying) {
            this.isPlaying = true;
            this.isPaused = false;
            this.events.emit("engine:play");
        } else if (this.isPaused) {
            this.isPaused = false;
            this.events.emit("engine:resume");
        }
    }

    pause() {
        if (this.isPlaying && !this.isPaused) {
            this.isPaused = true;
            this.events.emit("engine:pause");
        }
    }

    step() {
        if (!this.isPlaying) {
            this.isPlaying = true;
            this.isPaused = true;
            this.events.emit("engine:play");
        }
        this.stepRequested = true;
    }

    reset() {
        this.isPlaying = false;
        this.isPaused = false;
        this.stepRequested = false;
        this.time.reset();
        this.events.emit("engine:reset");
    }

    onUpdate(callback) {
        this.updateCallbacks.add(callback);
        return () => this.updateCallbacks.delete(callback);
    }

    onRender(callback) {
        this.renderCallbacks.add(callback);
        return () => this.renderCallbacks.delete(callback);
    }

    loop(timestamp) {
        this.time.update(timestamp);

        const shouldSimulate = (this.isPlaying && !this.isPaused) || this.stepRequested;

        if (shouldSimulate) {
            const stepDelta = this.config.get("stepDelta", 1 / 60);
            const dt = this.stepRequested ? stepDelta * this.time.timeScale : this.time.deltaTime;
            this.time.tickSimulation(dt);
            for (const cb of this.updateCallbacks) {
                cb(dt);
            }
            this.events.emit("engine:update", dt);
            this.stepRequested = false;
        }

        for (const cb of this.renderCallbacks) {
            cb();
        }
        this.events.emit("engine:render");

        if (typeof requestAnimationFrame === "function") {
            this.animationFrameId = requestAnimationFrame(this.loop);
        }
    }
}
