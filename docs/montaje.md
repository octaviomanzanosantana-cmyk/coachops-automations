# Montaje CoachOps Automations

**Última actualización:** 13 de diciembre de 2026  
**Estado:** MVP en borrador desarrollado localmente. Nada publicado como lanzamiento, sin pagos configurados, sin gasto y sin contacto con terceros.

## Hecho en local

- Producto v0.2 en `product/`: mapa del sistema, especificaciones JSON de Make para onboarding, recordatorios, nurture y testimonios; payloads ficticios; mapeo de campos; especificación y seed data del Notion Client Ops Hub; biblioteca de emails; formularios/políticas; guías de instalación; QA/dry-run; FAQ; borrador de listing.
- Landing en `apps/web/index.html` con formulario de lista de espera accesible. En borrador no envía datos: el meta `coachops-api-endpoint` está vacío hasta configurar la API de producción.
- API Node en `apps/api`: `/health`, `/ready`, `POST /waitlist`, validación, consentimiento obligatorio, honeypot, límite de tamaño, rate limit básico, CORS configurable, duplicados sin reenviar bienvenida, pool PostgreSQL reutilizado y timeout de Resend.
- Migraciones PostgreSQL `001_init.sql` y `002_waitlist_hardening.sql`.
- Verificación local: `npm run check` y `npm test` deben pasar antes de cualquier despliegue.

## Orden de montaje cuando Octavio decida despliegue

1. Crear/confirmar repo privado GitHub `coachops-automations` en la cuenta `octaviomanzanosantana-cmyk` y subir snapshot.
2. Elegir hosting de landing: Vercel o SiteGround, según decisión inferior.
3. Preparar API Node en SiteGround con PostgreSQL existente, o reutilizar Supabase solo si se confirma proyecto gratis/existente sin coste incremental. No crear un proyecto Supabase nuevo de pago para validar.
4. Ejecutar migraciones en una base/schema separada para CoachOps.
5. Configurar variables por canal seguro: `DATABASE_URL`, `RESEND_API_KEY`, `RESEND_FROM`, `ALLOWED_ORIGIN`, `PUBLIC_SITE_URL`, `REQUIRE_DATABASE=true` en producción.
6. Verificar dominio/subdominio Resend con SPF, DKIM y DMARC antes de enviar a una lista real.
7. Rellenar `coachops-api-endpoint` en la landing con la URL pública de `/waitlist` solo cuando API, privacidad y consentimiento estén listos.
8. Probar landing, `/health`, `/ready`, alta nueva, duplicado, email de bienvenida y baja/consentimiento antes de publicar.

## Bloqueo Vercel y decisión pendiente de Octavio

- La cuenta Vercel revisada no muestra team ni ruta clara para activar Hobby.
- El flujo de crear team ofrece Pro Trial/Pro. Pro Trial pide confirmar método de pago/datos de facturación y pasaría a **20 $/mes tras 14 días si no se cancela**.
- No se creó team ni se confirmó tarjeta.
- Decisión pendiente de Octavio, sin prisa mientras se valida en local:
  1. Confirmar él mismo el método de pago y asumir/cancelar el trial conscientemente.
  2. Usar otra cuenta Vercel o la cuenta de empresa si ya tiene team/plan adecuado.
  3. Desplegar la landing en SiteGround y evitar Vercel por ahora.

## Alternativa SiteGround para la landing

SiteGround puede servir la landing estática y, si el plan/hosting lo permite, la API Node en el mismo entorno o subdominio:

- `www`/dominio principal o subdominio de validación → archivos de `apps/web`.
- Subdominio `api.` → proceso Node de `apps/api`, detrás de HTTPS.
- PostgreSQL existente con schema/tablas CoachOps separadas.
- `ALLOWED_ORIGIN` limitado al dominio exacto de la landing.
- Resend sigue siendo el proveedor de email transaccional; no usar el correo del hosting para la lista salvo decisión expresa.
- Ventaja: evita confirmar pago Vercel y reutiliza infraestructura ya pagada. Riesgo: hay que confirmar soporte real de Node persistente, HTTPS, variables de entorno y reinicio del proceso en el cloud concreto.

## Bloqueos restantes

- GitHub: OAuth conectado como `octaviomanzanosantana-cmyk`. La búsqueda del repo devolvió error de validación/permiso y las lecturas directas de `coachops-automations` devolvieron 404, compatible con repo inexistente o no seleccionado para la GitHub App. Se intentó crear el repo privado, pero la aprobación de escritura caducó y la acción no se ejecutó; no reintentar hasta que Octavio vuelva y apruebe la tarjeta o seleccione/cree el repo. ZIP local actualizado como respaldo.
- Vercel: decisión de pago/cuenta/empresa o SiteGround, arriba.
- Make/Notion: las especificaciones JSON aún no son blueprints nativos probados. Antes de vender hay que recrear escenarios en una cuenta Make real, exportar blueprints, reimportarlos y pasar QA; igual con el enlace duplicable de Notion en otra cuenta/workspace.
- Comercial/legal: nombre/precios finales, marca/vendedor, marketplace, impuestos, pagos, licencia, soporte y reembolsos requieren aprobación de Octavio antes de publicar o cobrar.
- No pedir contraseñas, tokens ni códigos por chat; usar conectores, variables seguras o que Octavio complete los pasos de facturación/cuenta.
