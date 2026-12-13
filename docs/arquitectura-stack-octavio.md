# Arquitectura con el stack de Octavio

**Fecha:** 13 de diciembre de 2026  
**Stack disponible:** GitHub, Vercel, Supabase, SiteGround cloud con Node y PostgreSQL, Resend.

## Decisión

Usar **Vercel + PostgreSQL existente en SiteGround** para la capa propia del activo digital en validación. **No crear un proyecto Supabase nuevo**: en una organización de pago cada proyecto extra añade unos 10 $/mes de compute. Supabase solo se usa si se reutiliza un proyecto ya pagado con un schema separado, sin coste incremental. Reservar SiteGround Node para API, workers y procesos largos, sin mezclarlo con la app de trading ni convertirlo en dependencia crítica del producto vendido.

## Qué va en GitHub

Repositorio privado único para el activo, con estructura simple:

```text
apps/web          landing y páginas en Vercel
apps/api          API Node para SiteGround
packages/emails   plantillas Resend
packages/db       migraciones y consultas PostgreSQL
docs              decisión, teardown, blueprint y checklist
product           workflows Make, Notion, copy y guías de instalación
```

GitHub Actions para lint, tests y despliegues controlados. Secretos fuera del repo: variables en Vercel, SiteGround y GitHub Secrets. Issues para backlog y decisiones go/kill/pivot.

## Qué va en Vercel

- Landing de validación y páginas de producto.
- Blog/SEO y páginas programáticas si el activo crece.
- Área de entrega o portal ligero si se vende fuera de marketplace.
- API routes y webhooks de Gumroad/Stripe/Etsy cuando aplique.
- Analytics y experimentos de portada, precio y CTA.

Ventaja: despliegue rápido, coste inicial bajo y buena velocidad para tráfico US.

## Qué va en PostgreSQL de SiteGround

- Lista de espera y leads con consentimiento.
- Compradores, licencias y estado de acceso.
- Eventos de validación: clics CTA, origen, variante de precio y conversión.
- Feedback beta, errores de instalación y testimonios con permiso.
- Tablas separadas con prefijo o schema propio, por ejemplo `coachops`, para no mezclar con otros proyectos.

La landing en Vercel no debe conectar directo a la base de datos desde el navegador. Debe llamar a una API Node en SiteGround o a una API route de Vercel que use credenciales de servidor.

## Qué va en Supabase

Solo si se reutiliza un proyecto existente sin coste nuevo:

- Schema separado para leads/licencias si conviene Auth, Storage o Row Level Security.
- Entregas digitales controladas y enlaces firmados si se usa Storage.
- Autenticación solo si el portal aporta valor; no crear cuentas por crear.

No crear proyecto Supabase nuevo para validar: serían unos 10 €/mes antes de saber si hay ventas.

## Qué va en SiteGround

- API Node para formularios, webhooks y licencias.
- Workers para tareas programadas o procesos que no encajen en serverless.
- Servicios internos, cron, colas ligeras o integraciones persistentes.

No usar SiteGround como dependencia principal de cada comprador si el objetivo es pasivo: si el producto vendido depende de nuestro servidor, heredamos uptime, soporte, seguridad y datos de clientes.

## Qué va en Resend

- Confirmación de lista de espera y doble opt-in si se usa.
- Email de bienvenida y secuencia corta de validación.
- Invitaciones beta y recordatorios de feedback.
- Entrega del producto, licencia y enlaces de instalación tras compra.
- Avisos transaccionales: compra, actualización importante, cambio de versión.
- Webhooks de entrega, rebote y queja guardados en PostgreSQL.

Separar email transaccional de marketing: no mezclar nurture comercial con emails de entrega. Dominio/subdominio propio con SPF, DKIM y DMARC antes de enviar a lista real.

## Producto vendido: principio clave

El pack para coaches debe funcionar en las cuentas del comprador: Make, Notion, email y agenda del comprador. Nuestro stack sirve para vender, validar, entregar y medir, no para operar el negocio de cada cliente.

Excepción futura: una versión hosted premium con suscripción, solo si hay demanda pagada y soporte controlado. Eso ya sería micro-SaaS, no producto pasivo puro.

## Impacto en inversión

Con Vercel y SiteGround ya disponibles, la validación puede hacerse con coste marginal casi cero: landing, lista de espera, analítica básica y entrega controlada sin pagar Kajabi, sin proyecto Supabase nuevo y sin montar infraestructura nueva. El gasto inicial se limita a dominio/marca si se decide, listados y, solo con señal, prueba de tráfico.

## Orden de implementación

1. Landing en Vercel con CTA a lista de espera.
2. API Node en SiteGround + PostgreSQL existente para leads, eventos y variantes de precio.
3. MVP Make + Notion en cuentas de prueba.
4. Webhook de compra y licencia en PostgreSQL si se vende por Gumroad/Stripe.
5. Portal de entrega ligero solo si reduce soporte o piratería.
6. Supabase solo reutilizando proyecto existente o cuando las ventas justifiquen 10 €/mes extra.
