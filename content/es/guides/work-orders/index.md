---
title: Guía de órdenes de trabajo
area: maintenance
order: 10
source-hash: e90fbd354aa3
---

Esta guía sigue una orden de trabajo de principio a fin: la crea, la planifica y asigna a las personas, hace el trabajo y lo
registra, completa la orden y sigue todo el trabajo abierto en el tablero. Los ejemplos usan una prueba trimestral de un SAI y el
mantenimiento de una impresora en una sucursal. Cada campo se explica en [Órdenes de trabajo](../../topics/ai_workorder.md).

## Antes de empezar {#before}

- Las órdenes de trabajo están en **Mantenimiento → Órdenes de trabajo**. Necesita permiso para crear y cambiar órdenes de trabajo.
- Prepare la [plantilla de orden de trabajo](../../topics/ai_workordertemplate.md#work-order-template) de cada trabajo estándar en
  **Ajustes → Plantillas → Plantillas de órdenes de trabajo**: su tipo, tareas, personas y artículos pasan a cada orden de trabajo
  que la usa.
- Las listas de las que elige una orden de trabajo se configuran en **Ajustes → Mantenimiento**:
  [tipos de órdenes de trabajo](../../topics/ai_workordertype.md#work-order-types) y [roles](../../topics/ai_workordertype.md#roles)
  con su costo por hora. Las fechas y las duraciones omiten los fines de semana y los
  [días no laborables](../../topics/ai_workordertype.md#non-working-days).
- Solo un administrador del sistema, un Asset Insider Manager o un Maintenance Manager puede completar una orden de trabajo.

## Crear una orden de trabajo {#create}

Una orden de trabajo viene de uno de tres sitios:

- **A mano**: para un trabajo puntual, como se describe más abajo.
- **Desde una solicitud de servicio**: alguien informa de un problema, y **Crear orden de trabajo** en la solicitud abre una nueva
  orden de trabajo para su activo ([Guía de solicitudes de servicio](../service-requests/index.md#next)).
- **Desde un plan de mantenimiento**: el plan crea sus órdenes de trabajo por sí mismo cuando les llega la fecha
  ([Guía de planes de mantenimiento](../maintenance-plans/index.md#work-orders)). Su pestaña **Origen** indica el plan.

Empiece como empiece, a partir de ahí la gestiona de la misma manera.

1. Abra **Mantenimiento → Órdenes de trabajo** y seleccione **Nuevo**. La barra de proceso de arriba empieza en la etapa
   **Inicio**.

   ![Una orden de trabajo nueva: la etapa Inicio de la barra de proceso](img/new-work-order.png)

2. Elija primero el **Activo**.
3. Elija una **Plantilla de la orden de trabajo**, si el trabajo tiene una. Rellena el tipo, la prioridad, la descripción, la
   duración esperada y la reserva del activo, y también la empresa, la ubicación y el asignado primario, según diga la plantilla.
   Al guardar, añade las tareas, las personas y los artículos de la plantilla. Una plantilla sustituye los valores que ya hay, así
   que se le pide que lo confirme.
4. Rellene lo que pide la etapa: **Tipo de orden de trabajo**, **Fecha de inicio esperada**, **Fecha de vencimiento esperada** y
   **Duración esperada**. Introduzca dos de las tres y la tercera se calcula
   ([Fechas y duración](../../topics/ai_workorder.md#dates)).
5. Si quiere, dele un **Nombre de la orden de trabajo** y revise **Prioridad**, **Tipo de falla** y
   **Descripción de la orden de trabajo**.
6. Seleccione **Guardar**. La orden de trabajo recibe su número y el estado *Creado*.

## Planificar y asignar el trabajo {#plan}

1. Seleccione **Fase siguiente**. La orden de trabajo pasa a **Programación** y su estado a *Planificado*.
2. Revise las fechas y rellene **Empresa**, **Ubicación de ejecución** y **Asignado primario**, la persona responsable.

   ![Una orden de trabajo planificada: la etapa Programación, la asignación y los cronogramas](img/work-order-planned.png)

3. Abra la pestaña **Recursos**. **Asignados** tiene una fila por cada persona que necesita el trabajo, con un **Rol** y las
   **Horas de trabajo estimadas**. Abra cada fila sin persona y elija la **Responsable** (la persona asignada). **Elementos**
   muestra los artículos que consume el trabajo, tomados de la ubicación de ejecución.

   ![La pestaña Recursos: el asignado y el artículo del mantenimiento de una impresora](img/resources.png)

4. Mire la sección **Indicadores**. Avisa cuando el activo está en otra ubicación, un rol no tiene persona o a la ubicación le
   falta un artículo ([Indicadores](../../topics/ai_workorder.md#indicators)). No le impide seguir.
5. Seleccione **Fase siguiente**. Cuando se aplica una política de aprobación, la orden de trabajo pasa primero por la etapa
   **Aprobación** ([Guía de aprobaciones](../approvals/index.md#send)). Después llega a **Inicio Real** y su estado pasa a
   *Programado*: las personas y los artículos se reservan para la fecha de inicio, y el asignado primario se añade a
   **Asignados** si falta.

## Hacer el trabajo {#do}

1. Cuando empiece el trabajo, rellene **Fecha de inicio real** en la etapa **Inicio Real** y seleccione **Fase siguiente**. La
   orden de trabajo está *En progreso*. Con **Reservar activo** activado, el activo queda reservado hasta que se cierre la orden.
2. Abra la pestaña **Tareas**. Muestra los pasos del trabajo en orden, cada uno con su tipo, la marca **Obligatorio** y su estado.

   ![La pestaña Tareas de una orden de trabajo en progreso: dos tareas completadas](img/tasks.png)

3. Para cada tarea, selecciónela y luego **Completar**. En el panel, introduzca el resultado (*Pasar*, *Bandera* o *Fallar* en una
   verificación, sí o no en una instrucción, una nota en una tarea de texto o un valor en un parámetro personalizado) y la
   **Condición del activo**, y luego seleccione **Guardar** ([Tareas](../../topics/ai_workorder.md#tasks)).

   ![Completar una tarea: el resultado y la condición del activo](img/complete-task.png)

4. En la pestaña **Recursos**, introduzca las **Horas de trabajo reales** de cada persona. Añada otros costes, como la factura de
   un contratista, en la pestaña **Gastos**.

Una tarea obligatoria que no está completada muestra un aviso en **Tareas obligatorias**, en **Indicadores**. Una tarea que no
hace falta se puede cancelar con **Cancelar**.

## Completar la orden de trabajo {#close}

1. En la etapa **En Progreso**, rellene **Condición del activo** (la condición en la que queda el activo) y
   **Fecha de fin real**. Luego seleccione **Fase siguiente**. La orden de trabajo está *Para revisión*.
2. En la etapa **Revisar**, compruebe el **Costo total calculado** e introduzca el **Costo total confirmado**. La pestaña
   **Resumen de costos** pone uno junto a otro el coste esperado y el real de artículos, tiempo y gastos
   ([Costes](../../topics/ai_workorder.md#costs)).

   ![La pestaña Resumen de costos de una orden de trabajo completada](img/cost-overview.png)

3. Elija **Cerrar orden como**:
   - *Completado*: confirme, y la orden de trabajo queda completada.
   - *Con nueva orden de seguimiento*: se abre una nueva orden de trabajo, rellenada a partir de esta. Al guardarla, esta se
     completa. Úselo cuando el trabajo encontró un problema que necesita otro trabajo.

   ![La etapa Revisar de una orden de trabajo completada: costo confirmado y Cerrar orden como](img/review-stage.png)

Una orden de trabajo completada es de solo lectura. El activo toma la **Condición del activo** de la orden y vuelve a estar libre,
los artículos se consumen, los valores de las tareas de parámetro personalizado se escriben en el activo y el tiempo de cada
persona se registra como coste ([Qué ocurre en cada estado](../../topics/ai_workorder.md#status-effects)). Una solicitud de servicio
vinculada a la orden también se completa. Cuando la orden de trabajo viene de un plan de mantenimiento, su estado vuelve a la línea
del plan.

<!-- CHECK: in dev-ai the Review stage of a work order completed with Close Order As stayed active (not finished): the stage
requires Calculated Total Cost, which stays empty until its rollup columns are calculated. Confirm what users see. -->

## Cancelar o marcar como no realizada {#cancel}

Cuando el trabajo no se va a hacer, seleccione **Cancelar** o **No realizado** en la cinta y escriba el **Motivo**:

- **Cancelar**: el trabajo ya no hace falta. Una solicitud de servicio vinculada también se cancela.
- **No realizado**: el trabajo debía hacerse, pero no se hizo. Una solicitud de servicio vinculada sigue abierta.

En los dos casos, las tareas y las personas abiertas se cancelan, los movimientos de artículos abiertos se eliminan y un activo reservado vuelve a
estar libre ([Cancelar o marcar como no realizada](../../topics/ai_workorder.md#cancel)).

<!-- CHECK: the Service requests guide saw a request canceled after its work order was marked Missed (AISR-00001022 in dev-ai);
the WO - Status Change flow cancels the request only for Canceled. Confirm which is right. -->

## Seguir el trabajo en el tablero {#board}

**Mantenimiento → Tablero Kanban** muestra las órdenes de trabajo abiertas como tarjetas en columnas (por defecto, una columna por
**Estado de la orden de trabajo**) para las fechas de inicio esperadas alrededor de hoy.

- Agrupe las columnas por otra cosa, como la prioridad, el tipo, la ubicación o el asignado primario, o por la fecha de inicio o
  de vencimiento de cada día de la semana.
- Reduzca el tablero con los filtros, por ejemplo a una ubicación o a un plan de mantenimiento, o busque en las tarjetas.
- Arrastre una tarjeta a otra columna para cambiarla. Un estado que necesita más datos, como una fecha de inicio real, los pide
  antes en un panel lateral. Una orden de trabajo ya empezada solo puede volver atrás si lo hace un administrador del sistema o un
  Asset Insider Manager.
- Seleccione el título de una tarjeta para abrir la orden de trabajo.

<!-- CHECK: the Kanban Board labels (group by, filters, card fields) come from the canvas page; check them in the app, and
whether the board is to be replaced by the Work Orders page (genpages/work-orders, taken out of the site map on 2026-10-16). -->

Las órdenes de trabajo que van juntas (por ejemplo, todas las revisiones del mantenimiento anual de una ubicación) se agrupan en un
[pipeline](../../topics/ai_workorderpipeline.md) (**Mantenimiento → Pipelines**), cuyo estado sigue a sus órdenes de trabajo.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **Seleccione un activo antes de usar una plantilla.** | Elija primero el **Activo** y luego la **Plantilla de la orden de trabajo**. |
| No hay tareas, personas ni artículos después de elegir una plantilla | Se añaden al guardar. Guarde la orden de trabajo y vuelva a abrir las pestañas **Tareas** y **Recursos**. |
| **La orden de trabajo ya ha comenzado.** al volver a una etapa anterior | Una vez rellenada la **Fecha de inicio real**, solo un administrador del sistema o un Asset Insider Manager puede devolver la orden de trabajo a una etapa anterior. |
| **Solo los administradores del sistema, los gestores de Asset Insider y los gestores de mantenimiento pueden completar la orden de trabajo.** | Pida a un gestor de mantenimiento que elija **Cerrar orden como**. |
| No se puede seleccionar **Fase siguiente** | Un campo de la etapa actual sigue vacío. Rellene todos los campos que muestra la etapa. |
| **Tareas obligatorias** muestra un aviso | Complete las tareas obligatorias en la pestaña **Tareas** antes de cerrar la orden de trabajo. |
| Un aviso en **Verificación de ubicación**, **Personas asignadas**, **Verificación de disponibilidad** o **Comprobación de reserva** | Corrija lo que indica (la ubicación, una persona que falta, un artículo que falta o un activo reservado) o siga sabiendo lo que hace. Vea [Indicadores](../../topics/ai_workorder.md#indicators). |
| No se puede mover una tarjeta en el tablero | Las órdenes de trabajo completadas y canceladas no se pueden mover, y algunos campos no se pueden cambiar una vez planificado o empezado el trabajo. Abra la orden de trabajo en su lugar. |
