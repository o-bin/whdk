/**
 * WHDK - Renderer2D.js
 * Subsistema de renderizado 2D sobre Canvas con soporte de selección y colisionadores.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class Renderer2D {
    constructor(canvas, options = {}) {
        this.canvas = canvas;
        this.ctx = canvas ? canvas.getContext("2d") : null;
        this.clearColor = options.clearColor || "#252525";
        this.showSelectionGizmo = options.showSelectionGizmo !== undefined ? options.showSelectionGizmo : true;
        this.showColliderGizmos = options.showColliderGizmos !== undefined ? options.showColliderGizmos : true;
    }

    clear() {
        if (!this.ctx || !this.canvas) return;
        this.ctx.fillStyle = this.clearColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    renderScene(scene) {
        if (!this.ctx || !scene) return;

        this.clear();
        scene.render(this.ctx);

        if (this.showColliderGizmos) {
            this.drawColliderGizmos(scene);
        }

        if (this.showSelectionGizmo && scene.selectedEntityId) {
            this.drawSelectionHighlight(scene.getSelectedEntity());
        }
    }

    drawColliderGizmos(scene) {
        const entities = scene.getAllEntities();
        for (let i = 0; i < entities.length; i++) {
            const e = entities[i];
            if (!e.active) continue;
            const col = e.getComponent("Collider");
            const tr = e.getComponent("Transform");
            if (!col || !col.enabled || !tr) continue;

            this.ctx.save();
            this.ctx.strokeStyle = col.isTrigger ? "#ffaa00" : "#00ff66";
            this.ctx.lineWidth = 1;
            this.ctx.setLineDash([3, 3]);

            if (col.colliderType === "rectangle") {
                const w = col.width * Math.abs(tr.scale.x);
                const h = col.height * Math.abs(tr.scale.y);
                this.ctx.strokeRect(tr.position.x - w / 2, tr.position.y - h / 2, w, h);
            } else if (col.colliderType === "circle") {
                const r = col.radius * Math.abs(tr.scale.x);
                this.ctx.beginPath();
                this.ctx.arc(tr.position.x, tr.position.y, r, 0, Math.PI * 2);
                this.ctx.stroke();
            }
            this.ctx.restore();
        }
    }

    drawSelectionHighlight(entity) {
        if (!entity || !this.ctx) return;
        const transform = entity.getComponent("Transform");
        if (!transform) return;

        this.ctx.save();
        this.ctx.strokeStyle = "#ffff00";
        this.ctx.lineWidth = 1.5;
        this.ctx.setLineDash([4, 4]);

        const size = 30;
        this.ctx.strokeRect(
            transform.position.x - size / 2,
            transform.position.y - size / 2,
            size,
            size
        );
        this.ctx.restore();
    }
}
