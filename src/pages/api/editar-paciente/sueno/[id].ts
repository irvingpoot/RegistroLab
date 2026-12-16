/**
 * @file api/editar-paciente/sueno/[id].ts  (ruta: src/pages/api/editar-paciente/sueno/[id].ts)
 * @description PUT: actualiza el expediente de un paciente de sueño desde el formulario
 * /editar-paciente/sueno/[id]. Lo llama utils/client/registro/envio.ts con el `FormData` del formulario.
 *
 *   PUT /api/editar-paciente/sueno/:id  (multipart/form-data)
 *   → 200 { id, nombre }  |  400 datos inválidos  |  401 sin sesión  |  403 sin permiso
 *     404 no existe  |  500 error
 *
 * Los síntomas y los puntajes extra se reemplazan por completo en cada guardado (Flush & Fill).
 *
 * Seguridad: el middleware no protege /api, así que aquí se exige sesión de Clerk y se aplica la
 * misma regla de rol que a la página del formulario (`tieneAccesoRuta`).
 */

import type { APIRoute } from "astro";
import { tieneAccesoRuta } from "../../../../lib/permisos";
import { actualizarPaciente } from "../../../../services/registro.service";
import { construirDatosSueno } from "../../../../utils/registro/sueno";
import { construirPuntajesExtra, construirSintomas } from "../../../../utils/registro/comunes";

export const prerender = false;

const json = (cuerpo: unknown, status = 200) =>
    new Response(JSON.stringify(cuerpo), {
        status,
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "private, no-store",
        },
    });

export const PUT: APIRoute = async ({ request, locals, params }) => {
    const user = await locals.currentUser();
    if (!user) return json({ error: "No autorizado" }, 401);

    const id = params.id;
    if (!id) return json({ error: "Falta el paciente a editar" }, 400);

    const role = locals.userRole;
    if (!role || !tieneAccesoRuta(role, `/editar-paciente/sueno/${id}`)) return json({ error: "Sin permiso" }, 403);

    let data: FormData;
    try {
        data = await request.formData();
    } catch {
        return json({ error: "Formulario inválido" }, 400);
    }

    if (!String(data.get("nombre") ?? "").trim()) {
        return json({ error: "Falta el nombre del paciente" }, 400);
    }

    try {
        const paciente = await actualizarPaciente(id, {
            paciente: construirDatosSueno(data),
            sintomas: construirSintomas(data),
            puntajesExtra: construirPuntajesExtra(data),
        });

        return json({ id: paciente.id, nombre: paciente.nombre ?? "" });
    } catch (e) {
        if ((e as { code?: string } | null)?.code === "PGRST116") {
            return json({ error: "Paciente no encontrado" }, 404);
        }
        console.error("Error al actualizar paciente de sueño:", e);
        return json({ error: "Error al guardar los cambios. Inténtalo de nuevo." }, 500);
    }
};