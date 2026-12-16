/**
 * @file api/registro/animo.ts  (ruta: src/pages/api/registro/animo.ts)
 * @description POST: alta de un paciente de Estado de Ánimo desde el formulario /registro/animo.
 * Lo llama utils/client/registro/envio.ts con el `FormData` del formulario.
 *
 *   POST /api/registro/animo  (multipart/form-data)
 *   → 201 { id, nombre }  |  400 datos inválidos  |  401 sin sesión  |  403 sin permiso  |  500 error
 *
 * Seguridad: el middleware no protege /api, así que aquí se exige sesión de Clerk y se aplica la
 * misma regla de rol que a la página del formulario (`tieneAccesoRuta`).
 */

import type { APIRoute } from "astro";
import { tieneAccesoRuta } from "../../../lib/permisos";
import { crearPaciente } from "../../../services/registro.service";
import { construirPacienteAnimo } from "../../../utils/registro/animo";
import { construirPuntajesExtra, construirSintomas } from "../../../utils/registro/comunes";

export const prerender = false;

const RUTA_FORMULARIO = "/registro/animo";

const json = (cuerpo: unknown, status = 200) =>
    new Response(JSON.stringify(cuerpo), {
        status,
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "private, no-store",
        },
    });

export const POST: APIRoute = async ({ request, locals }) => {
    const user = await locals.currentUser();
    if (!user) return json({ error: "No autorizado" }, 401);

    const role = locals.userRole;
    if (!role || !tieneAccesoRuta(role, RUTA_FORMULARIO)) return json({ error: "Sin permiso" }, 403);

    let data: FormData;
    try {
        data = await request.formData();
    } catch {
        return json({ error: "Formulario inválido" }, 400);
    }

    if (!String(data.get("nombre") ?? "").trim()) {
        return json({ error: "Falta el nombre del paciente" }, 400);
    }

    const nombreRegistrador = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || user.username || "Usuario desconocido";

    try {
        const paciente = await crearPaciente({
            paciente: construirPacienteAnimo(data, nombreRegistrador),
            sintomas: construirSintomas(data),
            puntajesExtra: construirPuntajesExtra(data),
        });

        if (paciente?.id == null) throw new Error("El alta no devolvió el id del paciente");

        return json({ id: paciente.id, nombre: paciente.nombre ?? "" }, 201);
    } catch (e) {
        console.error("Error al registrar paciente de ánimo:", e);
        return json({ error: "Error al guardar el registro. Inténtalo de nuevo." }, 500);
    }
};