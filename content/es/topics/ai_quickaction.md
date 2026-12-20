---
title: Acciones rápidas
keys: [ai_quickaction, ai_quickactionline]
area: quick-actions
order: 10
source-hash: 6e7a698c25d7
---

Una acción rápida cambia una sola cosa en un activo o en muchos activos a la vez: la disponibilidad, el responsable o la condición,
o registra la misma falla en todos ellos. Abra las acciones rápidas desde **Tareas → Acciones rápidas**.

## Tipos de acción rápida {#types}

| Tipo de acción rápida | Qué cambia |
|---|---|
| **Cambio de estado de disponibilidad** | la disponibilidad del activo, por ejemplo *En uso*, *Listo para usar* o *Para reparación en garantía* |
| **Cambio de asignado** | el responsable; la empresa pasa a ser la del nuevo responsable |
| **Cambio de condición** | la condición del activo |
| **Informe de fallo** | crea un informe de fallo para cada activo, con el mismo tipo, causa, acción y detalles |

Solo se muestra el campo del tipo elegido. El tipo y el valor nuevo no se pueden cambiar después de guardar.

## Un activo {#single}

En un activo, seleccione **Acción rápida** en la barra de comandos. Elija el tipo y el valor nuevo y guarde: el cambio se aplica en
el acto, y la acción rápida se completa y se cierra. La disponibilidad y el responsable solo se pueden cambiar en un activo que no esté reservado por una transferencia, una
orden de trabajo u otra transacción.

## Muchos activos {#many}

1. Abra **Acciones rápidas** y seleccione **Nuevo**.
2. Elija el **Tipo de acción rápida** y el valor nuevo, y seleccione **Guardar**.
3. Añada los activos como líneas. En los cambios de disponibilidad y de responsable solo se pueden añadir activos libres; en un
   cambio de responsable, solo activos de ubicaciones del nuevo responsable.
4. En **Estado de la acción rápida**, seleccione **Completado** y confirme. **Estado de la acción rápida** se muestra una vez
   guardada la acción rápida. El cambio se aplica a cada activo y queda registrado en su historial, y el **Valor anterior** de
   cada línea conserva el valor del activo de antes del cambio.

Seleccione **Cancelada** para cerrar la acción rápida sin cambiar nada. Una acción rápida completada o cancelada pasa a ser
de solo lectura.

## Guías {#guides}

- [Guía de acciones rápidas](../guides/quick-actions/index.md){#ai-quickaction-quick-actions-guide}
