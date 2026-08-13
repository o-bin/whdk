/**
 * WHDK - SceneManager.js
 * Administrador de escenas activas y transiciones del motor.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Scene } from "./Scene.js";

export class SceneManager {
    constructor(engine) {
        this.engine = engine;
        this.activeScene = new Scene();
        this.scenes = new Map();

        this.addScene(this.activeScene.name, this.activeScene);

        if (this.engine) {
            this.engine.events.on("engine:play", () => {
                if (this.activeScene) {
                    this.activeScene.createSnapshot();
                }
            });
            this.engine.events.on("engine:reset", () => {
                if (this.activeScene) {
                    this.activeScene.restoreSnapshot();
                    this.engine.events.emit("entity:selected", this.activeScene.getSelectedEntity());
                }
            });
        }
    }

    addScene(name, scene) {
        this.scenes.set(name, scene);
        return this;
    }

    getScene(name) {
        return this.scenes.get(name) || null;
    }

    loadScene(name) {
        const scene = this.scenes.get(name);
        if (scene) {
            this.activeScene = scene;
            if (this.engine) {
                this.engine.events.emit("scene:changed", scene);
            }
        }
        return this.activeScene;
    }

    getActiveScene() {
        return this.activeScene;
    }

    setActiveScene(scene) {
        if (!scene) return this.activeScene;
        this.activeScene = scene;
        this.addScene(scene.name, scene);
        if (this.engine) {
            this.engine.events.emit("scene:changed", scene);
        }
        return this.activeScene;
    }

    update(dt) {
        if (this.activeScene) {
            this.activeScene.update(dt);
        }
    }

    render(ctx) {
        if (this.activeScene) {
            this.activeScene.render(ctx);
        }
    }
}
