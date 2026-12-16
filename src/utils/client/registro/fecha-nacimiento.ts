/**
 * @file utils/client/registro/fecha-nacimiento.ts
 * @description Campo de fecha de nacimiento con día (texto), mes (selector) y año (texto).
 *
 * El usuario captura los tres campos visibles, pero al servidor sigue llegando
 * `fecha_nacimiento` como YYYY-MM-DD mediante el input oculto `#fecha_nacimiento`.
 * Ids esperados: nac_dia, nac_mes, nac_anio, fecha_nacimiento.
 * Sirve para alta y edición: al iniciar vuelve a sincronizar el input oculto con lo que traiga la página.
 */

import { limpiarError, marcarError } from "./validacion-envio";

export const MENSAJE_FECHA_INVALIDA = "Fecha de Nacimiento (incompleta o no válida)";

type EstadoFecha = "vacia" | "valida" | "invalida";

export function initFechaNacimiento(): { validar: () => string | null } {
    const nacDia = document.getElementById("nac_dia") as HTMLInputElement | null;
    const nacMes = document.getElementById("nac_mes") as HTMLSelectElement | null;
    const nacAnio = document.getElementById("nac_anio") as HTMLInputElement | null;
    const nacHidden = document.getElementById("fecha_nacimiento") as HTMLInputElement | null;

    if (!nacDia || !nacMes || !nacAnio || !nacHidden) return { validar: () => null };

    const camposNac = [nacDia, nacMes, nacAnio];

    function sincronizar(): EstadoFecha {
        nacHidden!.value = "";
        const d = nacDia!.value.trim();
        const m = nacMes!.value;
        const a = nacAnio!.value.trim();
        if (!d && !m && !a) return "vacia";
        if (!d || !m || a.length !== 4) return "invalida";

        const dia = Number(d), mes = Number(m), anio = Number(a);
        if (anio < 1900) return "invalida";
        const f = new Date(anio, mes - 1, dia);
        const existe = f.getFullYear() === anio && f.getMonth() === mes - 1 && f.getDate() === dia;
        if (!existe || f > new Date()) return "invalida";

        nacHidden!.value = `${a}-${m}-${d.padStart(2, "0")}`;
        return "valida";
    }

    [nacDia, nacAnio].forEach((el) =>
        el.addEventListener("input", () => {
            el.value = el.value.replace(/\D/g, "");
        }),
    );

    sincronizar();

    const alCambiar = () => {
        sincronizar();
        camposNac.forEach(limpiarError);
    };
    camposNac.forEach((el) => el.addEventListener("input", alCambiar));
    nacMes.addEventListener("change", alCambiar);

    return {
        validar() {
            if (sincronizar() !== "invalida") return null;
            camposNac.forEach(marcarError);
            return MENSAJE_FECHA_INVALIDA;
        },
    };
}