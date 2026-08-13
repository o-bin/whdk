/**
 * WHDK - KeyboardControllerComponent.js
 * Componente interactivo para controlar entidades mediante teclado.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";
import { InputManager } from "../input/InputManager.js";

export class KeyboardControllerComponent extends Component {
    constructor(options = {}) {
        super("KeyboardController");
        this.upKey = options.upKey || "ArrowUp";
        this.downKey = options.downKey || "ArrowDown";
        this.leftKey = options.leftKey || "ArrowLeft";
        this.rightKey = options.rightKey || "ArrowRight";
        this.speed = options.speed !== undefined ? Number(options.speed) : 200;
        this.mode = options.mode || "directo";
        this.input = options.input || InputManager.getInstance();
    }

    update(dt) {
        if (!this.entity) return;
        const input = this.input;

        let dirX = 0;
        let dirY = 0;

        if (input.isKeyDown(this.upKey)) dirY -= 1;
        if (input.isKeyDown(this.downKey)) dirY += 1;
        if (input.isKeyDown(this.leftKey)) dirX -= 1;
        if (input.isKeyDown(this.rightKey)) dirX += 1;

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
            { key: "upKey", label: "Tecla Arriba", type: "text", value: this.upKey },
            { key: "downKey", label: "Tecla Abajo", type: "text", value: this.downKey },
            { key: "leftKey", label: "Tecla Izquierda", type: "text", value: this.leftKey },
            { key: "rightKey", label: "Tecla Derecha", type: "text", value: this.rightKey },
            { key: "speed", label: "Velocidad / Fuerza", type: "number", value: this.speed, step: 10 },
            { key: "mode", label: "Modo Control", type: "select", options: ["directo", "fuerza"], value: this.mode }
        ];
    }

    setProperty(key, value) {
        if (key === "speed") {
            const num = Number(value);
            if (!isNaN(num)) this.speed = num;
        } else if (key in this) {
            this[key] = String(value);
        }
    }
}
