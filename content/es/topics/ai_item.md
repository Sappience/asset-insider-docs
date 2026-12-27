---
title: Artículos
keys: [ai_item]
area: items
order: 10
source-hash: 70aabff9a454
---

Los artículos son piezas de repuesto, consumibles y herramientas que se guardan en inventario. Ábralos desde
**Piezas de repuesto y consumibles → Todos los artículos**.

## Para qué sirve {#purpose}

Los artículos responden a tres preguntas: ¿cuántos tenemos, dónde y cuánto valen? Un técnico puede ver si el filtro para el trabajo
de mañana está en la estantería, un planificador ve qué necesita el trabajo que viene, y finanzas ve el valor del inventario. Como
cada cambio se registra como un [movimiento de artículo](ai_itemmovement.md), siempre puede ver adónde fue el inventario.

Un artículo es el inventario de un [grupo](ai_group.md) en una ubicación: el grupo dice qué es (nombre, unidad, precio, tipo) y el
artículo dice cuántos hay en esa ubicación. Cada grupo puede tener un solo artículo por ubicación.

## Cuándo usarlo {#use-cases}

- **¿Está aquí la pieza?** – antes de cambiar las baterías de un SAI, comprueba las baterías del emplazamiento: cuántas hay
  disponibles y cuántas están ya tomadas por otros trabajos.
- **Qué pedir** – la vista **Artículos con mayor demanda** lista los artículos de los que el trabajo planificado necesita más de lo
  que tiene, incluido lo que está en camino.
- **La misma pieza en tres almacenes** – el tóner se guarda en tres edificios. Cada edificio tiene su propio artículo, así que ve
  cuál puede ayudar con una [orden de transferencia](ai_transferorder.md).
- **Cuánto vale el inventario** – cada artículo muestra su valor y su coste promedio.

Use en cambio un [activo](ai_asset.md) cuando sigue cada pieza por separado, con un número de serie, una persona y un historial: un
portátil es un activo; una caja de cables, un artículo.

Cómo hacerlo, paso a paso: [Guía de artículos](../guides/items/index.md).

## Cómo funciona {#how-it-works}

El nivel de inventario no se escribe a mano. Es el resultado de los movimientos: lo que se recibió, se envió, se usó y se corrigió.

### Cómo se crean los artículos {#create}

Normalmente no necesita crear artículos a mano. El artículo se crea en una ubicación la primera vez que hace falta allí:

- cuando un proveedor confirma una [orden de compra](ai_purchaseorder.md) con ese artículo;
- cuando se envía una orden de transferencia a esa ubicación;
- cuando una [transferencia rápida](ai_quickmove.md) entrega el inventario allí;
- cuando una [verificación de inventario](ai_inventorycheck.md) encuentra inventario que aún no tiene artículo.

Un artículo empieza con una cantidad disponible de 0; su primer movimiento trae el inventario. Creado a mano, solo necesita un grupo
y una ubicación: [Configurar un artículo](../guides/items/index.md#create).

### Cómo se mueve la cantidad {#flow}

El inventario que viene en camino está *en tránsito*. Una vez recibido, está *disponible*. El trabajo que solo está planificado lo
*reserva suavemente*: es un deseo, no se aparta nada. El trabajo o los envíos confirmados lo *reservan en firme*: sigue en la
estantería, pero ya no está libre. Cuando el trabajo se completa o el envío ha salido, desaparece. Durante un recuento está
*bloqueado*.

**Ejemplo:** tiene 10 filtros. Una orden de trabajo planificada pide 4: siguen 10 disponibles, 4 reservados suavemente. La orden de
trabajo se programa: 6 disponibles, 4 reservados en firme, 10 en total en la estantería. El técnico usa 3: 7 disponibles, 7 en total
en la estantería, porque el cuarto filtro vuelve.

## Qué cambia {#effects}

- **En las órdenes de trabajo** – cada artículo que se va a consumir muestra si la ubicación tiene suficiente.
- **En los envíos** – una orden de transferencia no puede enviar más de la cantidad disponible.
- **En los costes** – lo que consume un activo se valora al coste promedio del artículo y se registra como un coste en el activo.
- **En las verificaciones de inventario** – los artículos con inventario disponible se ponen en la lista de recuento de su ubicación,
  y no se pueden usar hasta que termina la verificación.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea y cambia artículos a mano |
| Roles de almacén, mantenimiento, activos y cadena de suministro | ven los artículos y cambian el inventario mediante sus transacciones; vea [quién hace qué con los movimientos](ai_itemmovement.md#roles) |
| **AI - Financial Manager**, **AI - Read-only** | ven los artículos, sus cantidades y su valor |

## En detalle: el artículo {#details}

### Grupo y Ubicación {#group-location}

**Grupo** dice qué es el artículo; solo se pueden elegir grupos de tipo *Artículos*. **Ubicación** dice dónde está el inventario.
Juntos son únicos: no se acepta un segundo artículo para el mismo grupo y la misma ubicación.

### Qué viene del grupo y de la ubicación {#from-group}

El nombre, el precio unitario, el tipo de artículo, el número interno y la categoría vienen del grupo. La empresa viene de la
ubicación.

### Tipo de artículo {#item-type}

| Tipo | Para |
|---|---|
| *Repuestos* | piezas que se montan en un activo: baterías, filtros, correas |
| *Consumibles* | lo que se gasta: tóner, aceite, material de limpieza |
| *Herramientas* | lo que se presta y vuelve: un taladro, un aparato de medición |

Las *Herramientas* se pueden acoplar a un activo y volver a quitar ([Herramientas y equipos](ai_asset.md#tools)).

## En detalle: cantidades {#quantities}

La pestaña **Desglose de cantidades y precios** muestra cómo se compone el inventario. Las cifras vienen de los
[movimientos de artículos](ai_itemmovement.md) del artículo:

| Cantidad | Significa |
|---|---|
| **Cantidad disponible** | libre para usar ahora |
| **Cantidad reservada firme** | tomada por movimientos salientes y consumos confirmados, aún no completados |
| **Cantidad bloqueada** | congelada mientras una verificación de inventario la cuenta |
| **Cantidad en tránsito entrante** | pedida o enviada a esta ubicación, aún no recibida |
| **Cantidad reservada suavemente** | solicitada por movimientos que siguen en estado creado (por ejemplo, en una orden de trabajo planificada) |
| **Cantidad total disponible** | Disponible + Reservada firme + Bloqueada |
| **Cantidad total** | Total disponible + En tránsito entrante |
| **Cantidad de demanda esperada** | Reservada suavemente + Reservada firme |

### Qué número mirar {#which-number}

- *¿Puedo tomar uno ahora?* – **Cantidad disponible**.
- *¿Cuántos debería haber en la estantería?* – **Cantidad total disponible**. Compare esta con lo que ve en el almacén.
- *¿Tengo que pedir?* – **Cantidad de demanda esperada** frente a **Cantidad total**.

### Cantidades insuficientes {#insufficient}

En las vistas de artículos, una cruz muestra **Cantidades insuficientes** cuando la demanda esperada es mayor que la cantidad total,
y una marca de verificación cuando hay demanda y está cubierta. Sin demanda no hay icono. El inventario que está en camino cuenta,
así que un artículo puede estar cubierto y aun así no tener nada disponible hoy.

### Cuándo cambian las cifras {#recalculation}

Las cantidades reservadas, bloqueadas y en tránsito se recalculan cuando cambia el inventario, así que pueden ir un momento por
detrás.

## En detalle: precio y coste {#price}

### Último precio de compra {#last-price}

Empieza como el precio unitario del grupo; cada orden de compra del artículo lo sustituye por el precio unitario de esa orden. Esto
ocurre cuando el proveedor confirma la orden, no cuando llega la mercancía.

### Importe total {#total-amount}

El valor del inventario: importes recibidos menos importes entregados. También lo cambian los recuentos que encuentran más o menos.

### Coste promedio {#average-cost}

Importe total ÷ Cantidad total disponible; cuando no hay inventario, el Último precio de compra. Los movimientos nuevos se valoran al
coste promedio.

**Ejemplo:** tiene 10 filtros comprados a 20 y recibe 10 más a 30. El inventario vale 500, así que el coste promedio es 25, y un
trabajo que usa 2 filtros cuesta 50.

## En detalle: transacciones y vistas {#lists}

### Transacciones {#transactions}

La lista **Transacciones** del artículo muestra todos sus movimientos: recepciones, traslados, consumos, recuentos y ajustes.
Para ver adónde fue el inventario, abra los movimientos desde aquí. Sus vistas explican un número cada una: **Cantidad reservada
firme**, **Cantidad reservada suavemente** y **Cantidad en tránsito entrante** listan los movimientos que hay detrás. Vea
[Movimientos de artículos](ai_itemmovement.md).

### Vistas {#views}

| Vista | Muestra |
|---|---|
| **Todos los artículos** | cada artículo en cada ubicación |
| **Artículos disponibles** | artículos con inventario disponible; también hay vistas de repuestos, consumibles y herramientas |
| **Artículos en demanda** | artículos que pide algún trabajo o envío |
| **Artículos con mayor demanda** | la demanda es mayor que la cantidad total: pida o transfiera más |

## Guías {#guides}

- [Guía de artículos](../guides/items/index.md){#ai-item-items-guide}
