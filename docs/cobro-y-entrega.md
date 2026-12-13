# Decisión de cobro y entrega — CoachOps

**Estado:** decisión preparada, **sin configurar pagos, sin crear cuentas y sin cobrar**.  
**Precios hipótesis:** Starter 49 $, Pro 79 $, Complete 99 $, fallback 37 $ si no convierte.

## Recomendación

Usar un **Merchant of Record (MoR)** para vender a coaches/consultores fuera de España sin convertir cada venta en gestión fiscal manual.

Orden recomendado:

1. **Stripe Managed Payments**, si la cuenta/vendedor es elegible para CoachOps y el producto digital encaja. Mantiene checkout Stripe y traslada gran parte de impuestos del comprador al MoR.
2. **Paddle**, si Stripe Managed Payments no acepta el caso o la elegibilidad tarda. MoR maduro para software/productos digitales.
3. **Gumroad**, para validación rápida/marketplace Discover si prima velocidad sobre margen y control de marca.

No empezar con Stripe directo salvo que asesoría confirme vendedor, IGIC/IVA/OSS, facturación y sales tax. Stripe directo es más barato en comisión, pero deja impuestos, facturas y cumplimiento del lado de Octavio/AQIA.

## Comparativa operativa

| Ruta | Ventaja | Coste orientativo a revisar antes de activar | Riesgo / fricción |
|---|---|---|---|
| Stripe Managed Payments | Checkout Stripe, MoR, buena experiencia, webhooks conocidos | Comisión Stripe + recargo MoR; verificar tarifa vigente y elegibilidad | Elegibilidad, categoría de producto, vendedor fiscal y país |
| Paddle | MoR pensado para software/digital, impuestos y chargebacks gestionados | Porcentaje + fijo por transacción; verificar tarifa vigente | Aprobación de cuenta/producto, payouts y soporte al comprador |
| Gumroad | Alta rápida, entrega digital y Discover | Comisión mayor; Discover mucho mayor | Menos control de marca/checkout, margen menor, dependencia marketplace |

Las comisiones cambian: confirmar en la cuenta oficial antes de fijar precio final. No publicar precios netos prometidos sin recalcular impuestos, conversión de divisa, reembolsos y chargebacks.

## Decisión fiscal previa

Antes de activar cualquier checkout, Octavio debe confirmar con asesoría:

- Vendedor: AQIA SL, Octavio como autónomo u otra entidad.
- Tratamiento Canarias/IGIC frente a IVA peninsular/UE y ventas a EE. UU.
- Si el MoR emite factura al comprador y qué factura/recibo recibe el vendedor para contabilidad.
- Reembolsos, garantía, derecho de desistimiento en producto digital y consentimiento de entrega inmediata.
- Licencia: uso propio, sin reventa/PLR, límites de soporte y actualizaciones.

## Flujo técnico cuando se apruebe

```text
Landing Vercel empresa
  └─ botón checkout del MoR
       └─ pago aprobado
            ├─ MoR entrega acceso/archivo si se usa su entrega nativa
            └─ webhook firmado → API SiteGround
                   ├─ verificar firma e idempotencia
                   ├─ guardar pedido/evento en PostgreSQL
                   ├─ crear/actualizar licencia
                   └─ enviar email de entrega con Resend
```

Reglas:

- Nunca confiar solo en la página de gracias: la fuente de verdad es webhook firmado o consulta al proveedor.
- Guardar `provider`, `provider_order_id`, `provider_event_id`, email, plan, importe, moneda, estado y payload mínimo necesario.
- Idempotencia obligatoria: el mismo webhook repetido no crea dos licencias ni reenvía entrega salvo reintento controlado.
- Reembolsos/chargebacks deben revocar o suspender licencia y acceso a actualizaciones.
- No guardar datos de tarjeta. Solo referencias del proveedor.
- Entrega inicial simple: ZIP/producto versionado + enlace Notion duplicable + instrucciones. Enlaces firmados/caducables si se sirve desde infraestructura propia.
- Separar email transaccional de entrega y email marketing; consentimientos distintos.

## Eventos mínimos a soportar

| Evento | Acción |
|---|---|
| Pago completado | Crear pedido pagado, licencia activa, enviar entrega |
| Pago fallido | Registrar evento, no entregar |
| Reembolso total | Marcar pedido reembolsado, suspender licencia |
| Reembolso parcial | Registrar y decidir manualmente si afecta acceso |
| Chargeback/disputa | Suspender licencia, alertar a Octavio |
| Suscripción cancelada | Solo si se vende suscripción en el futuro; no aplicar a pago único |
| Actualización de email del comprador | Verificar identidad antes de reenviar licencia |

## Variables futuras

Solo en API/servidor, nunca en Vercel cliente:

```dotenv
PAYMENT_PROVIDER=stripe_managed_payments
PAYMENT_WEBHOOK_SECRET=<secreto>
DELIVERY_SIGNING_SECRET=<secreto-largo-aleatorio>
SUPPORT_EMAIL=hello@coachops.example.com
PRODUCT_DOWNLOAD_URL=<url-privada-o-firmada>
NOTION_DUPLICATE_URL=<enlace-probado>
```

Si se elige Paddle o Gumroad, cambiar `PAYMENT_PROVIDER` y el secreto correspondiente; no mezclar webhooks de varios proveedores en producción sin rutas separadas y pruebas.

## Checklist antes de cobrar

- [ ] Vendedor fiscal y asesoría confirmados.
- [ ] Cuenta MoR aprobada a nombre correcto.
- [ ] Producto, precio, impuestos incluidos/excluidos y reembolso revisados.
- [ ] Make blueprints nativos recreados/exportados/reimportados y QA pasado.
- [ ] Notion duplicable probado en cuenta distinta.
- [ ] Webhook firmado probado en modo test/sandbox si el proveedor lo ofrece.
- [ ] Entrega, licencia, reembolso y chargeback probados con pedido ficticio.
- [ ] Email de entrega con SPF/DKIM/DMARC verificados.
- [ ] Soporte, licencia, privacidad y términos publicados.
- [ ] Octavio aprueba activar checkout real.

## Bloqueos que requieren a Octavio

- Elegir/confirmar vendedor fiscal y pasar revisión de asesoría.
- Crear/aprobar cuenta del MoR y datos bancarios/fiscales.
- Aprobar precios finales, reembolso, licencia y soporte.
- Probar Make/Notion reales antes de vender.
