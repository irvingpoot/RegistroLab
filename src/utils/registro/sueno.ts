/**
 * @file utils/registro/sueno.ts
 * @description Convierte el `FormData` del registro de pacientes de sueño
 * (pages/registro/sueno.astro) en los objetos que guarda `registro.service.ts`.
 *
 * No toca la base de datos: solo lee y transforma campos.
 * - `construirDatosSueno`: campos del expediente (los que se guardan tanto al registrar como al editar).
 * - `construirPacienteSueno`: alta; agrega `tipo_paciente` y `registrado_por`.
 * Síntomas y puntajes extra (tablas 1:N, comunes con ánimo) están en utils/registro/comunes.ts;
 * se re-exportan aquí para no romper los imports existentes.
 */

import { getInt, getNum, getRaw, getStr, parseFarmacos, parsePuntajes } from "../form-data";
import { calcularEdad } from "../edad";
import { ESCALAS_SUENO } from "../../data/escalas-sueno";

export { construirSintomas, construirPuntajesExtra } from "./comunes";
export type { SintomaRegistro, PuntajeExtraRegistro } from "./comunes";

export function construirDatosSueno(data: FormData) {
    const fechaNacimiento = getRaw(data, "fecha_nacimiento");
    const getHora = (campo: string) => getStr(data, campo) || null;

    return {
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

        sintoma: getRaw(data, "sintoma"),
        temporalidad: getRaw(data, "temporalidad"),
        frecuencia: getRaw(data, "frecuencia"),
        gravedad: getRaw(data, "gravedad"),

        alteracion_sueno: data.getAll("alteracion_sueno"),

        ...parseFarmacos(data),

        ...parsePuntajes(data, ESCALAS_SUENO),
    };
}

export function construirPacienteSueno(data: FormData, registradoPor: string) {
    return {
        tipo_paciente: "sueno",
        ...construirDatosSueno(data),
        registrado_por: registradoPor,
    };
}