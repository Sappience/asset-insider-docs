---
title: Guía de órdenes de transferencia
area: transfer-orders
order: 10
source-hash: 455b53d7add4
---

Esta guía muestra cómo mover activos e inventario de una ubicación a otra con una orden de transferencia: crea la orden, añade los
activos y los artículos, la envía para aprobación cuando se aplica una política, la envía y la recibe en el otro extremo. Los
detalles de referencia están en [Órdenes de transferencia](../../topics/ai_transferorder.md).

## Antes de empezar {#before}

- Necesita dos [ubicaciones](../../topics/ai_location.md) distintas: la que dejan los activos y la ubicación a la que van.
- La persona que recibe los activos debe estar vinculada a la ubicación de recepción; solo se puede elegir a esas personas.
- Los activos deben estar libres en la ubicación de envío: ni reservados ni en otra transacción. Vea
  [Disponibilidad, condición y reserva](../../topics/ai_asset.md#status).
- Los artículos se envían desde el inventario de la ubicación de envío. Compruebe antes su **Cantidad disponible**; vea
  [Cantidades](../../topics/ai_item.md#quantities).
- Para mover unos pocos activos a la vez, sin envío ni aprobación, una [transferencia rápida](../../topics/ai_quickmove.md) es
  más sencilla.

## Crear una orden de transferencia {#create}

1. Abra **Suministro → Órdenes de transferencia**.

   ![La lista Órdenes de transferencia](img/transfer-orders.png)

2. Seleccione **Nuevo** y rellene la etapa **Crear Orden De Transferencia**:
   - **Ubicación Desde** – de dónde salen los activos y los artículos;
   - **Ubicación a** – adónde van; debe ser distinta de **Ubicación Desde**;
   - **Responsable destino** – la persona que recibe los activos. Rellene antes **Ubicación a**: solo se puede elegir a personas
     vinculadas a ella.
3. Si quiere, añada **Empresa de transporte**, **Envío planificado**, **Recepción planificada** y **Modo de envío** (las
   condiciones de entrega, por ejemplo *EXW* o *DAP*).
4. Seleccione **Guardar**. Las ubicaciones y **Responsable destino** ya no se pueden cambiar después.

![Una nueva orden de transferencia: ubicaciones, responsable y datos del transporte](img/new-transfer-order.png)

**Envío planificado** y **Recepción planificada** solo sirven para planificar: en esas fechas no empieza nada por sí solo.

## Añadir activos y artículos {#lines}

La orden guardada muestra tres listas en la pestaña **General**: **Activos**, **Artículos salientes** y, después del envío,
**Artículos entrantes**.

1. En **Activos**, seleccione **Nuevo Línea de orden de transferencia** y elija el **Activo**. Solo se pueden elegir activos
   libres en **Ubicación Desde**. El activo queda reservado para la orden en cuanto se guarda la línea.
   <!-- CHECK: exact label of the add button in the Assets list (New Transfer Order Line?) -->
2. Repita para cada activo.
3. Para enviar inventario, seleccione **Nuevo Movimiento de artículos** en **Artículos salientes**, elija el **Artículo** e
   introduzca la **Cantidad**.
   <!-- CHECK: add button label and which fields the user fills in the item movement quick create (Group, Item, Quantity, dates) -->
4. El encabezado muestra **Activos asignados** y **Elementos asignados**.

![Una orden de transferencia con sus activos y artículos salientes](img/transfer-order-lines.png)

Puede añadir activos y artículos hasta que empieza el envío o hasta que la orden se envía para aprobación.

Para quitar un activo de la orden antes del envío, abra su línea, marque **Cancelar** y confirme. La línea se cancela y el activo
vuelve a estar libre. Una vez empezado el envío, las líneas no se pueden cancelar.

## Enviar para aprobación {#approval}

Las transferencias pueden tener dos [políticas de aprobación](../../topics/ai_approvalpolicy.md): una para la ubicación de envío y
otra para la ubicación de recepción. Se eligen automáticamente al elegir las ubicaciones y añadir activos; cuando todos los activos
son de una misma categoría, gana una política para esa categoría.

- Cuando se aplica una política, la orden pasa por la **Etapa De Aprobación**: **Política de aprobación en envío** y
  **Política de aprobación en recepción** muestran las políticas. Ponga **Enviar para aprobación** en *Sí* y confirme. Todo lo
  demás funciona como en [Enviar una transacción para aprobación](../approvals/index.md#send).
- Cuando no se aplica ninguna política, la orden no tiene **Etapa De Aprobación** y pasa directamente al envío.

Cuando todos han aprobado, **Estado** pasa a *Preparado*. Una orden rechazada o con tiempo agotado pasa a *Cancelada*, y sus
activos vuelven a estar libres. Con **No se encontraron aprobadores** puede enviarla de nuevo una vez corregidos los aprobadores.
<!-- CHECK: can Start Shipping be set while the approval is still Submitted, or only once the order is Prepared? -->

## Enviar {#ship}

1. Pase a la **Etapa De Envío** de la barra del proceso de negocio.
   <!-- CHECK: does the user select Next Stage, or does the bar move by itself after approval / when lines are added? -->
2. Ponga **Iniciar envío** en *Sí* y confirme «La orden está lista para el envío?». Cada línea de activo y cada artículo saliente
   pasa a **Listo para envío**, y ya no se pueden añadir más.

   ![La etapa de envío con Iniciar envío](img/shipping-stage.png)

3. Cuando un activo sale, abra su línea en **Activos** y ponga **Estado de línea** en *Enviado*. Guarde.

   ![Una línea de orden de transferencia: Estado de línea en Enviado](img/asset-line.png)

4. Confirme cada artículo saliente: ábralo desde **Artículos salientes** y confirme la cantidad. Sale del inventario disponible de
   **Ubicación Desde**. Vea [Enviar inventario](../../topics/ai_itemmovement.md#send).

Cuando todas las líneas de activo están en *Enviado* y todos los artículos salientes están confirmados, la orden pasa a
*Enviado*:

- **Enviado completamente** es *Sí* y **Fecha real de envío** muestra cuándo; cada línea recibe la misma fecha en
  **Enviado el**;
- los activos quedan *En tránsito*;
- los artículos salientes se completan y se crean los **Artículos entrantes** correspondientes para **Ubicación a**.

Las órdenes creadas a partir de una [solicitud de activo](../../topics/ai_assetrequest.md) aprobada empiezan el envío por sí
solas.

## Recibir {#receive}

La recepción empieza cuando la orden está en *Enviado*. Puede recibir por partes, línea a línea.

1. Cuando llega un activo, abra su línea en **Activos** y ponga **Estado de línea** en *Recibida*. Guarde. La línea recibe
   **Recibido el**, y el activo toma:
   - **Ubicación** = **Ubicación a**, y la empresa de esa ubicación;
   - **Responsable** = **Responsable destino**;
   - la disponibilidad *Listo para usar*.
2. Reciba cada artículo en **Artículos entrantes**: ábralo, introduzca la **Cantidad a recibir** y confirme. Vea
   [Recibir inventario](../../topics/ai_itemmovement.md#receive).

Cuando todas las líneas de activo están en *Recibida* y todos los artículos entrantes están completados, la orden pasa a
*Recibida*: **Completamente recibida** es *Sí*, **Fecha real de recepción** muestra cuándo, y la orden pasa a ser de solo
lectura.

![Una orden de transferencia recibida: activos recibidos y artículos entrantes](img/received-order.png)

Una línea no se puede devolver atrás una vez que está en *Enviado* o *Recibida*.

Si las dos ubicaciones pertenecen a unidades de negocio distintas, las personas de la unidad de negocio receptora también pueden
ver la orden.

## Seguir la orden {#follow}

**Estado** en el encabezado muestra en qué punto está la orden. Se establece automáticamente.

| Estado | Significa |
|---|---|
| **Solicitado** | creada; todavía se pueden añadir activos y artículos |
| **Preparado** | aprobada por todos los necesarios; lista para enviar |
| **Enviado** | todas las líneas de activo están enviadas y todos los artículos salientes confirmados; los activos están *En tránsito* |
| **Recibida** | todo ha llegado a **Ubicación a**; la orden es de solo lectura |
| **Cancelada** | la aprobación se rechazó o se agotó el tiempo; los activos vuelven a estar libres; la orden es de solo lectura |

La lista **Órdenes de transferencia** tiene vistas para seguir el trabajo, por ejemplo **Órdenes de transferencia abiertas**,
**Pendiente de aprobación**, **Recepción pendiente** y **Órdenes de transferencia retrasadas**: órdenes que siguen sin recibirse
un día después de su **Recepción planificada**.
<!-- CHECK: filters of the Open Transfer Orders, Pending Approval and Pending Receival views -->

La pestaña **Aprobadores** muestra a quién se pidió la aprobación, y **Gastos** los costes registrados en la orden (su total es
**Costes acumulados totales** en el encabezado).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| El activo no aparece en **Activos** | No está en **Ubicación Desde** o no está libre: está reservado o en otra transacción. Compruebe la ubicación y la disponibilidad del activo. |
| La persona no aparece en **Responsable destino** | Solo se puede elegir a personas vinculadas a **Ubicación a**. Vincule la persona a la ubicación o elija otra. |
| No se pueden añadir **Activos** ni **Artículos salientes** | El envío ha empezado o la orden se ha enviado para aprobación. Cree una segunda orden de transferencia para lo que falta. |
| No se puede confirmar un artículo saliente | No hay suficiente inventario disponible en **Ubicación Desde**. Reduzca la cantidad o espere a que haya inventario. |
| **Estado de línea** no se puede poner en *Recibida* | La orden aún no está en *Enviado*: primero envíe todas las líneas de activo y confirme todos los artículos salientes. |
| La orden sigue en *Enviado* | Una línea de activo no está en *Recibida*, o un artículo entrante no se ha recibido por completo. Revise ambas listas. |
| **No se encontraron aprobadores** o *Cancelada* después de la aprobación | Vea [Cuando algo sale mal](../approvals/index.md#troubleshooting) en la guía de aprobaciones. |
