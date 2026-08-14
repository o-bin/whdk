/**
 * WHDK - EventBindingComponent.js
 * Submódulo receptor neutral para vincular objetos de control al movimiento de la entidad.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";
import { EventBus } from "../core/EventBus.js";

export class EventBindingComponent extends Component {
    constructor(options = {}) {
        super("EventBinding");
        this.targets = Array.isArray(options.targets) ? [...options.targets] : [];
        this.events = options.events || EventBus.getInstance();
        this.activeInputs = new Map();
        this.lastMode = "directo";
        this.unsubscribers = [];
    }

    onAttach(entity) {
        super.onAttach(entity);
        this.setupListeners();
    }

    setupListeners() {
        this.clearListeners();
        if (!this.events) return;
        const unsubInput = this.events.on("control:input", (data) => {
            const { entityName, dirX, dirY, speed = 200, mode = "directo", active } = data;
            if (!entityName) return;
            const eName = entityName.toLowerCase();
            const isMatch = this.targets.some(t => t && t.trim().toLowerCase() === eName);
            if (!isMatch) return;

            if (active) this.activeInputs.set(eName, { dirX, dirY, speed, mode });
            else this.activeInputs.delete(eName);
        });

        const unsubReset = this.events.on("engine:reset", () => this.activeInputs.clear());
        const unsubPause = this.events.on("engine:pause", () => this.activeInputs.clear());
        this.unsubscribers.push(unsubInput, unsubReset, unsubPause);
    }

    clearListeners() {
        for (const unsub of this.unsubscribers) if (typeof unsub === "function") unsub();
        this.unsubscribers = [];
    }

    onDetach() {
        this.clearListeners();
        this.activeInputs.clear();
        super.onDetach();
    }

    addTarget(targetName = "") {
        this.targets.push(targetName);
    }

    removeTarget(index) {
        if (index >= 0 && index < this.targets.length) {
            this.targets.splice(index, 1);
        }
    }

    setTargetAt(index, name) {
        if (index >= 0 && index < this.targets.length) {
            this.targets[index] = String(name);
        }
    }

    update(dt) {
        if (!this.entity) return;

        let totalX = 0, totalY = 0, currentSpeed = 200, currentMode = this.lastMode;

        if (this.activeInputs.size > 0) {
            for (const input of this.activeInputs.values()) {
                totalX += input.dirX;
                totalY += input.dirY;
                currentSpeed = input.speed;
                currentMode = input.mode;
            }

            this.lastMode = currentMode;

            if (totalX !== 0 && totalY !== 0) {
                const invLen = 1 / Math.SQRT2;
                totalX *= invLen;
                totalY *= invLen;
            }
        }

        const motion = this.entity.getComponent("Motion");
        const transform = this.entity.getComponent("Transform");

        if (currentMode === "directo") {
            if (motion) {
                motion.velocity.x = totalX * currentSpeed;
                motion.velocity.y = totalY * currentSpeed;
            } else if (transform) {
                transform.position.x += totalX * currentSpeed * dt;
                transform.position.y += totalY * currentSpeed * dt;
            }
        } else if (currentMode === "fuerza") {
            if (motion) {
                motion.acceleration.x = totalX * currentSpeed;
                motion.acceleration.y = totalY * currentSpeed;
            } else if (transform) {
                transform.position.x += totalX * currentSpeed * dt;
                transform.position.y += totalY * currentSpeed * dt;
            }
        }
    }

    getProperties() {
        return [
            { key: "targets", label: "Vincular con", type: "target-list", value: [...this.targets] }
        ];
    }

    setProperty(key, value) {
        if (key === "targets" && Array.isArray(value)) {
            this.targets = [...value];
        } else if (key in this) {
            this[key] = String(value);
        }
    }
}
