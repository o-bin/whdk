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
import { EventBindingComponent } from "../components/EventBindingComponent.js";

const COMPONENT_FACTORIES = {
    Transform: () => new TransformComponent(400, 300),
    Shape: () => new ShapeComponent(),
    Motion: () => new MotionComponent(),
    Collider: () => new ColliderComponent(),
    KeyboardController: () => new KeyboardControllerComponent(),
    EventBinding: () => new EventBindingComponent()
};

export class InspectorPanel {
    constructor(containerElement, engine, sceneManager = null) {
        this.container = containerElement;
        this.engine = engine;
        this.sceneManager = sceneManager;
        this.currentEntity = null;
        this.renderEmpty();
        this.listen();
    }

    listen() {
        this.engine.events.on("entity:selected", (e) => { this.currentEntity = e; this.render(); });
        this.engine.events.on("scene:changed", () => { this.currentEntity = null; this.renderEmpty(); });
    }

    renderEmpty() {
        this.container.innerHTML = `<div class="panel-header">Inspector</div><div class="panel-body" style="color:#808080;font-size:11px;">Seleccione una entidad para inspeccionar sus componentes.</div>`;
    }

    render() {
        if (!this.currentEntity) return this.renderEmpty();
        const e = this.currentEntity, comps = e.getComponentsList();
        this.container.innerHTML = `
            <div class="panel-header">Inspector: ${e.name}</div>
            <div class="panel-body">
                <div class="inspector-field-row" style="margin-bottom:8px;"><label>Nombre:</label><input id="insp-entity-name" class="inspector-input" type="text" value="${e.name}" style="width:120px;"></div>
                <div id="inspector-components-list">${comps.map(c => this.renderComponentCard(c)).join("")}</div>
                <div class="component-adder">
                    <select id="insp-select-comp" class="inspector-select">
                        <option value="Transform">Transform</option><option value="Shape">Shape (Forma)</option><option value="Motion">Motion (Movimiento)</option>
                        <option value="Collider">Collider (Colisión)</option><option value="KeyboardController">KeyboardController</option><option value="EventBinding">EventBinding</option>
                    </select>
                    <button id="insp-btn-add-comp" class="wb-btn">+ Añadir</button>
                </div>
            </div>`;
        this.attachCardEvents();
    }

    renderComponentCard(c) {
        return `<div class="inspector-card" data-comp="${c.name}"><div class="inspector-card-header"><span>${c.name}</span></div><div style="padding:6px;">${c.getProperties().map(p => this.renderPropertyField(c.name, p)).join("")}</div></div>`;
    }

    renderPropertyField(compName, prop) {
        if (prop.type === "target-list") {
            const scene = this.sceneManager ? this.sceneManager.getActiveScene() : null;
            const entities = scene ? scene.getAllEntities().filter(e => e !== this.currentEntity).map(e => e.name) : [];
            const list = prop.value || [];
            return `<div style="margin-bottom:6px;"><div style="font-size:11px;font-weight:bold;margin-bottom:3px;">${prop.label}:</div>
                <div style="display:flex;flex-direction:column;gap:3px;">${list.map((item, idx) => {
                    const opts = entities.length > 0 ? [...new Set([...entities, item])].filter(Boolean).map(o => `<option value="${o}" ${o === item ? 'selected' : ''}>${o}</option>`).join("") : `<option value="">(sin otras entidades creadas)</option>`;
                    return `<div style="display:flex;gap:3px;align-items:center;"><select class="inspector-select prop-target-item" data-comp="${compName}" data-index="${idx}" style="flex:1;">${opts}</select><button class="wb-btn btn-del-target" data-comp="${compName}" data-index="${idx}" style="padding:0 5px;">-</button></div>`;
                }).join("")}</div>
                <button class="wb-btn btn-add-target" data-comp="${compName}" style="margin-top:3px;width:100%;">+ Añadir</button></div>`;
        }
        if (prop.type === "select") {
            const opts = prop.options.map(o => `<option value="${o}" ${String(o) === String(prop.value) ? 'selected' : ''}>${o}</option>`).join("");
            return `<div class="inspector-field-row"><label>${prop.label}</label><select class="inspector-select prop-input" data-comp="${compName}" data-key="${prop.key}">${opts}</select></div>`;
        }
        if (prop.type === "checkbox") {
            return `<div class="inspector-field-row"><label>${prop.label}</label><input class="inspector-input prop-input" type="checkbox" ${prop.value ? 'checked' : ''} data-comp="${compName}" data-key="${prop.key}"></div>`;
        }
        if (prop.type === "number") {
            return `<div class="inspector-field-row"><label>${prop.label}</label><div style="display:flex;gap:3px;align-items:center;"><button type="button" class="wb-btn btn-toggle-sign" data-comp="${compName}" data-key="${prop.key}" title="Alternar signo (±)" style="padding:1px 5px;font-size:11px;line-height:1.2;">±</button><input class="inspector-input prop-input" type="text" value="${prop.value}" data-comp="${compName}" data-key="${prop.key}" style="width:60px;"></div></div>`;
        }
        return `<div class="inspector-field-row"><label>${prop.label}</label><input class="inspector-input prop-input" type="${prop.type}" value="${prop.value}" step="${prop.step || 'any'}" data-comp="${compName}" data-key="${prop.key}"></div>`;
    }

    attachCardEvents() {
        const nameInput = this.container.querySelector("#insp-entity-name");
        if (nameInput) nameInput.addEventListener("input", (e) => { if (this.currentEntity) this.currentEntity.name = e.target.value; });

        this.container.querySelectorAll(".prop-input").forEach(inp => {
            const h = (e) => {
                const comp = this.currentEntity.getComponent(e.target.dataset.comp);
                if (comp) comp.setProperty(e.target.dataset.key, e.target.type === "checkbox" ? e.target.checked : e.target.value);
            };
            inp.addEventListener("input", h); inp.addEventListener("change", h);
        });

        this.container.querySelectorAll(".btn-toggle-sign").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const comp = this.currentEntity.getComponent(e.currentTarget.dataset.comp), key = e.currentTarget.dataset.key;
                const inp = this.container.querySelector(`.prop-input[data-comp="${e.currentTarget.dataset.comp}"][data-key="${key}"]`);
                if (comp && inp) {
                    const val = Number(inp.value) || 0;
                    inp.value = String(-val);
                    comp.setProperty(key, inp.value);
                }
            });
        });

        this.container.querySelectorAll(".prop-target-item").forEach(sel => {
            sel.addEventListener("change", (e) => {
                const comp = this.currentEntity.getComponent(e.target.dataset.comp);
                if (comp) comp.setTargetAt(Number(e.target.dataset.index), e.target.value);
            });
        });

        this.container.querySelectorAll(".btn-del-target").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const comp = this.currentEntity.getComponent(e.target.dataset.comp);
                if (comp) { comp.removeTarget(Number(e.target.dataset.index)); this.render(); }
            });
        });

        this.container.querySelectorAll(".btn-add-target").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const comp = this.currentEntity.getComponent(e.target.dataset.comp);
                const scene = this.sceneManager ? this.sceneManager.getActiveScene() : null;
                const entities = scene ? scene.getAllEntities().filter(ent => ent !== this.currentEntity).map(ent => ent.name) : [];
                if (comp) { comp.addTarget(entities[0] || ""); this.render(); }
            });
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
