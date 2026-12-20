---
title: Órdenes de trabajo
keys: [ai_workorder, ai_task, ai_assignee, ai_failurereport, ai_workorderline, ai_bpf_workorder, work-orders, ai-dialogs]
area: maintenance
order: 10
source-hash: ebdc7caeab52
---

Una orden de trabajo registra un trabajo sobre un activo: qué, dónde, quién, para cuándo y con qué coste. Se abren desde
**Mantenimiento → Órdenes de trabajo**. Los planes de mantenimiento crean órdenes por sí mismos; las demás se crean a mano.

## Crear una orden de trabajo {#create}

1. Abra **Órdenes de trabajo** y seleccione **Nuevo**.
2. Elija primero el **Activo**.
3. Si quiere, elija una **Plantilla de la orden de trabajo** – rellena casi toda la orden (vea [Plantillas](#template)).
4. Rellene lo que pide la primera etapa: **Tipo de orden de trabajo**, **Fecha de inicio esperada**, **Fecha de vencimiento
   esperada** y **Duración esperada**, y si hace falta **Empresa**, **Ubicación** y **Asignado primario**.
5. Seleccione **Guardar**.

## Las etapas {#stages}

La barra de proceso de arriba lleva la orden por sus etapas. Cada etapa pide sus propios campos y solo se pueden cambiar los campos
de la etapa actual. Pasar a la etapa siguiente fija el **estado de la orden de trabajo**:

| Etapa | Pide | Estado |
|---|---|---|
| Inicio | activo, tipo, fechas esperadas y duración | Creado |
| Programación | las fechas, empresa, ubicación, asignado primario, si necesita aprobación | Planificado |
| Aprobación | solo si la orden necesita aprobación: política de aprobación, enviar para aprobación | Planificado |
| Inicio real | **Fecha de inicio real** | Programado |
| En progreso | **Condición del activo**, **Fecha de fin real** | En progreso |
| Revisar | **Costo total calculado** (comprobar, no obligatorio), **Costo total confirmado**, **Cerrar orden como** | Para revisión |

Una vez rellenada la fecha de inicio real, solo un administrador del sistema o un Asset Insider Manager puede devolver la orden a una
etapa anterior.

## Qué ocurre en cada estado {#status-effects}

- **Programado** – los movimientos de artículos se confirman para la fecha de inicio, los asignados se programan, las fechas de
  vencimiento de las tareas siguen la de la orden y el asignado primario se añade a los asignados si falta.
- **En progreso** – con **Reservar activo** activado, el activo (y los activos de las tareas) se reservan, y ninguna otra
  transacción puede usarlos.
- **Completado** – el activo vuelve a estar libre y toma la **Condición del activo** de la orden; los movimientos de artículos se
  completan; los valores de las tareas de parámetro personalizado se escriben en el activo; se registran los costes de tiempo y un
  posible ajuste de coste (vea [Costes](#costs)); la solicitud de servicio vinculada se completa.
- Volver a **Creado** o **Planificado** también devuelve atrás los movimientos de artículos y los asignados.

## Completar una orden de trabajo {#complete}

En la etapa **Revisar**, elija **Cerrar orden como**:

- **Completado** – confirme, y la orden queda completada.
- **Con nueva orden de seguimiento** – se abre una nueva orden de trabajo rellenada desde esta (activo, ubicación, empresa,
  asignado, plantilla, tipo, prioridad, tipo de falla y más). Al guardarla, esta orden se completa y se abre la nueva. Si cancela la
  nueva orden, no se completa nada.

Solo un administrador del sistema, un Asset Insider Manager o un Maintenance Manager puede completar una orden de trabajo. Una orden
completada queda inactiva y de solo lectura.

## Cancelar o marcar como no realizada {#cancel}

**Cancelar** y **No realizado** en la cinta piden un motivo y luego cierran la orden:

- sus asignados y tareas abiertos se cancelan, sus movimientos de artículos abiertos se eliminan y un activo reservado se libera;
- **Cancelar** también cancela la solicitud de servicio vinculada; **No realizado** la deja abierta.

El propietario puede hacerlo mientras la orden está Creada, Planificada o Programada; un administrador del sistema, Asset Insider
Manager o Maintenance Manager en cualquier momento antes de cerrarla. Una orden cancelada o no realizada queda inactiva y de solo
lectura.

## Plantillas {#template}

Una **Plantilla de la orden de trabajo** rellena la orden a partir de un trabajo estándar. Elija primero el activo; la plantilla
sustituye entonces los valores actuales:

- en el formulario: tipo, prioridad, descripción, duración esperada, reservar activo, y empresa, ubicación y asignado primario – un
  valor fijo, el valor de un parámetro o el del propio activo, según la plantilla;
- al guardar: los asignados (por rol), los artículos a consumir y las tareas.

Cambiar o quitar la plantilla más tarde sustituye solo lo que aún no ha empezado: tareas no iniciadas, asignados aún planificados,
movimientos de artículos aún creados. Vea [Plantillas de órdenes de trabajo](ai_workordertemplate.md).

## Fechas y duración {#dates}

**Fecha de inicio esperada**, **Fecha de vencimiento esperada** y **Duración esperada** se rellenan entre sí: introduzca dos y la
tercera se calcula. **Duración esperada** es un periodo de tiempo, no un número de días: escríbala, por ejemplo, como
*30 minutos*, *4 horas* o *2 días* (se guarda en minutos). El cálculo cuenta días completos de 24 horas y omite los fines de
semana y los [días no laborables](ai_workordertype.md#non-working-days). Cuando las tres están rellenadas y la duración es más
larga que el tiempo entre las fechas, la duración muestra un aviso. **Duración real** se calcula igual a partir de las fechas
reales.

## Indicadores {#indicators}

La sección **Indicadores** avisa de problemas; no le impide seguir:

| Indicador | Avisa cuando | Se comprueba en |
|---|---|---|
| Verificación de ubicación | el activo está en otra ubicación que la orden | Planificado, Programado |
| Personas asignadas | un rol de la pestaña Recursos no tiene persona | Planificado |
| Verificación de disponibilidad | la ubicación no tiene suficiente de un artículo | Planificado |
| Comprobación de reserva | el activo está reservado por otra transacción | Programado |
| Tareas obligatorias | una tarea obligatoria no está completada | En progreso, Para revisión |

## Recursos {#resources}

La pestaña **Recursos** muestra quién hace el trabajo y qué usa:

- **Asignados** – una fila por persona necesaria, con **Rol**, la persona asignada, y horas de trabajo estimadas y reales. El costo
  por hora viene del rol.
- **Elementos** – los artículos a consumir, como movimientos de artículos desde la ubicación de la orden. Cambiar la ubicación mueve
  los movimientos abiertos a la nueva ubicación.

## Tareas {#tasks}

La pestaña **Tareas** contiene los pasos del trabajo. Cada tarea tiene un tipo:

- **Verificación** – elija un resultado;
- **Instrucción** – confirme que se hizo (sí / no);
- **Texto** – escriba una nota;
- **Parámetro personalizado** – introduzca un valor (fecha, número, texto, opción o registro) que se escribe en el parámetro del
  activo cuando se completa la orden.

Seleccione una tarea y **Completado**: introduzca su valor y la **Condición del activo**. Una tarea **Obligatoria** muestra un aviso
hasta que se completa. **Cancelar** cancela una tarea; su activo se libera.

## Costes {#costs}

La pestaña **Resumen de costos** compara el coste esperado y el real:

- **Esperado** – artículos (cantidad solicitada × precio) + tiempo (horas estimadas × costo por hora) + gastos.
- **Real** – artículos consumidos + tiempo (horas reales × costo por hora) + gastos (los registros de coste de la pestaña
  **Gastos**).
- **Costo total confirmado** – el coste que usted confirma en la etapa Revisar.

Al completar la orden se registra un coste por el trabajo de cada asignado y un **ajuste de coste** por la diferencia entre el total
confirmado y el calculado. Los costes del trabajo de los asignados se marcan como **Mano de obra**: ese trabajo ya está en el
tiempo, así que los gastos no los incluyen y no se cuenta dos veces.

## Aprobaciones {#approvals}

Cuando se aplica una política de aprobación, **Enviar para aprobación** en la etapa **Aprobación** envía la orden a los aprobadores de
la política: primero a quienes aprueban en paralelo, luego a los aprobadores secuenciales uno tras otro. **Estado de aprobación**
muestra en qué punto está: Enviado mientras los aprobadores responden, luego Aprobado (con la **Fecha de aprobación**), Rechazado,
Tiempo agotado o No se encontraron aprobadores. La aprobación nunca cambia el estado de la propia orden. Al terminar, **Enviar para
aprobación** vuelve a No, así que la orden se puede enviar de nuevo.

## Origen e informes de fallo {#origin}

La pestaña **Origen** muestra de dónde viene una orden automática: el **Disparador de orden de trabajo** y el **Plan de
mantenimiento**, la **Línea de inscripción**, el **Informe de fallo** o la **Solicitud de servicio**. Un informe de fallo registra el
tipo, la causa y la acción encontrados; al completar la orden, sus informes de fallo se vinculan al activo.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#workorder-guide}
- [Guía de solicitudes de servicio](../guides/service-requests/index.md){#ai-workorder-service-requests-guide}
