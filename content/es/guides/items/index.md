---
title: Guía de artículos
area: items
order: 10
source-hash: 8df484369857
---

Esta guía muestra cómo tener en inventario piezas de repuesto, consumibles y herramientas: configura un artículo, ve cuánto hay en
cada ubicación, mueve y usa el inventario, y sigue cada movimiento. Los artículos se cuentan, no se siguen uno a uno como los
activos: cada [artículo](../../topics/ai_item.md) es el inventario de un grupo en una ubicación, y cada cambio en él es un
[movimiento de artículo](../../topics/ai_itemmovement.md). Los ejemplos usan filtros de aceite en un almacén de repuestos.

## Antes de empezar {#before}

- El artículo necesita un [grupo](../../topics/ai_group.md#groups) con **Tipo de grupo** *Elementos*. El grupo da al artículo su
  nombre, el **Tipo de artículo** (*Repuestos*, *Consumibles* o *Herramientas*), la **Unidad de medida** y el
  **Precio unitario**.
- El artículo necesita una [ubicación](../../topics/ai_location.md): el almacén, la sucursal o el puesto donde se guarda el
  inventario.
- Cada grupo puede tener un solo artículo por ubicación.

## Configurar un artículo {#create}

Normalmente no hace falta: recibir una orden de compra o una orden de transferencia, o completar una transferencia rápida, crea
el artículo en la ubicación receptora si aún no existe. Para configurarlo a mano, por ejemplo antes del primer recuento de un
almacén:

1. Abra **Piezas de repuesto y consumibles → Todos los artículos** y seleccione **Nuevo**.
2. En el panel de creación rápida, elija el **Grupo**: un grupo de tipo *Elementos*.
3. Elija la **Ubicación**.
4. Seleccione **Guardar y cerrar**.

![El panel de creación rápida de un artículo nuevo: grupo y ubicación](img/new-item.png)

El nombre, el precio unitario, el tipo de elemento, el número interno y la categoría vienen del grupo, y la empresa de la
ubicación. El artículo nuevo aún no tiene inventario: el inventario llega con las transacciones de
[Mover inventario](#move).

## Ver el inventario {#stock}

Abra **Piezas de repuesto y consumibles → Todos los artículos**. La lista muestra cada artículo con su ubicación,
**Coste promedio**, unidad, **Cantidad total disponible**, **Cantidad en tránsito entrante**, **Cantidad total** y
**Cantidad de demanda esperada**.

![La lista de todos los artículos con los iconos de demanda](img/items-list.png)

- En **Cantidad de demanda esperada**, una cruz significa **Cantidades insuficientes**: se necesita más de lo que la ubicación
  tiene o espera. Una marca de verificación significa **Cantidades suficientes**.
- Cambie la vista para ver solo una parte del inventario, por ejemplo **Artículos disponibles**, **Repuestos disponibles**,
  **Consumibles disponibles**, **Herramientas disponibles** o **Artículos en demanda**.

Abra un artículo para ver su inventario en esa ubicación. El encabezado muestra la **Ubicación** y el **Grupo**; la pestaña
**General** muestra las cantidades principales, el **Último precio de compra**, el **Coste promedio** y el **Importe total**, y
las **Transacciones** (las transacciones) del artículo.

![Un artículo: ubicación, grupo, cantidades y transacciones](img/item.png)

La pestaña **Desglose de cantidades y precios** muestra cómo se forman las cifras:

- **Cantidad total**: **Cantidad disponible** + **Cantidad reservada firme** + **Cantidad en tránsito entrante** +
  **Cantidad bloqueada**;
- **Cantidad de demanda esperada**: **Cantidad reservada suavemente** + **Cantidad reservada firme**;
- **Precio promedio**: **Importe total** ÷ **Cantidad total disponible**.

![La pestaña Desglose de cantidades y precios](img/item-quantities.png)

En el ejemplo hay 3 filtros disponibles y 1 reservado en firme para una transferencia rápida que aún no se ha entregado. Lo que
significa cada cantidad está en [Cantidades](../../topics/ai_item.md#quantities); cómo se calcula el coste, en
[Precio y coste](../../topics/ai_item.md#price). Las cantidades reservadas, bloqueadas y en tránsito se recalculan cuando cambia
el inventario, así que pueden ir un momento por detrás.

## Mover inventario {#move}

Las cantidades de un artículo no se cambian a mano. El inventario entra, sale y se usa mediante transacciones, y cada una crea
los movimientos de artículo por usted:

| Para … | Use | Tipo de movimiento |
|---|---|---|
| comprar inventario a un proveedor | una orden de compra – [Recibir artículos](../purchase-orders/index.md#receive-items) | *Entrante* |
| enviar inventario a otra ubicación, con envío y recepción | una orden de transferencia – [Añadir activos y artículos](../transfer-orders/index.md#lines), [Enviar](../transfer-orders/index.md#ship), [Recibir](../transfer-orders/index.md#receive) | *Saliente* aquí, *Entrante* allí |
| entregar inventario a una persona de otra ubicación en un solo paso | una transferencia rápida – [Entregar activos e inventario](../quick-actions/index.md#quick-move) | *Saliente* aquí, *Entrante* allí |
| usar piezas en una orden de trabajo | los artículos de la orden de trabajo – vea [Consumo](../../topics/ai_itemmovement.md#consumption) | *Consumo* |
| usar piezas directamente en un activo | **Consumir** en el activo – vea [Usar artículos en un activo](#consume) | *Consumo* |
| corregir el inventario después de contarlo | una verificación de inventario – vea [Corregir el inventario](#count) | *Bloquear*, luego *Cancelación / Castigo contable* o *Poner en inventario* |

El inventario que sale deja la **Cantidad disponible** en cuanto se confirma su movimiento, así que no se puede prometer dos
veces. El inventario que entra cuenta como **Cantidad en tránsito entrante** hasta que se recibe.

## Usar artículos en un activo {#consume}

Para registrar piezas o consumibles usados en un activo fuera de una orden de trabajo, por ejemplo un filtro de aceite cambiado en
un generador:

1. Abra el activo. En la pestaña **General**, seleccione **Repuestos y consumibles** en el panel de la derecha (los iconos
   junto a **Activos secundarios**).
2. Seleccione **Más comandos** (⋮) encima de la lista y, a continuación, **Consumir**.
3. Elija el **Artículo** e introduzca la **Cantidad**. Si pide más de lo disponible, el formulario le avisa.
4. Seleccione **Guardar y cerrar**.

![Consumir en un activo: artículo y cantidad](img/consume.png)

<!-- CHECK: which items the Item lookup offers (the asset's location is mapped to the movement's Location, and the lookup is
filtered by location) – stock kept in a separate store can then not be chosen; and how Transaction is set to Consumption (no
column mapping from the asset in dev-ai). Walk through once. -->

El movimiento se completa al instante: la cantidad sale del inventario del artículo, y su valor se añade al activo como coste en
su pestaña **Costes**. La lista muestra todo lo consumido en el activo.

## Corregir el inventario {#count}

Cuando la estantería y el artículo no coinciden, cuente el inventario con una
[verificación de inventario](../inventory-checks/index.md) con **Conteo de artículos** activado:

- cuando empieza la verificación, un movimiento *Bloquear* congela el inventario disponible de cada artículo, que aparece como
  **Cantidad bloqueada**;
- introduce las cantidades contadas – vea [Contar los artículos](../inventory-checks/index.md#items);
- cuando se completa la verificación, el inventario se libera y la diferencia se registra como *Cancelación / Castigo contable*
  (se contó menos) o *Poner en inventario* (se contó más) – vea
  [Qué cambia al completarla](../inventory-checks/index.md#results).

<!-- CHECK: the item movement quick create also has an Adjustments mode (Write-off / Put in stock, Sdk.quickCreateFormOnLoad),
but no button or mapping in Git opens it with Transaction = Adjustments. Confirm whether users can adjust stock without a count;
if so, add the steps here. -->

## Seguir los movimientos {#follow}

En el artículo, **Transacciones** lista sus movimientos. Se abre con **Movimientos de artículos completados**; cambie la vista para ver
de qué se compone una cantidad: **Cantidad reservada firme**, **Cantidad en tránsito entrante**,
**Cantidad reservada suavemente** o **Movimientos de artículos (bloqueo)**.

Para ver los movimientos de todos los artículos, abra **Piezas de repuesto y consumibles → Movimientos de artículos**, por ejemplo
la vista **Movimientos de artículos en progreso**.

Abra un movimiento para ver qué hizo:

- **Tipo de movimiento**: *Entrante*, *Saliente*, *Consumo*, *Bloquear*, *Cancelación / Castigo contable* o
  *Poner en inventario*;
- **Transacción** y su registro: la orden de compra, la orden de transferencia, la transferencia rápida, la orden de trabajo, la
  verificación de inventario o el activo al que pertenece;
- **Cantidad solicitada**, **Cantidad completada** y **Cantidad en tránsito**, **Ubicación** y **Ubicación a**;
- **Estado del movimiento**: *Creado* → *Confirmado* → *Completado*, o *Cancelada*.

![Un movimiento saliente de una transferencia rápida, confirmado y aún no completado](img/item-movement.png)

Lo que cada estado hace con las cantidades está en [Estados](../../topics/ai_itemmovement.md#statuses). Los movimientos los cambia
su transacción, no se cambian a mano: para recibir inventario, enviarlo o cancelarlo, abra la orden de compra, la orden de
transferencia, la transferencia rápida o la orden de trabajo. Solo los movimientos de órdenes de trabajo se pueden cancelar desde
el propio movimiento – vea [Cancelar un movimiento](../../topics/ai_itemmovement.md#cancel).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Una cruz en **Cantidad de demanda esperada** | Se necesita más de lo que la ubicación tiene o espera. Pídalo con una [orden de compra](../purchase-orders/index.md) o tráigalo de otra ubicación con una [orden de transferencia](../transfer-orders/index.md). Cambie las **Transacciones** del artículo a **Cantidad reservada suavemente** o **Cantidad reservada firme** para ver qué lo necesita. |
| No puede crear el artículo: ya existe | Cada grupo tiene un solo artículo por ubicación. Abra el artículo que ya existe en esa ubicación. |
| La **Cantidad disponible** es menor que el inventario de la estantería | Parte está reservada o bloqueada. Revise **Cantidad reservada firme** y **Cantidad bloqueada** en la pestaña **Desglose de cantidades y precios**, y sus movimientos en **Transacciones**. |
| Las cantidades no cuadran justo después de un cambio | Las cantidades reservadas, bloqueadas y en tránsito se recalculan en segundo plano. Espere un momento y actualice el artículo. |
| El inventario recibido no aparece | El movimiento aún no se ha recibido: su **Estado del movimiento** sigue en *Confirmado*. Recíbalo en la orden de compra o en la orden de transferencia. |
| El inventario está mal y nadie sabe por qué | Siga las **Transacciones** del artículo para encontrar el movimiento y luego cuente el inventario con una [verificación de inventario](../inventory-checks/index.md). |
