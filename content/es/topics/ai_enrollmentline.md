---
title: Inscripciones
keys: [ai_enrollmentline, ai_enrollment, ai_enrollmentitem]
area: maintenance-plans
order: 45
source-hash: f7836d96bb13
---

**Inscripciones** muestra cada acción de mantenimiento planificada de cada activo y ubicación inscritos en un plan de mantenimiento,
en todos los planes. Se abre desde **Mantenimiento → Inscripciones**.

## Para qué sirve {#purpose}

Un plan de mantenimiento dice lo que debería ocurrir. Las inscripciones dicen lo que ocurrirá, a qué activo y qué día, y qué pasó con
ello. Cada línea es una promesa: *este SAI pasa el servicio el 14 de mayo*. Cuando llega el día, la línea se convierte en una orden de
trabajo, y conserva el resultado.

Así, la lista es a la vez el calendario de mantenimiento de toda la organización y la prueba de lo que se hizo, no se realizó o se
canceló.

## Cuándo usarlo {#use-cases}

- **Planificar el mes que viene** – el responsable de mantenimiento filtra la lista por fecha y ve todas las acciones planificadas, de
  todos los planes y ubicaciones a la vez.
- **Averiguar por qué no hay orden de trabajo** – una impresora debía haber pasado el servicio la semana pasada. Su línea muestra si la
  acción sigue en espera, se canceló o nunca se planificó.
- **Prueba para una auditoría** – el auditor pide las inspecciones anuales de los extintores. Las acciones pasadas muestran cada una,
  con su fecha y su orden de trabajo.
- **Una nota para quien planifica** – el edificio está cerrado esa semana. Lo escribe en las notas de la acción.

Para un solo activo o ubicación, use otra cosa: la pestaña [Programa de MPP](enrollments.md) de su formulario muestra las mismas
acciones con cronología, calendario y cifras clave. Para cambiar qué se hace y con qué frecuencia, cambie el
[plan de mantenimiento](maintenance-plan.md).

Cómo hacerlo, paso a paso: [Las inscripciones en la guía de planes de mantenimiento](../guides/maintenance-plans/index.md#enrollments).

## Cómo funciona {#how-it-works}

### De dónde vienen las acciones {#origin}

Una **inscripción** conecta un activo o una ubicación con un [plan de mantenimiento](maintenance-plan.md). El motor de planes crea
entonces las **líneas** de la inscripción – una por acción planificada, con su fecha – y, cuando una acción vence, su orden de
trabajo o pipeline. Normalmente las líneas no se crean a mano; cambie el plan o la inscripción. Solo un plan con
frecuencia de acciones personalizada permite añadir una línea, que se marca como **Añadido manualmente**.

| | Es | Ejemplo |
|---|---|---|
| Plan de mantenimiento | la regla | SAI: revisión cada mes, servicio cada año |
| Inscripción | un activo o una ubicación que sigue la regla | el SAI de la sala de servidores 2 |
| Línea de inscripción | una acción en una fecha | servicio el 14 de mayo |

Solo las acciones a partir de hoy reciben una línea. Un activo que se inscribe en junio no recibe líneas de enero a mayo.

### La vida de una inscripción {#enrollment-life}

Un activo o una ubicación tiene como máximo una inscripción abierta por plan a la vez. La inscripción está:

- *Creado* – nueva; sus líneas aún no están;
- *Inscrito* – sigue el plan;
- *Fallido* – no se pudo planificar, porque la fecha de la que parte el plan está vacía en el activo o la ubicación. Rellene la fecha.
  La ejecución diaria lo intenta entonces de nuevo, cuando el plan inscribe objetos nuevos por sí mismo. Vea
  [Inscripciones fallidas](enrollments.md#failed);
- *Dado de baja* – terminada. **Motivo de baja** dice por qué.

Termina cuando alguien da de baja el activo, cuando este ya no cumple las condiciones del plan, cuando se desactiva el plan o cuando se
cierra la última acción. Las acciones que no han empezado se cancelan. Las órdenes de trabajo que ya existen se quedan y se terminan como
siempre.

Un activo puede estar inscrito a través de su ubicación. Su inscripción tiene entonces un **Inscripción principal**, el de la ubicación, y
termina con él.

### De una acción planificada a una orden de trabajo {#outcome}

Cada noche, Asset Insider busca las acciones a las que les ha llegado la fecha de ejecución y hace lo que dice cada una. Suele ser una
orden de trabajo a partir de la [plantilla](ai_workordertemplate.md) del plan, o un [pipeline](ai_workorderpipeline.md) para una
ubicación. A partir de ahí, la línea lo sigue: trabajo empezado, completado, cancelado o no realizado. Una acción nunca recibe dos
órdenes de trabajo.

La misma ejecución diaria inscribe los activos nuevos, da de baja los que ya no encajan y añade líneas a los planes que miran hacia
adelante un tiempo fijo.

### Solapamientos {#overlaps}

Un plan puede tener acciones con intervalos distintos, por ejemplo una revisión mensual y un servicio anual. Cuando el plan usa la
regla de solapamiento, un período que ya tiene una acción de intervalo más largo no recibe una de intervalo más corto: en el mes del
servicio anual se omite la revisión mensual, porque el servicio la incluye.

La acción que se omite no recibe ninguna línea. Las acciones con el mismo intervalo nunca se omiten entre sí, y las acciones con un
intervalo personalizado no se ven afectadas. Vea
[Restringir la superposición del calendario](maintenance-plan.md#restrict-schedule-overlapping).

## Qué cambia {#effects}

| Cuándo | Qué ocurre |
|---|---|
| Llega la fecha de ejecución | se crea la orden de trabajo o el pipeline, o el activo se transfiere a otro plan |
| La orden de trabajo empieza, o se completa, se cancela o no se realiza | la acción recibe el mismo estado |
| El trabajo se completa tarde y el plan tiene [Reprogramación automática](maintenance-plan.md#automatic-reschedule) | las siguientes acciones abiertas se mueven los días de retraso |
| Se cierra la última acción abierta | la inscripción termina; con [nueva inscripción automática](maintenance-plan.md#re-enrollment) empieza una nueva ronda de acciones |
| La inscripción termina | se cancelan las acciones que no han empezado |

Las líneas alimentan además las cifras del [Programa de MPP](enrollments.md): vencidas, cumplimiento, trabajo planificado y la previsión
de costes.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Maintenance Manager**, **AI - Asset Insider Manager**, **AI - Master Data Manager** | crean y cambian inscripciones y sus acciones |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | ven las inscripciones y sus acciones |
| Asset Insider | crea las líneas, crea las órdenes de trabajo y los pipelines, mantiene los estados |

## En detalle: una línea de acción {#line}

El formulario de la línea es casi todo de solo lectura: lo rellena el motor de planes. Usted solo escribe en **Notas**.

### Objeto {#object}

El **Activo** o la **Ubicación** de la acción. La acción propia de una ubicación suele ser un pipeline para todo lo que hay en ella.

### Fecha {#date}

El día para el que el plan tiene la acción. La orden de trabajo se puede crear antes o después; vea
[Fecha de ejecución del resultado](#execution-date).

### Duración y Fecha de finalización esperada {#duration}

**Duración** es cuánto tarda el trabajo, según la plantilla de orden de trabajo o la plantilla de pipeline. **Fecha de finalización
esperada** es la fecha límite de la orden de trabajo o el pipeline, una vez que existe. Después de ese día, una acción sin terminar está
vencida.

### Inicio del período, Fin del período y Rango de frecuencia {#span}

El período que representa la acción, y su intervalo. Una revisión mensual el 14 de mayo representa todo mayo: **Inicio del período** es
el 1 de mayo y **Fin del período**, el 31 de mayo. Las semanas van de lunes a domingo.

**Rango de frecuencia** ordena los intervalos: 1 día, 2 semana, 3 mes, 4 trimestre, 5 año, 100 personalizado. La
[regla de solapamiento](#overlaps) los compara.

### Evento {#event}

En planes activados por el valor de un parámetro o un informe de fallo: el **Campo del disparador**, el **Valor del disparador** y el
**Informe de fallo del disparador** que iniciaron la acción. **Valor** es la lectura para la que está planificada la acción, por ejemplo
50.000 km; cuando se completa el trabajo, toma la lectura real.

### Acción {#action}

Lo que hace la línea en su fecha de ejecución:

| Acción | En su fecha |
|---|---|
| *Crear orden de trabajo* | se crea una orden de trabajo a partir de la plantilla |
| *Crear pipeline* | se crea un pipeline; solo para una ubicación |
| *Transferir a otro plan de mantenimiento* | otro plan toma el relevo: el activo se inscribe en él y la línea se completa |
| *Sin acción* | no se crea nada; la línea se completa |

*Transferir a otro plan de mantenimiento* encaja con un cambio en la vida del activo, por ejemplo del plan para los años de garantía al
plan para después. Cuando el plan tiene [ramas](maintenance-plan.md#branching), la rama del activo decide la acción y la plantilla.

### Origen de la acción {#action-origin}

Cómo se fijó la acción: *Según plantilla*, *Copiar acción predeterminada*, *Copiar última acción* o *Añadido manualmente*. Las dos
copias vienen de la regla del plan para las acciones que van más allá de las que usted introdujo; vea
[Modo de expansión de ventana deslizante](maintenance-plan.md#expansion-behavior).

### Fecha de ejecución del resultado {#execution-date}

El día en que se crea la orden de trabajo o el pipeline. **Fecha de ejecución del resultado** se calcula a partir de la fecha de la
acción y su desplazamiento: para moverla, cambie el desplazamiento. Un **Valor de desfase del resultado (días)** de −14 crea la orden de
trabajo 14 días antes de la acción, así hay tiempo para planificar a las personas y pedir piezas. Cuando el plan cuenta la fecha como el
fin del trabajo, también se resta la duración.

El desplazamiento no se puede cambiar en este formulario. Cámbielo en el plan o, para una sola acción, en el
[Programa de MPP](enrollments.md). Con **Ejecución inmediata del resultado**, el resultado se crea de inmediato, sin esperar a una fecha.

### Resultado y Resultado generado {#generated}

**Resultado** es lo que se usa: la plantilla de orden de trabajo, la plantilla de pipeline o el otro plan. **Resultado generado** es lo
que salió de ello: la orden de trabajo o el pipeline. Ábralo desde aquí para ver el propio trabajo.

### Línea de registro principal {#parent-line}

Para un activo inscrito a través de su ubicación: la acción de la ubicación a la que pertenece esta. Se ejecuta justo después de ella, y
su orden de trabajo se une al pipeline de la ubicación.

### Notas {#notes}

Sus propias observaciones sobre esta acción concreta, por ejemplo *edificio cerrado hasta mediodía*. También se muestran en la
cronología y el calendario del Programa de MPP. No se copian a la orden de trabajo.

## En detalle: estados y vistas {#status-views}

### Estados de la acción {#statuses}

| Estado | Significado |
|---|---|
| Borrador | planificada, sin empezar |
| En espera de aprobación | sin empezar; el resultado espera una aprobación |
| En cola | planificada, a la espera de su fecha de ejecución; toda acción nueva empieza aquí |
| Creado | la orden de trabajo o el pipeline existe |
| Ejecución | su trabajo ha empezado |
| Completado | su trabajo está hecho |
| Cancelada | la acción o su orden de trabajo se canceló |
| No realizado | el trabajo no se hizo a tiempo |

*Borrador*, *En espera de aprobación* y *En cola* cuentan como **no iniciadas**; una acción no iniciada con fecha anterior a hoy está
**vencida** en las cifras del Programa de MPP. Una acción cuya orden de trabajo no está terminada en su fecha de finalización esperada
también está vencida.

Por eso, *En cola* es el estado normal de una acción del año que viene. Solo es motivo para mirar más de cerca cuando su fecha de
ejecución ya ha pasado.

Una acción *No realizado* está cerrada: ya no está vencida, pero cuenta como no hecha a tiempo en el
[cumplimiento](enrollments.md#compliance). Una cancelada no hacía falta.

### Vistas {#views}

- **Calendario de mantenimiento** (predeterminada) – todas las acciones, ordenadas por fecha.
- **Acciones activas** – las acciones que siguen abiertas: ni completadas, ni canceladas, ni no realizadas.
- **Acciones pasadas** – las cerradas: completadas, canceladas o no realizadas. Una acción vencida no está aquí, sino en
  **Acciones activas**.
- **Calendario solapado** – líneas que se solapan con otra línea (vea [Solapamientos](#overlaps)). Normalmente está vacía, porque las
  acciones que se solaparían no reciben línea.
- **Líneas de inscripción inactivas** – líneas de planes o inscripciones finalizados.

## Guías {#guides}

- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#ai-enrollmentline-maintenance-plans-guide}
