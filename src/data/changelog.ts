export const currentVersion = "4.6.2";

export const isMajorUpdate = false;

export const updateDate = "28 de diciembre del 2026";

type Changes = {
    title: string;
    description: string;
    type: "feature" | "fix" | "style";
}

export const changes: Changes[] = [
    {
        title: "Edición de usuarios",
        description: "Ahora es posible editar el nombre y apellidos de los usuarios.",
        type: "fix"
    },
    {
        title: "Botón de subir",
        description: "Se implementó el botón de subir en las páginas faltantes que lo necesitaban.",
        type: "style"
    },
    {
        title: "Logo y metadatos",
        description: "Se modificaron los metadatos del sitio web para mostrarse correctamente en hipervinculos. Además de cambiar el logo.",
        type: "style"
    },
];