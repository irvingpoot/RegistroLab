export const currentVersion = "4.5.0";

export const isMajorUpdate = true;

export const updateDate = "27 de noviembre del 2026";

type Changes = {
    title: string;
    description: string;
    type: "feature" | "fix" | "style";
}

export const changes: Changes[] = [
    {
        title: "Registro de fecha de nacimiento de paciente",
        description: "Se implementó un selector de mes para la fecha de nacimiento del paciente, permitiendo una selección más precisa y rápida.",
        type: "feature"
    },
    {
        title: "Botón de subida rápida",
        description: "Se implementó un botón para subir al inicio de la página para permitir una navegación más eficiente en la página.",
        type: "feature"
    },
    {
        title: "Guión de entrevista",
        description: "Se corrigieron errores gramaticales y de redacción en el guión de la entrevista.",
        type: "fix"
    },
    {
        title: "Restructuración de la página de registro de sueño",
        description: "Se reestructuró la página de registro de sueño para mejorar el rendimiento de la página.",
        type: "fix"
    },
    {
        title: "Estilo del modal de confirmación de registro",
        description: "Se mejoró el estilo del modal de confirmación de registro para que sea más atractivo.",
        type: "style"
    }
    ,
    {
        title: "Estilo del modal de error de registro",
        description: "Se mejoró el estilo del modal de error de registro para que sea más visualmente útil.",
        type: "style"
    }
];