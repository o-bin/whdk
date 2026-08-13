/**
 * WHDK - Config.js
 * Gestor de configuraciones y parámetros del motor sin valores fijos forzados.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class Config {
    constructor(initialOptions = {}) {
        this.options = new Map();
        this.merge(initialOptions);
    }

    set(key, value) {
        this.options.set(key, value);
        return this;
    }

    get(key, defaultValue = null) {
        if (this.options.has(key)) {
            return this.options.get(key);
        }
        return defaultValue;
    }

    has(key) {
        return this.options.has(key);
    }

    merge(optionsObject = {}) {
        for (const [key, value] of Object.entries(optionsObject)) {
            this.options.set(key, value);
        }
        return this;
    }

    delete(key) {
        return this.options.delete(key);
    }

    clear() {
        this.options.clear();
    }

    toObject() {
        return Object.fromEntries(this.options.entries());
    }
}
