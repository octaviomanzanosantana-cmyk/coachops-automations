# Paquete de despliegue SiteGround — CoachOps

**Estado:** preparado en local, **sin publicar, sin gastar y sin tocar SiteGround**.  
**Objetivo:** API/PostgreSQL/Resend en SiteGround y fallback de landing. La landing principal va en Vercel Pro de empresa; ver `docs/despliegue-vercel-empresa.md`.

## Arquitectura propuesta

```text
https://coachops.example.com
  └─ Vercel Pro empresa           landing estática (apps/web)
     fallback SiteGround: public_html/index.html

https://api.coachops.example.com
  └─ aplicación Node persistente  apps/api/src/server.js
       ├─ GET  /health
       ├─ GET  /ready
       └─ POST /waitlist

PostgreSQL existente
  └─ tablas coachops_*            waitlist, events, licenses, orders/webhooks

Resend
  └─ subdominio de envío          p. ej. send.coachops.example.com
```

`example.com` es un marcador. No desplegar con ese dominio ni rellenar secretos en archivos versionados.

## Estructura en SiteGround

La ruta exacta depende de si se usa dominio principal, subdominio o addon domain. Patrón recomendado:

```text
~/www/coachops.example.com/
  public_html/
    index.html                    copia de apps/web/index.html
    .htaccess                     copia de deploy/siteground/public_html/.htaccess

~/apps/coachops-api/              fuera de public_html si el panel lo permite
  package.json
  src/server.js
  src/app.js
  node_modules/                   generado en servidor, no versionado
  .env                            solo servidor, permisos restrictivos, nunca en Git
```

Si SiteGround obliga a alojar la app Node dentro del árbol del subdominio, mantener el código fuera de `public_html` siempre que sea posible. Si no lo permite, bloquear por `.htaccess`/reglas del servidor cualquier acceso web a `.env`, `src`, `package.json` y `node_modules`, y verificarlo con peticiones reales antes de abrir tráfico.

### Landing fallback en SiteGround

1. Copiar `apps/web/index.html` a `public_html/index.html`.
2. Copiar `deploy/siteground/public_html/.htaccess` a `public_html/.htaccess` solo si el servidor es Apache/LiteSpeed compatible y no rompe reglas existentes.
3. Sustituir el placeholder de contacto solo tras aprobar marca/email.
4. Mantener vacío el meta `coachops-api-endpoint` hasta que API, privacidad, consentimiento y email estén verificados.
5. Cuando todo esté listo, poner la URL absoluta `https://api.<dominio>/waitlist`.
6. Activar HTTPS y redirección HTTP→HTTPS en el panel; comprobar certificado para dominio y subdominio API.

### API Node

- Runtime: Node 20 o superior.
- Comando de arranque: `node src/server.js` si se despliega solo `apps/api`, o `npm run api:dev` desde la raíz del repo.
- Dependencia de producción: `pg` declarada en `apps/api/package.json`.
- Puerto: usar el `PORT` que asigne SiteGround. No fijar 3001 si el panel asigna otro.
- Proceso: debe reiniciarse tras caída/reinicio del hosting. Confirmar en el panel si hay supervisor, Passenger, PM2 o equivalente.
- Logs: conservar errores sin registrar emails completos, tokens ni cuerpos de petición.
- Proxy/HTTPS: la API pública debe responder solo por HTTPS. Confirmar cómo llegan `x-forwarded-for` y el host real antes de confiar en rate limit por IP.

## Variables de entorno

Configurar en el panel/proceso de SiteGround, nunca en Git ni por chat:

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

Variables futuras de cobro, solo tras aprobar proveedor y vendedor fiscal:

```dotenv
PAYMENT_PROVIDER=stripe_managed_payments|paddle|gumroad
PAYMENT_WEBHOOK_SECRET=<secreto>
DELIVERY_SIGNING_SECRET=<secreto-largo-aleatorio>
SUPPORT_EMAIL=hello@coachops.example.com
```

No reutilizar `STRIPE_WEBHOOK_SECRET`/`GUMROAD_WEBHOOK_SECRET` de `.env.example` como valores reales.

## PostgreSQL

Usar base existente con usuario de mínimos privilegios y tablas prefijadas `coachops_`. Antes de ejecutar:

1. Confirmar que no se mezcla con trading ni con clientes de AQIA.
2. Hacer backup/snapshot si la base ya contiene datos.
3. Ejecutar en orden:
   - `packages/db/migrations/001_init.sql`
   - `packages/db/migrations/002_waitlist_hardening.sql`
   - `packages/db/migrations/003_orders_licenses_webhooks.sql`
4. Verificar tablas e índices:

```sql
select tablename from pg_tables
where schemaname = 'public' and tablename like 'coachops_%'
order by tablename;
```

5. Probar inserción/duplicado con un email de prueba controlado y borrarlo después si procede.
6. No conceder permisos de superusuario a la API. Ideal: `select/insert/update` solo sobre tablas `coachops_*`; migraciones con un usuario administrativo separado.

## Resend: SPF, DKIM y DMARC

Usar un subdominio de envío separado, por ejemplo `send.coachops.example.com`, para no poner en riesgo el correo principal.

1. Añadir el dominio/subdominio en Resend.
2. Copiar **exactamente** los registros que Resend genere para ese dominio:
   - SPF/TXT o retorno MX según indique Resend.
   - DKIM/CNAME o TXT según indique Resend.
   - DMARC/TXT en `_dmarc.coachops.example.com` o el nivel que corresponda.
3. No inventar valores DKIM: son específicos de la cuenta/dominio.
4. Empezar DMARC en monitorización, por ejemplo:

```text
v=DMARC1; p=none; rua=mailto:dmarc@coachops.example.com; adkim=s; aspf=s
```

5. Esperar propagación y estado verificado en Resend.
6. Enviar pruebas a cuentas controladas, revisar spam, autenticación SPF/DKIM/DMARC y enlaces de baja.
7. Subir DMARC a `quarantine`/`reject` solo tras observar informes y confirmar que todo el correo legítimo autentica.
8. Separar transaccional de marketing. La bienvenida de waitlist no autoriza secuencias comerciales sin consentimiento y baja funcional.

## Checklist de verificación previa a publicar

- [ ] Dominio/subdominio aprobado por Octavio.
- [ ] HTTPS válido en landing y API; HTTP redirige a HTTPS.
- [ ] `GET /health` devuelve 200.
- [ ] `GET /ready` devuelve `ok:true`, base configurada y email configurado.
- [ ] CORS permite solo el origen exacto de la landing.
- [ ] Alta nueva en waitlist: 202, fila creada, evento creado, email recibido.
- [ ] Alta duplicada: 202, `duplicate:true`, sin segundo email de bienvenida.
- [ ] Sin consentimiento: 400 y sin fila/email.
- [ ] Honeypot relleno: 400 y sin fila/email.
- [ ] Cuerpo demasiado grande e JSON inválido: error controlado.
- [ ] Rate limit responde 429 tras el umbral.
- [ ] `.env`, código fuente y `node_modules` no son accesibles por web.
- [ ] Logs no contienen secretos ni datos personales innecesarios.
- [ ] SPF/DKIM/DMARC verificados; email no cae en spam en pruebas.
- [ ] Privacidad, contacto, licencia, reembolso y claims revisados.
- [ ] Backup de archivos/base y procedimiento de rollback probado en borrador.

## Rollback

1. **Landing:** restaurar la copia anterior de `public_html/index.html` y `.htaccess`; o vaciar `coachops-api-endpoint` para detener envíos sin retirar la página.
2. **API:** volver al commit/artefacto anterior y reiniciar el proceso Node. Confirmar `/health` y `/ready`.
3. **Variables:** restaurar valores anteriores desde el gestor seguro del hosting; rotar secretos si hubo exposición.
4. **Base de datos:** las migraciones son aditivas. No borrar tablas en un rollback rápido; desactivar escritura desde API y conservar datos para auditoría. Restaurar backup solo si hay corrupción y tras valorar pérdida de altas.
5. **Email:** pausar envíos retirando/rotando la clave Resend o poniendo la API en modo sin email; no borrar registros DNS hasta confirmar que no quedan envíos legítimos.
6. **Cobro:** desactivar checkout/webhook en el proveedor antes de revertir código; reconciliar pedidos pagados y entregas pendientes manualmente.

## Bloqueos que requieren a Octavio

- Dominio o subdominio definitivo y marca visible.
- Acceso al panel SiteGround o confirmación de rutas, Node persistente, PostgreSQL y HTTPS disponibles.
- Autorización expresa para publicar la landing y activar captación real.
- Email real de contacto/soporte y textos legales/privacidad.
- Decisión de vendedor fiscal antes de cobrar.
