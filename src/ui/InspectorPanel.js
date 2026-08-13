/**
 * WHDK - InspectorPanel.js
 * Panel interactivo para editar componentes y propiedades en tiempo real.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { TransformComponent } from "../components/TransformComponent.js";
import { ShapeComponent } from "../components/ShapeComponent.js";
import { MotionComponent } from "../components/MotionComponent.js";
import { ColliderComponent } from "../components/ColliderComponent.js";
import { KeyboardControllerComponent } from "../components/KeyboardControllerComponent.js";

const COMPONENT_FACTORIES = {
    Transform: () => new TransformComponent(400, 300),
    Shape: () => new ShapeComponent(),
    Motion: () => new MotionComponent(),
    Collider: () => new ColliderComponent(),
    KeyboardController: () => new KeyboardControllerComponent()
};

export class InspectorPanel {
    constructor(containerElement, engine) {
        this.container = containerElement;
        this.engine = engine;
        this.currentEntity = null;
        this.renderEmpty();
        this.listen();
    }

    listen() {
        this.engine.events.on("entity:selected", (entity) => {
            this.currentEntity = entity;
            this.render();
        });
        this.engine.events.on("scene:changed", () => {
            this.currentEntity = null;
            this.renderEmpty();
        });
    }

    renderEmpty() {
        this.container.innerHTML = `
            <div class="panel-header">Inspector</div>
            <div class="panel-body" style="color: #808080; font-size: 11px;">
                Seleccione una entidad para inspeccionar sus componentes.
            </div>
        `;
    }

    render() {
        if (!this.currentEntity) return this.renderEmpty();

        const e = this.currentEntity;
        const comps = e.getComponentsList();

        this.container.innerHTML = `
            <div class="panel-header">Inspector: ${e.name}</div>
            <div class="panel-body">
                <div class="inspector-field-row" style="margin-bottom: 8px;">
                    <label>Nombre:</label>
                    <input id="insp-entity-name" class="inspector-input" type="text" value="${e.name}" style="width: 120px;">
                </div>
                <div id="inspector-components-list">
                    ${comps.map(c => this.renderComponentCard(c)).join("")}
                </div>
                <div class="component-adder">
                    <select id="insp-select-comp" class="inspector-select">
                        <option value="Transform">Transform</option>
                        <option value="Shape">Shape (Forma)</option>
                        <option value="Motion">Motion (Movimiento)</option>
                        <option value="Collider">Collider (Colisión)</option>
                        <option value="KeyboardController">KeyboardController (Control Teclado)</option>
                    </select>
                    <button id="insp-btn-add-comp" class="wb-btn">+ Añadir</button>
                </div>
            </div>
        `;
        this.attachCardEvents();
    }

    renderComponentCard(component) {
        const props = component.getProperties();
        return `
            <div class="inspector-card" data-comp="${component.name}">
                <div class="inspector-card-header">
                    <span>${component.name}</span>
                </div>
                <div style="padding: 6px;">
                    ${props.map(p => this.renderPropertyField(component.name, p)).join("")}
                </div>
            </div>
        `;
    }

    renderPropertyField(compName, prop) {
        if (prop.type === "select") {
            const opts = prop.options.map(o => `<option value="${o}" ${String(o) === String(prop.value) ? 'selected' : ''}>${o}</option>`).join("");
            return `
                <div class="inspector-field-row">
                    <label>${prop.label}</label>
                    <select class="inspector-select prop-input" data-comp="${compName}" data-key="${prop.key}">${opts}</select>
                </div>
            `;
        }
        return `
            <div class="inspector-field-row">
                <label>${prop.label}</label>
                <input class="inspector-input prop-input" type="${prop.type}" value="${prop.value}" step="${prop.step || 'any'}" data-comp="${compName}" data-key="${prop.key}">
            </div>
        `;
    }

    attachCardEvents() {
        const nameInput = this.container.querySelector("#insp-entity-name");
        if (nameInput) {
            nameInput.addEventListener("input", (e) => {
                if (this.currentEntity) this.currentEntity.name = e.target.value;
            });
        }

        this.container.querySelectorAll(".prop-input").forEach(input => {
            const handler = (e) => {
                const comp = this.currentEntity.getComponent(e.target.dataset.comp);
                if (comp) comp.setProperty(e.target.dataset.key, e.target.value);
            };
            input.addEventListener("input", handler);
            input.addEventListener("change", handler);
        });

        const btnAdd = this.container.querySelector("#insp-btn-add-comp");
        if (btnAdd) {
            btnAdd.addEventListener("click", () => {
                const type = this.container.querySelector("#insp-select-comp").value;
                if (!this.currentEntity.hasComponent(type) && COMPONENT_FACTORIES[type]) {
                    this.currentEntity.addComponent(COMPONENT_FACTORIES[type]());
                    this.render();
                }
            });
        }
    }
}
