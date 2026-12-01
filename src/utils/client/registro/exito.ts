/**
 * @file utils/client/registro/exito.ts
 * @description Muestra el modal de éxito (components/registro/ModalExito.astro, id `modal-exito`)
 * tras un alta correcta y, pasados unos segundos, redirige a `destino`
 * (normalmente el expediente del paciente recién creado).
 */

export interface DatosExito {
    nombre?: string;
    destino: string;
    espera?: number;
}

export function mostrarExito({ nombre, destino, espera = 2500 }: DatosExito) {
    const modal = document.getElementById("modal-exito");
    if (!modal) {
        window.location.replace(destino);
        return;
    }

    const nombreLimpio = nombre?.trim();
    const cajaNombre = document.getElementById("exito-nombre-caja");
    const textoNombre = document.getElementById("exito-nombre");
    const sinNombre = document.getElementById("exito-sin-nombre");

    if (nombreLimpio && cajaNombre && textoNombre) {
        textoNombre.textContent = nombreLimpio;
        cajaNombre.classList.remove("hidden");
        sinNombre?.classList.add("hidden");
    }

    modal.querySelector<HTMLElement>(".exito-panel")?.style.setProperty("--dur", `${espera}ms`);

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    modal.focus();

    setTimeout(() => window.location.replace(destino), espera);
}