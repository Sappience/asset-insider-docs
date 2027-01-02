---
title: Transferencias rápidas
keys: [ai_quickmove, ai_quickmoveline]
area: transfer-orders
order: 20
source-hash: 9781d3a4e88e
---

Una transferencia rápida pasa activos y artículos de una persona a otra, y de una ubicación a otra, en un solo paso, sin
aprobación ni envío. Úsela para entregas sencillas; use una [orden de transferencia](ai_transferorder.md) cuando la mercancía se
envía.

## Para qué sirve {#purpose}

Cuando el equipo cambia de manos en el acto, nadie necesita seguir un envío. Aun así, usted quiere saber quién lo tenía, quién lo
tiene ahora y dónde está. Una transferencia rápida registra justo eso: la persona y el lugar de los que sale la mercancía, la persona y
el lugar a los que va, y la lista de lo que se entregó. Los activos y el inventario lo siguen solos.

## Cuándo usarla {#use-cases}

- **Un compañero nuevo** – el encargado del almacén de informática entrega un portátil, un monitor y una base de conexión.
- **Alguien deja la empresa** – todo lo asignado a una persona vuelve al encargado del almacén en un solo movimiento.
- **Un cambio de sala o de edificio** – un equipo se lleva sus impresoras a otra planta del mismo emplazamiento.
- **Repuestos para un técnico** – filtros y baterías pasan del almacén a la ubicación propia del técnico.

Use otra cosa cuando:

- la mercancía se envía, tarda en llegar o necesita aprobación – [orden de transferencia](ai_transferorder.md);
- solo cambia el responsable y el activo se queda donde está – [acción rápida](ai_quickaction.md#assignee);
- el activo va a una empresa de reparaciones – [orden de servicio](ai_serviceorder.md);
- el activo se va para siempre – [enajenación](ai_disposal.md).

Cómo se hace, paso a paso: [Guía de acciones rápidas](../guides/quick-actions/index.md#quick-move).

## Cómo funciona {#how-it-works}

Una transferencia rápida está *En progreso* mientras usted la prepara, y *Completado* cuando la mercancía se ha entregado. Entre una
cosa y otra, los activos quedan retenidos para ella, así que nadie más puede contar con ellos.

### De quién, a quién {#create}

**Asignación desde** y **Ubicación Desde** dicen quién tiene ahora los activos y dónde. **Responsable destino** y **Ubicación a**
dicen quién los recibe y dónde. Después de guardar, usted añade lo que se entrega:

- **Activos** – solo se pueden elegir activos libres del responsable de origen. Cada uno queda reservado para la transferencia rápida.
- **Artículos** – el inventario que se entrega. Sale en el acto del inventario disponible de Ubicación Desde.

Paso a paso: [Crear la transferencia rápida](../guides/quick-actions/index.md#qm-create).

### Completar o cancelar {#status}

La transferencia rápida se cierra con **Estado de la transferencia rápida**:

- **Completado** – cada activo toma como responsable la persona de Responsable destino, como ubicación la de Ubicación a y la
  empresa del nuevo responsable, y vuelve a estar libre, con la disponibilidad que tenía antes. Los artículos se mueven.
- **Cancelada** – los activos vuelven a estar libres, con la disponibilidad que tenían antes. Los movimientos de artículos se cancelan
  y sus cantidades vuelven a estar disponibles.

Una transferencia rápida completada o cancelada pasa a ser de solo lectura.

Paso a paso: [Completar o cancelar](../guides/quick-actions/index.md#qm-complete).

## Qué cambia {#effects}

| Cuándo | En los activos | En el inventario |
|---|---|---|
| usted añade una línea | *Reservado*, con la reserva *Transferencia rápida* | la cantidad ya no está disponible en Ubicación Desde |
| *Completado* | nuevo responsable, ubicación y empresa; libre, con la disponibilidad que tenía antes | la cantidad se recibe en el acto en Ubicación a |
| *Cancelada* | libre, con la disponibilidad que tenía antes; el responsable y la ubicación no cambian | la cantidad vuelve a estar disponible en Ubicación Desde |

- Cada activo movido recibe en su [cronología](asset-timeline.md#events) un evento *Cambio rápido de propiedad*, hecho por
  *Transferencia rápida*.
- Cuando las dos ubicaciones pertenecen a unidades de negocio distintas, la unidad de negocio que recibe puede ver la transferencia
  rápida completada.
- No se pide aprobación a nadie y no se registra ningún coste.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea, completa y cancela transferencias rápidas |
| **AI - Supply Chain Manager**, **AI - Warehouse Manager** | lo mismo, para las transferencias rápidas de su propia unidad de negocio |
| **AI - Asset Manager**, **AI - Read-only** | leen las transferencias rápidas |
| Asset Insider | reserva los activos, los mueve junto con el inventario y escribe los eventos |

## En detalle: personas y lugares {#details}

### Asignación desde y Ubicación Desde {#from}

La persona que tiene ahora la mercancía y el lugar en el que está. Solo se pueden elegir [ubicaciones](ai_location.md) vinculadas a esa
persona, así que elija primero la persona. Al cambiar la persona se borra la ubicación.

Asignación desde también decide qué activos puede añadir: solo los asignados a esta persona. Un activo que en realidad tiene otra
persona hay que corregirlo antes, por ejemplo con una [acción rápida](ai_quickaction.md#assignee).

### Responsable destino y Ubicación a {#to}

La persona que recibe la mercancía y el lugar al que va; de nuevo, solo una ubicación vinculada a esa persona. El activo toma las dos
cosas, y la empresa del nuevo responsable. Si no se ofrece el lugar correcto, vincule la persona a él en la ubicación.

## En detalle: activos y artículos {#line-details}

### Activos {#assets}

Una línea por activo. El activo debe estar libre: un activo reservado por otra transacción no se ofrece. Su número de serie se muestra
en la línea, así que puede compararlo con la etiqueta al entregarlo.

En una línea guardada no se puede cambiar el activo por otro. Cancele la línea y añada otra: el activo de la línea cancelada vuelve a
estar libre, y el resto de la transferencia rápida sigue adelante.

### Artículos {#items}

Repuestos y consumibles, con la cantidad que se entrega. Cada uno es un [movimiento de artículo](ai_itemmovement.md#send) que sale de
Ubicación Desde. Cuando la transferencia rápida se completa, un segundo movimiento lleva la cantidad a Ubicación a; allí nadie tiene
que recibirla. El formulario le avisa cuando introduce más de lo disponible.

## En detalle: estado y resultado {#status-details}

### Estado de la transferencia rápida {#move-status}

| Estado | Significa |
|---|---|
| *En progreso* | en preparación; los activos están reservados |
| *Completado* | entregada; de solo lectura |
| *Cancelada* | no se entregó nada; los activos están libres; de solo lectura |

Una transferencia rápida completada no se puede revertir. Para devolver la mercancía, cree otra en sentido contrario.

### Disponibilidad después de una transferencia rápida {#availability}

Después de la transferencia rápida, completada o cancelada, un activo tiene la disponibilidad que tenía antes de añadirlo: un activo que
estaba *En uso* vuelve a estar *En uso*, con el nuevo responsable si la transferencia se completó. Lo mismo ocurre al cancelar una sola
línea. Si el activo estaba *Listo para usar* y el nuevo responsable empieza a trabajar con él enseguida, póngalo en *En uso* con una
[acción rápida](ai_quickaction.md#availability).

### Notas y documentos {#documents}

El sitio para lo que pertenece a la entrega, por ejemplo un acta de entrega firmada.

### Vistas {#views}

**Transferencias rápidas activos** muestra las que siguen en progreso. Revísela de vez en cuando: una transferencia rápida antigua que
nunca se completó mantiene reservados sus activos. **Transferencias rápidas inactivos** muestra las completadas y las canceladas.

## Guías {#guides}

- [Guía de acciones rápidas](../guides/quick-actions/index.md){#ai-quickmove-quick-actions-guide}
