/**
 * @file utils/client/registro/validacion-envio.ts
 * @description Validación del lado del cliente para los formularios de registro (`novalidate`).
 *
 * Al enviar: marca en rojo los campos `required` inválidos y abre el modal de errores con la
 * lista de lo que falta. Otras validaciones (p. ej. la fecha de nacimiento) se enchufan con
 * `validadoresExtra`: cada una marca sus propios campos y devuelve el texto a listar, o `null`.
 *
 * El nombre que se lista para cada campo sale de `etiquetaDeCampo` (ver abajo): prioriza un texto
 * legible (data-label, aria-label, <label>, <legend>) y solo si no hay ninguno convierte el `name`
 * técnico en algo presentable. Se puede forzar uno con la opción `etiquetas`.
 *
 * Si no falta nada y se pasa `alEnviar`, se cancela el envío nativo y se le entrega el formulario
 * (p. ej. para enviarlo por `fetch`). Sin `alEnviar` el formulario se envía como siempre.
 */

export const CLASES_ERROR = ["border-red-500", "ring-1", "ring-red-500"] as const;

export const marcarError = (el: HTMLElement) => el.classList.add(...CLASES_ERROR);
export const limpiarError = (el: HTMLElement) => el.classList.remove(...CLASES_ERROR);

export type ValidadorExtra = () => string | null;

export type Etiquetas = Record<string, string>;

type CampoFormulario = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const limpiarTexto = (t: string) => t.replace(/[:*]/g, "").replace(/\s+/g, " ").trim();

function textoDe(nodo: Element | null | undefined): string {
    if (!nodo) return "";
    const copia = nodo.cloneNode(true) as HTMLElement;
    copia.querySelectorAll("input, select, textarea, button, svg").forEach((n) => n.remove());
    return limpiarTexto(copia.textContent ?? "");
}

function humanizar(nombre: string): string {
    const t = nombre.replace(/\[\]$/, "").replace(/[_-]+/g, " ").trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
}

export function etiquetaDeCampo(el: CampoFormulario, etiquetas: Etiquetas = {}): string {
    const manual = etiquetas[el.name] ?? etiquetas[el.id];
    if (manual) return manual;

    const dataLabel = limpiarTexto(el.dataset.label ?? "");
    if (dataLabel) return dataLabel;

    const aria = limpiarTexto(el.getAttribute("aria-label") ?? "");
    if (aria) return aria;

    const labelledby = el.getAttribute("aria-labelledby");
    if (labelledby) {
        const t = limpiarTexto(
            labelledby
                .split(/\s+/)
                .map((id) => textoDe(document.getElementById(id)))
                .join(" "),
        );
        if (t) return t;
    }

    if (el.id) {
        const t = textoDe(document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
        if (t) return t;
    }

    const esRadio = el instanceof HTMLInputElement && el.type === "radio";

    if (esRadio) {
        const t = textoDe(el.closest("fieldset")?.querySelector("legend"));
        if (t) return t;
    } else {
        const t = textoDe(el.closest("label"));
        if (t) return t;

        let padre = el.parentElement;
        for (let i = 0; i < 3 && padre; i++, padre = padre.parentElement) {
            const hermano = textoDe(padre.querySelector(":scope > label"));
            if (hermano) return hermano;
        }
    }

    return humanizar(el.name || el.id);
}

interface OpcionesValidacion {
    formId?: string;
    modalId?: string;
    listaId?: string;
    maxVisibles?: number;
    validadoresExtra?: ValidadorExtra[];
    etiquetas?: Etiquetas;
    alEnviar?: (form: HTMLFormElement) => void | Promise<void>;
}

export function initValidacionEnvio({
    formId = "form-registro",
    modalId = "modal-errores",
    listaId = "lista-errores",
    maxVisibles = 7,
    validadoresExtra = [],
    etiquetas = {},
    alEnviar,
}: OpcionesValidacion = {}) {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    const modalErrores = document.getElementById(modalId) as HTMLDialogElement | null;
    const listaErrores = document.getElementById(listaId);
    if (!form || !modalErrores || !listaErrores) return;

    form.addEventListener("submit", (e) => {
        const camposFaltantes: string[] = [];
        const gruposVistos = new Set<string>();
        const inputsRequeridos = form.querySelectorAll<CampoFormulario>("input[required], select[required], textarea[required]");

        inputsRequeridos.forEach((el) => {
            if (el.validity.valid) return;

            marcarError(el);
            el.addEventListener("input", () => limpiarError(el), { once: true });

            // Un grupo de radios comparte `name`: se lista una sola vez.
            const esRadio = el instanceof HTMLInputElement && el.type === "radio";
            if (esRadio && el.name) {
                if (gruposVistos.has(el.name)) return;
                gruposVistos.add(el.name);
            }

            camposFaltantes.push(etiquetaDeCampo(el, etiquetas));
        });

        for (const validar of validadoresExtra) {
            const mensaje = validar();
            if (mensaje) camposFaltantes.push(mensaje);
        }

        if (camposFaltantes.length === 0) {
            if (alEnviar) {
                e.preventDefault();
                void alEnviar(form);
            }
            return;
        }

        e.preventDefault();
        listaErrores.innerHTML = "";

        camposFaltantes.slice(0, maxVisibles).forEach((campo) => {
            const li = document.createElement("li");
            li.textContent = campo;
            listaErrores.appendChild(li);
        });

        if (camposFaltantes.length > maxVisibles) {
            const li = document.createElement("li");
            li.textContent = `...y ${camposFaltantes.length - maxVisibles} campos más.`;
            li.className = "list-none italic opacity-70 mt-1";
            listaErrores.appendChild(li);
        }

        modalErrores.showModal();
    });
}