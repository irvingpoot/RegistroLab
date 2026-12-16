/**
 * @file utils/client/registro/envio.ts
 * @description Envío por `fetch` del formulario de registro (sin recargar la página).
 *
 * `crearEnvioRegistro` devuelve la función que `initValidacionEnvio` recibe como `alEnviar`:
 * bloquea el botón (evita altas duplicadas), manda el `FormData` al endpoint y, si todo sale bien,
 * muestra el modal de éxito con el nombre devuelto y redirige al expediente. Si falla, avisa con
 * AlertModal y deja el formulario intacto para reintentar.
 *
 * Respuesta esperada del endpoint: 2xx `{ id, nombre }` (201 en altas, 200 en ediciones) | 4xx/5xx `{ error }`.
 */

import { mostrarExito } from "./exito";

interface OpcionesEnvio {
    endpoint: string;
    destino: (id: string | number) => string;
    espera?: number;
    metodo?: string;
    textoEnviando?: string;
}

type MostrarAlerta = (mensaje: string, opciones?: { titulo?: string; tipo?: string }) => Promise<void>;

const CLAVE_SCROLL_GUARDADO = "scrollPos";

const SPINNER = `<svg class="size-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-opacity=".3" stroke-width="3"/><path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;

async function avisarError(mensaje: string) {
    const mostrar = (window as unknown as { mostrarAlerta?: MostrarAlerta }).mostrarAlerta;
    if (mostrar) await mostrar(mensaje, { titulo: "No se pudo guardar", tipo: "error" });
    else alert(mensaje);
}

export function crearEnvioRegistro({ endpoint, destino, espera, metodo = "POST", textoEnviando = "Registrando…" }: OpcionesEnvio) {
    let enviando = false;

    return async (form: HTMLFormElement) => {
        if (enviando) return;
        enviando = true;

        const boton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
        const contenidoOriginal = boton?.innerHTML ?? "";
        if (boton) {
            boton.disabled = true;
            boton.classList.add("opacity-80", "pointer-events-none");
            boton.innerHTML = `<span class="inline-flex items-center justify-center gap-2">${SPINNER}${textoEnviando}</span>`;
        }

        try {
            const res = await fetch(endpoint, {
                method: metodo,
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });

            const esJson = res.headers.get("content-type")?.includes("application/json");
            const cuerpo = esJson ? await res.json() : null;

            if (!res.ok || !cuerpo) {
                throw new Error(
                    cuerpo?.error ?? "No se recibió una respuesta válida. Tu sesión pudo haber expirado; recarga e inicia sesión de nuevo.",
                );
            }

            mostrarExito({ nombre: cuerpo.nombre, destino: destino(cuerpo.id), espera });
        } catch (e) {
            console.error(e);
            const sinConexion = e instanceof TypeError;
            await avisarError(
                sinConexion
                    ? "No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo; lo que capturaste sigue en el formulario."
                    : e instanceof Error
                        ? e.message
                        : "Ocurrió un error inesperado al guardar.",
            );
            enviando = false;
            if (boton) {
                boton.disabled = false;
                boton.classList.remove("opacity-80", "pointer-events-none");
                boton.innerHTML = contenidoOriginal;
            }
        } finally {
            sessionStorage.removeItem(CLAVE_SCROLL_GUARDADO);
        }
    };
}