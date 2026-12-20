---
title: Guía de acciones rápidas
area: quick-actions
order: 10
source-hash: 581c69bf140f
---

Esta guía muestra cómo hacer cambios sencillos en los activos sin una orden. Una **acción rápida** cambia una sola cosa en un
activo o en muchos activos a la vez: la disponibilidad, el responsable o la condición, o registra la misma falla en todos ellos.
Una **transferencia rápida** pasa activos e inventario de una persona y una ubicación a otras en un solo paso. Ninguna de las dos
necesita aprobación ni envío. Los detalles están en [Acciones rápidas](../../topics/ai_quickaction.md) y
[Transferencias rápidas](../../topics/ai_quickmove.md).

## Véalo en dos minutos {#video}

![Las acciones rápidas en dos minutos: cambiar un activo, cambiar muchos a la vez, entregar con una transferencia rápida, seguir los cambios en la Cronología](video/quick-actions.webm)

## Antes de empezar {#before}

- Elija la herramienta adecuada:
  - un activo, un cambio → el botón **Acción rápida** del activo;
  - muchos activos, el mismo cambio → una acción rápida con líneas;
  - activos y artículos para otra persona o ubicación, entregados en mano → una transferencia rápida;
  - mercancía enviada entre ubicaciones, o un traslado que necesita aprobación → una
    [orden de transferencia](../transfer-orders/index.md).
- Los cambios de disponibilidad y de responsable, y las transferencias rápidas, solo funcionan con activos **libres**: activos que
  no retiene ninguna orden de transferencia, orden de trabajo u otra transacción. Vea
  [Disponibilidad, condición y reserva](../../topics/ai_asset.md#status).
- En un cambio de responsable, el nuevo responsable debe estar vinculado a las ubicaciones de los activos.

## Cambiar un activo {#single}

1. Abra el activo y seleccione **Acción rápida** en la barra de comandos.
2. En el panel, elija el **Tipo de acción rápida**: *Cambio de estado de disponibilidad*, *Cambio de asignado* o
   *Cambio de condición*. Solo se muestra el campo de ese tipo.
3. Rellene el valor nuevo: **Nuevo estado de disponibilidad**, **Nuevo asignado** o **Nueva condición**.
4. Seleccione **Guardar y cerrar**. El cambio se aplica en el acto, y la acción rápida se completa y se cierra.

![El panel Acción rápida en un activo: un cambio de condición](img/quick-action-asset.png)

Si el activo está reservado, un cambio de disponibilidad o de responsable se rechaza con el mensaje
*El activo está reservado para otra transacción.* Un informe de fallo para un solo activo se hace con una
[solicitud de servicio](../service-requests/index.md).

## Cambiar muchos activos a la vez {#many}

### Crear la acción rápida {#create}

1. Abra **Tareas → Acciones rápidas** y seleccione **Nuevo**.

   ![La lista Acciones rápidas](img/quick-actions-list.png)

2. Elija el **Tipo de acción rápida** y rellene el campo que muestra:

   | Tipo de acción rápida | Rellene |
   |---|---|
   | *Cambio de estado de disponibilidad* | **Nuevo estado de disponibilidad** – *Disponible para transferencia*, *En uso*, *Listo para usar*, *Para reparación en garantía* o *Para reparación fuera de garantía* |
   | *Cambio de asignado* | **Nuevo asignado** – la persona que recibe los activos |
   | *Cambio de condición* | **Nueva condición** – *Operativo*, *Defectuoso*, *Roto* o *No reparable* |
   | *Informe de fallo* | **Informe de fallo** – seleccione **+ Nuevo** y describa la falla: tipo, causa, acción y detalles |

   <!-- CHECK: the Failure Report lookup is filtered to show no existing records (Sdk.FRPresearch: createdon null), so only
   "+ New" works – confirm this is how users create it. -->

3. Seleccione **Guardar**. El tipo y el valor nuevo ya no se pueden cambiar después.

### Añadir los activos {#lines}

1. En **Líneas de acción rápida relacionadas**, seleccione **Nuevo Línea de acción rápida**.
2. Elija el **Activo** y guarde. Cuando se completa la acción rápida, **Valor anterior** muestra el
   valor del activo de antes del cambio.
3. Repita para cada activo.

En un cambio de disponibilidad solo se pueden elegir activos libres. En un cambio de responsable, solo activos libres de las
ubicaciones del nuevo responsable.

![Una acción rápida con su tipo, el nuevo asignado, el estado y las líneas](img/quick-action.png)

### Completar o cancelar {#complete}

1. En **Estado de la acción rápida**, seleccione *Completado*. El campo se muestra una vez guardada la acción rápida, hasta
   que se completa o se cancela.
2. Confirme *¿Desea completar esta acción rápida?* con **Sí**.

El cambio se aplica a todos los activos de las líneas, y la acción rápida y sus líneas se cierran y pasan a ser de solo
lectura. Sin líneas
aparece *Para completar la acción rápida, agregue líneas primero.*

Para detenerla sin cambiar nada, seleccione *Cancelada* en **Estado de la acción rápida** y confirme.

## Qué cambia una acción rápida {#changes}

| Tipo de acción rápida | En cada activo |
|---|---|
| *Cambio de estado de disponibilidad* | **Disponibilidad** pasa a ser el estado nuevo |
| *Cambio de asignado* | **Responsable** pasa a ser el nuevo responsable, y **Empresa** la empresa del responsable |
| *Cambio de condición* | **Condición** pasa a ser la condición nueva |
| *Informe de fallo* | un informe de fallo nuevo con el mismo tipo, causa, acción y detalles |

La ubicación y la reserva no cambian. Cada cambio se registra en la **Cronología (nueva)** del activo como un evento
*Cambio rápido* hecho por *Acción rápida*, con el valor anterior y el posterior. Vea
[Cronología](../../topics/asset-timeline.md#events).

![La cronología de un activo después de una acción rápida](img/asset-timeline.png)

## Entregar activos e inventario: transferencias rápidas {#quick-move}

<!-- CHECK: Quick Moves have no entry in the Asset Insider site map (appmodulesitemap.yml, 2026-12-19). Say where users open
and create them once that is decided; until then the steps below start from an open quick move list. -->

### Crear la transferencia rápida {#qm-create}

1. Abra **Movimientos rápidos** y seleccione **Nuevo**.
2. Elija **Asignación desde** y luego **Ubicación Desde**: quién tiene ahora los activos y dónde. Solo se pueden elegir las
   ubicaciones de esa persona.
3. Elija **Responsable destino** y luego **Ubicación a**: quién los recibe y dónde.
4. Seleccione **Guardar**. El **Estado del movimiento rápido** es *En progreso*.

Al cambiar una persona se borra su ubicación, así que elija primero la persona.

### Añadir activos y artículos {#qm-lines}

1. En **Activos**, seleccione **Nuevo Línea de movimiento rápido**, elija el **Activo** y guarde. Solo se pueden elegir activos
   libres de **Asignación desde**. Cada activo queda reservado en el acto para la transferencia rápida: **Disponibilidad**
   *Reservado*, **Estado de la reserva** *Transferencia rápida*.
2. En **Elementos**, añada el inventario que se entrega: elija el **Artículo** en **Ubicación Desde** y la
   **Cantidad**. Si pide más de lo disponible, el formulario le avisa. La cantidad sale en el acto del inventario
   disponible.

<!-- CHECK: how Location From, Location To and Transaction (Quick Move) are filled on the item line – the item movement quick
create sets type Outbound and status Confirmed; the mapping from the quick move isn't in Git. -->

![Una transferencia rápida en progreso, con sus activos y artículos](img/quick-move.png)

### Completar o cancelar {#qm-complete}

Ponga el **Estado del movimiento rápido** y guarde:

- *Completado* – cada activo toma como responsable la persona de **Responsable destino**, como ubicación la de **Ubicación a** y la
  empresa del responsable. Queda *Listo para usar* y libre de nuevo. Los artículos llegan a **Ubicación a**: el movimiento de
  salida se completa y allí se recibe en el acto un movimiento de entrada.
- *Cancelada* – los activos quedan *Listo para usar* y libres de nuevo, y los movimientos de artículos se cancelan.
  <!-- CHECK: the item flow has no branch for a canceled outbound movement – confirm that cancelling returns the stock. -->

Después, la transferencia rápida pasa a inactiva y de solo lectura.

![Una transferencia rápida completada](img/quick-move-completed.png)

Cada activo movido recibe en su **Cronología (nueva)** un evento *Cambio rápido de propiedad* hecho por *Transferencia rápida*.
Los movimientos de artículos están en **Piezas de repuesto y consumibles → Movimientos de elementos**; vea
[Enviar inventario](../../topics/ai_itemmovement.md#send).

## Seguir sus cambios {#follow}

- **Acciones rápidas** tiene las vistas **Acciones rápidas abiertas** (predeterminada), **Acciones rápidas completadas**,
  **Acciones rápidas canceladas** y **Todas las acciones rápidas**.
- Una acción rápida de un solo activo se completa y se cierra en el acto, por eso está en **Acciones rápidas completadas**;
  añade ella misma su línea.
- La pestaña **Cronología (nueva)** de un activo muestra cada cambio, con la acción rápida o la transferencia rápida que lo hizo.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| *El activo está reservado para otra transacción.* | Una orden retiene el activo. Termine o cancele primero esa orden, o use un cambio de condición, que también funciona con activos reservados. |
| El activo no se ofrece en la línea | En los cambios de disponibilidad y de responsable, y en las transferencias rápidas, solo se pueden elegir activos libres; en un cambio de responsable, además, solo activos de las ubicaciones del nuevo responsable; en una transferencia rápida, solo activos de **Asignación desde**. Revise **Estado de la reserva**, **Responsable** y **Ubicación** del activo. |
| *Para completar la acción rápida, agregue líneas primero.* | Añada al menos un activo en **Líneas de acción rápida relacionadas** y luego complétela. |
| Se puso un valor equivocado | Una acción rápida completada no se puede cambiar. Cree una acción rápida nueva con el valor correcto. |
| No se puede elegir **Ubicación a** | Solo se ofrecen las ubicaciones de **Responsable destino**. Vincule primero a la persona con la ubicación. |
| La cantidad del artículo muestra un aviso | Pidió más que la **Cantidad disponible** en **Ubicación Desde**. Reduzca la cantidad o mueva el resto más tarde. |
| Los activos no cambiaron después de completar | El cambio se ejecuta en segundo plano. Actualice el activo pasado un minuto; si nada ha cambiado, pida a su administrador que revise los flujos de las acciones rápidas. |
