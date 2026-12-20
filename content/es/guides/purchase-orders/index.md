---
title: Guía de órdenes de compra
area: purchase-orders
order: 10
source-hash: 970810c95d82
---

Esta guía muestra cómo comprar activos y artículos con una orden de compra: crea la orden, añade lo que compra, la envía para
aprobación cuando se aplica una política, registra la confirmación del proveedor y recibe la mercancía en la ubicación de destino.
Las [solicitudes de activos](../../topics/ai_assetrequest.md) aprobadas crean órdenes de compra por sí mismas; en ese caso usted
sigue a partir de la confirmación del proveedor. Los detalles de referencia están en
[Órdenes de compra](../../topics/ai_purchaseorder.md).

## Véalo en dos minutos {#video}

![Las órdenes de compra en dos minutos: crear una orden, añadir lo que compra, aprobación y confirmación del proveedor, recibir los activos](video/purchase-orders.webm)

## Antes de empezar {#before}

- Las órdenes de compra están en el grupo **Suministro** del mapa del sitio: abra **Órdenes de compra**.
- El proveedor debe existir como empresa, y la ubicación de destino como [ubicación](../../topics/ai_location.md).
- Lo que compra debe existir como [grupo](../../topics/ai_group.md): un grupo de tipo *Activos* para activos que recibe uno a uno,
  con número de serie; un grupo de tipo *Elementos* para inventario que recibe como cantidad. El precio unitario y los datos de
  garantía del grupo se copian en la orden.
- Si las compras deben aprobarse, tiene que existir una [política de aprobación](../../topics/ai_approvalpolicy.md) para el
  proceso *Compras*. Vea la [Guía de aprobaciones](../approvals/index.md#policy).

![La vista Órdenes de compra abiertas](img/purchase-orders.png)

La lista se abre en **Órdenes de compra abiertas**. Otras vistas le ayudan a seguir el trabajo: **Pendiente de aprobación**,
**En espera de confirmación del proveedor**, **Entrega pendiente**, **Órdenes de compra retrasadas** (órdenes abiertas cuya fecha
**Esperado el** ya ha pasado), **Órdenes de compra totalmente recibidas** y **Órdenes de compra rechazadas**.

## Crear una orden de compra {#create}

1. En **Órdenes de compra**, seleccione **Nuevo**.
2. Rellene:
   - **Proveedor** – la empresa a la que compra; los activos recibidos lo toman como su proveedor;
   - **Enviar a la ubicación** – dónde entrega el proveedor; los activos y artículos recibidos se colocan aquí, y decide la
     política de aprobación;
   - **Esperado el** – cuándo espera la entrega;
   - si quiere, **Modo de envío** – las condiciones de entrega acordadas con el proveedor (Incoterms).
3. Seleccione **Guardar**. La orden recibe su número, por ejemplo *AIPO-00001112*.

![Una nueva orden de compra en la etapa Crear Orden de compra](img/new-purchase-order.png)

**Proveedor** y **Enviar a la ubicación** no se pueden cambiar después de guardar por primera vez. **Modo de envío** se bloquea
en cuanto la orden se envía para aprobación o el proveedor la confirma.

## Añadir lo que compra {#lines}

La pestaña **General** tiene dos cuadrículas: **Activos** y **Artículos**. Cada fila es un grupo que compra.

1. En **Activos** (o **Artículos**), seleccione **Nuevo**. <!-- CHECK: exact label of the subgrid's add button (New / + New Purchase Order Item) -->
2. Elija el **Grupo**. El tipo de grupo, el **Precio unitario** y los datos de garantía se rellenan a partir del grupo.
3. Introduzca la **Cantidad ordenada**. Para los artículos se admiten decimales y el **Precio unitario** es obligatorio.
4. Para los activos, si quiere, rellene:
   - **Centro de costes** y **Tipo de transacción** – pasan al coste de adquisición de cada activo recibido;
   - **Tiene garantía**, con **Duración de la garantía (en meses)** y **Proveedor de servicios de garantía** – se crea una
     garantía cuando se recibe el primer activo; vea
     [Garantías desde pedidos de compra](../../topics/ai_warranty.md#from-purchase-orders);
   - los datos de la factura (**Fecha de factura**, **Número de factura**, **Enlace a la factura**) – cada activo recibido de la
     línea los toma.
5. Seleccione **Guardar y cerrar**.

**Importe total** es el **Precio unitario** por la cantidad ordenada. El encabezado de la orden suma **Cantidad ordenada**,
**Cantidad recibida** e **Importe total** de todas sus líneas.

![Una orden de compra con los totales del encabezado, las etapas y las líneas de activos](img/purchase-order.png)

Seleccione una fila en **Activos** o **Artículos** para abrir esa línea.

![Una línea de orden de compra: grupo, cantidad, precio y categoría](img/purchase-order-item.png)

Solo puede añadir líneas hasta que la orden se envía para aprobación o el proveedor la confirma. Después, la aplicación muestra
*No puede agregar más elementos.*

## Enviar para aprobación {#approval}

La aplicación elige la política de aprobación por sí misma, a partir de la ubicación de destino y las categorías de las líneas;
vuelve a comprobarlo cuando añade líneas. Cuando se aplica una, se rellena **Política de aprobación**, **Sujeto de aprobación** es
*Sí* y la orden pasa por la **Etapa De Aprobación** antes de la confirmación del proveedor. Sin política, la orden va directamente
a **Confirmación Del Proveedor**.

Para enviar la orden, ponga **Enviar para aprobación** en *Sí* en la **Etapa De Aprobación** y confirme. Los aprobadores, las
respuestas y los estados se explican en la [Guía de aprobaciones](../approvals/index.md#send). La pestaña **Aprobadores** de la
orden muestra a quién se preguntó y qué respondió.

Una orden rechazada o con tiempo agotado se cancela.

## Registrar la confirmación del proveedor {#confirm}

Cuando el proveedor acepta la orden:

1. En la barra del proceso de negocio, seleccione **Siguiente fase** hasta que **Confirmación Del Proveedor** esté activa:
   después de la aprobación, o directamente desde **Crear Ordenes De Compras** cuando no se aplica ninguna política.
   <!-- CHECK: whether the stage moves by itself after the approval, or the user selects Next Stage -->

2. Ponga **Confirmado por proveedor** en *Sí* y confirme la pregunta *¿La orden está confirmada por el proveedor?*

![La etapa Confirmación del proveedor de una orden de compra](img/vendor-confirmation.png)

Después, la orden se prepara para la recepción:

- para cada línea de activos, una línea de recepción por cada unidad pedida;
- para cada línea de artículos, un [movimiento de elementos](../../topics/ai_itemmovement.md) entrante en la ubicación de
  destino, con **Esperado el** como fecha solicitada. El [artículo](../../topics/ai_item.md) se crea en la ubicación si aún no
  existe allí.

La barra del proceso de negocio solo avanza. No puede volver a una etapa anterior.

## Recibir activos {#receive-assets}

Los activos se reciben uno a uno, cada uno con su número de serie.

1. Abra la orden de compra y seleccione la fila del activo en **Activos**.
2. En **Líneas**, introduzca el **Número de serie** de un activo entregado.
3. Marque **Recibida** y guarde.

![La cuadrícula Líneas de una línea de orden de compra, lista para los números de serie](img/receive-lines.png)

El activo se crea en la ubicación de destino, en el grupo y la categoría de la línea, con el proveedor, el número de serie, el
precio de compra y los datos de la factura. Su coste de adquisición se registra como una
[transacción](../../topics/ai_cost.md#automatic), y su garantía se crea o se vincula. La línea recibida queda vinculada al nuevo
**Activo** y ya no se puede cambiar.
<!-- CHECK: the asset is created by a Power Automate flow (PO - PO Line Received Create Asset); say "after a moment" if it isn't immediate -->

Un número de serie debe ser único: no se puede guardar si otro activo u otra línea de orden ya lo tiene. Vea
[Números de serie](../../topics/ai_asset.md#serial-number).

## Recibir artículos {#receive-items}

1. Abra la orden de compra y seleccione la fila del artículo en **Artículos**.
2. Abra su **Movimiento de artículos**.
3. Introduzca la **Cantidad a recibir** y seleccione **Confirmar**. Puede recibir por partes.

La cantidad se suma al inventario del artículo en la ubicación de destino. Más en
[Movimientos de elementos](../../topics/ai_itemmovement.md#receive).
<!-- CHECK: no purchase order with item lines in dev-ai; walk through once and add a screenshot -->

## Seguir el estado {#status}

El encabezado muestra **Estado de la orden**, **Cantidad ordenada**, **Cantidad recibida** e **Importe total**.

| Estado de la orden | Significa |
|---|---|
| **Abierto** | la orden está en curso: se está creando, aprobando, confirmando o recibiendo |
| **Entregado** | se han recibido todos los activos y artículos; **Completamente recibida** es *Sí* y **Entregado el** muestra la fecha |
| **Cancelada** | la aprobación se rechazó o se agotó el tiempo |

Una orden entregada o cancelada pasa a ser de solo lectura. Si la orden procede de una solicitud de activo, las líneas de la
solicitud se completan cuando se reciben los activos.

![Una orden de compra entregada](img/delivered-order.png)

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **Enviar para aprobación** o **Confirmado por proveedor** no está disponible | Añada primero al menos una línea. Ambos pasan a estar disponibles en cuanto la orden tiene una línea. |
| *No puede agregar más elementos.* | La orden se ha enviado para aprobación o el proveedor la ha confirmado. Cree una nueva orden de compra para el resto. |
| *No puede agregar líneas directamente.* | Las líneas de recepción las crea la confirmación del proveedor. Active **Confirmado por proveedor** en lugar de añadir líneas a mano. |
| No hay **Etapa De Aprobación** aunque las compras necesitan aprobación | Ninguna política coincide con la ubicación de destino y las categorías. Revise la política como se indica en la [Guía de aprobaciones](../approvals/index.md#troubleshooting). |
| **No se encontraron aprobadores** | **Enviar para aprobación** vuelve a *No*. Corrija los aprobadores de la política y envíe de nuevo. |
| No hay líneas de recepción después de la confirmación del proveedor | Espere un momento y actualice el formulario: las líneas y los movimientos de elementos se crean en segundo plano. |
| No se puede guardar una línea recibida | El número de serie ya lo usa otro activo u otra línea de orden. Compruebe el número de serie con el proveedor. |
| La orden sigue **Abierto** después de la última entrega | Aún no se ha recibido una línea de activo o un movimiento de elementos. Compare **Cantidad ordenada** con **Cantidad recibida**. |
