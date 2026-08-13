/**
 * WHDK - CollisionDetector.js
 * Algoritmos matemáticos de detección de intersecciones 2D (Círculo, AABB).
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Vector2 } from "../math/Vector2.js";
import { MathUtils } from "../math/MathUtils.js";

export class CollisionDetector {
    static circleVsCircle(posA, radiusA, posB, radiusB) {
        const diff = Vector2.sub(posB, posA);
        const distSq = diff.lengthSq();
        const radSum = radiusA + radiusB;

        if (distSq >= radSum * radSum) {
            return { collided: false, normal: new Vector2(), penetration: 0 };
        }

        const dist = Math.sqrt(distSq);
        if (dist === 0) {
            return { collided: true, normal: new Vector2(0, 1), penetration: radSum };
        }

        return {
            collided: true,
            normal: Vector2.scale(diff, 1 / dist),
            penetration: radSum - dist
        };
    }

    static aabbVsAabb(posA, halfA, posB, halfB) {
        const dx = posB.x - posA.x;
        const px = (halfA.x + halfB.x) - Math.abs(dx);
        if (px <= 0) return { collided: false, normal: new Vector2(), penetration: 0 };

        const dy = posB.y - posA.y;
        const py = (halfA.y + halfB.y) - Math.abs(dy);
        if (py <= 0) return { collided: false, normal: new Vector2(), penetration: 0 };

        if (px < py) {
            return {
                collided: true,
                normal: new Vector2(dx < 0 ? -1 : 1, 0),
                penetration: px
            };
        }
        return {
            collided: true,
            normal: new Vector2(0, dy < 0 ? -1 : 1),
            penetration: py
        };
    }

    static circleVsAabb(circlePos, radius, aabbPos, halfAabb) {
        const closestX = MathUtils.clamp(circlePos.x, aabbPos.x - halfAabb.x, aabbPos.x + halfAabb.x);
        const closestY = MathUtils.clamp(circlePos.y, aabbPos.y - halfAabb.y, aabbPos.y + halfAabb.y);

        if (closestX === circlePos.x && closestY === circlePos.y) {
            const dxLeft = circlePos.x - (aabbPos.x - halfAabb.x);
            const dxRight = (aabbPos.x + halfAabb.x) - circlePos.x;
            const dyTop = circlePos.y - (aabbPos.y - halfAabb.y);
            const dyBottom = (aabbPos.y + halfAabb.y) - circlePos.y;
            const minDist = Math.min(dxLeft, dxRight, dyTop, dyBottom);

            let normal = new Vector2(0, 1);
            if (minDist === dxLeft) normal = new Vector2(-1, 0);
            else if (minDist === dxRight) normal = new Vector2(1, 0);
            else if (minDist === dyTop) normal = new Vector2(0, -1);

            return { collided: true, normal, penetration: radius + minDist };
        }

        const diff = new Vector2(closestX - circlePos.x, closestY - circlePos.y);
        const distSq = diff.lengthSq();

        if (distSq >= radius * radius) {
            return { collided: false, normal: new Vector2(), penetration: 0 };
        }

        const dist = Math.sqrt(distSq);
        return {
            collided: true,
            normal: Vector2.scale(diff, 1 / dist),
            penetration: radius - dist
        };
    }

    static aabbVsCircle(aabbPos, halfAabb, circlePos, radius) {
        const result = CollisionDetector.circleVsAabb(circlePos, radius, aabbPos, halfAabb);
        if (result.collided) {
            result.normal.scale(-1);
        }
        return result;
    }
}
