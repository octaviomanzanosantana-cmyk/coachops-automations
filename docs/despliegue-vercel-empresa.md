# Despliegue CoachOps en Vercel Pro de empresa

**Decisión de Octavio (13 de diciembre de 2026):** usar el **Vercel Pro de empresa ya contratado**, sin coste adicional asumido para CoachOps.  
**Estado:** configuración preparada, **sin publicar todavía**. No crear el proyecto ni desplegar hasta conectar/autorizar el team de empresa correcto.

## Reparto de infraestructura

```text
GitHub privado
  octaviomanzanosantana-cmyk/coachops-automations
        │
        ├─ Vercel Pro empresa → landing estática apps/web
        │
        └─ SiteGround/Supabase existente → API Node + PostgreSQL
                                      └─ Resend → email transaccional
```

- Vercel sirve solo la landing y páginas estáticas.
- La API, PostgreSQL, webhooks y licencias viven fuera de Vercel: SiteGround Node/PostgreSQL como ruta principal, o Supabase existente solo si se confirma coste incremental cero.
- Resend envía email desde la API; ninguna clave va al navegador ni a variables públicas de Vercel.
- No crear team personal, no activar Pro Trial y no confirmar tarjeta para CoachOps.

## Configuración exacta del proyecto Vercel

Al conectar el team de empresa, importar el repositorio privado:

| Ajuste | Valor |
|---|---|
| Team | Team Pro de empresa de Octavio/AQIA, a confirmar en pantalla |
| Git repository | `octaviomanzanosantana-cmyk/coachops-automations` |
| Project name | `coachops-automations` |
| Framework Preset | `Other` |
| Root Directory | `apps/web` |
| Install Command | vacío / desactivado si Vercel lo permite |
| Build Command | vacío |
| Output Directory | `.` |
| Production Branch | `main` |
| Node.js Version | No aplica a la landing estática; si Vercel exige valor, 20.x |
| Environment variables | Ninguna obligatoria para la landing actual |

Notas:

- Con Root Directory `apps/web`, Vercel usa `apps/web/vercel.json`. El `vercel.json` de la raíz del repo queda como referencia para despliegue desde raíz, pero no manda en esta configuración.
- No usar Root Directory vacío con Output `apps/web` salvo que el importador del team obligue a ello; la configuración elegida es Root `apps/web`, Output `.`.
- No añadir `DATABASE_URL`, `RESEND_API_KEY` ni secretos de pago a Vercel mientras la landing sea estática.
- Activar preview deployments para ramas/PR si el team ya lo usa; producción solo desde `main`.
- Revisar Spend Management/alertas del team de empresa antes del primer despliegue para que CoachOps no genere consumo inesperado.
- No conectar dominio de producción hasta aprobar marca/dominio y verificar API/privacidad.

## Endpoint de la API en la landing

La landing lee:

```html
<meta name="coachops-api-endpoint" content="">
```

Mientras esté vacío, el formulario está en modo borrador y no envía datos. Cuando la API esté desplegada y verificada, cambiarlo en un commit revisado a la URL absoluta, por ejemplo:

```html
<meta name="coachops-api-endpoint" content="https://api.coachops.example.com/waitlist">
```

No usar variables `NEXT_PUBLIC_*` ni inyección en cliente para secretos. El endpoint público no es secreto; las claves quedan en SiteGround/Supabase/Resend.

## Variables por servicio

### Vercel empresa

```dotenv
# Ninguna obligatoria para apps/web estática.
# No poner DATABASE_URL, RESEND_API_KEY ni secretos de pago aquí.
```

Si en el futuro se añaden funciones serverless en Vercel, crear variables separadas por entorno Preview/Production y revisar de nuevo el reparto de responsabilidades.

### SiteGround API

```dotenv
NODE_ENV=production
PORT=<asignado-por-siteground>
PUBLIC_SITE_URL=https://coachops.example.com
ALLOWED_ORIGIN=https://coachops.example.com
REQUIRE_DATABASE=true
MAX_BODY_BYTES=16384
RATE_LIMIT_MAX=20
RATE_LIMIT_WINDOW_MS=60000
DATABASE_URL=postgres://<usuario>:<secreto>@<host>:5432/<base>
DATABASE_POOL_MAX=5
DATABASE_TIMEOUT_MS=5000
RESEND_API_KEY=<secreto>
RESEND_FROM=CoachOps <hello@send.coachops.example.com>
RESEND_TIMEOUT_MS=5000
```

`ALLOWED_ORIGIN` debe ser el origen exacto de la landing en Vercel/dominio final. Durante preview, añadir solo orígenes preview concretos si hace falta probar; no dejar `*` en producción.

### Supabase existente, solo alternativa

Si se usa un proyecto Supabase ya existente sin coste incremental:

- Schema/tablas `coachops_*` separados.
- `DATABASE_URL` solo en servidor API, nunca en Vercel cliente.
- No exponer `service_role` en navegador.
- Confirmar backups, límites y que no se mezcla con datos de clientes/agencia.

## Secuencia cuando se conecte el team empresa

1. Octavio confirma en pantalla que el team es el Pro de empresa correcto.
2. Conectar/autorizar GitHub para ese team y seleccionar solo `coachops-automations` si el permiso lo permite.
3. Importar repo con la tabla de configuración anterior.
4. Primer despliegue en preview o dominio temporal de Vercel, sin dominio comercial y sin endpoint API real.
5. Verificar landing, responsive, claims, placeholder de contacto y formulario en modo borrador.
6. Desplegar API/PostgreSQL/Resend en SiteGround o Supabase existente según `docs/despliegue-siteground.md`.
7. Probar CORS, waitlist, duplicado, consentimiento, email y rollback.
8. Rellenar `coachops-api-endpoint`, desplegar producción y conectar dominio solo con aprobación expresa.

## Rollback Vercel

- Promover el deployment anterior desde Vercel o revertir el commit en GitHub y redesplegar `main`.
- Para detener captación sin retirar la landing, vaciar `coachops-api-endpoint` y redesplegar.
- Para detener todo, quitar dominio de producción o pausar el proyecto según controles del team; conservar repo y datos de waitlist.
- Revisar consumo/alertas del team tras el primer despliegue.

## Bloqueos que requieren a Octavio

- Conectar/autorizar el team Vercel Pro de empresa correcto.
- Confirmar dominio/subdominio y marca.
- Confirmar acceso SiteGround o Supabase existente para API/PostgreSQL.
- Aprobar publicación, captación real y cualquier dominio comercial.
