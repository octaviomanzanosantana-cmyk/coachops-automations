# Blueprint de producto principal — Pack de automatizaciones para coaches y consultores (US / inglés)

> Estado: borrador interno para validación. No publicado. Sin promesas de ingresos ni garantías de resultados.
> Contexto: activo digital pasivo, poco mantenimiento, sin crecer la agencia. Aprovecha experiencia en IA, desarrollo, marketing y branding.

---

## 1. Nombre provisional

**CoachOps Automations — The Client Flow Pack**

Alternativas a testear en validación (no decidir por gusto, decidir por clics/respuestas):
- ClientFlow for Coaches
- Coach Automation Kit
- Practice Ops Pack

Criterio: nombre descriptivo, buscable, sin implicar resultados económicos. Evitar "6-figure", "passive income", "autopilot clients" y similares.

## 2. Comprador objetivo

**Comprador principal:**
- Coach, consultor o profesional de servicios 1:1 / small group en EE. UU., mercado angloparlante.
- Ya tiene clientes o está cerrando los primeros de forma recurrente (no principiante absoluto sin oferta).
- Vende sesiones, programas o paquetes; agenda por Calendly/Acuity/Google Calendar; cobra por Stripe/PayPal/enlace de pago.
- Pierde tiempo en tareas repetitivas: onboarding manual, emails de seguimiento, pedir testimonios, recordar sesiones y perseguir leads que no agendaron.
- No quiere contratar VA todavía, ni aprender automatización desde cero, ni pagar una agencia.
- Nivel técnico: usa Notion/Google Docs y email; puede seguir una guía paso a paso de 20–40 min por workflow.

**No es para:**
- Quien aún no tiene oferta ni clientes (necesita validación de oferta, no automatización).
- Empresas con CRM complejo, equipo comercial o requisitos de compliance específicos (salud, finanzas reguladas, legal) sin revisión propia.
- Quien espera que el pack genere clientes por sí solo.

**Señal de compra:** "Sé que debería sistematizar esto, pero no tengo tiempo de construirlo."

## 3. Promesa prudente (sin garantías)

**Promesa central:**
> Instala en un fin de semana los flujos operativos que hoy haces a mano — onboarding, seguimiento, testimonios y recordatorios — con plantillas probadas y guías paso a paso, sin contratar a nadie y sin construir desde cero.

**Lo que sí promete:**
- Plantillas importables (n8n/Make), base de Notion lista para duplicar y textos de email editables.
- Instalación guiada con checklists y vídeos cortos / guías escritas.
- Menos tareas manuales repetitivas si el comprador completa la instalación y usa los flujos.
- Orden y consistencia en la experiencia del cliente.

**Lo que NO promete (decirlo explícitamente en landing y checkout):**
- No garantiza ingresos, clientes, ventas, tasa de respuesta, asistencia a sesiones ni testimonios.
- No sustituye oferta, ventas, marketing ni criterio profesional.
- Resultados dependen de oferta, audiencia, uso real y herramientas de terceros.
- No es asesoramiento legal, fiscal, médico ni de privacidad; el comprador debe revisar consentimientos y normativa aplicable (p. ej., email marketing, grabaciones, datos de clientes).

Lenguaje prohibido en copy: "garantizado", "en piloto automático", "mientras duermes", cifras de ingresos sin prueba, urgencia falsa, contadores inventados.

## 4. Módulos y workflows

Formato de cada módulo: objetivo, disparador, pasos automatizados, plantilla entregada, texto editable, tiempo estimado de instalación, fallo típico y arreglo.

### Módulo 0 — Setup base (30–45 min)
- Mapa del sistema en una página: qué flujo hace qué y dónde viven los datos.
- Base de Notion "Client Ops Hub": Clients, Leads, Sessions, Testimonials, Tasks (vistas y estados predefinidos).
- Convenciones: etiquetas, estados del cliente (Lead → Booked → Onboarded → Active → Completed → Alumni), campos mínimos.
- Checklist de cuentas y permisos: email, calendario, n8n o Make, Notion, formulario de intake.
- Regla de oro: probar cada flujo con un cliente ficticio antes de usarlo con clientes reales.

### Módulo 1 — Onboarding de cliente nuevo
- **Disparador:** pago confirmado o sesión agendada (según stack del comprador).
- **Flujo:** crear ficha en Notion → enviar email de bienvenida con próximos pasos → enviar formulario de intake → crear tarea de revisión → email de confirmación al recibir intake → recordatorio si no responde en 48 h.
- **Entregables:** workflow importable, 3 emails (bienvenida, intake, recordatorio suave), plantilla de intake, checklist de onboarding.
- **Valor percibido:** primera impresión profesional sin perseguir al cliente por DM.

### Módulo 2 — Nurture de leads que no agendaron
- **Disparador:** lead entra por formulario / lead magnet / llamada de descubrimiento sin compra.
- **Flujo:** registro en Notion → secuencia corta de 4 emails en 10–14 días (valor, objeción frecuente, prueba social con permiso, invitación clara a agendar) → pausa automática si agenda o responde → tarea de seguimiento manual opcional al final.
- **Entregables:** workflow, 4 emails editables con variantes de asunto, reglas de pausa/salida, nota de consentimiento y baja (unsubscribe) según proveedor de email.
- **Guardarraíl:** solo contactos con base legal/consentimiento según jurisdicción y proveedor; nada de listas compradas ni spam.

### Módulo 3 — Recordatorios de sesiones y reducción de no-shows operativos
- **Disparador:** sesión creada en calendario.
- **Flujo:** confirmación inmediata → recordatorio 24 h antes (con enlace y preparación) → recordatorio 1 h antes → si cancela/reagenda, actualizar estado en Notion → email post-sesión con resumen y siguiente paso (plantilla manual asistida, no IA obligatoria).
- **Entregables:** workflow, 4 plantillas (confirmación, 24 h, 1 h, post-sesión), política de cancelación editable (texto base, revisión legal a cargo del comprador).
- **Nota prudente:** puede ayudar a la organización y asistencia; no se garantiza reducción de no-shows.

### Módulo 4 — Testimonios y prueba social
- **Disparador:** hito alcanzado o programa completado (manual o por estado en Notion).
- **Flujo:** email de petición en el momento adecuado → formulario corto (antes/después, resultado percibido, permiso de uso) → registro en Notion → recordatorio único a los 5 días → tarea para publicar/responder → email de agradecimiento.
- **Entregables:** workflow, 3 emails, formulario de testimonio, campos de permiso (nombre/foto/cita anónima), checklist de publicación ética.
- **Guardarraíl:** nunca inventar, editar el sentido ni publicar sin permiso explícito; cumplir normas de publicidad/testimonios aplicables.

### Módulo 5 (bonus, solo tier superior) — Reactivación y alumni
- Secuencia breve para clientes anteriores: check-in genuino, recurso útil, invitación a sesión de revisión.
- Workflow de cumpleaños/aniversario de inicio (opcional, solo si el comprador ya recoge el dato con permiso).
- Plantilla de "win-back" sin presión ni descuentos agresivos por defecto.

### Módulo 6 (bonus, solo tier superior) — Mini dashboard operativo
- Vista Notion: leads sin seguimiento, sesiones de la semana, onboardings incompletos, testimonios pendientes.
- Revisión semanal de 15 min: checklist imprimible.
- Sin BI complejo: claridad operativa, no analítica vanidosa.

## 5. Stack técnico

**Principio:** dos rutas equivalentes, mismo resultado. El comprador elige una; no mantener dos productos distintos, solo dos versiones del mismo workflow.

| Capa | Ruta A (recomendada para coste) | Ruta B (recomendada para facilidad) |
|---|---|---|
| Automatización | n8n (cloud o self-hosted) | Make |
| Base operativa | Notion (plantilla duplicable) | Notion (misma plantilla) |
| Email | Proveedor del comprador: Gmail/Google Workspace, Outlook o su ESP (ConvertKit/Kit, MailerLite, etc.) vía nodo/API disponible | Igual |
| Agenda | Calendly / Acuity / Google Calendar (webhook o polling según plan) | Igual |
| Formularios | Tally / Typeform / Google Forms / formulario de Notion según caso | Igual |
| Pago (disparador opcional) | Stripe / PayPal webhook | Igual |

**Decisiones para poco mantenimiento:**
- Evitar dependencias frágiles: nada de scraping, APIs no oficiales ni trucos que se rompan cada mes.
- Cada workflow con: versión, fecha, changelog breve y "qué hacer si falla" (reintento, revisión de credenciales, ejecución manual).
- Variables claramente marcadas: `{{YOUR_NAME}}`, `{{BOOKING_LINK}}`, `{{SUPPORT_EMAIL}}`, etc. Nada de datos reales de ejemplo.
- Documentar límites de planes gratuitos de terceros sin prometer que seguirán gratis; el coste de herramientas es del comprador y se declara antes de comprar.
- No alojar datos de clientes del comprador: el sistema vive en sus cuentas. Esto reduce soporte, privacidad y responsabilidad.

## 6. Instalación guiada

- **Ruta rápida (core):** 4 workflows en orden: Setup → Onboarding → Recordatorios → Testimonios → Nurture. Estimación honesta: 2–4 horas totales repartidas, no "10 minutos".
- Cada módulo: 1) vídeo corto o guía visual paso a paso, 2) checklist marcable, 3) prueba con datos ficticios, 4) errores frecuentes.
- Quick-start de 1 página: "Si solo instalas uno, instala Onboarding."
- Nomenclatura consistente de workflows y campos para que soporte (FAQ) sea reutilizable.
- Actualizaciones: correcciones de plantillas incluidas durante 12 meses en tiers de pago único, salvo cambio mayor de versión (definir antes de vender).

## 7. Soporte cerrado (clave para pasividad)

**Incluido:**
- FAQ y base de conocimiento buscable (errores típicos, credenciales, webhooks).
- Soporte por email asíncrono con alcance definido: dudas de instalación de las plantillas tal como se entregan.
- Tiempo de respuesta objetivo declarado (p. ej., 2–3 días laborables), sin prometer 24/7.

**No incluido (explícito antes de compra):**
- Instalación hecha por nosotros, personalización a medida, migración de CRM, copywriting personalizado, consultoría de negocio.
- Soporte sobre herramientas de terceros fuera de los flujos entregados.
- Llamadas ilimitadas, Slack/WhatsApp, urgencias.

**Mecanismos anti-soporte infinito:**
- Formulario de soporte que exige: módulo, paso, captura/error exacto, qué probó. Sin eso, respuesta plantilla pidiendo datos.
- Respuestas plantilla y artículos FAQ que se crean una vez por cada duda repetida.
- Ventana de soporte: p. ej., 90 días desde compra para dudas de instalación; acceso al material permanente según licencia. Definirlo en términos antes de vender.
- Reembolso: política clara y limitada (p. ej., 14 días si no puede instalar siguiendo la guía y lo documenta), revisada frente a normativa de consumo y plataforma de venta. Evitar "garantía total sin preguntas" si genera abuso; evitar también letra pequeña abusiva.

## 8. Precios: 49 / 79 / 99 USD

Se mantiene la escalera 49/79/99 como hipótesis de validación; es coherente con producto digital de nicho, compra impulsiva-considerada y bajo soporte. Ajuste solo con datos de validación (conversión, objeciones, soporte real).

| Tier | Precio | Incluye | Rol |
|---|---:|---|---|
| **Starter** | **$49** | Setup base + Onboarding + Recordatorios + Notion hub + emails de esos módulos + FAQ | Entrada; resuelve el dolor más inmediato |
| **Pro** ⭐ | **$79** | Todo Starter + Nurture + Testimonios + guías completas + actualizaciones 12 meses + soporte email 90 días | Tier principal esperado; mejor valor |
| **Complete** | **$99** | Todo Pro + Reactivación/Alumni + Mini dashboard + revisión semanal + variantes de emails (asuntos/tonos) + checklist de lanzamiento del sistema | Ancla de valor; para quien quiere el sistema entero |

**Justificación:**
- $49 reduce fricción sin parecer "curso barato genérico"; $79 es el precio objetivo (comparable a 1 hora de VA o a una sesión parcial); $99 ancla y captura a quien valora completitud sin disparar expectativas de servicio personalizado.
- No subir a $149+ en v1: exigiría más prueba social, más soporte y más promesa de la que conviene para un activo pasivo.
- No bajar de $49 en v1: atrae compradores con más soporte por dólar y devalúa plantillas operativas.
- Precio en USD, impuestos/plataforma según canal de venta (Gumroad/Lemon Squeezy/Stripe + entrega digital). Declarar que herramientas de terceros pueden tener coste propio.
- Descuento de lanzamiento solo si es real y con fecha; nada de precio tachado inventado. Validar primero a precio completo o con lista de espera.

**Licencia:** uso para un negocio propio; no reventa, no compartir plantillas, no uso para clientes de agencia salvo licencia extendida futura (posible upsell, ver §9).

## 9. Upsells y expansión (sin convertirlo en agencia)

Solo upsells digitales / asíncronos, en orden de menor a mayor mantenimiento:

1. **Order bump ($19–29):** "Email Swipe Add-On" — variantes extra de asuntos y tonos (directo/cálido) para los 4 módulos.
2. **Licencia Agency/Team ($79–129 extra):** uso con equipo o clientes propios, sin soporte a terceros. Solo si hay demanda real.
3. **Pack vertical ($49–79):** versión adaptada por nicho (business coaches, health coaches sin claims médicos, consultores B2B) reutilizando el 80% del core.
4. **Actualización anual opcional ($29/año):** nuevas versiones y workflows; solo si el mantenimiento real lo justifica. No prometer cadencia que obligue.
5. **Auditoría asíncrona limitada (precio alto, cupo cerrado):** revisión grabada de su instalación. Solo si se quiere ingreso extra puntual; es lo menos pasivo, mantener fuera de v1 o con cupo muy estricto.

Evitar: comunidad con presencia diaria, coaching grupal semanal, done-for-you, retainers. Rompen el objetivo de poco mantenimiento.

## 10. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Compradores sin oferta/clientes piden resultados | Reembolsos, malas reseñas | "No es para ti si…" en landing; promesa operativa, no de ingresos |
| Soporte se come el tiempo | Deja de ser pasivo | Soporte cerrado, FAQ, formulario con datos obligatorios, ventana 90 días, sin llamadas |
| Cambios en n8n/Make/Notion/APIs | Workflows rotos | Solo integraciones oficiales/estables; versionado y changelog; prueba trimestral ligera de flujos core |
| Costes de herramientas de terceros sorprenden | Reembolsos, quejas | Declarar costes posibles antes de compra; ruta con planes gratuitos cuando sea viable, sin garantizarlos |
| Privacidad / spam / testimonios | Riesgo legal y reputacional | Consentimiento, unsubscribe, permiso de testimonio, aviso de revisar normativa; datos en cuentas del comprador |
| Piratería / compartir plantillas | Pérdida de ventas | Licencia clara, entrega por plataforma, marca de agua ligera en PDFs si aplica; no invertir en DRM agresivo en v1 |
| Mercado saturado de "AI automations" genéricas | Baja conversión | Posicionar en operaciones de coaching concretas (onboarding/testimonios), no en IA genérica; ejemplos específicos |
| Dependencia de un solo canal (SEO/ads) | Ventas irregulares | Validar con lista de espera y partners/afiliados de nicho; contenido evergreen reutilizable |
| Expectativas de personalización | Soporte infinito | Alcance escrito en landing, checkout y email de bienvenida |
| Reembolsos abusivos | Margen y moral | Política clara, justa y conforme a plataforma/normativa; registrar motivos para mejorar el producto |

## 11. Validación antes de construir todo

1. Landing de validación (archivo HTML adjunto) con CTA de lista de interés / respuesta por email, sin cobrar todavía.
2. Señales mínimas a buscar: respuestas cualitativas de coaches/consultores reales, clics en tier Pro, objeciones repetidas (precio, stack, tiempo de instalación).
3. Construir primero Onboarding + Recordatorios (dolor inmediato), luego Testimonios y Nurture.
4. Beta cerrada pequeña (5–10 personas) a cambio de feedback de instalación, sin prometer resultados; corregir guías donde se atasquen.
5. Lanzar v1 solo cuando la instalación sin ayuda esté probada por alguien que no sea el autor.

**Métricas a vigilar (sin obsesión):** conversión landing→interés, interés→compra, reembolsos y motivo, tickets de soporte por venta, tiempo de soporte semanal. Si el soporte supera el umbral definido, se sube precio, se estrecha alcance o se pausa venta.

## 12. Entregables v1 (checklist de producción)

- [ ] Notion Client Ops Hub duplicable + guía de campos/estados
- [ ] Workflows n8n (4 core) + equivalentes Make, versionados
- [ ] Emails editables por módulo (texto plano + variantes de asunto en Complete)
- [ ] Guías de instalación por módulo + checklist de prueba con datos ficticios
- [ ] FAQ inicial (10–15 errores típicos) y formulario de soporte
- [ ] Página de ventas, checkout, términos/licencia/reembolso revisados
- [ ] Email de bienvenida con alcance de soporte y orden de instalación

---

*Documento interno de planificación. No es asesoramiento legal, fiscal ni financiero. Revisar términos, privacidad, email marketing y testimonios con normativa aplicable antes de vender.*
