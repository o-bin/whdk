/**
 * WHDK - CollisionSolver.js
 * Resolución de impulsos elásticos/inelásticos y corrección posicional de penetración.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Vector2 } from "../math/Vector2.js";

export class CollisionSolver {
    static solve(entityA, entityB, colliderA, colliderB, manifold) {
        if (!manifold || !manifold.collided) return;
        if (colliderA.isTrigger || colliderB.isTrigger) return;

        const transformA = entityA.getComponent("Transform");
        const transformB = entityB.getComponent("Transform");
        if (!transformA || !transformB) return;

        const invMassA = colliderA.isStatic ? 0 : 1 / Math.max(0.0001, colliderA.mass || 1);
        const invMassB = colliderB.isStatic ? 0 : 1 / Math.max(0.0001, colliderB.mass || 1);
        const totalInvMass = invMassA + invMassB;

        if (totalInvMass === 0) return;

        // 1. Corrección posicional (evitar solapamiento y atravesamiento)
        const percent = 0.8;
        const slop = 0.01;
        const corrMag = (Math.max(manifold.penetration - slop, 0) / totalInvMass) * percent;
        const corrVec = Vector2.scale(manifold.normal, corrMag);

        if (invMassA > 0) {
            transformA.position.sub(Vector2.scale(corrVec, invMassA));
        }
        if (invMassB > 0) {
            transformB.position.add(Vector2.scale(corrVec, invMassB));
        }

        // 2. Resolución de velocidad e impulso
        const motionA = entityA.getComponent("Motion");
        const motionB = entityB.getComponent("Motion");

        const velA = motionA ? motionA.velocity : new Vector2(0, 0);
        const velB = motionB ? motionB.velocity : new Vector2(0, 0);

        const relVel = Vector2.sub(velB, velA);
        const velAlongNormal = relVel.dot(manifold.normal);

        // Si los objetos ya se están separando, no aplicar impulso
        if (velAlongNormal > 0) return;

        const restitution = Math.min(
            Math.max(0, colliderA.restitution !== undefined ? colliderA.restitution : 1),
            Math.max(0, colliderB.restitution !== undefined ? colliderB.restitution : 1)
        );

        const impulseMag = (-(1 + restitution) * velAlongNormal) / totalInvMass;
        const impulse = Vector2.scale(manifold.normal, impulseMag);

        if (motionA && invMassA > 0) {
            motionA.velocity.sub(Vector2.scale(impulse, invMassA));
        }
        if (motionB && invMassB > 0) {
            motionB.velocity.add(Vector2.scale(impulse, invMassB));
        }
    }
}
