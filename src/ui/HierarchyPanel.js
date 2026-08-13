/**
 * WHDK - HierarchyPanel.js
 * Panel visual para explorar, crear, seleccionar y eliminar entidades de la escena.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class HierarchyPanel {
    constructor(containerElement, scene, engine) {
        this.container = containerElement;
        this.scene = scene;
        this.engine = engine;
        this.listEl = null;

        this.render();
        this.attachEvents();
    }

    render() {
        this.container.innerHTML = `
            <div class="panel-header">Jerarquía</div>
            <div class="panel-body">
                <button id="btn-add-entity" class="wb-btn" style="width: 100%; margin-bottom: 4px;">
                    + Nueva Entidad
                </button>
                <ul id="hierarchy-list" class="hierarchy-list"></ul>
            </div>
        `;
        this.listEl = this.container.querySelector("#hierarchy-list");
        this.refresh();
    }

    attachEvents() {
        const btnAdd = this.container.querySelector("#btn-add-entity");
        btnAdd.addEventListener("click", () => {
            const newEntity = this.scene.createEntity();
            this.scene.selectEntity(newEntity.id);
            this.refresh();
            this.engine.events.emit("entity:selected", newEntity);
        });

        this.listEl.addEventListener("click", (e) => {
            const deleteBtn = e.target.closest(".btn-delete");
            const item = e.target.closest(".hierarchy-item");

            if (deleteBtn) {
                const id = parseInt(deleteBtn.dataset.id, 10);
                this.scene.removeEntity(id);
                this.refresh();
                this.engine.events.emit("entity:selected", this.scene.getSelectedEntity());
                return;
            }

            if (item) {
                const id = parseInt(item.dataset.id, 10);
                const selected = this.scene.selectEntity(id);
                this.refresh();
                this.engine.events.emit("entity:selected", selected);
            }
        });

        if (this.engine) {
            this.engine.events.on("scene:changed", (newScene) => {
                this.scene = newScene;
                this.refresh();
            });
        }
    }

    refresh() {
        if (!this.listEl) return;
        const entities = this.scene.getAllEntities();
        const selectedId = this.scene.selectedEntityId;

        if (entities.length === 0) {
            this.listEl.innerHTML = `<li style="padding: 6px; color: #808080; font-size: 11px;">(Sin entidades)</li>`;
            return;
        }

        this.listEl.innerHTML = entities.map(e => `
            <li class="hierarchy-item ${e.id === selectedId ? 'selected' : ''}" data-id="${e.id}">
                <span>${e.name} <small>(#${e.id})</small></span>
                <button class="btn-delete" data-id="${e.id}" title="Eliminar">X</button>
            </li>
        `).join("");
    }
}
