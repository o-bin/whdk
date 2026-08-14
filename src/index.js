/**
 * WHDK - Web Hybrid Development Kit
 * Punto de exportación principal de la biblioteca y subsistemas del motor.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export { Engine } from "./core/Engine.js";
export { Time } from "./core/Time.js";
export { EventBus } from "./core/EventBus.js";
export { Config } from "./core/Config.js";

export { Vector2 } from "./math/Vector2.js";
export { MathUtils } from "./math/MathUtils.js";

export { Entity } from "./ecs/Entity.js";
export { Component } from "./ecs/Component.js";
export { Scene } from "./ecs/Scene.js";
export { SceneManager } from "./ecs/SceneManager.js";

export { TransformComponent } from "./components/TransformComponent.js";
export { ShapeComponent } from "./components/ShapeComponent.js";
export { MotionComponent } from "./components/MotionComponent.js";
export { ColliderComponent } from "./components/ColliderComponent.js";
export { KeyboardControllerComponent } from "./components/KeyboardControllerComponent.js";
export { EventBindingComponent } from "./components/EventBindingComponent.js";

export { InputManager } from "./input/InputManager.js";
export { TouchController } from "./input/TouchController.js";

export { CollisionDetector } from "./physics/CollisionDetector.js";
export { CollisionSolver } from "./physics/CollisionSolver.js";
export { PhysicsWorld } from "./physics/PhysicsWorld.js";

export { Renderer2D } from "./rendering/Renderer2D.js";

export { SceneSerializer } from "./storage/SceneSerializer.js";
export { FileManager } from "./storage/FileManager.js";

export { Workbench } from "./ui/Workbench.js";
export { Toolbar } from "./ui/Toolbar.js";
export { TelemetryPanel } from "./ui/TelemetryPanel.js";
export { HierarchyPanel } from "./ui/HierarchyPanel.js";
export { InspectorPanel } from "./ui/InspectorPanel.js";
