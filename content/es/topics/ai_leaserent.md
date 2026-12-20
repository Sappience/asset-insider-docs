---
title: Arrendamiento y alquiler
keys: [ai_leaserent, ai_leaserentitem, ai_leaserentline, new_leaserent, ai_contract]
area: purchase-orders
order: 30
source-hash: f6e8dcada0d1
---

Un arrendamiento/alquiler registra activos que usted arrienda o alquila a otra parte, o que alquila a un cliente, con el contrato
y sus pagos.

## Contrato y sentido {#type}

- **Tipo de contrato** – *Arrendamiento* o *Alquiler*.
- **Tipo de arrendamiento/alquiler** – *En* (usted recibe los activos; un coste) o *Fuera* (usted alquila sus activos; un
  ingreso). Un arrendamiento es siempre *En*.
- **Arrendador** y **Arrendatario** – las dos partes; no pueden ser la misma.
- **Ubicación** – dónde se guardan o se entregan los activos.

El contrato se crea con el arrendamiento/alquiler cuando se guarda por primera vez.

## Líneas {#lines}

Añada un **Artículo de alquiler/arrendamiento** por grupo: **Grupo**, **Cantidad**, **Pago** y, si quiere, datos de garantía, un
centro de costes y un tipo de costo. Cada elemento recibe una **Línea de arrendamiento/alquiler** por unidad, donde rellena:

- **Activo existente** y **Activo** – cuando el activo ya está en Asset Insider (siempre al alquilarlo a otros);
- si no, **Nombre** y **Número de serie** del activo nuevo;
- en un arrendamiento: **Precio del activo**, **Anticipo**, **Costes capitalizados** y **Valor residual**.

## Las etapas {#stages}

| Etapa | Qué ocurre |
|---|---|
| **Crear arrendamiento/alquiler** | el contrato, sus elementos y sus líneas |
| **Etapa de aprobación** | solo si se aplica una política de aprobación |
| **Enviar** | cada línea tiene un activo o un número de serie; **Enviar** |
| **Contrato firmado** | el contrato está firmado; los activos se actualizan |
| **Etapa de entrega** | se entregan los activos |

Al alquilar a otros, **Enviar** reserva los activos; si uno no se puede reservar, el envío se deshace.

## Qué hace el contrato firmado {#signed}

- **Alquilar a otros** – cada activo pasa a la ubicación del arrendamiento/alquiler, *En tránsito*, con el arrendatario como
  empresa, responsable y **Arrendatario**.
- **Arrendar o alquilar de otros** – un activo existente recibe **Propiedad del activo** *Arrendamiento* o *Alquiler*; si no, se
  crea un activo nuevo con esa propiedad (y, en un arrendamiento, una garantía).

Cada activo queda vinculado al contrato, y el anticipo se registra como coste.

## Entrega y pagos {#delivery}

Marque **Entregado** en cada línea cuando llegue el activo: pasa a *Listo para usar* y queda libre. Cuando se han entregado todas
las líneas, el arrendamiento/alquiler se completa.

Los pagos periódicos se registran como costes cada día hasta la fecha de fin del contrato; después, el contrato termina. Los
activos no se devuelven solos al final: actualícelos con una transferencia o una acción rápida.

## Guías {#guides}

- [Guía de costes e ingresos](../guides/cost-revenue/index.md){#ai-leaserent-cost-revenue-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-leaserent-approvals-guide}
