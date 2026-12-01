/**
 * @file utils/edad.ts
 * @description Cálculo de edad a partir de la fecha de nacimiento.
 */

/**
 * Edad en años cumplidos a partir de una fecha `YYYY-MM-DD`.
 * Devuelve 0 si no hay fecha (igual que el comportamiento previo del registro).
 */
export function calcularEdad(fechaNacimiento: string | null | undefined, hoy: Date = new Date()): number {
    if (!fechaNacimiento) return 0;

    const cumple = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - cumple.getFullYear();
    const m = hoy.getMonth() - cumple.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < cumple.getDate())) {
        edad--;
    }
    return edad;
}