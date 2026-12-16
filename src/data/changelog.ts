export const currentVersion = "4.6.2";

export const isMajorUpdate = false;

export const updateDate = "16 de diciembre del 2026";

type Changes = {
    title: string;
    description: string;
    type: "feature" | "fix" | "style";
}

export const changes: Changes[] = [
    {
        title: "Registro de pacientes",
        description: "Se refactorizó la lógica de guardado de pacientes para mejorar la eficiencia y reducir errores en el proceso de registro.",
        type: "fix"
    },
    {
        title: "Edición de pacientes",
        description: "Se refactorizó la lógica de guardado de pacientes para mejorar la eficiencia y reducir errores en el proceso de edición.",
        type: "fix"
    },
    {
        title: "Modales de confirmación",
        description: "Se rediseñaron los modales de confirmación para mejorar la experiencia del usuario y hacerlos más intuitivos e informativos.",
        type: "style"
    },
];