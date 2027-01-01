---
title: Órdenes de trabajo
keys: [ai_workorder, ai_task, ai_assignee, ai_failurereport, ai_workorderline, ai_bpf_workorder, work-orders, ai-dialogs]
area: maintenance
order: 10
source-hash: f22f6dba958d
---

Una orden de trabajo registra el trabajo que hay que hacer en un activo. Se abren desde **Mantenimiento → Órdenes de trabajo**.

## Para qué sirve {#purpose}

Una orden de trabajo planifica y registra un trabajo en un activo: qué hay que hacer, dónde, quién, para cuándo y con qué coste.
Reúne las personas, los artículos y las tareas del trabajo, lo lleva por la planificación, la ejecución y la revisión, y deja el
trabajo y su coste en el historial del activo.

## Cuándo usarla {#use-cases}

- **Mantenimiento periódico** – un SAI se prueba cada trimestre. El [plan de mantenimiento](maintenance-plan.md) crea cada orden de
  trabajo cuando le llega la fecha, con sus tareas, personas y artículos; el técnico hace la prueba y registra el resultado.
- **Algo se ha averiado** – un empleado informa de una impresora averiada en una [solicitud de servicio](ai_servicerequest.md).
  Usted crea la orden de trabajo desde la solicitud; al completar la orden de trabajo, la solicitud también se completa.
- **Un trabajo puntual** – un activo necesita una inspección o una reparación que nadie había planificado. Usted crea la orden de
  trabajo a mano, con una [plantilla](ai_workordertemplate.md) cuando es un trabajo estándar.
- **El trabajo encuentra otro problema** – usted cierra la orden de trabajo con una orden de seguimiento, que toma sus datos.

Use otra cosa cuando un activo sale a reparar a un proveedor de servicio ([orden de servicio](ai_serviceorder.md)), o cuando solo
cambia su persona, su disponibilidad o su condición y no se hace ningún trabajo ([acción rápida](ai_quickaction.md)).

Cómo se hace, paso a paso: [Guía de órdenes de trabajo](../guides/work-orders/index.md).

## Cómo funciona {#how-it-works}

Una orden de trabajo pasa de *Creado* por *Planificado*, *Programado*, *En progreso* y *Para revisión* hasta *Completado*. Por el
camino se puede detener como *Cancelada* o *No realizado*.

### De dónde vienen las órdenes de trabajo {#create}

- **A mano** – [cree una orden de trabajo](../guides/work-orders/index.md#create) para un trabajo puntual.
- **Desde una solicitud de servicio** – para el activo del que alguien ha informado.
- **Desde un plan de mantenimiento** – el plan crea sus órdenes de trabajo cuando les llega la fecha.

Una **Plantilla de la orden de trabajo** puede rellenar casi toda la orden (vea [Plantillas](#template)). Empiece como empiece, a
partir de ahí la orden de trabajo se gestiona de la misma manera.

### Las etapas {#stages}

La barra de proceso de arriba lleva la orden de trabajo por sus etapas. Cada etapa pide sus propios campos y solo se pueden cambiar
los campos de la etapa actual. Pasar a la etapa siguiente fija el **Estado de la orden de trabajo**:

| Etapa | Pide | Estado |
|---|---|---|
| Inicio | activo, tipo, fechas esperadas y duración | Creado |
| Programación | las fechas, empresa, ubicación, asignado primario | Planificado |
| Inicio Real | **Fecha de inicio real** | Programado |
| En Progreso | **Condición del activo**, **Fecha de fin real** | En progreso |
| Revisar | **Coste total calculado** (comprobar, no obligatorio), **Coste total confirmado**, **Cerrar orden como** | Para revisión |

Una vez rellenada la fecha de inicio real, solo un administrador del sistema o un Asset Insider Manager puede devolver la orden a una
etapa anterior.

### Completar una orden de trabajo {#complete}

En la etapa **Revisar**, elija **Cerrar orden como**:

- **Completado** – confirme, y la orden queda completada.
- **Con nueva orden de seguimiento** – se abre una nueva orden de trabajo rellenada desde esta (activo, ubicación, empresa,
  asignado, plantilla, tipo, prioridad, tipo de fallo y más). Al guardarla, esta orden se completa y se abre la nueva. Si cancela la
  nueva orden, no se completa nada.

Solo un administrador del sistema, un Asset Insider Manager o un Maintenance Manager puede completar una orden de trabajo. Una orden
completada queda inactiva y de solo lectura.

Paso a paso: [Completar la orden de trabajo](../guides/work-orders/index.md#close).

### Cancelar o marcar como no realizada {#cancel}

**Cancelar** y **No realizado** en la cinta piden un motivo y luego cierran la orden:

- Sus asignados y tareas abiertos se cancelan, sus movimientos de artículos abiertos se eliminan y un activo reservado se libera.
- **Cancelar** también cancela la solicitud de servicio vinculada; **No realizado** la deja abierta.

El propietario puede hacerlo mientras la orden está Creada, Planificada o Programada; un administrador del sistema, Asset Insider
Manager o Maintenance Manager en cualquier momento antes de cerrarla. Una orden cancelada o no realizada queda inactiva y de solo
lectura.

## Qué cambia {#effects}

Una orden de trabajo cambia otros registros a medida que avanza. El mayor cambio llega al final: una orden completada fija la
condición del activo, retira los artículos del inventario y registra el coste del trabajo.

### Qué ocurre en cada estado {#status-effects}

- **Programado** – los movimientos de artículos de la orden se confirman para la fecha de inicio, sus asignados se programan, las
  fechas de vencimiento de las tareas siguen la de la orden y el asignado primario se añade a los asignados si falta.
- **En progreso** – con **Reservar activo** activado, el activo (y los activos de las tareas) se reservan, y ninguna otra
  transacción puede usarlos.
- **Completado** – el activo vuelve a estar libre y toma la **Condición del activo** de la orden; los movimientos de artículos se
  completan; los valores de las tareas de parámetro personalizado se escriben en el activo; se registran los costes de tiempo y un
  posible ajuste de coste (vea [Costes](#costs)); la solicitud de servicio vinculada se completa.
- Volver a **Creado** o **Planificado** también devuelve atrás los movimientos de artículos y los asignados.

### Costes {#costs}

La pestaña **Resumen de costes** compara el coste esperado y el real:

- **Esperado** – artículos (cantidad solicitada × precio) + tiempo (horas estimadas × coste por hora) + gastos.
- **Real** – artículos consumidos + tiempo (horas reales × coste por hora) + gastos (los registros de coste de la pestaña
  **Gastos**).
- **Coste total confirmado** – el coste que usted confirma en la etapa Revisar.

Al completar la orden se registra un coste por el trabajo de cada asignado y un **Ajuste de coste** por la diferencia entre el total
confirmado y el calculado. Los costes del trabajo de los asignados se marcan como **Mano de obra**: ese trabajo ya está en el
coste de tiempo, así que los gastos no los incluyen y no se cuenta dos veces.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| Propietario de la orden de trabajo | la planifica; puede cancelarla o marcarla como no realizada mientras está Creada, Planificada o Programada |
| Asignado primario | la persona a cargo del trabajo |
| Asignados | hacen el trabajo, cada uno con un **Rol** que da el coste por hora |
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, administrador del sistema | completan la orden; pueden cancelarla en cualquier momento antes de cerrarla |

El rol **AI - Maintenance Agent** puede crear y cambiar órdenes de trabajo, pero no completarlas.

## En detalle: el trabajo {#details}

### Activo {#asset}

El activo en el que se hace el trabajo. Elíjalo primero: rellena la empresa, la ubicación de ejecución y el asignado primario
cuando están vacíos, y una plantilla también lo necesita.

### Nombre y descripción de la orden de trabajo {#name}

**Nombre de la orden de trabajo** es un título corto junto al número de la orden; se puede buscar por él. **Descripción de la orden
de trabajo** dice qué hay que hacer. Una plantilla la rellena, y al elegir un **Tipo de orden de trabajo** se puede ofrecer la
descripción del propio tipo.

### Tipo de orden de trabajo {#type}

La clase de trabajo, por ejemplo inspección o reparación, de su lista de [tipos de órdenes de
trabajo](ai_workordertype.md#work-order-types). Sirve para agrupar el trabajo e informar sobre él, y decide **Informar como
inactividad**.

### Prioridad {#priority}

Lo urgente que es el trabajo: *Bajo*, *Medio*, *Importante* o *Urgente*. Ayuda a decidir qué se hace primero; no cambia las fechas.

### Tipo de fallo {#failure-type}

Qué ha fallado, de su lista de [tipos de fallo](ai_workordertype.md#failures). Rellénelo en las reparaciones, para poder ver más
tarde qué fallos ocurren con más frecuencia.

### Informar como inactividad {#downtime}

Marca la orden como inactividad del activo: el activo no se pudo usar por su causa. Viene del tipo de orden de trabajo o de la
plantilla, y usted puede cambiarlo. Estas órdenes están en la vista **Tiempo de inactividad**.

### Reservar activo {#reserve}

Cuando está activado, el activo y los activos de las tareas quedan reservados mientras el trabajo está *En progreso*, así que
entretanto nadie puede transferirlos, darlos de baja ni entregarlos. Vuelven a estar libres cuando la orden se completa o se
cancela. Déjelo desactivado para trabajos que no impiden usar el activo.

### Plantillas {#template}

Una **Plantilla de la orden de trabajo** rellena la orden a partir de un trabajo estándar. Elija primero el activo; la plantilla
sustituye entonces los valores actuales:

- en el formulario: tipo, prioridad, descripción, duración esperada, reservar activo, y empresa, ubicación y asignado primario – un
  valor fijo, el valor de un parámetro o el del propio activo, según la plantilla;
- al guardar: los asignados (por rol), los artículos a consumir y las tareas.

Cambiar o quitar la plantilla más tarde sustituye solo lo que aún no ha empezado: tareas no iniciadas, asignados aún planificados,
movimientos de artículos aún creados. Vea [Plantillas de órdenes de trabajo](ai_workordertemplate.md).

## En detalle: asignación y fechas {#assignment}

### Empresa {#company}

La empresa de la orden de trabajo, normalmente la del activo. Se rellena desde el activo cuando está vacía, o con la plantilla.

### Ubicación de ejecución {#location}

Dónde se hace el trabajo; los artículos se toman del inventario de esta ubicación. Se rellena desde el activo cuando está vacía.
Al cambiarla, los movimientos de artículos abiertos pasan a la nueva ubicación.

### Asignado primario {#primary-assignee}

La persona responsable de la orden en su conjunto. Cuando la orden pasa a *Programado*, esta persona se añade a los asignados si
falta.

### Pipeline {#pipeline}

El [pipeline](ai_workorderpipeline.md) que agrupa esta orden con las demás órdenes de un trabajo mayor. El estado del pipeline sigue
a sus órdenes.

### Fechas y duración {#dates}

**Fecha de inicio esperada**, **Fecha de vencimiento esperada** y **Duración esperada** se rellenan entre sí: introduzca dos y la
tercera se calcula. **Duración esperada** es un periodo de tiempo, no un número de días: escríbala, por ejemplo, como
*30 minutos*, *4 horas* o *2 días* (se guarda en minutos). El cálculo cuenta días completos de 24 horas y omite los fines de
semana y los [días no laborables](ai_workordertype.md#non-working-days). Cuando las tres están rellenadas y la duración es más
larga que el tiempo entre las fechas, la duración muestra un aviso. **Duración real** se calcula igual a partir de las fechas
reales.

## En detalle: comprobaciones antes del trabajo y durante él {#checks}

### Indicadores {#indicators}

La sección **Indicadores** avisa de problemas; no le impide seguir:

| Indicador | Avisa cuando | Se comprueba en |
|---|---|---|
| Verificación de ubicación | el activo está en otra ubicación que la orden | Planificado, Programado |
| Personas asignadas | un rol de la pestaña Recursos no tiene persona | Planificado |
| Verificación de disponibilidad | la ubicación no tiene suficiente de un artículo | Planificado |
| Comprobación de reserva | el activo está reservado por otra transacción | Programado |
| Tareas obligatorias | una tarea obligatoria no está completada | En progreso, Para revisión |

### Qué hacer ante un aviso {#indicator-actions}

- **Verificación de ubicación** – mueva el activo, o cambie la **Ubicación de ejecución** cuando el trabajo se hace donde está el
  activo.
- **Personas asignadas** – elija una persona para cada rol en la pestaña **Recursos**.
- **Verificación de disponibilidad** – lleve a la ubicación los artículos que faltan, o pida una cantidad menor.
- **Comprobación de reserva** – averigüe qué transacción retiene el activo, y termínela o acuerde otra fecha.
- **Tareas obligatorias** – complete las tareas marcadas como obligatorias.

## En detalle: personas y artículos {#people-items}

### Recursos {#resources}

La pestaña **Recursos** muestra quién hace el trabajo y qué usa:

- **Asignados** – una fila por persona necesaria, con un **Rol**, la **Responsable** (la persona asignada), y las horas de trabajo
  estimadas y reales. El coste por hora viene del rol.
- **Artículos** – los artículos a consumir, como movimientos de artículos desde la ubicación de la orden. Cambiar la ubicación de
  ejecución mueve los movimientos abiertos a la nueva ubicación.

### Rol y Responsable {#role}

El **Rol** es la habilidad que necesita el trabajo, por ejemplo electricista, y trae el coste por hora. **Responsable** es la
persona. Una plantilla puede pedir un rol sin nombrar a nadie; usted elige la persona al planificar. Los dos quedan bloqueados una
vez que el asignado está *Programado*.

### Horas de trabajo estimadas y reales {#hours}

**Horas de trabajo estimadas** × **Coste por hora** da el coste esperado de una persona, y **Horas de trabajo reales** × **Coste por
hora** el real. Un asignado programado sin horas reales muestra un aviso en la lista: sin ellas, el trabajo de esa persona no cuesta
nada en sus informes.

### Coste por hora {#hourly-cost}

Se rellena desde el rol, y usted puede cambiarlo para esta orden, por ejemplo por horas extra.

### Artículos {#items}

Cada artículo es un [movimiento de artículo](ai_itemmovement.md) del tipo *Consumo*. Sigue a la orden: *Creado* mientras planifica,
*Confirmado* cuando la orden está *Programado* – la cantidad queda entonces apartada para ella – y *Completado* cuando la orden se
completa, lo que la retira del inventario.

## En detalle: tareas {#task-details}

### Tareas {#tasks}

La pestaña **Tareas** contiene los pasos del trabajo. Cada tarea tiene un tipo:

- **Verificación** – elija un resultado;
- **Instrucción** – confirme que se hizo (sí / no);
- **Texto** – escriba una nota;
- **Parámetro personalizado** – introduzca un valor (fecha, número, texto, opción o registro) que se escribe en el parámetro del
  activo cuando se completa la orden.

Seleccione una tarea y **Completar**: introduzca su valor y la **Condición del activo**. Una tarea marcada como **Obligatorio**
muestra un aviso hasta que se completa. **Cancelar** cancela una tarea; su activo se libera.

### Activo asociado y Grupo asociado {#task-asset}

Una tarea se puede hacer en el activo de la orden o en uno de sus activos hijos, por ejemplo la batería de un SAI. Cuando la
plantilla indica un **Grupo asociado**, la tarea va al activo hijo de ese grupo. Una tarea de parámetro personalizado escribe su
valor en el activo asociado.

### Responsable, prioridad y fechas de una tarea {#task-plan}

- **Responsable** – cuál de las personas de la orden hace la tarea.
- **Secuencia** – el orden de los pasos.
- **Prioridad** – *Bajo*, *Normal* o *Alta*.
- **Fecha de inicio**, **Fecha de vencimiento** y **Duración** – se rellenan entre sí, contando solo días laborables. La fecha de
  vencimiento sigue la de la orden cuando la orden se programa.

### Condición del activo de una tarea {#task-condition}

La condición en la que queda el activo de la tarea. Cuando la orden se completa, un activo hijo toma la condición de su tarea; el
propio activo de la orden toma la de la orden.

## En detalle: el resultado {#result}

### Fecha de inicio real y Fecha de fin real {#actual-dates}

Cuándo empezó y terminó el trabajo de verdad. El fin no puede ser anterior al inicio. **Duración real** se calcula a partir de ellas
en días laborables.

### Condición del activo {#condition}

La condición en la que queda el activo: *Operativo*, *Defectuoso*, *Roto* o *No reparable*. El activo la toma cuando se completa la
orden. Elija *No reparable* con cuidado: también crea una [enajenación](ai_disposal.md#from-asset) para el activo.

### Resolución, Causa raíz y Acciones tomadas {#resolution}

- **Resolución** – cómo se resolvió el problema, de su [lista](ai_workordertype.md#resolutions).
- **Causa raíz** – qué lo causó, de la misma configuración.
- **Acciones tomadas** – qué se hizo, con sus propias palabras.

No son obligatorias, pero son lo que buscará la próxima vez que falle el mismo activo.

## En detalle: campos de costes {#cost-details}

### Artículos, tiempo y gastos {#cost-parts}

| | Esperado | Real |
|---|---|---|
| Artículos | cantidad solicitada × precio | coste de los artículos consumidos |
| Tiempo | horas estimadas × coste por hora | horas reales × coste por hora |
| **Gastos** | registros de coste de la pestaña **Gastos** | lo mismo |

Todos se calculan. Use **Gastos** para lo que no es un artículo ni una hora, como la factura de un contratista o un viaje.

### Coste total confirmado y Ajuste de coste {#confirmed}

**Coste total confirmado** empieza con el total real y usted puede corregirlo en la etapa **Revisar**. La diferencia se registra
como un **Ajuste de coste**. Por ejemplo, con un total real de 180 y un total confirmado de 200, se registra un ajuste de 20.

### Centro de costes y Tipo de transacción {#cost-setup}

Cómo se clasifican los costes de la orden en sus [costes e ingresos](ai_cost.md#setup).

## En detalle: registros relacionados y vistas {#related}

### Origen e informes de fallo {#origin}

La pestaña **Origen** muestra de dónde viene una orden automática: el **Disparador**, y el **Plan de mantenimiento**, la **Línea de
inscripción**, el **Informe de fallo** o la **Solicitud de servicio**. Un informe de fallo registra el tipo, la causa y la acción
encontrados; al completar la orden, sus informes de fallo se vinculan al activo.

### Informes de fallo {#failure-reports}

Un informe de fallo tiene un **Tipo de fallo**, una **Causa de fallo** y una **Acción de fallo**. Cada uno depende del anterior: solo
se ofrecen las causas del tipo elegido y las acciones de la causa elegida. Un tipo de fallo también puede poner en marcha un
[plan de mantenimiento](maintenance-plan.md) por evento.

### Galería {#gallery}

Imágenes del trabajo, por ejemplo antes y después de la reparación. También se muestran en la galería del activo. La pestaña aparece cuando
la orden de trabajo tiene un **Activo**; una vez completada o cancelada, sus imágenes ya no se pueden cambiar. Más en
[Galería de imágenes](images-gallery.md).

### Órdenes de seguimiento {#follow-up}

Una orden creada con *Con nueva orden de seguimiento* indica la anterior en **Orden de trabajo asociada**. La orden anterior muestra
sus órdenes de seguimiento en la pestaña **Órdenes de seguimiento**.

### Vistas {#views}

- **Órdenes de trabajo abiertas** – todo lo que no está cerrado.
- **Todos los trabajos pendientes**, **Todos los trabajos planificados** y **Todos los trabajos programados** – órdenes abiertas que
  están en *Creado*, *Planificado* o *Programado*.
- **Órdenes de trabajo retrasadas** – órdenes abiertas que pasan alrededor de un día o más de su fecha de vencimiento esperada.
- **Tiempo de inactividad** – órdenes con **Informar como inactividad**.
- **Órdenes de trabajo completadas**, **Órdenes de trabajo canceladas** y **Órdenes de trabajo no realizadas** – las cerradas.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#workorder-guide}
- [Guía de solicitudes de servicio](../guides/service-requests/index.md){#ai-workorder-service-requests-guide}
