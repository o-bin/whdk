/**
 * WHDK - Vector2.js
 * Estructura y operaciones matemáticas de vectores en dos dimensiones.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class Vector2 {
    constructor(x = 0, y = 0) {
        this.x = Number(x);
        this.y = Number(y);
    }

    set(x, y) {
        this.x = Number(x);
        this.y = Number(y);
        return this;
    }

    copy(v) {
        this.x = v.x;
        this.y = v.y;
        return this;
    }

    clone() {
        return new Vector2(this.x, this.y);
    }

    add(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }

    static add(a, b) {
        return new Vector2(a.x + b.x, a.y + b.y);
    }

    sub(v) {
        this.x -= v.x;
        this.y -= v.y;
        return this;
    }

    static sub(a, b) {
        return new Vector2(a.x - b.x, a.y - b.y);
    }

    scale(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }

    static scale(v, scalar) {
        return new Vector2(v.x * scalar, v.y * scalar);
    }

    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    cross(v) {
        return this.x * v.y - this.y * v.x;
    }

    lengthSq() {
        return this.x * this.x + this.y * this.y;
    }

    length() {
        return Math.sqrt(this.lengthSq());
    }

    normalize() {
        const len = this.length();
        if (len > 0) {
            this.x /= len;
            this.y /= len;
        }
        return this;
    }

    distanceTo(v) {
        return Math.hypot(this.x - v.x, this.y - v.y);
    }

    lerp(v, t) {
        this.x += (v.x - this.x) * t;
        this.y += (v.y - this.y) * t;
        return this;
    }

    rotate(angleRad) {
        const cos = Math.cos(angleRad);
        const sin = Math.sin(angleRad);
        const rx = this.x * cos - this.y * sin;
        const ry = this.x * sin + this.y * cos;
        this.x = rx;
        this.y = ry;
        return this;
    }

    equals(v, epsilon = 1e-6) {
        return Math.abs(this.x - v.x) <= epsilon && Math.abs(this.y - v.y) <= epsilon;
    }

    toString() {
        return `Vector2(${this.x.toFixed(2)}, ${this.y.toFixed(2)})`;
    }
}
