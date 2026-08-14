/**
 * WHDK - KeyboardControllerComponent.js
 * Componente interactivo para controlar entidades mediante teclado.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";
import { InputManager } from "../input/InputManager.js";
import { EventBus } from "../core/EventBus.js";

export class KeyboardControllerComponent extends Component {
    constructor(options = {}) {
        super("KeyboardController");
        this.upKey = options.upKey || "ArrowUp";
        this.upEnabled = options.upEnabled !== undefined ? Boolean(options.upEnabled) : true;
        this.downKey = options.downKey || "ArrowDown";
        this.downEnabled = options.downEnabled !== undefined ? Boolean(options.downEnabled) : true;
        this.leftKey = options.leftKey || "ArrowLeft";
        this.leftEnabled = options.leftEnabled !== undefined ? Boolean(options.leftEnabled) : true;
        this.rightKey = options.rightKey || "ArrowRight";
        this.rightEnabled = options.rightEnabled !== undefined ? Boolean(options.rightEnabled) : true;
        this.isTouchControl = options.isTouchControl !== undefined ? Boolean(options.isTouchControl) : false;
        this.speed = options.speed !== undefined ? Number(options.speed) : 200;
        this.mode = options.mode || "directo";
        this.input = options.input || InputManager.getInstance();
        this.events = options.events || EventBus.getInstance();
        this.lastActive = false;
    }

    update(dt) {
        if (!this.entity) return;
        if (this.isTouchControl) return;

        const input = this.input;
        let dirX = 0;
        let dirY = 0;

        if (this.upEnabled && input.isKeyDown(this.upKey)) dirY -= 1;
        if (this.downEnabled && input.isKeyDown(this.downKey)) dirY += 1;
        if (this.leftEnabled && input.isKeyDown(this.leftKey)) dirX -= 1;
        if (this.rightEnabled && input.isKeyDown(this.rightKey)) dirX += 1;

        const isActive = (dirX !== 0 || dirY !== 0);
        if (isActive || this.lastActive) {
            this.events.emit("control:input", {
                entityName: this.entity.name,
                dirX,
                dirY,
                speed: this.speed,
                mode: this.mode,
                active: isActive
            });
            this.lastActive = isActive;
        }

        if (dirX !== 0 && dirY !== 0) {
            const invLen = 1 / Math.SQRT2;
            dirX *= invLen;
            dirY *= invLen;
        }

        const motion = this.entity.getComponent("Motion");
        const transform = this.entity.getComponent("Transform");

        // =========================================================================
        // 🔒 CÓDIGO CRÍTICO VALIDADO - ENSAYO B (NO MODIFICAR / NO TOCAR)
        // Control de cinemática: Modo Directo (velocidad instantánea) vs Modo Fuerza (aceleración inercial)
        // =========================================================================
        if (this.mode === "directo") {
            if (motion) {
                motion.velocity.x = dirX * this.speed;
                motion.velocity.y = dirY * this.speed;
            } else if (transform) {
                transform.position.x += dirX * this.speed * dt;
                transform.position.y += dirY * this.speed * dt;
            }
        } else if (this.mode === "fuerza") {
            if (motion) {
                motion.acceleration.x = dirX * this.speed;
                motion.acceleration.y = dirY * this.speed;
            } else if (transform) {
                transform.position.x += dirX * this.speed * dt;
                transform.position.y += dirY * this.speed * dt;
            }
        }
        // =========================================================================
    }

    getProperties() {
        return [
            { key: "upEnabled", label: "Activar Arriba", type: "checkbox", value: this.upEnabled },
            { key: "upKey", label: "Tecla Arriba", type: "text", value: this.upKey },
            { key: "downEnabled", label: "Activar Abajo", type: "checkbox", value: this.downEnabled },
            { key: "downKey", label: "Tecla Abajo", type: "text", value: this.downKey },
            { key: "leftEnabled", label: "Activar Izquierda", type: "checkbox", value: this.leftEnabled },
            { key: "leftKey", label: "Tecla Izquierda", type: "text", value: this.leftKey },
            { key: "rightEnabled", label: "Activar Derecha", type: "checkbox", value: this.rightEnabled },
            { key: "rightKey", label: "Tecla Derecha", type: "text", value: this.rightKey },
            { key: "isTouchControl", label: "Vincular Control Táctil", type: "checkbox", value: this.isTouchControl },
            { key: "speed", label: "Velocidad / Fuerza", type: "number", value: this.speed, step: 10 },
            { key: "mode", label: "Modo Control", type: "select", options: ["directo", "fuerza"], value: this.mode }
        ];
    }

    setProperty(key, value) {
        if (key === "speed") {
            const num = Number(value);
            if (!isNaN(num)) this.speed = num;
        } else if (["upEnabled", "downEnabled", "leftEnabled", "rightEnabled", "isTouchControl"].includes(key)) {
            this[key] = Boolean(value === true || value === "true");
        } else if (key in this) {
            this[key] = String(value);
        }
    }
}
