/**
 * WHDK - SceneSerializer.js
 * Serializador y deserializador de escenas ECS a formato JSON.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Scene } from "../ecs/Scene.js";
import { Entity } from "../ecs/Entity.js";
import { TransformComponent } from "../components/TransformComponent.js";
import { ShapeComponent } from "../components/ShapeComponent.js";
import { MotionComponent } from "../components/MotionComponent.js";
import { ColliderComponent } from "../components/ColliderComponent.js";
import { KeyboardControllerComponent } from "../components/KeyboardControllerComponent.js";
import { EventBindingComponent } from "../components/EventBindingComponent.js";

const DEFAULT_REGISTRY = {
    Transform: () => new TransformComponent(),
    Shape: () => new ShapeComponent(),
    Motion: () => new MotionComponent(),
    Collider: () => new ColliderComponent(),
    KeyboardController: () => new KeyboardControllerComponent(),
    EventBinding: () => new EventBindingComponent()
};

export class SceneSerializer {
    static registry = { ...DEFAULT_REGISTRY };

    static registerComponent(name, factoryFn) {
        this.registry[name] = factoryFn;
    }

    static serialize(scene) {
        const entitiesData = scene.getAllEntities().map(entity => {
            const comps = entity.getComponentsList().map(comp => {
                const props = {};
                for (const p of comp.getProperties()) {
                    props[p.key] = p.value;
                }
                return {
                    type: comp.name,
                    enabled: comp.enabled !== undefined ? comp.enabled : true,
                    properties: props
                };
            });

            return {
                id: entity.id,
                name: entity.name,
                active: entity.active,
                tag: entity.tag,
                components: comps
            };
        });

        return {
            format: "whdk",
            version: "1.0.0",
            timestamp: new Date().toISOString(),
            name: scene.name || "",
            entities: entitiesData
        };
    }

    static toJSON(scene, indent = 2) {
        return JSON.stringify(this.serialize(scene), null, indent);
    }

    static deserialize(data, targetScene = null) {
        const parsed = typeof data === "string" ? JSON.parse(data) : data;
        const scene = targetScene || new Scene(parsed.name || "");

        if (targetScene) {
            scene.clear();
            scene.name = parsed.name || "";
        }

        let maxId = 0;
        const entitiesData = Array.isArray(parsed.entities) ? parsed.entities : [];

        for (const eData of entitiesData) {
            const entity = new Entity(eData.name || "Entidad");
            if (eData.id !== undefined) {
                entity.id = Number(eData.id);
                if (entity.id > maxId) maxId = entity.id;
            }
            entity.active = eData.active !== undefined ? Boolean(eData.active) : true;
            entity.tag = eData.tag || "Default";

            if (Array.isArray(eData.components)) {
                for (const cData of eData.components) {
                    const factory = this.registry[cData.type];
                    if (factory) {
                        const comp = factory();
                        if (cData.enabled !== undefined) comp.enabled = Boolean(cData.enabled);
                        if (cData.properties && typeof cData.properties === "object") {
                            for (const [k, v] of Object.entries(cData.properties)) {
                                comp.setProperty(k, v);
                            }
                        }
                        entity.addComponent(comp);
                    }
                }
            }

            scene.addEntity(entity);
        }

        if (maxId > 0) {
            Entity.setNextId(maxId + 1);
        }

        return scene;
    }

    static fromJSON(jsonString, targetScene = null) {
        return this.deserialize(jsonString, targetScene);
    }
}
