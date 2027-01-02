---
title: Plantillas de órdenes de trabajo
keys: [ai_workordertemplate, ai_tasktemplate, ai_assigneetemplate, ai_itemtemplate, ai_pipelinetemplate]
area: maintenance
order: 40
source-hash: 86508933a058
---

Una plantilla describe un trabajo estándar una sola vez, para que cada orden de trabajo de ese trabajo empiece igual: el tipo, las
personas, los artículos y los pasos. Las plantillas están en **Configuración → Plantillas**.

## Para qué sirve {#purpose}

La mayor parte del trabajo de mantenimiento se repite: la misma inspección, en muchos activos, año tras año. Una plantilla guarda lo
que el trabajo necesita siempre, así que nadie lo escribe de nuevo y no se olvida nada. Todos hacen el trabajo de la misma manera, lo
planifique quien lo planifique y lo haga quien lo haga.

Las plantillas también llevan la estimación. Las horas, los roles y los artículos de una plantilla dan el coste de un trabajo así, y
Asset Insider lo usa para prever el coste del trabajo planificado mucho antes de que exista una [orden de
trabajo](ai_workorder.md).

## Cuándo usarla {#use-cases}

- **Mantenimiento planificado** – el servicio anual de un SAI. Un [plan de mantenimiento](maintenance-plan.md) indica la plantilla y
  crea cada año una orden de trabajo completa para cada SAI.
- **Una lista de comprobación que hay que seguir** – una inspección de vehículos con diez comprobaciones obligatorias. El técnico
  recibe siempre las mismas diez tareas.
- **Lecturas periódicas** – una revisión mensual de impresoras. Una tarea pide el contador de páginas y guarda el valor en el activo.
- **Un trabajo que se planifica a mano, pero a menudo** – preparar un portátil para un empleado nuevo. Quien planifica elige la
  plantilla en una orden de trabajo nueva y solo cambia lo que esta vez es distinto.
- **Un presupuesto para el año que viene** – con las horas y los artículos rellenados, el trabajo planificado del año próximo muestra
  su coste estimado.

No use plantilla para un trabajo puntual: rellene la propia [orden de trabajo](ai_workorder.md#create).

Cómo se hace, paso a paso: [Guía de órdenes de trabajo](../guides/work-orders/index.md).

## Cómo funciona {#how-it-works}

### Qué contiene una plantilla {#work-order-template}

Una **plantilla de la orden de trabajo** (**Configuración → Plantillas → Plantillas de órdenes de trabajo**) tiene los datos generales
del trabajo: tipo, prioridad, descripción, duración, quién y dónde. Debajo enumera tres clases de filas:

| Filas | Dicen | Pertenecen a |
|---|---|---|
| Plantillas de tareas | qué hay que hacer, paso a paso | cualquier número de plantillas: el mismo paso se puede compartir |
| Plantillas de asignado | qué roles hacen falta, cuántas personas y durante cuánto tiempo | esta plantilla |
| Plantillas de artículos | qué artículos se gastan | esta plantilla |

Una cuarta clase, la [plantilla de pipeline](#pipeline-template), va aparte. Es para trabajos que agrupan varias órdenes de trabajo.

### Dos maneras de usar una plantilla {#two-ways}

- **A mano** – un usuario elige la plantilla en una orden de trabajo. Primero hay que elegir el activo, porque la plantilla puede
  tomar valores de él. Tras una confirmación, los valores de la plantilla sustituyen a los de la orden de trabajo. Lo que está vacío
  en la plantilla se queda como está. Las tareas, los asignados y los artículos se añaden al guardar la orden de trabajo.
- **Con un plan de mantenimiento** – la acción del plan indica la plantilla. Cuando a la acción le llega la fecha, la orden de trabajo
  se crea completa.

Las dos maneras se diferencian en dos puntos:

| | A mano | Con un plan de mantenimiento |
|---|---|---|
| Fecha de vencimiento | fecha de inicio más **Duración esperada**; se omiten los fines de semana y los [días no laborables](ai_workordertype.md#non-working-days). Una fecha de vencimiento ya rellenada se conserva | tiempo de calendario, contado desde la fecha de la acción del plan; los fines de semana y los días no laborables no se omiten |
| *Seleccionar parámetro* | el valor **propio del activo** para el parámetro; si el activo no lo tiene, el valor **predeterminado** del parámetro | el valor **propio del activo** para el parámetro; si el activo no lo tiene, el campo queda vacío |

### Cambiar una plantilla {#changes}

Una plantilla cambiada se aplica a las órdenes de trabajo que la elijan después. Las órdenes de trabajo existentes conservan lo que
recibieron.

En una orden de trabajo existente, elegir otra plantilla sustituye solo las tareas, asignados y artículos que aún no han empezado. Las
tareas empezadas y completadas, las personas que ya han comenzado y los artículos que ya se han movido se quedan. Elegir la plantilla
que ya tiene no cambia nada. Para tomar una plantilla cambiada, vacíe el campo, guarde y elija la plantilla de nuevo.

Una plantilla de tarea se puede compartir. Un cambio en ella llega a todas las plantillas de órdenes de trabajo que la usan.

Las plantillas inactivas de tareas, asignados y artículos no se copian a las órdenes de trabajo nuevas. Desactive una para dejarla fuera
sin eliminarla.

## Qué cambia {#effects}

Una plantilla no cambia nada en un activo. Rellena la orden de trabajo:

| En la plantilla | En la orden de trabajo |
|---|---|
| Tipo, prioridad, descripción | se copian |
| Duración esperada | la duración esperada y la fecha de vencimiento |
| Reservar activo | si el activo queda [reservado](ai_workorder.md#reserve) mientras el trabajo está en curso |
| Asignación | la empresa, la ubicación y el asignado primario |
| Plantillas de tareas | una [tarea](ai_workorder.md#tasks) por cada una, no iniciada, con la fecha de vencimiento de la orden de trabajo |
| Plantillas de asignado | una fila de [asignado](ai_workorder.md#resources) por persona necesaria, con el rol, las horas y el coste por hora, pero sin nombre |
| Plantillas de artículos | un [movimiento de artículo](ai_itemmovement.md) por grupo, desde la ubicación de ejecución |

El **Coste total** de la plantilla es la estimación de las acciones planificadas que aún no tienen orden de trabajo. Lo ve como
previsión en el [Programa de MPP](enrollments.md#forecast).

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, **AI - Master Data Manager** | crean y cambian las plantillas de órdenes de trabajo con sus tareas, asignados y artículos |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | ven las plantillas |
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, un administrador del sistema | crean y cambian las plantillas de pipeline; los demás roles de arriba pueden verlas |
| Asset Insider | copia la plantilla a la orden de trabajo y calcula los costes |

## En detalle: la plantilla de la orden de trabajo {#details}

### Plantilla de la orden de trabajo {#name}

El nombre. Los usuarios y los planes de mantenimiento eligen la plantilla por él, así que nombre el trabajo y la clase de activo:
*SAI – servicio anual* mejor que *Servicio*.

### Tipo de orden de trabajo, prioridad y descripción {#general}

**Tipo de orden de trabajo** y **Prioridad de la orden de trabajo** son obligatorios. La orden de trabajo también toma
**Informar como inactividad** del [tipo](ai_workordertype.md#work-order-types), a mano y con un plan de mantenimiento. **Descripción de la orden de
trabajo** dice a quien hace el trabajo de qué se trata; deje los pasos sueltos para las tareas.

### Duración esperada {#duration}

Cuánto dura el trabajo, como periodo de tiempo; por ejemplo 4 horas o 2 días. Es obligatoria, porque da la fecha de vencimiento. Es el
tiempo desde el inicio hasta el fin, no las horas de trabajo de las personas: esas están en las plantillas de asignado.

### Asignación {#assignment}

Cómo recibe la orden de trabajo su **Empresa**, su **Ubicación** y su **Asignado primario**. Para cada uno, usted elige de dónde
viene el valor:

| Opción | El valor | Úsela cuando |
|---|---|---|
| *Seleccionar manualmente* | el que elige en la plantilla | es siempre el mismo, por ejemplo un solo proveedor de servicio |
| *Seleccionar parámetro* | el valor de un [parámetro](ai_parameter.md) | los activos tienen valores distintos, por ejemplo un parámetro *Empresa de servicio* |
| *Propiedad actual del activo* | la empresa, la ubicación o el asignado del propio activo | el trabajo se hace donde está el activo, o lo hace la persona que lo tiene |

Cuando una opción se deja vacía, la plantilla no rellena ese valor.

La ubicación importa para los artículos: se toman de la ubicación de ejecución de la orden de trabajo. Sin ubicación no se añade
ningún artículo.

### Reservar activo {#reserve}

Reserva el activo mientras el trabajo está en curso, para que nadie lo mueva ni lo entregue entretanto. Elíjalo para trabajos durante
los que no se puede usar el activo.

### Coste de artículos, Coste de asignados y Coste total {#costs}

Se muestran en el encabezado. **Coste de artículos** es la suma de las plantillas de artículos, **Coste de asignados** la suma de las
plantillas de asignado, y **Coste total** los dos juntos. Se calculan.

## En detalle: tareas {#tasks}

Los pasos del trabajo, copiados a la orden de trabajo como tareas. **Tema** es el paso en pocas palabras, y **Descripción** la
explicación. **Prioridad** es *Bajo*, *Normal* o *Alta*.

### Secuencia y Obligatorio {#task-order}

**Secuencia** es el orden de los pasos. **Obligatorio** marca los pasos que no se pueden omitir. Qué significa eso al completar la
orden de trabajo está en [Tareas](ai_workorder.md#tasks).

### Tipo de tarea {#task-type}

| Tipo de tarea | Para |
|---|---|
| *Verificación* | algo que comprobar |
| *Instrucción* | algo que hacer |
| *Parámetro personalizado* | un valor que leer o medir, guardado en un parámetro del activo |
| *Texto* | una respuesta con palabras |

### Parámetro {#task-parameter}

Solo para *Parámetro personalizado*, y ahí obligatorio: el [parámetro](ai_parameter.md) cuyo valor recoge la tarea, por ejemplo el
contador de páginas. Se pone en la tarea solo cuando el activo de la tarea tiene ese parámetro.

### Grupo asociado {#task-group}

Envía el paso a una parte del activo. En el servicio de un rack de servidores, un paso puede ser para el SAI que hay dentro:

- Cuando el propio activo de la orden de trabajo es de ese grupo, la tarea es para ese activo.
- Si no, la tarea va al activo hijo de ese grupo, cuando hay exactamente uno.
- Cuando no hay ninguno, o hay más de uno, la tarea no recibe activo, y usted lo elige en la orden de trabajo.

Sin grupo asociado, la tarea es para el activo de la orden de trabajo.

## En detalle: asignados {#assignees}

Las personas que necesita el trabajo, por [rol](ai_workordertype.md#roles) y no por nombre, porque la plantilla vale para todos los
emplazamientos y todos los años.

### Rol y Coste por hora {#assignee-role}

**Rol** es el oficio que hace falta. **Coste por hora** se toma del rol y se puede cambiar para este trabajo. Un cambio posterior del
coste del rol no cambia la plantilla.

### Número de asignados y horas {#assignee-hours}

**Número de asignados** es cuántas personas del rol hacen falta. **Horas de trabajo estimadas (por asignado)** es el tiempo que trabaja
cada una. La orden de trabajo recibe una fila de asignado por persona; quien planifica rellena después los nombres.

**Coste total estimado** = horas × coste por hora × número de asignados. Dos técnicos durante 3 horas a 40 la hora cuestan 240.

## En detalle: artículos {#items}

Los artículos que consume el trabajo, por ejemplo filtros o baterías. Vea [Artículos](ai_item.md).

### Grupo y Cantidad {#item-group}

**Grupo** dice qué hace falta, y **Cantidad** cuánto. La orden de trabajo recibe un movimiento de artículo por cada grupo, desde su
ubicación de ejecución, con el estado *Creado*. Si la ubicación aún no tiene el artículo, se añade allí sin nada en inventario, para
que vea que hay que suministrarlo.

### Precio unitario {#item-price}

Se toma del grupo y se puede cambiar. **Coste total estimado** = cantidad × precio unitario. Es la estimación de la plantilla; la
orden de trabajo usa el precio medio del artículo en la ubicación.

## En detalle: plantillas de pipeline {#pipeline-template}

**Configuración → Plantillas → Plantillas de pipeline.** El modelo de los [pipelines](ai_workorderpipeline.md) que un plan de
mantenimiento crea en una ubicación. Un pipeline agrupa las órdenes de trabajo de un trabajo mayor, por ejemplo el servicio anual de
todos los equipos de un edificio.

- **Plantilla de pipeline** – el nombre; pasa a ser el nombre del pipeline.
- **Descripción** y **Prioridad del pipeline** – se copian al pipeline.
- **Duración esperada** – el tiempo que dura todo el trabajo, como periodo de tiempo. A partir de ella, el plan calcula la fecha de
  inicio o la fecha límite del pipeline.

Una plantilla de pipeline no enumera órdenes de trabajo. Cuáles pertenecen al pipeline depende del plan y de los activos de la
ubicación. Vea [Plantilla de pipeline predeterminada](maintenance-plan.md#default-pipeline-template).

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#ai-workordertemplate-work-orders-guide}
- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#ai-workordertemplate-maintenance-plans-guide}
