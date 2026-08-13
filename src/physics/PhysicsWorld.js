/**
 * WHDK - PhysicsWorld.js
 * Coordinador del subsistema de física y detección en pares para la escena activa.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Vector2 } from "../math/Vector2.js";
import { CollisionDetector } from "./CollisionDetector.js";
import { CollisionSolver } from "./CollisionSolver.js";

export class PhysicsWorld {
    constructor(engine = null) {
        this.engine = engine;
    }

    step(scene, dt) {
        if (!scene) return;
        const allEntities = scene.getAllEntities().filter(e => e.active && e.hasComponent("Collider") && e.hasComponent("Transform"));

        for (let i = 0; i < allEntities.length; i++) {
            for (let j = i + 1; j < allEntities.length; j++) {
                this.testPair(allEntities[i], allEntities[j]);
            }
        }
    }

    testPair(entityA, entityB) {
        const colliderA = entityA.getComponent("Collider");
        const colliderB = entityB.getComponent("Collider");
        if (!colliderA.enabled || !colliderB.enabled) return;
        if (colliderA.isStatic && colliderB.isStatic) return;

        const canCollide = (colliderA.layer & colliderB.mask) !== 0 && (colliderB.layer & colliderA.mask) !== 0;
        if (!canCollide) return;

        const transformA = entityA.getComponent("Transform");
        const transformB = entityB.getComponent("Transform");
        if (!transformA || !transformB) return;

        const manifold = this.detectCollision(transformA, colliderA, transformB, colliderB);
        if (manifold && manifold.collided) {
            CollisionSolver.solve(entityA, entityB, colliderA, colliderB, manifold);
            if (this.engine && this.engine.events) {
                this.engine.events.emit("collision:detected", {
                    entityA,
                    entityB,
                    colliderA,
                    colliderB,
                    manifold
                });
            }
        }
    }

    detectCollision(tA, cA, tB, cB) {
        const typeA = cA.colliderType;
        const typeB = cB.colliderType;

        if (typeA === "circle" && typeB === "circle") {
            const rA = cA.radius * Math.abs(tA.scale.x);
            const rB = cB.radius * Math.abs(tB.scale.x);
            return CollisionDetector.circleVsCircle(tA.position, rA, tB.position, rB);
        }

        if (typeA === "rectangle" && typeB === "rectangle") {
            const halfA = new Vector2((cA.width * Math.abs(tA.scale.x)) / 2, (cA.height * Math.abs(tA.scale.y)) / 2);
            const halfB = new Vector2((cB.width * Math.abs(tB.scale.x)) / 2, (cB.height * Math.abs(tB.scale.y)) / 2);
            return CollisionDetector.aabbVsAabb(tA.position, halfA, tB.position, halfB);
        }

        if (typeA === "circle" && typeB === "rectangle") {
            const rA = cA.radius * Math.abs(tA.scale.x);
            const halfB = new Vector2((cB.width * Math.abs(tB.scale.x)) / 2, (cB.height * Math.abs(tB.scale.y)) / 2);
            return CollisionDetector.circleVsAabb(tA.position, rA, tB.position, halfB);
        }

        if (typeA === "rectangle" && typeB === "circle") {
            const halfA = new Vector2((cA.width * Math.abs(tA.scale.x)) / 2, (cA.height * Math.abs(tA.scale.y)) / 2);
            const rB = cB.radius * Math.abs(tB.scale.x);
            return CollisionDetector.aabbVsCircle(tA.position, halfA, tB.position, rB);
        }

        return null;
    }
}
