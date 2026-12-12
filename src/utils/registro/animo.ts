/**
 * @file utils/registro/animo.ts
 * @description Convierte el `FormData` del registro de pacientes de ánimo
 * (pages/registro/animo.astro) en el registro maestro de `pacientes`.
 *
 * No toca la base de datos: solo lee y transforma campos.
 *
 * - `construirDatosAnimo`: campos del expediente (los que se guardan tanto al registrar como al editar).
 * - `construirPacienteAnimo`: alta; agrega `tipo_paciente`, `donde_duerme` y `registrado_por`.
 * Síntomas y puntajes extra (tablas 1:N) se leen con utils/registro/comunes.ts.
 */

import { getInt, getRaw, parseFarmacos, parsePuntajes } from "../form-data";
import { calcularEdad } from "../edad";
import { ESCALAS_ANIMO } from "../../data/escalas-animo";

export function construirDatosAnimo(data: FormData) {
    const fechaNacimiento = getRaw(data, "fecha_nacimiento");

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
        sintoma: getRaw(data, "motivo") || "Consulta Estado de Ánimo",
        antecedentes: getRaw(data, "antecedentes"),

        referido_por_nombre: getRaw(data, "referido_por_nombre"),
        referido_por_telefono: getRaw(data, "referido_por_telefono"),
        referido_por_correo: getRaw(data, "referido_por_correo"),

        acompanante_nombre: getRaw(data, "acompanante_nombre"),
        acompanante_parentesco: getRaw(data, "acompanante_parentesco"),
        acompanante_telefono: getRaw(data, "acompanante_telefono"),

        trastornos_animo: data.getAll("trastornos_animo"),

        ...parseFarmacos(data),

        ejercicio: getRaw(data, "ejercicio"),
        horas_ejercicio: getRaw(data, "horas_ejercicio"),

        ideacion_suicida: getRaw(data, "ideacion_suicida"),
        ideacion_suicida_desc: getRaw(data, "ideacion_suicida_desc"),

        planeacion_suicida: getRaw(data, "planeacion_suicida"),
        planeacion_suicida_desc: getRaw(data, "planeacion_suicida_desc"),

        intento_suicida: getRaw(data, "intento_suicida"),
        intento_suicida_desc: getRaw(data, "intento_suicida_desc"),

        fuma: getRaw(data, "fuma"),
        cigarros_semana: getInt(data, "cigarros_semana"),
        alcohol: getRaw(data, "alcohol"),
        cervezas_semana: getInt(data, "cervezas_semana"),
        cafe: getRaw(data, "cafe"),
        tazas_cafe_semana: getInt(data, "tazas_cafe_semana"),
        te: getRaw(data, "te"),
        tazas_te_semana: getInt(data, "tazas_te_semana"),

        ...parsePuntajes(data, ESCALAS_ANIMO),
    };
}

export function construirPacienteAnimo(data: FormData, registradoPor: string) {
    return {
        tipo_paciente: "animo",
        ...construirDatosAnimo(data),
        donde_duerme: null,
        registrado_por: registradoPor,
    };
}