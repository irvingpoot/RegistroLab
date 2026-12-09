/**
 * @file registro.service.ts
 * @description Acceso a datos del registro de pacientes (alta con inserción en cascada).
 *
 * Flujo de `crearPaciente` (registro de sueño y de ánimo):
 *   1. Inserta el registro maestro en `pacientes` y recupera su `id`.
 *   2. Inserta los síntomas en `pacientes_sintomas` (1:N).
 *   3. Inserta los puntajes extra en `pacientes_puntajes_extra` (1:N).
 *
 * Lo usan los endpoints de alta: api/registro/sueno.ts y api/registro/animo.ts.
 *
 * Si falla el paso 1 se lanza el error. Si fallan los pasos 2 o 3 solo se registra en consola
 * (el paciente ya quedó guardado), igual que antes de componentizar.
 */

import { supabase } from "../lib/supabase";
import type { PuntajeExtraRegistro, SintomaRegistro } from "../utils/registro/comunes";

export interface RegistroPacienteCompleto {
    paciente: Record<string, unknown>;
    sintomas: SintomaRegistro[];
    puntajesExtra: PuntajeExtraRegistro[];
}

export async function crearPaciente({ paciente, sintomas, puntajesExtra }: RegistroPacienteCompleto) {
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

export const crearPacienteSueno = crearPaciente;
export type RegistroSuenoCompleto = RegistroPacienteCompleto;