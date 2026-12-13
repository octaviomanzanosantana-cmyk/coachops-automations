# Montaje CoachOps Automations

**Última actualización:** 13 de diciembre de 2026  
**Estado:** MVP v0.2 en GitHub privado y paquete de despliegue preparado. Nada publicado como lanzamiento, sin pagos configurados, sin gasto nuevo y sin contacto con terceros.

## Estado GitHub

- Repo privado: `octaviomanzanosantana-cmyk/coachops-automations`.
- Subidos **48 de 49 archivos** del snapshot local.
- Falta `.github/workflows/ci.yml` porque la integración de Muse no tiene permiso `workflows` para crear/actualizar ese archivo.
- El archivo CI sigue en local y en el ZIP; subirlo cuando Octavio lo añada manualmente o se amplíe el permiso.
- Cambios locales posteriores a esa subida quedan listos en commit/ZIP; no re-subir a GitHub con aprobaciones repetidas salvo que Octavio lo pida o exista una ruta en bloque.

## Decisión de despliegue

Octavio decidió usar su **Vercel Pro de empresa**, ya contratado y sin coste adicional asumido para CoachOps.

```text
GitHub privado coachops-automations
  ├─ Vercel Pro empresa → landing estática apps/web
  └─ SiteGround Node + PostgreSQL → API, waitlist, licencias, webhooks
       └─ Resend → email transaccional

Alternativa datos/API: Supabase existente solo si coste incremental cero.
```

- Configuración Vercel exacta: `docs/despliegue-vercel-empresa.md`.
- Root Directory: `apps/web`.
- Output Directory: `.`.
- Framework Preset: `Other`.
- Install/Build Command: vacíos.
- Production Branch: `main`.
- Variables en Vercel: ninguna obligatoria para la landing estática; ningún secreto en cliente.
- **No publicar todavía** hasta conectar/autorizar el team Vercel Pro de empresa correcto.

La cuenta Vercel personal revisada no tenía team y el flujo Pro Trial pedía pago; queda descartada para CoachOps. No crear team personal ni confirmar tarjeta.

## API, datos y email

- Ruta principal: API Node en SiteGround + PostgreSQL existente.
- Alternativa: Supabase existente solo si se confirma proyecto/schema sin coste incremental. No crear proyecto Supabase nuevo de pago para validar.
- Migraciones: `001_init.sql`, `002_waitlist_hardening.sql`, `003_orders_licenses_webhooks.sql`.
- Resend con subdominio de envío, SPF/DKIM/DMARC verificados antes de lista real.
- Detalle operativo, variables, verificación y rollback: `docs/despliegue-siteground.md`.

## Cobro y entrega

- Recomendación: Merchant of Record.
- Orden: Stripe Managed Payments si elegible → Paddle → Gumroad para validación rápida.
- No configurar pagos ni cuentas hasta confirmar vendedor fiscal, asesoría Canarias/IGIC/IVA, reembolsos, licencia y soporte.
- Webhooks firmados, idempotencia, pedidos, licencias y revocación por reembolso/chargeback: `docs/cobro-y-entrega.md`.

## Hecho en local

- Producto v0.2 en `product/`: especificaciones Make, Notion hub, copy, guías, QA y listing borrador.
- Landing `apps/web/index.html` con waitlist en modo borrador hasta configurar endpoint API.
- `apps/web/vercel.json` con headers de seguridad para Root Directory `apps/web`.
- API Node con `/health`, `/ready`, `POST /waitlist`, validación, consentimiento, honeypot, rate limit, CORS y PostgreSQL/Resend.
- Paquete SiteGround de fallback/API y `.htaccess` de landing si hiciera falta servirla fuera de Vercel.
- Verificación local requerida antes de commit: `npm run check` y `npm test`.

## Orden cuando Octavio conecte el team empresa

1. Confirmar team Vercel Pro de empresa correcto en pantalla.
2. Importar repo privado con Root `apps/web`, Output `.`, sin build/install y sin variables secretas.
3. Primer despliegue preview/temporal, sin dominio comercial y sin endpoint API real.
4. Desplegar API/PostgreSQL/Resend en SiteGround o Supabase existente.
5. Ejecutar migraciones y pruebas de waitlist/CORS/email/rollback.
6. Rellenar `coachops-api-endpoint` solo tras verificar privacidad/consentimiento.
7. Conectar dominio y publicar solo con aprobación expresa.
8. Cobro solo tras vendedor fiscal, MoR aprobado y Make/Notion reales probados.

## Bloqueos que requieren a Octavio

- Conectar/autorizar el team Vercel Pro de empresa.
- Dominio/subdominio y marca definitivos.
- Acceso SiteGround o confirmación Supabase existente: rutas, Node persistente, PostgreSQL, HTTPS y variables.
- Vendedor fiscal: AQIA SL, autónomo u otra entidad; revisión asesoría.
- Make/Notion reales: recrear/exportar/reimportar blueprints y probar enlace duplicable.
- Aprobación expresa para publicar, captar datos reales, activar cobro o gastar.
