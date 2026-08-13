/**
 * WHDK - Component.js
 * Clase base abstracta para todos los componentes del sistema ECS.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class Component {
    constructor(name = "Component") {
        this.name = name;
        this.entity = null;
        this.enabled = true;
    }

    onAttach(entity) {
        this.entity = entity;
    }

    onDetach() {
        this.entity = null;
    }

    update(dt) {
        // Método opcional sobreescribible por componentes derivados
    }

    render(ctx) {
        // Método opcional sobreescribible por componentes visuales
    }

    getProperties() {
        // Devuelve metadatos para el inspector visual
        return [];
    }

    setProperty(key, value) {
        if (key in this) {
            this[key] = value;
        }
    }
}
