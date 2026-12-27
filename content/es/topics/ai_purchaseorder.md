---
title: Órdenes de compra
keys: [ai_purchaseorder, ai_purchaseorderitem, ai_purchaseorderline, new_purchaseorder]
area: purchase-orders
order: 10
source-hash: 7f3cb78dea5b
---

Una orden de compra compra activos y artículos a un proveedor y los entrega en una ubicación. Abra las órdenes de compra desde
**Suministro → Órdenes de compra**.

## Para qué sirve {#purpose}

Una orden de compra sigue una compra desde la primera línea hasta la última entrega: qué se pide, a quién, por cuánto, quién lo
aprobó y qué ha llegado. Cuando llega la mercancía, la convierte en registros: cada activo recibe su número de serie, su
ubicación, su precio y su garantía, y cada artículo entra en el inventario. Nadie tiene que volver a escribir los mismos datos, y
nada de lo comprado falta en la lista de activos.

## Cuándo usarla {#use-cases}

- **Portátiles nuevos para una oficina** – usted pide diez portátiles a un proveedor. Cuando llegan, el almacén introduce diez
  números de serie y hay diez activos listos para entregar, cada uno con su precio, su factura y su garantía.
- **Repuestos para los SAI** – usted pide baterías y filtros como artículos. Aparecen en tránsito en el artículo hasta que alguien
  los recibe, así que los planificadores ven que el inventario está en camino.
- **Una compra cara** – las órdenes de un centro necesitan la aprobación de un responsable. La orden no puede ir al proveedor
  antes de tener la aprobación.
- **Una entrega por partes** – llegan seis de diez impresoras. Usted recibe las seis; la orden sigue abierta para las otras
  cuatro.
- **Una solicitud de activo aprobada** – la solicitud crea la orden por sí misma, una por proveedor, lista para recibir.

Use otra cosa cuando el activo o el inventario ya es suyo en otra ubicación ([orden de transferencia](ai_transferorder.md)), o
cuando una ubicación pide activos y aún no se ha decidido si se compran ([solicitud de activo](ai_assetrequest.md)).

Cómo hacerlo, paso a paso: [Guía de órdenes de compra](../guides/purchase-orders/index.md).

## Cómo funciona {#how-it-works}

Una orden tiene un proveedor y una ubicación de destino. Usted añade lo que compra como filas, consigue la aprobación si una
política la pide, confirma que el proveedor la aceptó y después la recibe pieza a pieza. La orden se cierra sola cuando ha llegado
todo.

### De dónde vienen las órdenes de compra {#create}

- **A mano** – usted elige el **Proveedor**, **Enviar a la ubicación** y la fecha en **Esperado el**, y añade **Activos** y
  **Artículos**. Paso a paso: [Crear una orden de compra](../guides/purchase-orders/index.md#create).
- **Desde una solicitud de activo** – cuando se envía una [solicitud de activo](ai_assetrequest.md), crea una orden por proveedor
  para sus líneas *Nueva compra*. La orden ya está aprobada y confirmada, porque la solicitud se aprobó. Tiene una fila con
  cantidad 1 por cada línea de la solicitud y se espera en la fecha de entrega de la solicitud.

### Las etapas {#stages}

| Etapa | Qué ocurre | Para seguir necesita |
|---|---|---|
| **Crear Orden de compra** | la orden y sus filas | proveedor, ubicación, fecha esperada y al menos una fila |
| **Etapa de aprobación** | solo si se aplica una política de aprobación | la aprobación |
| **Confirmación del proveedor** | usted confirma que el proveedor aceptó la orden | **Confirmado por proveedor** |
| **Etapa de recepción** | se reciben los activos y los artículos | todo recibido |

Una etapa no se puede devolver atrás.

### Aprobación {#approval}

Si se aplica una [política de aprobación](ai_approvalpolicy.md) a la ubicación de destino (y a la categoría), la orden muestra
**Sujeto de aprobación** y usted activa **Enviar para aprobación**. Una orden aprobada sigue hacia el proveedor. Una orden de
compra rechazada se cancela. Sin respuesta a tiempo también se cancela, salvo con aprobadores en paralelo: entonces sigue abierta
y puede enviarla de nuevo.

### Confirmación del proveedor {#confirmation}

Al confirmar que el proveedor aceptó la orden, se preparan las líneas de recepción:

- para los activos, una línea de orden de compra por cada unidad pedida;
- para los artículos, un [movimiento de elementos](ai_itemmovement.md) entrante en la ubicación de destino, que crea allí el
  [artículo](ai_item.md) si hace falta.

### Recepción {#receiving}

Los activos se reciben uno a uno, cada uno con su número de serie. Los artículos se reciben por cantidad, todos a la vez o por
partes. Ambos se pueden repartir entre varios días y personas. Vea [Recibir activos](#receive-assets) y
[Recibir artículos](#receive-items).

## Qué cambia {#effects}

| Cuándo | Qué ocurre |
|---|---|
| El proveedor confirma la orden | se crean las líneas de recepción; los artículos pedidos aparecen como **Cantidad en tránsito entrante**; el precio unitario de la orden pasa a ser el **Último precio de compra** del artículo |
| Se recibe un activo | se crea el activo, con su garantía y un coste de adquisición |
| Se reciben artículos | la cantidad se suma al inventario disponible |
| Se ha recibido todo | la orden queda recibida por completo y *Entregado*, y pasa a ser de solo lectura |
| La orden se rechaza, o los aprobadores secuenciales no responden a tiempo | la orden queda *Cancelada* y pasa a ser de solo lectura |

Si la orden procede de una solicitud de activo, cada línea de la solicitud recibe su activo y se completa en cuanto se recibe ese
activo.

### Entregada {#delivered}

Cuando se han recibido todos los activos y artículos, la orden de compra queda marcada como recibida por completo y *Entregado*, y
**Entregado el** toma la fecha de ese día. Si procedía de una solicitud de activo, las líneas de la solicitud se completan. No hay
que cerrar la orden a mano.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Supply Chain Manager**, **AI - Asset Insider Manager** | crean y cambian órdenes de compra |
| **AI - Purchasing Agent**, **AI - Warehouse Agent** | cambian órdenes existentes, por ejemplo las confirman y las reciben; no pueden crear órdenes |
| Aprobadores | aprueban o rechazan la orden, cuando una política de aprobación lo pide |
| **AI - Asset Manager**, **AI - Read-only** | ven las órdenes de compra |

## En detalle: la orden {#order-details}

### Proveedor y Enviar a la ubicación {#vendor-location}

El **Proveedor** es la empresa a la que compra; **Enviar a la ubicación** es adonde va la mercancía. La ubicación decide mucho más
que la dirección: qué política de aprobación se aplica, dónde se crean los activos y los artículos, y qué empresa y persona reciben
los activos. Ambos son obligatorios y no se pueden cambiar después de guardar. Si uno es incorrecto, cree una orden nueva.

La orden pertenece a la unidad de negocio de la ubicación de destino.

### Esperado el y Entregado el {#dates}

**Esperado el** es la fecha de entrega que acordó con el proveedor (obligatoria). Los movimientos de elementos entrantes la toman
como fecha solicitada, y la orden aparece en **Órdenes de compra retrasadas** cuando la fecha ha pasado y la orden sigue abierta.
**Entregado el** se rellena cuando se recibe la última pieza.

### Modo de envío {#shipping-method}

La condición de entrega acordada con el proveedor, como uno de los Incoterms: *EXW*, *FCA*, *CPT*, *CIP*, *DAT*, *DAP*, *DDP*,
*FAS*, *FOB*, *CFR* o *CIF*. Es informativa y no se puede cambiar una vez que la orden se envía para aprobación o el proveedor la
confirma.

### Datos de la factura {#invoice}

**Fecha de factura**, **Número de factura** y **Enlace a la factura** de la orden son solo de referencia: los activos recibidos
toman los datos de la factura de su fila de la orden.

### Totales del encabezado {#totals}

- **Cantidad ordenada** – todos los activos y artículos pedidos.
- **Cantidad recibida** – los activos recibidos más la cantidad de artículos recibida. Compárela con la cantidad ordenada para ver
  qué falta por llegar.
- **Importe total** – la suma de todas las filas, cantidad × precio unitario.

### Gastos, notas y documentos {#expenses}

La pestaña **Gastos** lista los [costes](ai_cost.md) registrados para la orden. Los costes de adquisición de sus activos aparecen
ahí a medida que se reciben. Guarde los presupuestos, las confirmaciones de pedido y los albaranes en **Notas y documentos**.

## En detalle: activos y artículos de la orden {#rows}

### Grupo {#group}

Lo que compra, como [grupo](ai_group.md#groups): un grupo de tipo *Activos* en **Activos**, un grupo de tipo *Artículos* en
**Artículos**. Rellena el precio unitario y, en los activos, la duración de la garantía y el proveedor de servicios de garantía
definidos en el grupo. Puede cambiarlos para esta orden.

### Cantidad ordenada {#ordered-quantity}

Cuánto compra. Los activos se piden en números enteros, porque cada uno pasa a ser un registro propio. Los artículos pueden tener
decimales, por ejemplo 2,5 litros.

### Precio unitario {#unit-price}

El precio de una unidad. En los artículos es obligatorio: con él se valora el inventario. En los activos es opcional, pero sin él
el activo no recibe precio de compra y no se registra ningún coste de adquisición.

### Centro de costes y Tipo de transacción {#pl-center}

Solo para activos. Se copian en el coste de adquisición de cada activo, así la compra aparece en el lugar correcto en sus informes
de costes y en su presupuesto. Vea [Centros de costes y tipos de transacción](ai_cost.md#setup).

### Garantía {#warranty}

Solo para activos. Marque **Tiene garantía** cuando los activos vienen con garantía; entonces la duración y el proveedor de
servicios de garantía son obligatorios. Puede añadir el documento de garantía o un enlace a él.

Todos los activos de la fila comparten una [garantía](ai_warranty.md#from-purchase-orders). Se crea cuando se recibe el primero de
ellos; a partir de entonces, los datos de garantía de la fila no se pueden cambiar. La garantía de cada activo empieza el día en
que se recibe, así que los portátiles que llegan un mes más tarde también quedan cubiertos un mes más.

### Datos de la factura de una fila {#row-invoice}

Cada activo de la fila recibe esta fecha, este número y este enlace de factura. Cuando una entrega viene con dos facturas, use dos
filas.

### Cuándo se pueden añadir filas {#adding}

Puede añadir activos y artículos hasta que la orden se envía para aprobación o el proveedor la confirma. Después, la aplicación
responde «No puede agregar más elementos.» Revise las filas antes de enviar la orden: después de *No se encontraron aprobadores*
puede enviarla de nuevo, pero no puede añadir filas.

Usted nunca añade líneas de orden de compra. La aplicación las crea, una por activo, cuando el proveedor confirma.

## En detalle: aprobación y confirmación {#approval-details}

### Qué política se aplica {#policy}

La política se elige para el proceso *Compras* al elegir la ubicación de destino, y se vuelve a comprobar al añadir filas. Una
política de la ubicación va antes que una global. Cuando todas las filas son de una misma categoría, va primero una política para
esa categoría; con varias categorías, solo cuentan las políticas sin categoría.

### Enviar para aprobación {#send}

Se puede activar en cuanto la orden tiene una fila. Los aprobadores ven el proveedor, la ubicación, la fecha, y los activos y
artículos con sus cantidades y precios. La pestaña **Aprobadores** muestra a quién se preguntó y qué respondió.

### Estado de aprobación {#approval-status}

| Estado de aprobación | Qué significa para la orden |
|---|---|
| *No enviado* | aún no se ha enviado; todavía puede cambiar las filas |
| *Enviado* | se ha preguntado a los aprobadores; la orden espera |
| *Aprobado* | se rellena la fecha de aprobación; la orden se puede confirmar |
| *Rechazado* | un aprobador dijo que no; la orden se cancela |
| *Tiempo agotado* | no hubo respuesta a tiempo; la orden se cancela o, con aprobadores en paralelo, puede enviarla de nuevo |
| *No se encontraron aprobadores* | la política no encontró a nadie a quien preguntar; corrija la política y envíe de nuevo |

### Confirmado por proveedor {#confirmed}

Actívelo cuando el proveedor haya aceptado la orden y responda a la pregunta «¿La orden está confirmada por el proveedor?». Está
disponible en cuanto la orden tiene una fila y, si hace falta aprobación, una vez aprobada. No se puede deshacer, porque crea las
líneas de recepción e indica a todos que el inventario está en camino.

### Estado de la orden {#order-status}

**Estado de la orden** muestra *Abierto*, *Entregado* o *Cancelada*. Una orden de compra entregada o cancelada pasa a ser de solo
lectura.

## En detalle: recepción {#receiving-details}

### Recibir activos {#receive-assets}

Los activos se reciben uno a uno. En cada línea de la orden de compra, introduzca el **Número de serie** y marque **Recibida**. El
activo se crea:

- en la ubicación de destino, con la empresa, las coordenadas y la unidad de negocio de la ubicación, y su persona principal como
  responsable;
- con el grupo, la categoría, el proveedor, el número de serie, el precio de compra y los datos de la factura;
- *Listo para usar*, con la foto del grupo si el grupo tiene una;
- con una garantía, si la fila la tiene, y un coste de adquisición con la fecha de ese día, si la fila tiene un precio.

El activo tarda un momento en aparecer en la línea. Una línea recibida no se puede cambiar: corrija el propio activo.

Paso a paso: [Recibir los activos](../guides/purchase-orders/index.md#receive-assets).

### Número de serie {#serial-number}

Debe ser único: no se acepta un número que ya pertenece a otro activo o a otra línea de orden. **Recibida** pasa a estar
disponible cuando se rellena. La vista **OC esperando N/S** lista las órdenes con líneas que aún no tienen número de serie. Vea
[Números de serie](ai_asset.md#serial-number).

### Recibir artículos {#receive-items}

Abra el movimiento de elementos, introduzca la **Cantidad a recibir** y seleccione **Confirmar**. Puede recibir por partes, pero
no más de lo que sigue en tránsito. Vea [Movimientos de artículos](ai_itemmovement.md#receive).

## En detalle: vistas {#views}

| Vista | Muestra |
|---|---|
| **Órdenes de compra abiertas** | todo lo que no está entregado ni cancelado |
| **Pendiente de aprobación** | enviadas, a la espera de los aprobadores |
| **En espera de confirmación del proveedor** | listas para la respuesta del proveedor |
| **Entrega pendiente** | confirmadas, sin recibir todo |
| **Órdenes de compra retrasadas** | abiertas, y la fecha esperada ha pasado |
| **Órdenes de compra totalmente recibidas** | entregadas por completo |
| **OC esperando N/S** | activos que aún no tienen número de serie |
| **Órdenes de compra rechazadas** | no aprobadas |

## Guías {#guides}

- [Guía de órdenes de compra](../guides/purchase-orders/index.md){#ai-purchaseorder-purchase-orders-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-purchaseorder-approvals-guide}
