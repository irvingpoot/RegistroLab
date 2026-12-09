import { clerkClient } from "@clerk/astro/server";
import type { Rol } from "../lib/permisos";

export type UsuarioResumen = {
    id: string;
    nombre: string;
    username: string;
    rol: Rol | undefined;
    puedeAtender: boolean;
    creadoEl: number;
    imageUrl: string;
};

type ClerkContext = Parameters<typeof clerkClient>[0];

function normalizarUsuario(u: any): UsuarioResumen {
    return {
        id:       u.id,
        nombre:   `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim() || (u.username ?? "Sin nombre"),
        username: u.username ?? "—",
        rol:      u.publicMetadata?.role as Rol | undefined,
        puedeAtender: !!u.publicMetadata?.puedeAtender,
        creadoEl: u.createdAt,
        imageUrl: u.imageUrl,
    };
}

export async function listarUsuarios(astroContext: ClerkContext): Promise<UsuarioResumen[]> {
    const client = clerkClient(astroContext);
    const response = await client.users.getUserList({
        limit:   100,
        orderBy: "-created_at",
    });
    const lista = Array.isArray(response) ? response : (response.data ?? []);
    return lista.map(normalizarUsuario);
}

export async function crearUsuario(
    astroContext: ClerkContext,
    datos: { nombre: string; apellido: string; username: string; password: string; rol: Rol; puedeAtender: boolean },
): Promise<void> {
    if (datos.rol === "admin" || datos.rol === "deshabilitado") {
        throw new Error("Ese rol no se asigna al crear un usuario.");
    }

    const client = clerkClient(astroContext);
    await client.users.createUser({
        firstName:      datos.nombre,
        lastName:       datos.apellido,
        username:       datos.username,
        password:       datos.password,
        publicMetadata: { role: datos.rol, puedeAtender: datos.puedeAtender },
    });
}

export async function actualizarUsuario(
    astroContext: ClerkContext,
    userId: string,
    datos: { username: string; rol: Rol; puedeAtender: boolean },
): Promise<void> {
    const client = clerkClient(astroContext);
    const objetivo = await client.users.getUser(userId);
    const rolActual = objetivo.publicMetadata?.role;

    if (rolActual === "admin" && datos.rol !== "admin") {
        throw new Error("No puedes cambiar el rol de un usuario admin desde este panel.");
    }
    if (rolActual !== "admin" && datos.rol === "admin") {
        throw new Error("El rol admin no se asigna desde este panel.");
    }

    const puedeAtender = datos.rol === "deshabilitado" ? false : datos.puedeAtender;

    await client.users.updateUser(userId, { username: datos.username });
    await client.users.updateUserMetadata(userId, {
        publicMetadata: { role: datos.rol, puedeAtender },
    });
}

export async function eliminarUsuario(
    astroContext: ClerkContext,
    userId: string,
    solicitanteId: string,
): Promise<void> {
    if (userId === solicitanteId) {
        throw new Error("No puedes eliminar tu propia cuenta desde este panel.");
    }

    const client = clerkClient(astroContext);
    await client.users.deleteUser(userId);
}