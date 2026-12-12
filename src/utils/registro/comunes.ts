/**
 * @file utils/registro/comunes.ts
 * @description Tipos y lectores de `FormData` compartidos por los registros de pacientes
 * (sueño y ánimo): síntomas (1:N) y puntajes extra (1:N).
 */

export interface SintomaRegistro {
    sintoma: string;
    temporalidad: string;
    frecuencia: string;
    gravedad: string;
}

export interface PuntajeExtraRegistro {
    nombre_prueba: string;
    puntaje: number | null;
}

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

export function construirPuntajesExtra(data: FormData): PuntajeExtraRegistro[] {
    const nombres = data.getAll("extra_prueba_nombre");
    const valores = data.getAll("extra_prueba_valor");

    return nombres
        .map((nombre, index): PuntajeExtraRegistro | null => {
            if (!nombre.toString().trim()) return null;
            const valor = valores[index] ? parseInt(valores[index].toString()) : null;
            return { nombre_prueba: nombre.toString(), puntaje: valor };
        })
        .filter((item): item is PuntajeExtraRegistro => item !== null);
}