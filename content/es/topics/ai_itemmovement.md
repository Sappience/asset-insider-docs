---
title: Movimientos de artículos
keys: [ai_itemmovement]
area: items
order: 20
source-hash: 7f8381002e6c
---

Un movimiento de artículo registra la entrada o salida de inventario de un [artículo](ai_item.md) en una ubicación. Ábralos desde
**Piezas de repuesto y consumibles → Movimientos de artículos**, o desde la lista **Transacciones** de un artículo.

## Para qué sirve {#purpose}

Los movimientos de artículos son el libro de registro de su inventario. Cada uno dice qué se movió, cuánto, cuándo, con qué valor y
para qué transacción. Juntos dan las cantidades del artículo, así que un nivel de inventario erróneo siempre se puede rastrear hasta
el movimiento que lo causó. Un movimiento muestra también lo que está a punto de ocurrir: inventario solicitado, apartado o en
camino.

## Cuándo usarlo {#use-cases}

- **Recibir una entrega** – se pidieron 50 filtros y llegan 30. El almacén recibe 30 en el movimiento; 20 siguen en tránsito.
- **Enviar inventario a una sucursal** – el movimiento saliente de una orden de transferencia se confirma cuando sale la caja.
- **Usar piezas en un trabajo** – una orden de trabajo pide dos baterías. Se apartan cuando se programa el trabajo, y se registran
  como un coste en el SAI cuando está hecho.
- **Usar una pieza sin orden de trabajo** – un técnico cambia de paso el tóner de una impresora y lo consume directamente en la
  impresora.
- **¿Adónde fue?** – faltan diez cables. Los movimientos completados del artículo muestran quién los usó y para qué.

La mayoría de los movimientos los crean las transacciones (órdenes de compra, órdenes de transferencia, transferencias rápidas,
órdenes de trabajo y verificaciones de inventario), así que rara vez se crea uno a mano. Para mover activos además de inventario, use
una [transferencia rápida](ai_quickmove.md) o una [orden de transferencia](ai_transferorder.md).

Cómo hacerlo, paso a paso: [Guía de artículos](../guides/items/index.md).

## Cómo funciona {#how-it-works}

Un movimiento pertenece a un artículo en una ubicación. Su **tipo** dice qué hace con el inventario, su **estado** dice hasta dónde
ha llegado y su **transacción** dice por qué.

### Tipos de movimiento {#types}

| Tipo de movimiento | Qué hace con el inventario |
|---|---|
| **Entrante** | el inventario llega a la ubicación (la recepción de una orden de compra o de una orden de transferencia, una transferencia rápida, una herramienta devuelta) |
| **Saliente** | el inventario sale de la ubicación (una orden de transferencia o una transferencia rápida, una herramienta entregada) |
| **Consumo** | el inventario se usa, por ejemplo en una orden de trabajo o en un activo |
| **Bloqueo** | el inventario se congela mientras una verificación de inventario lo cuenta |
| **Baja contable** | el inventario se retira después de que un recuento encontrara menos |
| **Ingreso en inventario** | el inventario se añade después de que un recuento encontrara más |

### Estados {#statuses}

**Estado del movimiento** pasa por **Creado → Confirmado → Completado**, o **Cancelada**.

- **Creado** – solicitado, aún no comprometido. La cantidad cuenta como *reservada suavemente* en el artículo.
- **Confirmado** – comprometido. Las cantidades salientes y consumidas salen de **Cantidad disponible** y cuentan como
  *reservada firme*; las cantidades entrantes cuentan como *en tránsito*.
- **Completado** – hecho: la cantidad se recibió, se envió o se usó.

### Recibir inventario {#receive}

En un movimiento entrante de una orden de compra o de una orden de transferencia, introduzca **Cantidad a recibir** y
**Confirmar**. La cantidad se suma al inventario disponible del artículo y a la cantidad completada. Puede recibir por partes; no
puede recibir más de lo que sigue en tránsito. Cuando se ha recibido todo, el movimiento se completa, y cuando se han recibido
todas las líneas, la orden de compra o la orden de transferencia se cierra.

Paso a paso: [Órdenes de compra: recibir los artículos](../guides/purchase-orders/index.md#receive-items).

### Enviar inventario {#send}

Un movimiento saliente toma la cantidad del inventario disponible al confirmarse. Al completarse, se crea un movimiento entrante en
la ubicación receptora: en una transferencia rápida se recibe en el acto; en una orden de transferencia alguien lo recibe allí.
Un movimiento de una orden de transferencia no se puede confirmar por más de la cantidad disponible.

### Consumo {#consumption}

Las órdenes de trabajo consumen los artículos de su plantilla: los movimientos se crean con la orden de trabajo, se confirman
cuando se programa y se completan cuando se completa. Introduzca la cantidad realmente usada antes de completar la orden de
trabajo: lo que no se usó vuelve al inventario disponible. Un consumo completado con un valor crea un **coste** en el activo.

Para consumir artículos directamente en un activo, seleccione **Consumir** en la lista **Repuestos y consumibles** del activo.
Si pide más de lo disponible, el formulario le avisa. Paso a paso: [Usar artículos en un activo](../guides/items/index.md#consume).

### Recuentos de inventario {#counts}

Cuando empieza una verificación de inventario, un movimiento **Bloqueo** congela el inventario disponible de cada artículo que
cuenta. Cuando la verificación se completa, el inventario se libera, y la diferencia entre la cantidad contada y la esperada se
registra como un movimiento **Ingreso en inventario** o **Baja contable**.

## Qué cambia {#effects}

| Movimiento | Al confirmarse | Al completarse |
|---|---|---|
| **Entrante** | en tránsito hacia la ubicación | el inventario disponible sube a medida que recibe |
| **Saliente** | baja lo disponible, sube lo reservado en firme | el inventario ha salido; está en camino a la otra ubicación, o ya en ella |
| **Consumo** | baja lo disponible, sube lo reservado en firme | la cantidad usada desaparece y pasa a ser un coste en el activo; el resto vuelve a estar disponible |
| **Bloqueo** | lo disponible pasa a 0, sube lo bloqueado | el inventario se libera |
| **Baja contable**, **Ingreso en inventario** | – | se corrige el inventario disponible |

El valor del inventario del artículo cambia en consecuencia: lo que entra lo aumenta y lo que sale lo reduce, siempre al coste
unitario del movimiento. Vea [Precio y coste](ai_item.md#price).

### Costes en el activo {#asset-costs}

Un consumo completado registra la cantidad usada × el coste unitario como un [coste](ai_cost.md#automatic) en el activo. En una orden
de trabajo recibe el centro de P&L y el tipo de transacción de la orden de trabajo; en un consumo directo, vienen de la configuración
de costes de la categoría del activo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Warehouse Manager**, **AI - Warehouse Agent**, **AI - Supply Chain Manager**, **AI - Asset Manager**, **AI - Maintenance Manager**, **AI - Maintenance Agent**, **AI - Asset Insider Manager** | crean y cambian movimientos: reciben, envían y consumen |
| **AI - Inventory Manager**, **AI - Purchasing Agent** | cambian movimientos existentes, por ejemplo los reciben |
| Propietario de una orden de trabajo | puede cancelar sus movimientos mientras la orden de trabajo está Creada, Planificada o Programada |
| **AI - Financial Manager**, **AI - Read-only** | ven los movimientos |

## En detalle: qué registra un movimiento {#details}

### Transacción {#transaction}

**Transacción** muestra a qué transacción pertenece el movimiento. La fija la aplicación:

| Transacción | El movimiento viene de |
|---|---|
| *Orden de compra* | una orden confirmada por el proveedor |
| *Orden de transferencia* | los artículos salientes o entrantes de una orden de transferencia |
| *Transferencia rápida* | artículos entregados con una transferencia rápida |
| *Orden de trabajo* | artículos usados por una orden de trabajo |
| *Verificación de inventario* | el inventario bloqueado para un recuento |
| *Ajustes* | la diferencia que encontró un recuento |
| *Consumo* | artículos usados directamente en un activo |
| *Equipo* | artículos entregados a una persona, o devueltos |
| *Herramienta adjunta* | una herramienta acoplada a un activo, o quitada de él |

### Cantidad solicitada, completada y en tránsito {#quantities}

- **Cantidad solicitada** – lo que se pidió, se solicitó o se bloqueó.
- **Cantidad completada** – lo que de verdad se recibió, se envió o se usó.
- **Cantidad en tránsito** – aún pendiente: solicitada − completada.

**Ejemplo:** 50 pedidos, 30 recibidos: solicitada 50, completada 30, en tránsito 20. El artículo muestra 20 en
**Cantidad en tránsito entrante**.

### Fecha solicitada {#requested-date}

Cuándo se necesita o se espera el inventario: la fecha prevista de una orden de compra, o el inicio programado de una orden de
trabajo. Úsela para ver qué necesitan las próximas semanas.

### Coste unitario y coste total {#cost}

El coste unitario es el coste promedio del artículo en el momento en que se crea el movimiento; en una orden de compra es el precio
de la orden. El total es la cantidad completada × el coste unitario. Un cambio de precio posterior no cambia los movimientos que ya
existen.

### Movimiento de ítem relacionado {#related}

El movimiento del que procede este: el movimiento saliente que hay detrás de uno entrante, o el bloqueo que hay detrás de una
diferencia de recuento. Úselo para seguir el inventario de una ubicación a la siguiente.

## En detalle: recibir y enviar {#receive-send}

### Recibir por partes {#partial}

**Cantidad a recibir** está disponible mientras el movimiento está *Confirmado*. Si es menos que la cantidad pendiente, la aplicación
pregunta «¿Desea realizar una recepción parcial?» y el resto sigue en tránsito. Si es más, responde «La cantidad es mayor de lo
esperado».

### Enviar con una orden de transferencia {#send-transfer}

El movimiento está *Creado* mientras se prepara la orden; la cantidad y las fechas todavía se pueden cambiar. Una vez iniciado el
envío, usted lo confirma y la aplicación comprueba la cantidad disponible. Se completa cuando se ha enviado toda la orden, y el
movimiento entrante en la ubicación de destino espera entonces a que alguien lo reciba. Vea
[Órdenes de transferencia](ai_transferorder.md#ship).

### Enviar con una transferencia rápida {#send-quick}

El inventario se toma de la cantidad disponible en cuanto añade el artículo. Un aviso le indica cuándo pide más de lo disponible.
Cuando se completa la transferencia rápida, el inventario está en el acto en la nueva ubicación.

### Herramientas y equipos {#equipment}

Entregar artículos a una persona, o acoplar una herramienta a un activo, los saca del inventario en el acto; devolverlos o
desacoplarlos los repone. Vea [Herramientas y equipos](ai_asset.md#tools).

## En detalle: consumo {#consumption-details}

### En una orden de trabajo {#work-order}

| Orden de trabajo | Movimiento | Inventario |
|---|---|---|
| Creada, Planificada | *Creado* | reservado suavemente |
| Programada, En progreso | *Confirmado* | apartado: ya no está disponible para otros |
| De Programada otra vez a Planificada | otra vez *Creado* | la cantidad vuelve a estar disponible |
| Completada | *Completado* | la cantidad usada desaparece, el resto vuelve a estar disponible; si no se indicó una cantidad usada, cuenta como usada la solicitada |
| Cancelada | eliminado | todo lo apartado vuelve a estar disponible |

Mientras el movimiento está *Creado*, la lista muestra si la ubicación tiene inventario suficiente. Los artículos añadidos a una orden
de trabajo que ya está programada se apartan en el acto. Vea [Artículos de una orden de trabajo](ai_workorder.md#items).

### Directamente en un activo {#direct}

El movimiento se completa en cuanto lo guarda: el inventario baja y el coste queda en el activo. No hay nada que confirmar, así que
revise antes la cantidad.

## En detalle: recuentos y correcciones {#count-details}

### Inventario bloqueado {#blocked}

Se bloquea toda la cantidad disponible, para que nadie tome nada de la estantería mientras se cuenta. El inventario que ya está
reservado en firme para un trabajo no forma parte del bloqueo. El inventario bloqueado vuelve cuando se completa la
[verificación de inventario](ai_inventorycheck.md).

### Diferencias de recuento {#differences}

La diferencia es lo contado − lo bloqueado. Más de lo esperado da un movimiento *Ingreso en inventario*; menos, una *Baja contable*;
ambos con la transacción *Ajustes* y valorados al coste promedio. Un artículo sin cantidad contada no se corrige.

### Cancelar un movimiento {#cancel}

**Cancelar** quita un movimiento de una orden de trabajo que aún no está completado; una cantidad que estaba apartada vuelve a estar
disponible. La aplicación le pide confirmación, y el movimiento se elimina, no se conserva como *Cancelada*. El propietario puede
cancelar mientras la orden de trabajo está Creada, Planificada o Programada; un administrador del sistema,
**AI - Asset Insider Manager** o **AI - Maintenance Manager**, hasta que se cierra.

Los movimientos de una transferencia rápida cancelada reciben el estado *Cancelada*, y su cantidad vuelve a estar disponible.

## En detalle: vistas {#views}

| Vista | Muestra |
|---|---|
| **Movimientos de artículos en progreso** | movimientos creados y confirmados: lo que sigue abierto |
| **Movimientos de artículos completados** | lo que ha ocurrido de verdad |
| **Cantidad reservada suavemente** | lo solicitado por el trabajo y los envíos planificados |
| **Cantidad reservada firme** | lo apartado para el trabajo y los envíos programados |
| **Cantidad en tránsito entrante** | en camino: qué esperar en su ubicación |
| **Bloqueado en verificación de inventario** | lo congelado por un recuento en curso |

## Guías {#guides}

- [Guía de artículos](../guides/items/index.md){#ai-itemmovement-items-guide}
- [Guía de verificaciones de inventario](../guides/inventory-checks/index.md){#ai-itemmovement-inventory-checks-guide}
