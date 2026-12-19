---
title: Órdenes de compra
keys: [ai_purchaseorder, ai_purchaseorderitem, ai_purchaseorderline, new_purchaseorder]
area: purchase-orders
order: 10
source-hash: fc88f324b4e4
---

Una orden de compra compra activos y artículos a un proveedor y los entrega en una ubicación. Abra las órdenes de compra desde
**Suministro → Órdenes de compra**. Las [solicitudes de activos](ai_assetrequest.md) aprobadas crean órdenes de compra por sí
mismas.

## Crear una orden de compra {#create}

1. Abra **Órdenes de compra** y seleccione **Nuevo**.
2. Rellene **Proveedor**, **Enviar a la ubicación** y **Esperado el**; si quiere, también **Modo de envío** y los
   datos de la factura, solo como referencia: los activos recibidos toman los datos de la factura de su línea de la orden.
3. Seleccione **Guardar**.
4. Añada lo que compra:
   - **Activos** – un grupo de tipo *Activos*, la cantidad y el precio unitario;
   - **Elementos** – un grupo de tipo *Elementos*, la cantidad y el precio unitario.
   En cada línea puede añadir datos de garantía, un centro de costes y un tipo de costo.

## Las etapas {#stages}

| Etapa | Qué ocurre |
|---|---|
| **Crear Ordenes de compras** | la orden y sus líneas |
| **Etapa de aprobación** | solo si se aplica una política de aprobación |
| **Confirmación del proveedor** | confirme que el proveedor aceptó la orden |
| **Etapa de recepción** | reciba los activos y los artículos |

**Estado de la orden** muestra *Abierto*, *Entregado* o *Cancelada*. Una orden de compra entregada o cancelada pasa a ser de solo
lectura.

## Aprobación {#approval}

Si se aplica una [política de aprobación](ai_approvalpolicy.md) a la ubicación de destino (y a la categoría), active
**Enviar para aprobación**. Una orden de compra rechazada o con tiempo agotado se cancela.

## Confirmación del proveedor {#confirmation}

Al confirmar que el proveedor aceptó la orden, se preparan las líneas de recepción:

- para los activos, una línea de orden de compra por cada unidad pedida;
- para los artículos, un [movimiento de elementos](ai_itemmovement.md) entrante en la ubicación de destino, que crea allí el
  [artículo](ai_item.md) si hace falta.

## Recibir activos {#receive-assets}

Los activos se reciben uno a uno. En cada línea de la orden de compra, introduzca el **Número de serie** y marque **Recibida**. El
activo se crea en el acto:

- en la ubicación de destino, con la empresa de la ubicación y su contacto principal como responsable;
- con el grupo, la categoría, el proveedor, el número de serie, el precio de compra y los datos de la factura;
- con una garantía, si la línea la tiene, y un coste de adquisición.

Una línea recibida no se puede cambiar.

## Recibir artículos {#receive-items}

Abra el movimiento de elementos, introduzca la **Cantidad a recibir** y seleccione **Confirmar**. Puede recibir por partes. Vea
[Movimientos de elementos](ai_itemmovement.md#receive).

## Entregada {#delivered}

Cuando se han recibido todos los activos y artículos, la orden de compra queda marcada como recibida por completo y
**Entregado**, y se rellena su fecha de entrega. Si procedía de una solicitud de activo, las líneas de la solicitud se completan.

## Guías {#guides}

- [Guía de órdenes de compra](../guides/purchase-orders/index.md){#ai-purchaseorder-purchase-orders-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-purchaseorder-approvals-guide}
