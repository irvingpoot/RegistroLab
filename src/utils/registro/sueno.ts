/**
 * @file utils/registro/sueno.ts
 * @description Convierte el `FormData` del registro de pacientes de sueño
 * (pages/registro/sueno.astro) en los objetos que guarda `registro.service.ts`.
 *
 * No toca la base de datos: solo lee y transforma campos.
 */

import { getInt, getNum, getRaw, getStr, parseFarmacos, parsePuntajes } from "../form-data";
import { calcularEdad } from "../edad";
import { ESCALAS_SUENO } from "../../data/escalas-sueno";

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

/** Registro maestro de la tabla `pacientes`. */
export function construirPacienteSueno(data: FormData, registradoPor: string) {
    const fechaNacimiento = getRaw(data, "fecha_nacimiento");
    // Hora HH:MM o null (un campo vacío o en blanco no debe llegar como "" a una columna time).
    const getHora = (campo: string) => getStr(data, campo) || null;

    return {
        tipo_paciente: "sueno",

        nombre: getRaw(data, "nombre"),
        telefono: getRaw(data, "telefono"),
        edad: calcularEdad(fechaNacimiento),
        fecha_nacimiento: fechaNacimiento || null,
        genero: getRaw(data, "genero"),
        ocupacion: getRaw(data, "ocupacion"),
        escolaridad: getRaw(data, "escolaridad"),
        referencia: getRaw(data, "referencia"),
        motivo: getRaw(data, "motivo"),
        lateralidad: getRaw(data, "lateralidad"),
        peso: getNum(data, "peso"),
        altura: getNum(data, "altura"),

        donde_duerme: getRaw(data, "donde_duerme"),
        hora_acostarse: getHora("hora_acostarse"),
        hora_dormir: getHora("hora_dormir"),
        hora_despertar: getHora("hora_despertar"),
        hora_levantarse: getHora("hora_levantarse"),
        despierta_noche: getRaw(data, "despierta_noche"),
        que_despierta: getRaw(data, "que_despierta"),
        somnolencia: getRaw(data, "somnolencia"),
        siesta: getRaw(data, "siesta"),
        dias_siesta: getInt(data, "dias_siesta"),
        tiempo_siesta: getRaw(data, "tiempo_siesta"),
        ejercicio: getRaw(data, "ejercicio"),
        horas_ejercicio: getRaw(data, "horas_ejercicio"),

        fuma: getRaw(data, "fuma"),
        cigarros_semana: getInt(data, "cigarros_semana"),
        alcohol: getRaw(data, "alcohol"),
        cervezas_semana: getInt(data, "cervezas_semana"),
        cafe: getRaw(data, "cafe"),
        tazas_cafe_semana: getInt(data, "tazas_cafe_semana"),
        te: getRaw(data, "te"),
        tazas_te_semana: getInt(data, "tazas_te_semana"),

        antecedentes: getRaw(data, "antecedentes"),

        // Primer síntoma (los demás van a `pacientes_sintomas`, ver construirSintomas).
        sintoma: getRaw(data, "sintoma"),
        temporalidad: getRaw(data, "temporalidad"),
        frecuencia: getRaw(data, "frecuencia"),
        gravedad: getRaw(data, "gravedad"),

        alteracion_sueno: data.getAll("alteracion_sueno"),

        ...parseFarmacos(data),

        ...parsePuntajes(data, ESCALAS_SUENO),

        registrado_por: registradoPor,
    };
}

/** Filas para `pacientes_sintomas` (sin `paciente_id`; lo agrega el service). */
export function construirSintomas(data: FormData): SintomaRegistro[] {
    const sintomas = data.getAll("sintoma");
    const temporalidades = data.getAll("temporalidad");
    const frecuencias = data.getAll("frecuencia");
    const gravedades = data.getAll("gravedad");

    return sintomas.map((sintoma, index) => ({
        sintoma: sintoma.toString(),
        temporalidad: temporalidades[index]?.toString() || "",
        frecuencia: frecuencias[index]?.toString() || "",
        gravedad: gravedades[index]?.toString() || "",
    }));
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