<div align="center">

<img src="docs/banner.svg" alt="RegistroLab · Laboratorio del Sueño" width="100%" />

<br />

**La plataforma clínica del Laboratorio del Sueño.**
Registra, agenda, evalúa y da seguimiento a cada paciente, de la primera cita al alta.

<br />

[![Abrir la app](https://img.shields.io/badge/▲_Abrir_la_app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://pacientes-lab.vercel.app)
&nbsp;
[![Versión](https://img.shields.io/badge/versión-4.6.2-5b8cff?style=for-the-badge)](src/data/changelog.ts)

![Astro](https://img.shields.io/badge/Astro_5-FF5D01?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Clerk](https://img.shields.io/badge/Clerk-6C47FF?style=flat-square&logo=clerk&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white)

<sub>[Qué hace](#-qué-hace) · [Roles](#-roles-y-accesos) · [Arquitectura](#-arquitectura) · [Instalación](#-instalación) · [Estructura](#-estructura) · [Despliegue](#-despliegue)</sub>

</div>

<br />

## 🌙 Qué hace

RegistroLab reemplaza hojas de cálculo y documentos sueltos con un flujo único y ordenado. Todo el ciclo clínico vive en la misma aplicación.

<table>
<tr>
<td width="50%" valign="top">

### 🛌 Expediente de sueño
Registro completo del paciente con historia clínica, hábitos, alteraciones del sueño, antropometría y consumo de sustancias. Escalas clínicas medidas en tres momentos: **Pre**, **Inter** y **Post** tratamiento.

`Epworth` · `PSQI` · `ISI` · `STOP-Bang` · `Berlin` · `Hamilton D/A` · `DBI`

</td>
<td width="50%" valign="top">

### 🧠 Expediente de estado de ánimo
Flujo propio para pacientes con trastornos del ánimo: diagnóstico, riesgo suicida, síntomas latentes, fármacos y seguimiento de sesiones **TMS**.

`Beck` · `BAI` · `BANFE` · `Hamilton D/A` · `ISI`

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📲 Cuestionarios remotos
Genera un enlace único por paciente y fase. El paciente responde desde su celular, sin cuenta ni instalación, y las respuestas llegan al expediente.

`Epworth` · `Berlin` · `PSQI` · `Posición al dormir`

</td>
<td width="50%" valign="top">

### 📅 Agenda y horarios
Citas individuales, sesiones múltiples y citas mixtas. Bloques de horario por psicólogo, días inhábiles, eventos del día y exportación de citas.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📊 Reportes y estadísticas
Gráficas de evolución por paciente, panel de estadísticas del laboratorio y generador de reportes: poligrafía, hábitos, noches de sueño y más, con exportación a **Word** y **Excel**.

</td>
<td width="50%" valign="top">

### ⏳ Lista de espera y pendientes
Registro de lista de espera con validaciones, tablero de tareas por usuario con historial, notificaciones y un gestor de servicios y precios.

</td>
</tr>
</table>

<br />

## 🔐 Roles y accesos

El acceso se controla en el servidor con un middleware, no solo ocultando botones. Los permisos tienen una única fuente de verdad en [`src/lib/permisos.ts`](src/lib/permisos.ts).

| Rol | Alcance |
|:--|:--|
| 🧑‍⚕️ **Psicólogo** | Acceso clínico completo: expedientes, registro, reportes, cuestionarios y notificaciones |
| 🗂️ **Recepción** | Dashboard, citas, lista de espera, gestor y estadísticas. Sin acceso a expedientes clínicos |
| 🛡️ **Admin** | Todo lo anterior, más usuarios, servicios y horarios |
| 🚫 **Deshabilitado** | Redirigido a una página pública de sin acceso |

<br />

## 🧩 Arquitectura

```mermaid
flowchart LR
    U([👤 Usuario]) --> M{{🛡️ Middleware<br/>Clerk + roles}}
    P([📱 Paciente<br/>enlace con token]) --> Q[Cuestionarios<br/>remotos]
    M --> A[🚀 Astro SSR<br/>páginas + API routes]
    Q --> A
    A --> S[(🗄️ Supabase<br/>PostgreSQL)]
    A --> R[📄 Word · Excel<br/>reportes]
    A --> G[📈 Chart.js<br/>gráficas]
```

- **Astro en modo servidor** (`output: "server"`) con adaptador de **Vercel**.
- **Clerk** para sesiones, con interfaz en español de México y tema oscuro.
- **Supabase** como base de datos; el acceso vive en una capa de servicios (`src/services`).
- **Límite de intentos** en los formularios públicos para frenar abuso.
- **Registro de cambios** integrado: cada versión muestra sus novedades dentro de la app.

<br />

## ⚡ Instalación

**Requisitos:** Node.js 18 o superior y [pnpm](https://pnpm.io).

```bash
git clone https://github.com/irvingpoot/RegistroLab.git
cd RegistroLab
pnpm install
```

Crea un archivo `.env` en la raíz con tus credenciales:

```env
# Clerk · dashboard.clerk.com
PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Supabase · supabase.com/dashboard
PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_KEY=...

# Opcional: usuario de Clerk sin acceso al módulo de tareas
ID_RESTRINGIDO=user_...
```

Inicia el servidor de desarrollo:

```bash
pnpm dev
```

Abre **http://localhost:4321** y listo.

<details>
<summary><b>📜 Scripts disponibles</b></summary>

<br />

| Comando | Qué hace |
|:--|:--|
| `pnpm dev` | Servidor de desarrollo con recarga en vivo |
| `pnpm build` | Compila para producción |
| `pnpm preview` | Previsualiza el build de producción |
| `pnpm astro` | CLI de Astro |

</details>

> [!IMPORTANT]
> Esta aplicación maneja **datos clínicos sensibles**. Nunca subas tu `.env` al repositorio, usa llaves distintas para desarrollo y producción, y no compartas capturas con información real de pacientes.

<br />

## 🗂️ Estructura

```text
RegistroLab/
├── public/                  Logo y archivos estáticos
└── src/
    ├── pages/               Rutas: dashboard, citas, registro, reportes, cuestionarios…
    │   └── api/             Endpoints del servidor (registro, citas, exportaciones)
    ├── components/          Interfaz: registro, reportes, horario, íconos
    ├── services/            Acceso a datos con Supabase
    ├── lib/                 Permisos, horarios, rate limit, cliente de Supabase
    ├── data/                Escalas, fases, cuestionarios y changelog
    ├── utils/               Cálculos, formato, validaciones y lógica de cliente
    ├── layouts/             Plantillas base
    ├── styles/              CSS global y de formularios
    └── middleware.ts        Protección de rutas y control de roles
```

<br />

## 🚀 Despliegue

El proyecto está listo para **Vercel**.

1. Importa el repositorio en [vercel.com](https://vercel.com/new).
2. Agrega las variables de entorno de la sección de instalación.
3. Cada push a `main` se despliega automáticamente.

<br />

## 🗺️ Cómo está organizado el trabajo

Cada versión documenta sus cambios en [`src/data/changelog.ts`](src/data/changelog.ts) y se muestra a los usuarios dentro de la app, clasificados como **novedad**, **corrección** o **mejora visual**.

<br />

---

<div align="center">

Hecho con dedicación por **[Irving Poot](https://github.com/irvingpoot)**

<sub>Astro · Tailwind · Clerk · Supabase</sub>

</div>