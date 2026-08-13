/**
 * WHDK - Scene.js
 * Contenedor de entidades y orquestador del ciclo de vida de una escena.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Entity } from "./Entity.js";

export class Scene {
    constructor(name = "") {
        this.name = name;
        this.entities = [];
        this.selectedEntityId = null;
        this.snapshot = null;
    }

    createEntity(name = "") {
        const count = this.entities.length + 1;
        const entityName = name || `Entidad_${count}`;
        const entity = new Entity(entityName);
        this.entities.push(entity);
        return entity;
    }

    addEntity(entity) {
        if (entity && !this.entities.includes(entity)) {
            this.entities.push(entity);
        }
        return entity;
    }

    removeEntity(entityId) {
        const index = this.entities.findIndex(e => e.id === entityId);
        if (index !== -1) {
            const [removed] = this.entities.splice(index, 1);
            if (this.selectedEntityId === entityId) {
                this.selectedEntityId = null;
            }
            return removed;
        }
        return null;
    }

    getEntityById(entityId) {
        return this.entities.find(e => e.id === entityId) || null;
    }

    getAllEntities() {
        return [...this.entities];
    }

    clear() {
        this.entities = [];
        this.selectedEntityId = null;
        this.snapshot = null;
    }

    selectEntity(entityId) {
        this.selectedEntityId = entityId;
        return this.getEntityById(entityId);
    }

    getSelectedEntity() {
        return this.getEntityById(this.selectedEntityId);
    }

    createSnapshot() {
        this.snapshot = this.entities.map(e => {
            const comps = {};
            for (const [name, comp] of e.components.entries()) {
                comps[name] = comp.getProperties().map(p => ({ key: p.key, value: p.value }));
            }
            return { id: e.id, comps };
        });
    }

    restoreSnapshot() {
        if (!this.snapshot) return;
        for (const snap of this.snapshot) {
            const entity = this.getEntityById(snap.id);
            if (!entity) continue;
            for (const [name, props] of Object.entries(snap.comps)) {
                const comp = entity.getComponent(name);
                if (comp) {
                    for (const p of props) {
                        comp.setProperty(p.key, p.value);
                    }
                }
            }
        }
    }

    update(dt) {
        for (let i = 0; i < this.entities.length; i++) {
            this.entities[i].update(dt);
        }
    }

    render(ctx) {
        for (let i = 0; i < this.entities.length; i++) {
            this.entities[i].render(ctx);
        }
    }
}
