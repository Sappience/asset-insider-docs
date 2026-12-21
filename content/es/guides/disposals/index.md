---
title: Guía de enajenaciones
area: disposals
order: 10
source-hash: 84a603950851
---

Esta guía muestra cómo retirar un activo del uso: crea una enajenación para el activo, elige qué pasa con él, la envía para
aprobación cuando una política lo pide y la completa. También muestra qué cambia la enajenación en el activo y cómo seguir sus
enajenaciones. Los detalles están en [Enajenaciones](../../topics/ai_disposal.md).

## Antes de empezar {#before}

- Una enajenación es para un solo activo. Para dar de baja varios activos, cree una enajenación para cada uno.
- El activo debe estar libre: un activo reservado por otra transacción (una orden de transferencia, una orden de servicio, un
  arrendamiento/alquiler) no se puede dar de baja hasta que esa transacción termine. Vea
  [Disponibilidad, condición y reserva](../../topics/ai_asset.md#status).
- Decida qué pasa con el activo: se vende, se desmonta, se devuelve, se desecha u otra cosa. Para una venta, tenga a mano el
  comprador y el importe.
- Pregunte a su administrador si las enajenaciones necesitan aprobación. La necesitan cuando una
  [política de aprobación](../../topics/ai_approvalpolicy.md) activa para el proceso *Enajenación* coincide con el activo.

## Crear una enajenación {#create}

1. Abra **Tareas → Enajenaciones**. La lista muestra **Todas las enajenaciones**.

   ![La lista Enajenaciones](img/disposals.png)

2. Seleccione **Nuevo**.
3. Elija el **Activo enajenado**. La búsqueda encuentra activos por nombre o número interno. El activo no se puede cambiar después
   de guardar.

   ![Una enajenación nueva: el activo desechado y el escenario de enajenación](img/new-disposal.png)

4. Elija **Escenarios de enajenación**, es decir, qué pasa con el activo:
   - *Vender* – rellene el **Importe de ventas** y, si quiere, el **Cliente** que lo compra;
   - *Desmontar*, *Volver* o *Desechar*;
   - *Otros* – descríbalo en **Otro escenario de enajenación**.
5. Si otro activo toma el relevo de este, marque **Activo sucesor disponible** y elija el **Activo sucesor**.
6. Seleccione **Guardar**.

La enajenación recibe su número, por ejemplo *AIDI-00001014*, el **Estado de la enajenación** *Solicitado* y el **Origen de la enajenación**
*Manualmente*. El activo queda reservado para la enajenación: otras transacciones ya no pueden usarlo. La enajenación también
copia el número interno y el número de serie del activo.

![Una enajenación guardada para una venta: cliente, importe de ventas y los campos de aprobación y de completar](img/disposal-sell.png)

<!-- CHECK: P&L Center and Transaction Type under the sale fields – optional? Used for the Sold cost line? DI-Complete doesn't copy them to the cost. -->

## Enviar para aprobación {#approval}

Cuando una política de enajenación se aplica a la ubicación y la categoría del activo, la enajenación guardada muestra
**Sujeto de aprobación** y la política en **Política de aprobación**. Entonces la envía para aprobación antes de completarla.

1. Marque **Enviar para aprobación**.
2. Confirme que quiere enviarla.

Se pregunta a los aprobadores enseguida, y **Estado de aprobación** muestra *Enviado*. Cuando aprueban, la enajenación pasa a
*En progreso*; cuando la rechazan, o nadie responde a tiempo, pasa a *Cancelada* y el activo vuelve a estar libre. Cómo funcionan
las aprobaciones, a quién se pregunta y cómo responden está en la [Guía de aprobaciones](../approvals/index.md#send).

Si ninguna política activa coincide con el activo, la enajenación no tiene **Política de aprobación** y no necesita aprobación:
pase directamente a completarla.

<!-- CHECK: can Complete be ticked while the approval is Submitted? Nothing in the form script stops it. -->

## Completar la enajenación {#complete}

Cuando el activo se haya vendido, desechado o devuelto de verdad:

1. Abra la enajenación.
2. Marque **Completo**.
3. Confirme que quiere completarla.

El **Estado de la enajenación** pasa a *Completado*, y la enajenación pasa a ser de solo lectura e inactiva. La encontrará de nuevo en la
vista **Enajenaciones completadas**.

## Qué cambia en el activo {#asset}

Una enajenación completada cambia el activo por sí sola:

- el activo queda marcado como **Enajenado**, con el escenario de enajenación, y pasa a inactivo: ya no aparece en las vistas
  de activos activos;
- su **Disponibilidad** pasa a *Enajenado*;
- su pestaña **Ciclo de vida** muestra la enajenación en **Disposal Info**;
- vuelve a estar libre: ninguna transacción lo retiene;
- se quita de sus planes de mantenimiento, y sus órdenes de trabajo abiertas se cancelan con el motivo *Disposed*;
- su historial recibe un evento *Enajenado*. Vea [Cronología](../../topics/asset-timeline.md).

![La pestaña Ciclo vital de un activo enajenado](img/asset-lifecycle.png)

En una venta, el importe de ventas se registra como ingreso: aparece una línea de coste *Sold* en la pestaña **Costes** de la
enajenación y en el activo. Vea [Transacciones creadas automáticamente](../../topics/ai_cost.md#automatic). Otros costes de la
enajenación, por ejemplo una tarifa por retirar el activo, también se pueden añadir en la pestaña **Costes**.

![La pestaña Costes de una venta completada](img/disposal-costs.png)

## Cancelar una enajenación {#cancel}

Para detener una enajenación que todavía está *Solicitado*:

1. Abra la enajenación.
2. Marque **Cancelar**.
3. Confirme que quiere cancelarla.

El **Estado de la enajenación** pasa a *Cancelada* y el activo vuelve a estar libre. Una enajenación cancelada no se puede volver a usar:
cree una nueva cuando haga falta.

## Seguir sus enajenaciones {#follow}

**Estado de la enajenación** muestra en qué punto está una enajenación:

| Estado de la enajenación | Significa |
|---|---|
| **Solicitado** | creada; el activo está reservado; espera la aprobación o que se complete |
| **En progreso** | aprobada; espera que se complete |
| **Completado** | hecha; el activo está enajenado |
| **Cancelada** | detenida a mano, rechazada o con tiempo agotado; el activo vuelve a estar libre |

Las vistas de la lista **Enajenaciones** le ayudan a encontrarlas: **Enajenaciones abiertas**, **Pendiente de aprobación**,
**Enajenaciones completadas**, **Enajenaciones canceladas**, **Activos vendidos** y **Reemplazos**.

No todas las enajenaciones se crean a mano. **Origen de la enajenación** muestra de dónde viene:

- *Manualmente* – creada a mano, desde una línea presupuestaria o desde una
  [solicitud de activo](../asset-requests/index.md#fulfil) que reemplaza un activo;
- *Propuesta* – propuesta cada día para los activos libres que han llegado al final de su vida prevista;
- *Automáticamente* – cuando la condición de un activo pasa a *No reparable*, o su disponibilidad pasa a *Perdido*, *Vendido* o
  *Reemplazar*.

Estas enajenaciones están *Solicitado* como las demás: revíselas y luego complételas o cancélelas. Más en
[De dónde vienen las enajenaciones](../../topics/ai_disposal.md#origin).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| No se puede elegir el activo, o no se puede guardar porque el activo está reservado | Otra transacción retiene el activo. Termine o cancele esa transacción y luego cree la enajenación. |
| No hay **Política de aprobación**, aunque las enajenaciones deberían necesitar aprobación | Ninguna política de enajenación activa coincide con la ubicación y la categoría del activo. Pida a su administrador que revise **Proceso**, **Tipo de política**, **Aplicar política**, **Categoría** y el estado de la política. |
| **Estado de aprobación** *No se encontraron aprobadores* | La política no encontró a nadie a quien preguntar. Pida a su administrador que corrija sus aprobadores y luego marque **Enviar para aprobación** de nuevo. |
| La enajenación está *Cancelada* después de la aprobación | Un aprobador la rechazó, o nadie respondió a tiempo. Lea el comentario en la pestaña **Aprobadores** y cree una enajenación nueva si debe seguir adelante. |
| **Escenarios de enajenación** no se puede cambiar | Queda bloqueado una vez elegido y guardado, o una vez enviada la enajenación para aprobación. Cancele la enajenación y cree una nueva. |
| El activo sigue activo después de completar la enajenación | Completar se ejecuta en segundo plano. Espere un minuto y actualice el activo. |
