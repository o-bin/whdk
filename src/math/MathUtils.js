/**
 * WHDK - MathUtils.js
 * Funciones de cálculo y utilidades matemáticas para el motor.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class MathUtils {
    static clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    static lerp(a, b, t) {
        return a + (b - a) * MathUtils.clamp(t, 0, 1);
    }

    static degToRad(degrees) {
        return (degrees * Math.PI) / 180;
    }

    static radToDeg(radians) {
        return (radians * 180) / Math.PI;
    }

    static randomRange(min, max) {
        return min + Math.random() * (max - min);
    }

    static randomInt(min, max) {
        return Math.floor(MathUtils.randomRange(min, max + 1));
    }

    static approximately(a, b, epsilon = 1e-5) {
        return Math.abs(a - b) <= epsilon;
    }

    static mapRange(value, inMin, inMax, outMin, outMax) {
        return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
    }
}
