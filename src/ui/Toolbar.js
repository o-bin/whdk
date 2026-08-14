/**
 * WHDK - Toolbar.js
 * Barra de control de ejecución del banco de trabajo (Play/Pause/Step/Reset/Escala/Phone).
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class Toolbar {
    constructor(containerElement, engine) {
        this.container = containerElement;
        this.engine = engine;
        this.btnPlay = null;
        this.btnPause = null;
        this.btnStep = null;
        this.btnReset = null;
        this.btnSave = null;
        this.btnLoad = null;
        this.btnPhone = null;
        this.scaleInput = null;

        this.render();
        this.attachEvents();
        this.updateState();
    }

    render() {
        this.container.innerHTML = `
            <div class="toolbar-group">
                <button id="tb-btn-play" class="wb-btn">Iniciar</button>
                <button id="tb-btn-pause" class="wb-btn" disabled>Pausar</button>
                <button id="tb-btn-step" class="wb-btn">Paso</button>
                <button id="tb-btn-reset" class="wb-btn" disabled>Reiniciar</button>
            </div>
            <div class="toolbar-separator"></div>
            <div class="toolbar-group">
                <button id="tb-btn-save" class="wb-btn" title="Guardar escena actual a archivo JSON">Guardar</button>
                <button id="tb-btn-load" class="wb-btn" title="Cargar escena desde archivo JSON">Cargar</button>
            </div>
            <div class="toolbar-separator"></div>
            <div class="toolbar-group">
                <button id="tb-btn-phone" class="wb-btn" title="Alternar vista para Smartphone">Phone</button>
            </div>
            <div class="toolbar-separator"></div>
            <div class="toolbar-group">
                <label for="tb-input-scale" class="toolbar-label">Escala Temporal:</label>
                <input id="tb-input-scale" class="toolbar-input" type="number" step="0.1" min="0" max="10" value="1.0">
                <span class="toolbar-label">x</span>
            </div>
        `;

        this.btnPlay = this.container.querySelector("#tb-btn-play");
        this.btnPause = this.container.querySelector("#tb-btn-pause");
        this.btnStep = this.container.querySelector("#tb-btn-step");
        this.btnReset = this.container.querySelector("#tb-btn-reset");
        this.btnSave = this.container.querySelector("#tb-btn-save");
        this.btnLoad = this.container.querySelector("#tb-btn-load");
        this.btnPhone = this.container.querySelector("#tb-btn-phone");
        this.scaleInput = this.container.querySelector("#tb-input-scale");
    }

    attachEvents() {
        this.btnPlay.addEventListener("click", () => {
            this.engine.play();
            this.updateState();
        });

        this.btnPause.addEventListener("click", () => {
            this.engine.pause();
            this.updateState();
        });

        this.btnStep.addEventListener("click", () => {
            this.engine.step();
            this.updateState();
        });

        this.btnReset.addEventListener("click", () => {
            this.engine.reset();
            this.updateState();
        });

        this.btnSave.addEventListener("click", () => {
            this.engine.events.emit("scene:request-save");
        });

        this.btnLoad.addEventListener("click", () => {
            this.engine.events.emit("scene:request-load");
        });

        this.btnPhone.addEventListener("click", () => {
            this.engine.events.emit("ui:toggle-phone-mode");
        });

        this.engine.events.on("ui:phone-mode-changed", (isPhone) => {
            if (this.btnPhone) this.btnPhone.classList.toggle("active", isPhone);
        });

        this.scaleInput.addEventListener("input", (e) => {
            const val = parseFloat(e.target.value);
            if (!isNaN(val)) {
                this.engine.time.setTimeScale(val);
            }
        });
    }

    updateState() {
        const isPlaying = this.engine.isPlaying;
        const isPaused = this.engine.isPaused;

        this.btnPlay.disabled = isPlaying && !isPaused;
        this.btnPause.disabled = !isPlaying || isPaused;
        this.btnReset.disabled = !isPlaying;
    }
}
