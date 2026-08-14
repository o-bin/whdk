/**
 * WHDK - TouchController.js
 * Subsistema modular para control táctil de entidades en pantallas móviles.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { InputManager } from "./InputManager.js";
import { EventBus } from "../core/EventBus.js";

export class TouchController {
    constructor(canvas, engine, sceneManager, inputManager = InputManager.getInstance()) {
        this.canvas = canvas;
        this.engine = engine;
        this.sceneManager = sceneManager;
        this.inputManager = inputManager;
        this.events = engine ? engine.events : EventBus.getInstance();
        this.pointerKeys = new Map();
        this.pointerActions = new Map();

        this.onPointerDown = (e) => {
            if (!this.engine || !this.engine.isPlaying || this.engine.isPaused) return;
            this.processPointer(e.pointerId, e.clientX, e.clientY);
        };
        this.onPointerMove = (e) => {
            if (!this.pointerKeys.has(e.pointerId) && !this.pointerActions.has(e.pointerId)) return;
            if (!this.engine || !this.engine.isPlaying || this.engine.isPaused) return this.clearPointer(e.pointerId);
            this.processPointer(e.pointerId, e.clientX, e.clientY);
        };
        this.onPointerUp = (e) => this.clearPointer(e.pointerId);
        this.onReset = () => this.clearAll();

        this.attach();
    }

    attach() {
        if (!this.canvas) return;
        this.canvas.addEventListener("pointerdown", this.onPointerDown);
        window.addEventListener("pointermove", this.onPointerMove);
        window.addEventListener("pointerup", this.onPointerUp);
        window.addEventListener("pointercancel", this.onPointerUp);
        if (this.engine) {
            this.engine.events.on("engine:reset", this.onReset);
            this.engine.events.on("engine:pause", this.onReset);
        }
    }

    processPointer(pointerId, clientX, clientY) {
        const rect = this.canvas.getBoundingClientRect();
        const canvasX = (clientX - rect.left) * (this.canvas.width / rect.width);
        const canvasY = (clientY - rect.top) * (this.canvas.height / rect.height);
        const currentKeys = new Set(), currentActions = new Set();
        const scene = this.sceneManager ? this.sceneManager.getActiveScene() : null;

        if (scene) {
            for (const entity of scene.getAllEntities()) {
                if (!entity.active) continue;
                const kb = entity.getComponent("KeyboardController");
                const tr = entity.getComponent("Transform"), shape = entity.getComponent("Shape");
                if (!kb || !kb.isTouchControl || !tr || !shape) continue;

                if (this.hitTest(canvasX, canvasY, tr, shape)) {
                    let dirX = 0, dirY = 0;
                    if (kb.upEnabled) { dirY -= 1; if (kb.upKey) currentKeys.add(kb.upKey); }
                    if (kb.downEnabled) { dirY += 1; if (kb.downKey) currentKeys.add(kb.downKey); }
                    if (kb.leftEnabled) { dirX -= 1; if (kb.leftKey) currentKeys.add(kb.leftKey); }
                    if (kb.rightEnabled) { dirX += 1; if (kb.rightKey) currentKeys.add(kb.rightKey); }
                    const eName = entity.name.toLowerCase();
                    currentActions.add(eName);
                    this.events.emit("control:input", {
                        entityName: entity.name,
                        dirX,
                        dirY,
                        speed: kb.speed,
                        mode: kb.mode,
                        active: true
                    });
                }
            }
        }

        const prevKeys = this.pointerKeys.get(pointerId) || new Set();
        for (const k of prevKeys) if (!currentKeys.has(k)) this.inputManager.setVirtualKey(k, false);
        for (const k of currentKeys) if (!prevKeys.has(k)) this.inputManager.setVirtualKey(k, true);
        this.pointerKeys.set(pointerId, currentKeys);

        const prevActions = this.pointerActions.get(pointerId) || new Set();
        for (const a of prevActions) {
            if (!currentActions.has(a)) {
                this.events.emit("action:state", { action: a, active: false });
                this.events.emit("control:input", { entityName: a, dirX: 0, dirY: 0, active: false });
            }
        }
        for (const a of currentActions) if (!prevActions.has(a)) this.events.emit("action:state", { action: a, active: true });
        this.pointerActions.set(pointerId, currentActions);
    }

    hitTest(px, py, transform, shape) {
        const tx = transform.position.x, ty = transform.position.y;
        const sx = Math.abs(transform.scale.x), sy = Math.abs(transform.scale.y);
        if (shape.shapeType === "rectangle") {
            const hw = (shape.width * sx) / 2, hh = (shape.height * sy) / 2;
            return px >= tx - hw && px <= tx + hw && py >= ty - hh && py <= ty + hh;
        }
        if (shape.shapeType === "circle") {
            const r = shape.radius * sx, dx = px - tx, dy = py - ty;
            return dx * dx + dy * dy <= r * r;
        }
        return false;
    }

    clearPointer(pointerId) {
        const keys = this.pointerKeys.get(pointerId);
        if (keys) { for (const k of keys) this.inputManager.setVirtualKey(k, false); this.pointerKeys.delete(pointerId); }
        const actions = this.pointerActions.get(pointerId);
        if (actions) {
            for (const a of actions) {
                this.events.emit("action:state", { action: a, active: false });
                this.events.emit("control:input", { entityName: a, dirX: 0, dirY: 0, active: false });
            }
            this.pointerActions.delete(pointerId);
        }
    }

    clearAll() {
        for (const keys of this.pointerKeys.values()) for (const k of keys) this.inputManager.setVirtualKey(k, false);
        for (const actions of this.pointerActions.values()) {
            for (const a of actions) {
                this.events.emit("action:state", { action: a, active: false });
                this.events.emit("control:input", { entityName: a, dirX: 0, dirY: 0, active: false });
            }
        }
        this.pointerKeys.clear();
        this.pointerActions.clear();
    }
}
