/**
 * WHDK - TransformComponent.js
 * Componente espacial que define posición, rotación y escala de una entidad.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Component } from "../ecs/Component.js";
import { Vector2 } from "../math/Vector2.js";

export class TransformComponent extends Component {
    constructor(x = 0, y = 0, rotation = 0, scaleX = 1, scaleY = 1) {
        super("Transform");
        this.position = new Vector2(x, y);
        this.rotation = Number(rotation);
        this.scale = new Vector2(scaleX, scaleY);
    }

    getProperties() {
        return [
            { key: "posX", label: "Posición X", type: "number", value: this.position.x, step: 1 },
            { key: "posY", label: "Posición Y", type: "number", value: this.position.y, step: 1 },
            { key: "rotation", label: "Rotación (°)", type: "number", value: this.rotation, step: 1 },
            { key: "scaleX", label: "Escala X", type: "number", value: this.scale.x, step: 0.1 },
            { key: "scaleY", label: "Escala Y", type: "number", value: this.scale.y, step: 0.1 }
        ];
    }

    setProperty(key, value) {
        const num = Number(value);
        if (isNaN(num)) return;

        if (key === "posX") this.position.x = num;
        else if (key === "posY") this.position.y = num;
        else if (key === "rotation") this.rotation = num;
        else if (key === "scaleX") this.scale.x = num;
        else if (key === "scaleY") this.scale.y = num;
    }
}
