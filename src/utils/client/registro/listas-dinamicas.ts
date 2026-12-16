/**
 * @file utils/client/registro/listas-dinamicas.ts
 * @description Listas con N elementos del registro: síntomas y puntajes extra.
 */

export function initListaSintomas() {
    const btnAdd = document.getElementById("btn-add-sintoma");
    const lista = document.getElementById("lista-sintomas");
    if (!btnAdd || !lista) return;

    const grupos = () => Array.from(lista.querySelectorAll<HTMLElement>(".sintoma-group"));

    const actualizar = () => {
        const todos = grupos();
        todos.forEach((grupo, index) => {
            const titulo = grupo.querySelector(".sintoma-titulo");
            if (titulo) titulo.textContent = `Síntoma ${index + 1}`;
            grupo.querySelector(".btn-delete-sintoma")?.classList.toggle("hidden", todos.length <= 1);
        });
    };

    lista.addEventListener("click", (e) => {
        const btn = (e.target as HTMLElement).closest(".btn-delete-sintoma");
        const grupo = btn?.closest<HTMLElement>(".sintoma-group");
        if (!btn || !grupo) return;

        if (grupos().length <= 1) {
            alert("Debe haber al menos un síntoma.");
            return;
        }
        grupo.remove();
        actualizar();
    });

    btnAdd.addEventListener("click", () => {
        const original = lista.querySelector(".sintoma-group");
        if (!original) return;

        const clone = original.cloneNode(true) as HTMLElement;
        clone.querySelectorAll("input").forEach((i: HTMLInputElement) => (i.value = ""));
        lista.appendChild(clone);
        actualizar();
    });

    actualizar();
}

export function initPuntajesExtra() {
    const btnAdd = document.getElementById("btn-add-puntaje");
    const lista = document.getElementById("lista-puntajes-extra");
    const plantilla = document.querySelector(".puntaje-extra-template");
    if (!btnAdd || !lista || !plantilla) return;

    lista.querySelectorAll(".puntaje-extra-item .btn-delete-puntaje").forEach((b) => b.classList.remove("hidden"));

    lista.addEventListener("click", (e) => {
        const btn = (e.target as HTMLElement).closest(".btn-delete-puntaje");
        if (!btn) return;
        (btn.closest(".puntaje-extra-group") ?? btn.closest(".puntaje-extra-item"))?.remove();
    });

    btnAdd.addEventListener("click", () => {
        const clone = plantilla.cloneNode(true) as HTMLElement;

        clone.classList.remove("hidden", "puntaje-extra-template");
        clone.classList.add("puntaje-extra-item");
        clone.querySelectorAll("input").forEach((i: HTMLInputElement) => (i.value = ""));
        clone.querySelector(".btn-delete-puntaje")?.classList.remove("hidden");

        lista.appendChild(clone);
    });
}