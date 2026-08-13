/**
 * WHDK - MotionComponent.js
 * Componente de cinemática básica para dotar de velocidad y aceleración a una entidad.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";
import { Vector2 } from "../math/Vector2.js";

export class MotionComponent extends Component {
    constructor(vx = 0, vy = 0, ax = 0, ay = 0, friction = 0) {
        super("Motion");
        this.velocity = new Vector2(vx, vy);
        this.acceleration = new Vector2(ax, ay);
        this.friction = Number(friction);
    }

    update(dt) {
        const transform = this.entity ? this.entity.getComponent("Transform") : null;
        if (!transform) return;

        // =========================================================================
        // 🔒 CÓDIGO CRÍTICO VALIDADO - ENSAYO B (NO MODIFICAR / NO TOCAR)
        // Integración de aceleración, amortiguación por fricción y traslación
        // =========================================================================
        this.velocity.x += this.acceleration.x * dt;
        this.velocity.y += this.acceleration.y * dt;

        if (this.friction > 0) {
            const damping = Math.max(0, 1 - this.friction * dt);
            this.velocity.x *= damping;
            this.velocity.y *= damping;
        }

        transform.position.x += this.velocity.x * dt;
        transform.position.y += this.velocity.y * dt;
        // =========================================================================
    }

    getProperties() {
        return [
            { key: "velX", label: "Velocidad X", type: "number", value: this.velocity.x, step: 1 },
            { key: "velY", label: "Velocidad Y", type: "number", value: this.velocity.y, step: 1 },
            { key: "accX", label: "Aceleración X", type: "number", value: this.acceleration.x, step: 1 },
            { key: "accY", label: "Aceleración Y", type: "number", value: this.acceleration.y, step: 1 },
            { key: "friction", label: "Fricción", type: "number", value: this.friction, step: 0.05 }
        ];
    }

    setProperty(key, value) {
        const num = Number(value);
        if (isNaN(num)) return;

        if (key === "velX") this.velocity.x = num;
        else if (key === "velY") this.velocity.y = num;
        else if (key === "accX") this.acceleration.x = num;
        else if (key === "accY") this.acceleration.y = num;
        else if (key === "friction") this.friction = num;
    }
}
