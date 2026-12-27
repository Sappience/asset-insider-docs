---
title: Guía de solicitudes de activos
area: asset-requests
order: 10
source-hash: 16205f3fbbfa
---

Esta guía muestra cómo pedir activos nuevos o de reemplazo para una ubicación: crea una
[solicitud de activo](../../topics/ai_assetrequest.md), añade una línea por activo, la hace aprobar cuando se aplica una política,
elige cómo se cumple cada línea y la sigue hasta que llegan los activos. Después, la aplicación crea por usted las
[órdenes de compra](../../topics/ai_purchaseorder.md), las [órdenes de transferencia](../../topics/ai_transferorder.md) y las
[enajenaciones](../../topics/ai_disposal.md).

## Antes de empezar {#before}

- Sepa qué **Ubicación** recibe los activos y cuándo se necesitan.
- Sepa por qué los pide: *Crecimiento* para activos adicionales, o *Reemplazo* para activos que sustituyen a otros existentes.
- Si la solicitud está cubierta por un [presupuesto](../../topics/ai_budget.md), tenga el presupuesto a mano: las líneas se eligen
  entonces de sus líneas presupuestarias. Un presupuesto también puede crear las solicitudes por usted; vea
  [Solicitar y enajenar desde el presupuesto](../../topics/ai_budget.md#actions).
- Para elegir cómo se cumple una línea necesita el rol *AI - Asset Manager*, *AI - Supply Chain Manager* o
  *AI - Warehouse Manager*.
- Que la solicitud deba aprobarse depende de las [políticas de aprobación](../../topics/ai_approvalpolicy.md) para el proceso
  *Solicitud de activos*. Configúrelas como en la [Guía de aprobaciones](../approvals/index.md#policy).

## Crear una solicitud de activo {#create}

1. Abra **Suministro → Solicitudes de activos**.

   ![La lista Solicitudes de activos](img/asset-requests.png)

2. Seleccione **Nuevo** y rellene:
   - **Ubicación** – la ubicación que recibe los activos;
   - **Tipo de capital** – *Crecimiento* o *Reemplazo*;
   - **Fecha de entrega** – cuándo se necesitan los activos. Se copia en las líneas y en las órdenes de compra;
   - **Presupuestado** – márquelo cuando la solicitud está en un presupuesto y elija luego el **Presupuesto**.
3. Seleccione **Guardar**. La solicitud recibe su número (AIAR-…). La ubicación, el tipo de capital, Presupuestado y el presupuesto
   ya no se pueden cambiar después.

Cuando la ubicación tiene una política de aprobación que corresponde, **Política de aprobación** se rellena sola y la barra del
proceso de negocio muestra una etapa **Aprobación**.

## Añadir las líneas {#lines}

Añada una línea por cada activo que necesita.

1. En **Líneas de solicitud de activo**, seleccione **Nuevo Línea de solicitud de activo**.
2. Rellene la línea:
   - **Grupo de activos** – el tipo de activo. El **Precio unitario** se rellena a partir del grupo y no se puede cambiar;
   - en una solicitud presupuestada, la **Línea presupuestaria** en su lugar: solo se ofrecen líneas presupuestarias abiertas con
     el tipo de capital de la solicitud. Rellena el grupo de activos y el precio unitario;
   - en una solicitud de *Reemplazo* que no está presupuestada, la **Enajenación de activo**: el activo al que sustituye esta línea;
   - **Comentarios** para los aprobadores y para quienes cumplen la solicitud, cuando haga falta.
3. Seleccione **Guardar y cerrar**. <!-- CHECK: button label on the quick create form (Save and Close / Save & Close) -->

   ![Una nueva línea de solicitud de activo](img/new-request-line.png)

La línea toma el nombre del grupo de activos. **Importe total** y **Cantidad solicitada** en el encabezado suman las líneas.

Para pedir complementos de un activo, abra su línea y añádalos en **Opciones de línea de solicitud de activo**. Pasan a ser
líneas de opción de la línea principal. <!-- CHECK: options grid label and whether users should be pointed to it at all -->

![La solicitud de activo con sus datos y sus líneas](img/asset-request.png)

## Enviar para aprobación {#approval}

Sáltese este capítulo cuando la barra no muestra la etapa **Aprobación**: la solicitud no necesita aprobación: al enviarla, su
**Estado de aprobación** pasa a *Aprobado* y sus líneas se aprueban en el acto.

Si no, envíe la solicitud como se describe en la [Guía de aprobaciones](../approvals/index.md#send): en la etapa **Aprobación**,
ponga **Enviar para aprobación** en *Sí* y confirme. **Enviar para aprobación** está disponible en cuanto la solicitud tiene
líneas.

- **Aprobado** – la solicitud pasa al cumplimiento. Ya no se pueden añadir líneas.
- **Rechazado** o **Tiempo agotado** – la solicitud se cancela.
- **No se encontraron aprobadores** – corrija los aprobadores de la política y envíela de nuevo.

La pestaña **Aprobadores** muestra a quién se preguntó y qué respondió. El resultado se copia en cada línea.

## Elegir cómo se cumple cada línea {#fulfil}

Un responsable de activos, de la cadena de suministro o de almacén abre cada línea y elige el **Método de cumplimiento**:

- *Nueva compra* – el activo se compra. Elija el **Proveedor**;
- *Desde inventario* – un activo existente se mueve a la ubicación de la solicitud. Elija el **Activo**.

![Una línea de solicitud de activo con su método de cumplimiento y su proveedor](img/request-line.png)

Después, envíe la solicitud:

1. En la barra del proceso de negocio, seleccione la etapa **Confirmación Del Método De Cumplimiento**.
2. Ponga **Enviar** en *Sí* y confirme.

![La etapa Confirmación del método de cumplimiento con Enviar](img/fulfilment-stage.png)

Si una línea no tiene método de cumplimiento, la aplicación lo indica y **Enviar** vuelve a *No*. Cuando la solicitud necesita
aprobación, primero tiene que estar aprobada.

Al enviar se crea todo de una vez:

- una orden de compra por proveedor para las líneas *Nueva compra*, ya aprobada y confirmada por el proveedor, con la fecha de
  entrega de la solicitud;
- una orden de transferencia por ubicación de origen para las líneas *Desde inventario*, ya aprobada y lista para enviarse a la
  ubicación de la solicitud;
- una enajenación por cada línea con **Enajenación de activo**.

Cada línea queda vinculada a su **Orden de compra** u **Orden de transferencia**. A partir de aquí, los activos se reciben en
esas órdenes; vea [Recibir activos](../../topics/ai_purchaseorder.md#receive-assets) y
[Recibir](../../topics/ai_transferorder.md#receive).

## Seguir la solicitud {#follow}

**Estado de la solicitud** en el encabezado muestra en qué punto está la solicitud:

| Estado de la solicitud | Significa |
|---|---|
| **En progreso** | la solicitud está abierta |
| **Completado** | se han recibido los activos de todas las líneas; la solicitud pasa a ser de solo lectura |
| **Cancelada** | la aprobación se rechazó o se agotó el tiempo; la solicitud pasa a ser de solo lectura |

**Estado de línea** en cada línea muestra en qué punto está esa línea:

| Estado de línea | Significa |
|---|---|
| **No enviado** | todavía no se ha enviado para aprobación |
| **En aprobación** | esperando a los aprobadores |
| **Aprobado** / **Rechazado** | la respuesta de la aprobación; una línea que no necesita aprobación está *Aprobado* |
| **Orden de compra creada** / **Orden de transferencia creada** | la solicitud se envió y la orden de compra o de transferencia existe |
| **Orden de compra recibida** / **Orden de transferencia recibida** | el activo ha llegado |

**Cantidad completada** en el encabezado cuenta las líneas recibidas. Las vistas le ayudan a encontrar las solicitudes que le
esperan, por ejemplo **Solicitudes de activos pendientes de aprobación**,
**Solicitudes de activos en espera de método de cumplimiento**, **Solicitudes de activos en espera de entrega** y
**Solicitudes de activos retrasadas**.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| No hay etapa **Aprobación**, o **Política de aprobación** está vacía | Ninguna política activa de *Solicitud de activos* coincide con la ubicación (ni con la categoría de las líneas). La solicitud sigue sin aprobación. Si debe aprobarse, configure la política como en la [Guía de aprobaciones](../approvals/index.md#policy). |
| **No se encontraron aprobadores** | La política no encontró a nadie a quien preguntar. Añada o corrija sus aprobadores y vuelva a poner **Enviar para aprobación**. |
| **Rechazado** o **Tiempo agotado**, y la solicitud está **Cancelada** | Lea el comentario del aprobador en la pestaña **Aprobadores**. Corrija lo que se pidió y cree una nueva solicitud. |
| «No puede agregar más elementos.» | La solicitud ya se ha enviado para aprobación o se ha enviado con **Enviar**. Cree una nueva solicitud para los activos adicionales. |
| «¡Una línea de solicitud de activo no tiene seleccionado el método de cumplimiento!» | Abra cada línea y elija su **Método de cumplimiento**; después envíe de nuevo. |
| **Método de cumplimiento** no se puede cambiar | Necesita el rol de responsable de activos, de la cadena de suministro o de almacén, o la orden de la línea ya existe. |
| La solicitud sigue **En progreso** | Algunas líneas aún no se han recibido. Abra su **Orden de compra** u **Orden de transferencia** y reciba allí los activos. |
