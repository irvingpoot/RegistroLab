/**
 * @file utils/client/registro/listas-dinamicas.ts
 * @description Listas con N elementos del registro: síntomas y puntajes extra.
 */

export function initListaSintomas() {
    const btnAdd = document.getElementById("btn-add-sintoma");
    const lista = document.getElementById("lista-sintomas");
    if (!btnAdd || !lista) return;

    const renumerar = () => {
        lista.querySelectorAll(".sintoma-group").forEach((grupo, index) => {
            const titulo = grupo.querySelector(".sintoma-titulo");
            if (titulo) titulo.textContent = `Síntoma ${index + 1}`;
        });
    };

    const activarEliminar = (card: HTMLElement) => {
        const btnDelete = card.querySelector(".btn-delete-sintoma");
        if (!btnDelete) return;

        btnDelete.classList.remove("hidden");
        btnDelete.addEventListener("click", () => {
            const estaVacio = Array.from(card.querySelectorAll("input")).every((i) => i.value.trim() === "");

            if (estaVacio) {
                card.remove();
                renumerar();
            } else {
                alert("⚠️ Solo puedes eliminar un campo extra si está vacío.");
            }
        });
    };

    btnAdd.addEventListener("click", () => {
        const original = lista.querySelector(".sintoma-group");
        if (!original) return;

        const clone = original.cloneNode(true) as HTMLElement;
        clone.querySelectorAll("input").forEach((i: HTMLInputElement) => (i.value = ""));

        activarEliminar(clone);

        const total = lista.querySelectorAll(".sintoma-group").length + 1;
        const titulo = clone.querySelector(".sintoma-titulo");
        if (titulo) titulo.textContent = `Síntoma ${total}`;

        lista.appendChild(clone);
    });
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