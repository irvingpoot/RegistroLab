/**
 * @file utils/client/registro/listas-dinamicas.ts
 * @description Listas con N elementos del registro: síntomas y puntajes extra.
 */

/**
 * Síntomas: lista `#lista-sintomas` de `.sintoma-group` (renderizados por el servidor o clonados con
 * `#btn-add-sintoma`). Se puede eliminar cualquier síntoma, pero siempre debe quedar al menos uno:
 * el botón de eliminar solo se muestra cuando hay más de uno y, si aun así se intenta borrar el
 * último, se avisa. Al agregar o eliminar se renumeran los títulos.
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

    btnAdd.addEventListener("click", () => {
        const clone = plantilla.cloneNode(true) as HTMLElement;

        clone.classList.remove("hidden", "puntaje-extra-template");
        clone.classList.add("puntaje-extra-item");
        clone.querySelectorAll("input").forEach((i: HTMLInputElement) => (i.value = ""));

        const btnDelete = clone.querySelector(".btn-delete-puntaje");
        if (btnDelete) {
            btnDelete.classList.remove("hidden");
            btnDelete.addEventListener("click", () => clone.remove());
        }

        lista.appendChild(clone);
    });
}