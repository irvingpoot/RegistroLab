/**
 * @file utils/client/registro/condicionales.ts
 * @description Campos que aparecen solo si la respuesta es "sí" (fuma, alcohol, siesta…).
 *
 * Marcado esperado: un contenedor `.trigger-condicional` con radios cuyo `data-target` es el id
 * del bloque a mostrar/ocultar. Al elegir "si" se muestra y habilita; con cualquier otra opción
 * se oculta, se limpia y se deshabilita (para que no se envíe).
 */

export function initCondicionales() {
    document.querySelectorAll(".trigger-condicional").forEach((trigger) => {
        trigger.addEventListener("change", (e) => {
            const target = e.target as HTMLInputElement;
            const targetId = target.dataset.target;
            if (!targetId) return;

            const targetDiv = document.getElementById(targetId);
            if (!targetDiv) return;

            const inputs = targetDiv.querySelectorAll<HTMLInputElement>("input");
            if (target.value === "si") {
                targetDiv.classList.remove("hidden");
                inputs.forEach((i) => i.removeAttribute("disabled"));
            } else {
                targetDiv.classList.add("hidden");
                inputs.forEach((i) => {
                    i.value = "";
                    i.setAttribute("disabled", "true");
                });
            }
        });
    });
}