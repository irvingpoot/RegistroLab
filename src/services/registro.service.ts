/**
 * @file registro.service.ts
 * @description Acceso a datos del registro de pacientes (alta con inserción en cascada).
 *
 * Flujo de `crearPacienteSueno`:
 *   1. Inserta el registro maestro en `pacientes` y recupera su `id`.
 *   2. Inserta los síntomas en `pacientes_sintomas` (1:N).
 *   3. Inserta los puntajes extra en `pacientes_puntajes_extra` (1:N).
 *
 * Si falla el paso 1 se lanza el error. Si fallan los pasos 2 o 3 solo se registra en consola
 * (el paciente ya quedó guardado), igual que antes de componentizar.
 */

import { supabase } from "../lib/supabase";
import type { PuntajeExtraRegistro, SintomaRegistro } from "../utils/registro/sueno";

export interface RegistroSuenoCompleto {
    paciente: Record<string, unknown>;
    sintomas: SintomaRegistro[];
    puntajesExtra: PuntajeExtraRegistro[];
}

export async function crearPacienteSueno({ paciente, sintomas, puntajesExtra }: RegistroSuenoCompleto) {
    const { data: pacienteInsertado, error: errorPaciente } = await supabase
        .from("pacientes")
        .insert([paciente])
        .select()
        .single();

    if (errorPaciente) throw errorPaciente;

    if (sintomas.length > 0 && pacienteInsertado) {
        const { error: errorSintomas } = await supabase
            .from("pacientes_sintomas")
            .insert(sintomas.map((s) => ({ paciente_id: pacienteInsertado.id, ...s })));

        if (errorSintomas) console.error("Error guardando síntomas:", errorSintomas);
    }

    if (puntajesExtra.length > 0 && pacienteInsertado) {
        const { error: errorExtras } = await supabase
            .from("pacientes_puntajes_extra")
            .insert(puntajesExtra.map((p) => ({ paciente_id: pacienteInsertado.id, ...p })));

        if (errorExtras) console.error("Error guardando puntajes extra:", errorExtras);
    }

    return pacienteInsertado;
}