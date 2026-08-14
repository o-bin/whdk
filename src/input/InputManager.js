/**
 * WHDK - InputManager.js
 * Gestor global y desacoplado de eventos de teclado y estados de entrada.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

let defaultInstance = null;

export class InputManager {
    constructor(target = (typeof window !== "undefined" ? window : null)) {
        this.target = target;
        this.keysDown = new Set();
        this.keysPressed = new Set();
        this.keysReleased = new Set();
        this.boundKeyDown = this.onKeyDown.bind(this);
        this.boundKeyUp = this.onKeyUp.bind(this);
        this.boundBlur = this.reset.bind(this);

        this.attach();
    }

    static getInstance() {
        if (!defaultInstance) {
            defaultInstance = new InputManager();
        }
        return defaultInstance;
    }

    attach() {
        if (!this.target || typeof this.target.addEventListener !== "function") return;
        this.target.addEventListener("keydown", this.boundKeyDown);
        this.target.addEventListener("keyup", this.boundKeyUp);
        this.target.addEventListener("blur", this.boundBlur);
    }

    destroy() {
        if (!this.target || typeof this.target.removeEventListener !== "function") return;
        this.target.removeEventListener("keydown", this.boundKeyDown);
        this.target.removeEventListener("keyup", this.boundKeyUp);
        this.target.removeEventListener("blur", this.boundBlur);
        this.reset();
    }

    onKeyDown(event) {
        if (this.isFormElement(event.target)) return;
        const key = this.normalize(event.key);
        const code = this.normalize(event.code);

        if (!this.keysDown.has(key) && !this.keysDown.has(code)) {
            this.keysPressed.add(key);
            this.keysPressed.add(code);
        }
        this.keysDown.add(key);
        this.keysDown.add(code);
    }

    onKeyUp(event) {
        if (this.isFormElement(event.target)) return;
        const key = this.normalize(event.key);
        const code = this.normalize(event.code);

        this.keysDown.delete(key);
        this.keysDown.delete(code);
        this.keysReleased.add(key);
        this.keysReleased.add(code);
    }

    isFormElement(element) {
        if (!element || !element.tagName) return false;
        const tag = element.tagName.toUpperCase();
        return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    }

    normalize(keyStr) {
        if (!keyStr) return "";
        return String(keyStr).trim().toLowerCase();
    }

    getKeyVariations(keyStr) {
        const norm = this.normalize(keyStr);
        const variations = [norm];
        const aliases = {
            "arriba": ["arrowup", "keyw", "w", "up"],
            "up": ["arrowup", "keyw", "w"],
            "abajo": ["arrowdown", "keys", "s", "down"],
            "down": ["arrowdown", "keys", "s"],
            "izquierda": ["arrowleft", "keya", "a", "left"],
            "left": ["arrowleft", "keya", "a"],
            "derecha": ["arrowright", "keyd", "d", "right"],
            "right": ["arrowright", "keyd", "d"],
            "espacio": [" ", "space", "spacebar"],
            "space": [" ", "space", "spacebar"]
        };

        if (aliases[norm]) {
            variations.push(...aliases[norm]);
        }
        return variations;
    }

    isKeyDown(keyStr) {
        const variations = this.getKeyVariations(keyStr);
        return variations.some(v => this.keysDown.has(v));
    }

    isKeyPressed(keyStr) {
        const variations = this.getKeyVariations(keyStr);
        return variations.some(v => this.keysPressed.has(v));
    }

    isKeyReleased(keyStr) {
        const variations = this.getKeyVariations(keyStr);
        return variations.some(v => this.keysReleased.has(v));
    }

    update() {
        this.keysPressed.clear();
        this.keysReleased.clear();
    }

    setVirtualKey(keyStr, isDown) {
        const norm = this.normalize(keyStr);
        if (!norm) return;
        if (isDown) {
            if (!this.keysDown.has(norm)) this.keysPressed.add(norm);
            this.keysDown.add(norm);
        } else {
            if (this.keysDown.has(norm)) this.keysReleased.add(norm);
            this.keysDown.delete(norm);
        }
    }

    reset() {
        this.keysDown.clear();
        this.keysPressed.clear();
        this.keysReleased.clear();
    }
}
