/**
 * WHDK - ColliderComponent.js
 * Componente para definir áreas de colisión 2D (caja o círculo) y propiedades físicas.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";

export class ColliderComponent extends Component {
    constructor(options = {}) {
        super("Collider");
        this.colliderType = options.colliderType || "rectangle";
        this.width = options.width !== undefined ? Number(options.width) : 40;
        this.height = options.height !== undefined ? Number(options.height) : 40;
        this.radius = options.radius !== undefined ? Number(options.radius) : 20;
        this.isStatic = options.isStatic !== undefined ? Boolean(options.isStatic) : false;
        this.restitution = options.restitution !== undefined ? Number(options.restitution) : 1.0;
        this.mass = options.mass !== undefined ? Number(options.mass) : 1.0;
        this.isTrigger = options.isTrigger !== undefined ? Boolean(options.isTrigger) : false;
        this.layer = options.layer !== undefined ? Number(options.layer) : 1;
        this.mask = options.mask !== undefined ? Number(options.mask) : 1;
    }

    getProperties() {
        return [
            { key: "colliderType", label: "Tipo Colisionador", type: "select", options: ["rectangle", "circle"], value: this.colliderType },
            { key: "width", label: "Ancho", type: "number", value: this.width, step: 1 },
            { key: "height", label: "Alto", type: "number", value: this.height, step: 1 },
            { key: "radius", label: "Radio", type: "number", value: this.radius, step: 1 },
            { key: "isStatic", label: "Es Estático", type: "select", options: ["false", "true"], value: String(this.isStatic) },
            { key: "restitution", label: "Restitución (0-1)", type: "number", value: this.restitution, step: 0.05 },
            { key: "mass", label: "Masa", type: "number", value: this.mass, step: 0.1 },
            { key: "isTrigger", label: "Es Sensor (Trigger)", type: "select", options: ["false", "true"], value: String(this.isTrigger) },
            { key: "layer", label: "Capa (Layer)", type: "number", value: this.layer, step: 1 },
            { key: "mask", label: "Máscara (Mask)", type: "number", value: this.mask, step: 1 }
        ];
    }

    setProperty(key, value) {
        if (key === "isStatic" || key === "isTrigger") {
            this[key] = (value === "true" || value === true);
        } else if (key === "colliderType") {
            this[key] = String(value);
        } else if (key in this) {
            const num = Number(value);
            if (!isNaN(num)) this[key] = num;
        }
    }
}
