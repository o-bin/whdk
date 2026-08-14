/**
 * WHDK - EventBus.js
 * Bus de eventos desacoplado para comunicación entre subsistemas.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

let defaultInstance = null;

export class EventBus {
    constructor() {
        this.listeners = new Map();
        if (!defaultInstance) {
            defaultInstance = this;
        }
    }

    static getInstance() {
        if (!defaultInstance) {
            defaultInstance = new EventBus();
        }
        return defaultInstance;
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event).add(callback);
        return () => this.off(event, callback);
    }

    once(event, callback) {
        const wrapper = (data) => {
            this.off(event, wrapper);
            callback(data);
        };
        return this.on(event, wrapper);
    }

    off(event, callback) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).delete(callback);
            if (this.listeners.get(event).size === 0) {
                this.listeners.delete(event);
            }
        }
    }

    emit(event, data = null) {
        if (this.listeners.has(event)) {
            for (const callback of this.listeners.get(event)) {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`[EventBus] Error en evento "${event}":`, error);
                }
            }
        }
    }

    clear() {
        this.listeners.clear();
    }
}
