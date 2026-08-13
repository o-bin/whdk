/**
 * WHDK - Entity.js
 * Estructura de entidad modular que contiene y gestiona componentes.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

let nextEntityId = 1;

export class Entity {
    static getNextId() {
        return nextEntityId;
    }

    static setNextId(id) {
        nextEntityId = Math.max(1, Math.floor(id));
    }

    constructor(name = "Entidad") {
        this.id = nextEntityId++;
        this.name = name;
        this.active = true;
        this.tag = "Default";
        this.components = new Map();
    }

    addComponent(component) {
        if (!component || !component.name) return this;
        this.components.set(component.name, component);
        component.onAttach(this);
        return this;
    }

    getComponent(componentName) {
        return this.components.get(componentName) || null;
    }

    hasComponent(componentName) {
        return this.components.has(componentName);
    }

    removeComponent(componentName) {
        const comp = this.components.get(componentName);
        if (comp) {
            comp.onDetach();
            this.components.delete(componentName);
        }
        return this;
    }

    getComponentsList() {
        return Array.from(this.components.values());
    }

    update(dt) {
        if (!this.active) return;
        for (const component of this.components.values()) {
            if (component.enabled) {
                component.update(dt);
            }
        }
    }

    render(ctx) {
        if (!this.active) return;
        for (const component of this.components.values()) {
            if (component.enabled) {
                component.render(ctx);
            }
        }
    }
}
