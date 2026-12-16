/**
 * @file utils/registro/comunes.ts
 * @description Tipos y lectores de `FormData` compartidos por los registros de pacientes
 * (sueño y ánimo): síntomas (1:N) y puntajes extra (1:N).
 */

import { parsePuntajesExtra, type PuntajeExtra } from "../form-data";

export interface SintomaRegistro {
    sintoma: string;
    temporalidad: string;
    frecuencia: string;
    gravedad: string;
}

export type PuntajeExtraRegistro = PuntajeExtra;

export function construirSintomas(data: FormData): SintomaRegistro[] {
    const sintomas = data.getAll("sintoma");
    const temporalidades = data.getAll("temporalidad");
    const frecuencias = data.getAll("frecuencia");
    const gravedades = data.getAll("gravedad");

    return sintomas
        .map((sintoma, index) => ({
            sintoma: sintoma.toString(),
            temporalidad: temporalidades[index]?.toString() || "",
            frecuencia: frecuencias[index]?.toString() || "",
            gravedad: gravedades[index]?.toString() || "",
        }))
        .filter((s) => s.sintoma.trim() !== "");
}

export const construirPuntajesExtra = (data: FormData): PuntajeExtraRegistro[] => parsePuntajesExtra(data);