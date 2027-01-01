---
title: Solicitudes de activos
keys: [ai_assetrequest, ai_assetrequestline, ai_bpf_assetrequest]
area: asset-requests
order: 10
source-hash: 7b0a5d1ae3b3
---

Una solicitud de activo pide activos nuevos o de reemplazo para una ubicación. Abra las solicitudes de activos desde **Suministro →
Solicitudes de activos**.

## Para qué sirve {#purpose}

Una solicitud de activo separa *qué se necesita* de *cómo conseguirlo*. La persona que necesita los activos no tiene que conocer a los
proveedores ni lo que hay en el inventario; las personas que aprueban ven la necesidad y el importe; y el equipo de suministro decide
línea por línea si se compra o se usa lo que ya hay. Una vez enviada, la solicitud crea las órdenes por sí misma y las sigue hasta que
ha llegado el último activo.

## Cuándo usarla {#use-cases}

- **Nuevos compañeros** – una oficina necesita cinco portátiles el mes que viene. La solicitud tiene cinco líneas; tres portátiles
  están en el inventario y dos se compran.
- **Reemplazar equipos viejos** – una impresora está gastada. La línea nombra la impresora vieja: se pide la nueva y la vieja va a
  enajenación, en una sola solicitud.
- **Comprar con el presupuesto** – los vehículos planificados para este trimestre se solicitan directamente desde las líneas
  presupuestarias, así el gasto se compara con el plan.
- **Un gasto que necesita un sí** – cada solicitud de un centro va a su responsable antes de pedir nada.

Use otra cosa cuando ya conoce al proveedor y no necesita una solicitud ([orden de compra](ai_purchaseorder.md)), cuando un activo
solo se mueve ([orden de transferencia](ai_transferorder.md) o [transferencia rápida](ai_quickmove.md)), o cuando necesita repuestos y
consumibles: una solicitud es para activos, los artículos se compran con una orden de compra.

Cómo hacerlo, paso a paso: [Guía de solicitudes de activos](../guides/asset-requests/index.md).

## Cómo funciona {#how-it-works}

Una solicitud es para una ubicación. Usted añade una línea por activo, consigue la aprobación si una política la pide, y el equipo de
suministro elige cómo se cumple cada línea. Después, **Enviar** crea las órdenes de compra, las órdenes de transferencia y las
enajenaciones. A partir de ahí la solicitud las sigue y se completa sola.

### De dónde vienen las solicitudes {#create}

- **A mano** – cualquier usuario puede pedir: elija la **Ubicación**, el **Tipo de capital** y la **Fecha de entrega**, y añada las
  **Líneas de solicitud de activo**, una línea por activo. Paso a paso: [Crear una solicitud de
  activo](../guides/asset-requests/index.md#create).
- **Desde un presupuesto** – seleccione líneas presupuestarias y **Solicitud**. Se crea una solicitud por ubicación y tipo de capital,
  marcada como presupuestada, con ese día como fecha de entrega. Vea [Solicitar y enajenar desde el
  presupuesto](ai_budget.md#actions).

### Las etapas {#stages}

| Etapa | Qué ocurre |
|---|---|
| **Crear** | la solicitud y sus líneas |
| **Aprobación** | solo si se aplica una política de aprobación: enviar para aprobación y esperar el resultado |
| **Confirmación del método de cumplimiento** | elija cómo se cumple cada línea y luego **Enviar** |
| **Recibir** | llegan los activos; la solicitud se completa sola |

**Estado de la solicitud** muestra *En progreso*, *Completado* o *Cancelada*.

### Aprobación {#approval}

Si se aplica una [política de aprobación](ai_approvalpolicy.md) a la ubicación de la solicitud (y a su categoría), la solicitud debe
aprobarse antes de seguir. Active **Enviar para aprobación**. El resultado de la aprobación se copia en cada línea.

- **Aprobado** – se pasa al cumplimiento.
- **Rechazado** o **Tiempo agotado** – la solicitud se cancela.
- **No se encontraron aprobadores** – la política no encontró a nadie que apruebe; corrija la política y envíela de nuevo.

Ya no se pueden añadir líneas una vez enviada la solicitud. Sin política, la solicitud y sus líneas se aprueban al enviarla.

### Cumplimiento {#fulfillment}

Para cada línea, una persona autorizada (Asset Manager, Supply Chain Manager, Warehouse Manager) elige el
**Método de cumplimiento**:

- **Nueva compra** – con el **Proveedor** al que se compra;
- **Desde inventario** – con el activo existente que se mueve.

**Enviar** solo es posible cuando cada línea tiene un método de cumplimiento. Al enviar se crean todas las transacciones de una vez:

- una [orden de compra](ai_purchaseorder.md) por proveedor para las líneas *Nueva compra*, ya aprobada y confirmada;
- una [orden de transferencia](ai_transferorder.md) por ubicación de origen para las líneas *Desde inventario*, ya en envío;
- una [enajenación](ai_disposal.md) por cada línea con un activo a dar de baja.

### Finalización {#complete}

Cada línea sigue a su transacción: *Orden de compra creada* → *Orden de compra recibida*, u *Orden de transferencia creada* → *Orden de transferencia recibida*. Cuando se han recibido
todas las líneas, la solicitud se completa y se cierra. Nadie tiene que cerrarla.

## Qué cambia {#effects}

| Cuándo | Qué ocurre |
|---|---|
| Se guarda una línea con un activo a dar de baja | el activo viejo queda reservado para la enajenación, así nadie planifica otra cosa con él |
| Se guarda una línea presupuestada | su línea presupuestaria queda vinculada y *En progreso* |
| Se envía la solicitud | se crean las órdenes de compra, las órdenes de transferencia y las enajenaciones |
| Se recibe un activo | la línea muestra el activo y se completa; su línea presupuestaria pasa a *Completado* |
| Se completan todas las líneas | la solicitud pasa a *Completado* y es de solo lectura |
| Se rechaza o se agota el tiempo | la solicitud queda *Cancelada* y es de solo lectura; sus líneas presupuestarias vuelven a *Creado* y se pueden solicitar otra vez; el activo que iba a reemplazar vuelve a estar libre, salvo que lo use otra solicitud abierta o una enajenación abierta |

El coste de compra de una solicitud presupuestada va a su línea presupuestaria, así el presupuesto compara el gasto planificado y el
real. Vea [Planificado y real](ai_budget.md#actual).

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| Todos los usuarios (**AI - Asset Insider Baseline User**) | crean solicitudes y cambian las suyas |
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Purchasing Agent**, **AI - Asset Insider Manager** | crean y cambian solicitudes |
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Warehouse Manager**, administrador del sistema | eligen el método de cumplimiento |
| Aprobadores | aprueban o rechazan, cuando una política de aprobación lo pide |
| **AI - Financial Manager**, **AI - Read-only** | ven las solicitudes |

## En detalle: la solicitud {#request-details}

### Ubicación {#location}

Dónde se necesitan los activos (obligatoria). Decide qué política de aprobación se aplica, dónde se entregan los activos comprados y
adónde se envían los activos del inventario. La solicitud pertenece a la unidad de negocio de la ubicación. Para activos en dos
ubicaciones, haga dos solicitudes.

### Tipo de capital {#capital-type}

Por qué necesita los activos (obligatorio):

- *Crecimiento* – más de lo que tiene hoy, por ejemplo para nuevos compañeros;
- *Reemplazo* – en lugar de un activo que se va. Si la solicitud no está presupuestada, cada línea nombra entonces el activo al que
  sustituye.

### Presupuestado y Presupuesto {#budgeted}

Marque **Presupuestado** cuando los activos están en el presupuesto y elija el **Presupuesto**. Las líneas se eligen entonces del
presupuesto en lugar de escribirse, así la solicitud no puede pedir lo que no estaba planificado.

La ubicación, el presupuesto y el tipo de capital no se pueden cambiar después de guardar.

### Fecha de entrega y Entregado el {#dates}

**Fecha de entrega** es cuándo necesita los activos (obligatoria). Todas las líneas la reciben, y también las órdenes de compra como
fecha esperada. Cuando ha pasado y la solicitud sigue abierta, aparece entre las solicitudes retrasadas. **Entregado el** se rellena
cuando llega el último activo.

### Totales del encabezado {#totals}

**Importe total** es la suma de los precios de las líneas: aquello sobre lo que deciden los aprobadores. **Cantidad solicitada** cuenta
las líneas y **Cantidad completada**, las que han llegado.

## En detalle: las líneas {#line-details}

### Una línea por activo {#one-line}

Cada línea pasa a ser un activo, así que diez portátiles son diez líneas. De este modo, tres pueden venir del inventario y siete de un
proveedor, y cada línea muestra dónde está su activo.

### Grupo de activos {#asset-group}

Qué clase de activo necesita, como [grupo](ai_group.md#groups) (obligatorio, salvo que la solicitud esté presupuestada). Da a la línea
su precio.

### Línea presupuestaria {#budget-line}

Para una solicitud presupuestada (obligatoria). Puede elegir líneas abiertas del mismo presupuesto y tipo de capital que tengan un
grupo y aún no se hayan solicitado. La línea presupuestaria da el grupo.

### Enajenación de activo {#disposal-asset}

El activo que se va, en un *Reemplazo* que no está presupuestado (obligatorio). Solo se pueden elegir activos libres de la ubicación de
la solicitud. Un activo a dar de baja queda reservado para la enajenación en cuanto se guarda su línea. Cuando se envía la solicitud,
su enajenación se crea como *Solicitado*; alguien tiene que completarla cuando el activo se haya ido de verdad. En una línea
presupuestada, el activo y el escenario de enajenación vienen del presupuesto.

### Precio unitario {#unit-price}

Viene del grupo y no se puede cambiar en la línea. La orden de compra lo toma. Si no está al día, corrija el precio en el grupo antes
de añadir la línea.

### Opciones de una línea {#options}

Cuando un activo necesita algo más, por ejemplo una base de conexión para un portátil, añádalo en **Opciones de línea de solicitud de
activo**. Cada opción pasa a ser una línea de solicitud propia.

### Estado de línea {#line-status}

| Estado de línea | Significa |
|---|---|
| *No enviado* | aún no se ha enviado para aprobación, o hay que enviarla de nuevo |
| *En aprobación* | se ha preguntado a los aprobadores |
| *Aprobado* | lista para un método de cumplimiento y **Enviar** |
| *Rechazado* | no aprobada |
| *Orden de compra creada*, *Orden de transferencia creada* | pedido, o en camino desde otra ubicación |
| *Orden de compra recibida*, *Orden de transferencia recibida* | el activo ha llegado; la línea está completada |

### Cuándo se pueden añadir líneas {#adding}

Hasta que la solicitud se envía para aprobación o se envía con **Enviar**. Después, la aplicación responde «No puede agregar más
elementos.»

## En detalle: aprobación {#approval-details}

### Qué política se aplica {#policy}

Una política para el proceso *Solicitud de activos*: una de la ubicación va antes que una global. Cuando todas las líneas son de una
misma categoría, va primero una política para esa categoría; con varias categorías, solo cuentan las políticas sin categoría. La
política se vuelve a comprobar al añadir líneas.

### Enviar para aprobación y Enviar {#send-submit}

Son dos cosas distintas. **Enviar para aprobación** pregunta si *puede* tener los activos. **Enviar** los *pide*. Cuando se aplica una
política, **Enviar** sigue bloqueado hasta que la solicitud se aprueba.

## En detalle: cumplimiento {#fulfillment-details}

### Nueva compra o Desde inventario {#method}

Mire antes el inventario: un activo que está libre en otra ubicación solo cuesta su transporte. *Desde inventario* necesita el
**Activo**, uno libre; *Nueva compra* necesita el **Proveedor**. La aplicación indica la elección que falta si envía demasiado pronto:
«¡Una línea de solicitud de activo no tiene seleccionado el método de cumplimiento!»

### Cómo son las órdenes {#orders}

Las órdenes nuevas se saltan lo que la solicitud ya ha resuelto:

- Las **órdenes de compra** están aprobadas y confirmadas por el proveedor, así que esperan los números de serie. Acuerde el pedido con
  el proveedor antes de enviar.
- Las **órdenes de transferencia** están aprobadas y el envío ha empezado, así que la ubicación de origen puede marcar los activos como
  enviados.

La línea enlaza con su orden de compra o de transferencia, así la persona que pidió el activo puede ver en qué punto está.

## En detalle: vistas {#views}

Cada vista es un paso, así cada uno abre la que le espera: solicitudes abiertas, no enviadas, pendientes de aprobación, en espera de
método de cumplimiento, en espera de entrega, retrasadas, completadas y rechazadas.

## Guías {#guides}

- [Guía de solicitudes de activos](../guides/asset-requests/index.md){#ai-assetrequest-asset-requests-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-assetrequest-approvals-guide}
