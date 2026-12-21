---
title: Enajenaciones
keys: [ai_disposal]
area: disposals
order: 10
source-hash: 1ae0beed4a3d
---

Una enajenación retira un activo del uso: vendido, desechado, devuelto, perdido o reemplazado. Abra las enajenaciones desde
**Tareas → Enajenaciones**.

## De dónde vienen las enajenaciones {#origin}

**Origen de la enajenación** muestra cómo se creó una enajenación:

- **Manualmente** – creada a mano o desde una línea presupuestaria;
- **Propuesta** – propuesta cada día para los activos libres que han llegado al final de su vida prevista (**Enajenación planificada**
  está marcada);
- **Automáticamente** – desde una [solicitud de activo](ai_assetrequest.md) que reemplaza un activo, o cuando la condición de un
  activo pasa a *No reparable*, o su disponibilidad pasa a *Perdido*, *Vendido* o *Reemplazar* (por ejemplo, tras un reemplazo
  en una [orden de servicio](ai_serviceorder.md)).

El activo queda reservado para la enajenación en cuanto esta se crea.

## Crear una enajenación {#create}

1. Abra **Enajenaciones** y seleccione **Nuevo**.
2. Elija el **Activo enajenado**. No se puede cambiar después de guardar.
3. En **Escenarios de enajenación**, elija *Vender*, *Desmontar*, *Volver*, *Desechar* u *Otros* (descríbalo en
   **Otro escenario de enajenación**).
4. Para *Vender*, rellene el **Cliente** y el **Importe de ventas** y, si quiere, el centro de costes y el tipo de coste.
5. Si un activo nuevo toma el relevo, marque **Activo sucesor disponible** y elija el **Activo sucesor**.
6. Seleccione **Guardar**.

## Aprobación {#approval}

Si se aplica una [política de aprobación](ai_approvalpolicy.md) a la ubicación y la categoría del activo, la enajenación muestra
**Sujeto de aprobación**. Marque **Enviar para aprobación** y confirme. Una enajenación aprobada pasa a *En progreso*; una rechazada
o con tiempo agotado se cancela.

## Completar o cancelar {#complete}

Marque **Completado** y confirme. Entonces el activo:

- queda marcado como enajenado, con el escenario de enajenación, y pasa a inactivo;
- se quita de sus planes de mantenimiento; sus órdenes de trabajo abiertas se cancelan;
- en una venta, el importe de ventas se registra como ingreso.

Marque **Cancelada** en su lugar para detener la enajenación: el activo vuelve a estar libre. Los costes de la enajenación van en
la pestaña **Costes**.

## Guías {#guides}

- [Guía de enajenaciones](../guides/disposals/index.md){#ai-disposal-disposals-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-disposal-approvals-guide}
