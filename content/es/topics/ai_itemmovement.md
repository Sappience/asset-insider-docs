---
title: Movimientos de elementos
keys: [ai_itemmovement]
area: items
order: 20
source-hash: 9d75f996e66b
---

Un movimiento de elemento registra la entrada o salida de inventario de un [artículo](ai_item.md) en una ubicación. Ábralos desde
**Piezas de repuesto y consumibles → Movimientos de elementos**, o desde la lista **Transacciones** de un artículo. La mayoría de
los movimientos los crean las transacciones (órdenes de compra, órdenes de transferencia, transferencias rápidas, órdenes de
trabajo y verificaciones de inventario), así que rara vez se crea uno a mano.

## Tipos de movimiento {#types}

| Tipo de movimiento | Qué hace con el inventario |
|---|---|
| **Entrante** | el inventario llega a la ubicación (recepción de una orden de compra o de una orden de transferencia) |
| **Saliente** | el inventario sale de la ubicación (una orden de transferencia o una transferencia rápida) |
| **Consumo** | el inventario se usa, por ejemplo en una orden de trabajo o en un activo |
| **Bloquear** | el inventario se congela mientras una verificación de inventario lo cuenta |
| **Cancelación / Castigo contable** | el inventario se retira después de que un recuento encontrara menos |
| **Poner en inventario** | el inventario se añade después de que un recuento encontrara más |

**Transacción** muestra a qué transacción pertenece el movimiento.

## Estados {#statuses}

**Estado del movimiento** pasa por **Creado → Confirmado → Completado**, o **Cancelada**.

- **Creado** – solicitado, aún no comprometido. La cantidad cuenta como *reservada suavemente* en el artículo.
- **Confirmado** – comprometido. Las cantidades salientes y consumidas salen de **Cantidad disponible** y cuentan como
  *reservada firme*; las cantidades entrantes cuentan como *en tránsito*.
- **Completado** – hecho: la cantidad se recibió, se envió o se usó.

Las cantidades de un movimiento: **Cantidad solicitada**, **Cantidad completada** y la **Cantidad en tránsito** aún pendiente
(solicitada − completada).

## Recibir inventario {#receive}

En un movimiento entrante de una orden de compra o de una orden de transferencia, introduzca **Cantidad a recibir** y
**Confirmar**. La cantidad se suma al inventario disponible del artículo y a la cantidad completada. Puede recibir por partes; no
puede recibir más de lo que sigue en tránsito. Cuando se ha recibido todo, el movimiento se completa, y cuando se han recibido
todas las líneas, la orden de compra o la orden de transferencia se cierra.

## Enviar inventario {#send}

Un movimiento saliente toma la cantidad del inventario disponible al confirmarse. Al completarse, se crea un movimiento entrante en
la ubicación receptora: en una transferencia rápida se recibe en el acto; en una orden de transferencia alguien lo recibe allí.
Un movimiento de una orden de transferencia no se puede confirmar por más de la cantidad disponible.

## Consumo {#consumption}

Las órdenes de trabajo consumen los artículos de su plantilla: los movimientos se crean con la orden de trabajo, se confirman
cuando se programa y se completan cuando se completa. Introduzca la cantidad realmente usada antes de completar la orden de
trabajo: lo que no se usó vuelve al inventario disponible. Un consumo completado con un valor crea un **coste** en el activo.

Para consumir artículos directamente en un activo, seleccione **Consumir** en la lista **Repuestos y consumibles** del activo.
Si pide más de lo disponible, el formulario le avisa.

## Recuentos de inventario {#counts}

Cuando empieza una verificación de inventario, un movimiento **Bloquear** congela el inventario disponible de cada artículo que
cuenta. Cuando la verificación se completa, el inventario se libera, y la diferencia entre la cantidad contada y la esperada se
registra como un movimiento **Poner en inventario** o **Cancelación / Castigo contable**.

## Cancelar un movimiento {#cancel}

**Cancelar** quita un movimiento que aún no está completado. En una orden de trabajo, el propietario puede cancelar mientras la
orden de trabajo está Creada, Planificada o Programada; un administrador del sistema, un Asset Insider Manager o un Maintenance
Manager, hasta que se cierra.

## Guías {#guides}

- [Guía de artículos](../guides/items/index.md){#ai-itemmovement-items-guide}
- [Guía de verificaciones de inventario](../guides/inventory-checks/index.md){#ai-itemmovement-inventory-checks-guide}
