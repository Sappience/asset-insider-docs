---
title: Artículos
keys: [ai_item]
area: items
order: 10
source-hash: 6a124d0e8f3b
---

Los artículos son piezas de repuesto, consumibles y herramientas que se guardan en inventario. Ábralos desde
**Piezas de repuesto y consumibles → Todos los artículos**. Un artículo es el inventario de un [grupo](ai_group.md) en una
ubicación: el grupo dice qué es (nombre, unidad, precio, tipo) y el artículo dice cuántos hay en esa ubicación. Cada grupo puede
tener un solo artículo por ubicación.

## Crear un artículo {#create}

1. Abra **Todos los artículos** y seleccione **Nuevo**.
2. Elija el **Grupo** – un grupo de tipo *Elementos*. El nombre, el precio unitario, el tipo de artículo, el número interno y la
   categoría vienen del grupo.
3. Elija la **Ubicación**. La empresa viene de la ubicación.
4. Seleccione **Guardar**.

Normalmente no necesita crear artículos a mano: recibir una orden de compra o una orden de transferencia, o mover inventario con
una transferencia rápida, crea el artículo en la ubicación receptora si aún no existe.

## Cantidades {#quantities}

La pestaña **Desglose de cantidades y precios** muestra cómo se compone el inventario. Las cifras vienen de los
[movimientos de elementos](ai_itemmovement.md) del artículo:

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

En las vistas de artículos, una cruz muestra **Cantidades insuficientes** cuando la demanda esperada es mayor que la cantidad total.
Las cantidades reservadas, bloqueadas y en tránsito se recalculan cuando cambia el inventario, así que pueden ir un momento por
detrás.

## Precio y coste {#price}

- **Último precio de compra** – empieza como el precio unitario del grupo; cada orden de compra del artículo lo
  sustituye por el precio unitario de esa orden.
- **Importe total** – el valor del inventario: importes recibidos menos importes entregados.
- **Coste promedio** – Importe total ÷ Cantidad total disponible; cuando no hay inventario, el último precio de compra. Los movimientos
  nuevos se valoran al costo promedio.

## Transacciones {#transactions}

La lista **Transacciones** del artículo muestra todos sus movimientos: recepciones, traslados, consumos, recuentos y ajustes.
Para ver adónde fue el inventario, abra los movimientos desde aquí. Vea [Movimientos de elementos](ai_itemmovement.md).

## Guías {#guides}

- [Guía de artículos](../guides/items/index.md){#ai-item-items-guide}
