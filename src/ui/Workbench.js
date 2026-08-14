/**
 * WHDK - Workbench.js
 * Coordinador de la interfaz de usuario de laboratorio y montaje de paneles.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

import { Toolbar } from "./Toolbar.js";
import { TelemetryPanel } from "./TelemetryPanel.js";
import { HierarchyPanel } from "./HierarchyPanel.js";
import { InspectorPanel } from "./InspectorPanel.js";
import { SceneSerializer } from "../storage/SceneSerializer.js";
import { FileManager } from "../storage/FileManager.js";

export class Workbench {
    constructor(engine, sceneManager, options = {}) {
        this.engine = engine;
        this.sceneManager = sceneManager;
        this.options = options;
        this.isPhoneMode = false;

        this.mainContainer = document.getElementById(options.layoutId || "workbench-container");
        this.canvas = document.getElementById(options.canvasId || "whdk-canvas");
        this.toolbarContainer = document.getElementById(options.toolbarId || "workbench-toolbar");
        this.telemetryContainer = document.getElementById(options.telemetryId || "workbench-telemetry");
        this.hierarchyContainer = document.getElementById(options.hierarchyId || "hierarchy-container");
        this.inspectorContainer = document.getElementById(options.inspectorId || "inspector-container");
        this.resolutionLabel = document.getElementById("viewport-resolution-label");

        this.toolbar = null;
        this.telemetry = null;
        this.hierarchy = null;
        this.inspector = null;

        this.init();
    }

    init() {
        if (this.canvas) {
            const width = this.options.width || this.engine.config.get("canvasWidth", 800);
            const height = this.options.height || this.engine.config.get("canvasHeight", 600);
            this.setResolution(width, height);
        }

        if (this.toolbarContainer) {
            this.toolbar = new Toolbar(this.toolbarContainer, this.engine);
        }

        if (this.telemetryContainer) {
            this.telemetry = new TelemetryPanel(this.telemetryContainer, this.engine);
        }

        if (this.hierarchyContainer && this.sceneManager) {
            const scene = this.sceneManager.getActiveScene();
            this.hierarchy = new HierarchyPanel(this.hierarchyContainer, scene, this.engine);
        }

        if (this.inspectorContainer) {
            this.inspector = new InspectorPanel(this.inspectorContainer, this.engine, this.sceneManager);
        }

        if (this.engine) {
            this.engine.events.on("ui:toggle-phone-mode", () => {
                this.isPhoneMode = !this.isPhoneMode;
                if (this.mainContainer) {
                    this.mainContainer.classList.toggle("phone-mode", this.isPhoneMode);
                }
                this.engine.events.emit("ui:phone-mode-changed", this.isPhoneMode);
            });
        }

        if (this.engine && this.sceneManager) {
            this.engine.events.on("scene:request-save", () => {
                const scene = this.sceneManager.getActiveScene();
                if (!scene) return;
                const defaultName = scene.name ? `${scene.name}.whdk.json` : "";
                const inputName = window.prompt("Nombre del archivo para guardar:", defaultName);
                if (!inputName || !inputName.trim()) return;
                const cleanName = inputName.trim();
                const fileName = cleanName.endsWith(".json") ? cleanName : `${cleanName}.whdk.json`;
                scene.name = fileName.replace(/\.whdk\.json$|\.json$/i, "");
                const jsonStr = SceneSerializer.toJSON(scene);
                FileManager.saveToFile(jsonStr, fileName);
            });

            this.engine.events.on("scene:request-load", async () => {
                try {
                    const result = await FileManager.loadFromFile(".json,.whdk.json");
                    const loadedScene = SceneSerializer.fromJSON(result.content);
                    if (!loadedScene.name) {
                        loadedScene.name = result.fileName.replace(/\.whdk\.json$|\.json$/i, "");
                    }
                    this.sceneManager.setActiveScene(loadedScene);
                } catch (err) {
                    if (err && err.message !== "Selección de archivo cancelada.") {
                        console.error("Error al cargar la escena:", err);
                    }
                }
            });
        }
    }

    setResolution(width, height) {
        if (this.canvas) {
            this.canvas.width = width;
            this.canvas.height = height;
            if (this.resolutionLabel) {
                this.resolutionLabel.textContent = `${width} x ${height}`;
            }
        }
    }

    getCanvasContext() {
        return this.canvas ? this.canvas.getContext("2d") : null;
    }
}
