/**
 * WHDK - TelemetryPanel.js
 * Monitor de rendimiento y telemetría en tiempo real del banco de trabajo.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class TelemetryPanel {
    constructor(containerElement, engine) {
        this.container = containerElement;
        this.engine = engine;
        this.statusEl = null;
        this.fpsEl = null;
        this.dtEl = null;
        this.timeEl = null;
        this.framesEl = null;

        this.render();
        this.listen();
    }

    render() {
        this.container.innerHTML = `
            <div class="telemetry-group">
                <div class="telemetry-item">
                    <span class="telemetry-tag">Estado:</span>
                    <span id="telemetry-status" class="telemetry-value">EDICIÓN</span>
                </div>
                <div class="telemetry-item">
                    <span class="telemetry-tag">FPS:</span>
                    <span id="telemetry-fps" class="telemetry-value">0</span>
                </div>
                <div class="telemetry-item">
                    <span class="telemetry-tag">Delta:</span>
                    <span id="telemetry-dt" class="telemetry-value">0.00 ms</span>
                </div>
                <div class="telemetry-item">
                    <span class="telemetry-tag">Tiempo:</span>
                    <span id="telemetry-time" class="telemetry-value">0.00 s</span>
                </div>
                <div class="telemetry-item">
                    <span class="telemetry-tag">Fotogramas:</span>
                    <span id="telemetry-frames" class="telemetry-value">0</span>
                </div>
            </div>
        `;

        this.statusEl = this.container.querySelector("#telemetry-status");
        this.fpsEl = this.container.querySelector("#telemetry-fps");
        this.dtEl = this.container.querySelector("#telemetry-dt");
        this.timeEl = this.container.querySelector("#telemetry-time");
        this.framesEl = this.container.querySelector("#telemetry-frames");
    }

    listen() {
        this.engine.onRender(() => {
            const time = this.engine.time;
            const isPlaying = this.engine.isPlaying;
            const isPaused = this.engine.isPaused;

            let statusText = "EDICIÓN";
            if (isPlaying && !isPaused) statusText = "SIMULANDO";
            else if (isPlaying && isPaused) statusText = "PAUSA";

            this.statusEl.textContent = statusText;
            this.fpsEl.textContent = time.fps;
            this.dtEl.textContent = (time.deltaTime * 1000).toFixed(2) + " ms";
            this.timeEl.textContent = time.totalTime.toFixed(2) + " s";
            this.framesEl.textContent = time.frameCount;
        });
    }
}
