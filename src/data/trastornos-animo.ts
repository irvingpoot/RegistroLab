/**
 * @file data/trastornos-animo.ts
 * @description Trastornos del estado de ánimo agrupados por categoría (checkboxes del registro de ánimo).
 * Se guardan en `pacientes.trastornos_animo` con el texto exacto de cada opción.
 */

export const GROUPS_TRASTORNOS = [
    {
        categoria: "Ansiedad, TOC y Trauma",
        opciones: [
            "Ansiedad generalizada",
            "Ansiedad inducida por sustancia o medicamento",
            "Ansiedad debida a afección médica",
            "Ansiedad por enfermedad",
            "TOC",
            "Dismórfico corporal",
            "TEPT"
        ]
    },
    {
        categoria: "Espectro Esquizofrénico y Psicótico",
        opciones: [
            "Esquizofreniforme",
            "Esquizoafectivo",
            "Esquizofrenia (Paranoide, catatónica, desorganizada, indiferenciada, simple)",
            "Psicótico breve",
            "Delirante (Erotomaníaco, celotípico, grandeza, mixto, persecutorio, somático, no especificado)",
        ]
    },
    {
        categoria: "Bipolar y Depresivos",
        opciones: [
            "Bipolar I (Predominan episodios maníacos)",
            "Bipolar II (Predominan episodios depresivos)",
            "Ciclotímico: Cíclico, tiempo especifico",
            "Depresión mayor",
            "Distimia",
            "Disfórico premenstrual"
        ]
    },
    {
        categoria: "Conducta Alimentaria y Sustancias",
        opciones: [
            "Anorexia",
            "Bulimia",
            "Atracones",
            "Consumo de sustancias"
        ]
    }
] as const;