/**
 * WHDK - ShapeComponent.js
 * Componente visual para renderizar geometrías 2D (rectángulos, círculos).
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";

export class ShapeComponent extends Component {
    constructor(options = {}) {
        super("Shape");
        this.shapeType = options.shapeType || "rectangle";
        this.width = options.width !== undefined ? Number(options.width) : 40;
        this.height = options.height !== undefined ? Number(options.height) : 40;
        this.radius = options.radius !== undefined ? Number(options.radius) : 20;
        this.fillColor = options.fillColor || "#ffffff";
        this.strokeColor = options.strokeColor || "#000000";
        this.lineWidth = options.lineWidth !== undefined ? Number(options.lineWidth) : 1;
    }

    render(ctx) {
        const transform = this.entity ? this.entity.getComponent("Transform") : null;
        const x = transform ? transform.position.x : 0;
        const y = transform ? transform.position.y : 0;
        const rot = transform ? (transform.rotation * Math.PI) / 180 : 0;
        const sx = transform ? transform.scale.x : 1;
        const sy = transform ? transform.scale.y : 1;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(sx, sy);

        ctx.fillStyle = this.fillColor;
        ctx.strokeStyle = this.strokeColor;
        ctx.lineWidth = this.lineWidth;

        if (this.shapeType === "rectangle") {
            ctx.beginPath();
            ctx.rect(-this.width / 2, -this.height / 2, this.width, this.height);
            ctx.fill();
            if (this.lineWidth > 0) ctx.stroke();
        } else if (this.shapeType === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
            ctx.fill();
            if (this.lineWidth > 0) ctx.stroke();
        }

        ctx.restore();
    }

    getProperties() {
        return [
            { key: "shapeType", label: "Tipo de Forma", type: "select", options: ["rectangle", "circle"], value: this.shapeType },
            { key: "width", label: "Ancho", type: "number", value: this.width, step: 1 },
            { key: "height", label: "Alto", type: "number", value: this.height, step: 1 },
            { key: "radius", label: "Radio", type: "number", value: this.radius, step: 1 },
            { key: "fillColor", label: "Color de Relleno", type: "color", value: this.fillColor },
            { key: "strokeColor", label: "Color de Borde", type: "color", value: this.strokeColor },
            { key: "lineWidth", label: "Grosor Borde", type: "number", value: this.lineWidth, step: 1 }
        ];
    }

    setProperty(key, value) {
        if (key === "shapeType" || key === "fillColor" || key === "strokeColor") {
            this[key] = String(value);
        } else if (key in this) {
            const num = Number(value);
            if (!isNaN(num)) this[key] = num;
        }
    }
}
