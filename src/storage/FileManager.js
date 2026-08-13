/**
 * WHDK - FileManager.js
 * Utilidades para guardar y cargar archivos en el entorno del navegador.
 * REGLA ESTRICTA: Este archivo no debe superar las 150 líneas de código.
 */

export class FileManager {
    static saveToFile(content, fileName, mimeType = "application/json") {
        if (!fileName) return false;
        try {
            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            return true;
        } catch (error) {
            console.error("Error al guardar el archivo:", error);
            return false;
        }
    }

    static loadFromFile(accept = ".json,.whdk.json") {
        return new Promise((resolve, reject) => {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = accept;
            input.style.display = "none";

            input.addEventListener("change", (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) {
                    reject(new Error("No se seleccionó ningún archivo."));
                    input.remove();
                    return;
                }

                const reader = new FileReader();
                reader.onload = (event) => {
                    resolve({
                        fileName: file.name,
                        content: event.target.result
                    });
                    input.remove();
                };

                reader.onerror = (err) => {
                    reject(err);
                    input.remove();
                };

                reader.readAsText(file);
            });

            input.addEventListener("cancel", () => {
                reject(new Error("Selección de archivo cancelada."));
                input.remove();
            });

            document.body.appendChild(input);
            input.click();
        });
    }
}
