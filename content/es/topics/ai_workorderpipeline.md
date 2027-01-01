---
title: Pipelines
keys: [ai_workorderpipeline]
area: maintenance
order: 20
source-hash: 3df694806be5
---

Un pipeline agrupa las órdenes de trabajo de un trabajo mayor – por ejemplo todas las revisiones del servicio anual de una
ubicación – para seguirlas como una sola. Los pipelines se abren desde **Mantenimiento → Pipelines**.

## Para qué sirve {#purpose}

Algunos trabajos son más grandes que un solo activo. El servicio anual de un edificio de oficinas puede suponer 40 órdenes de
trabajo: una por cada aire acondicionado, SAI y extintor. Cada una necesita sus propias tareas, horas y resultado, pero la pregunta
desde arriba es sobre todas ellas: *¿está listo el edificio, cuándo, y cuánto costó?*

Un pipeline la responde. Tiene sus propias fechas y su persona responsable, cuenta sus órdenes de trabajo, suma su coste y muestra
hasta dónde ha llegado el trabajo completo.

## Cuándo usarlo {#use-cases}

- **El servicio anual de una ubicación** – un [plan de mantenimiento](maintenance-plan.md) sobre la ubicación crea un pipeline cada
  año, con una orden de trabajo para cada activo que hay en ella.
- **Una ronda de inspecciones** – cada trimestre se revisan en la misma semana todos los vehículos de una cochera. El responsable
  sigue un solo pipeline en lugar de 25 órdenes de trabajo.
- **Un proyecto** – se reforma una oficina y se trabaja en impresoras, pantallas y cableado. Usted crea un pipeline a mano y le añade
  las órdenes de trabajo.

Use otra cosa para un solo trabajo en un solo activo: basta una [orden de trabajo](ai_workorder.md) con tareas y asignados. Las
órdenes de trabajo que solo coinciden en el tiempo tampoco necesitan un pipeline.

Cómo se hace, paso a paso: [Guía de órdenes de trabajo](../guides/work-orders/index.md).

## Cómo funciona {#how-it-works}

Un pipeline no hace ningún trabajo por sí mismo. El trabajo está en sus órdenes de trabajo, y el pipeline las sigue.

### De dónde vienen los pipelines {#create}

- **Desde un plan de mantenimiento** – un plan para ubicaciones con la acción *Crear pipeline* lo crea a partir de una
  [plantilla de pipeline](ai_workordertemplate.md#pipeline-template), para cada ubicación y cada acción a la que le llega la fecha. El
  nombre, la descripción, la prioridad y la duración vienen de la plantilla. Las órdenes de trabajo de los activos de la ubicación se
  le unen a medida que se crean. Mientras tanto, el formulario dice que las órdenes de trabajo se están generando.
- **A mano** – usted crea el pipeline con su nombre y sus fechas, y lo elige en el campo [Pipeline](ai_workorder.md#pipeline) de cada
  orden de trabajo que le pertenece.

Una orden de trabajo está como máximo en un pipeline. Cuando se pasa a otro, los dos se actualizan.

### Estado a partir de las órdenes {#status}

El estado del pipeline sigue a sus órdenes de trabajo:

- mientras haya una orden abierta – **En curso** si alguna ha empezado, si no **Creado**;
- cuando no queda ninguna abierta – **Completado** si al menos una se completó, si no **No realizado** si alguna no se realizó, si no
  **Cancelado**.

Por ejemplo, un pipeline tiene diez órdenes de trabajo. Empieza la primera: *En curso*. Nueve se completan y la última se cancela:
*Completado*. Una orden de trabajo cuenta como empezada a partir de *En progreso*.

Un pipeline cerrado se vuelve a abrir cuando se reabre una de sus órdenes de trabajo. Un pipeline sin órdenes de trabajo conserva el
estado que tiene.

**Fecha de inicio real** es el inicio real más temprano de sus órdenes de trabajo; cuando el pipeline se completa, **Fecha de
finalización real** es el fin real más tardío.

Un administrador puede desactivarlo con la variable de entorno *Pipeline status from work orders*; el estado se fija entonces a mano.
En ese caso, las fechas reales no se rellenan desde las órdenes de trabajo, y las órdenes de trabajo abiertas no le impiden cerrar el
pipeline.

### Cerrar un pipeline a mano {#close}

Normalmente no hace falta: la última orden de trabajo cierra el pipeline. No puede poner un pipeline en **Completado** o **No
realizado** mientras tenga órdenes de trabajo abiertas: complételas, cancélelas o ciérrelas antes. El mensaje dice cuántas siguen
abiertas.

Al completar un pipeline, las fechas reales vacías se rellenan: desde las órdenes de trabajo, o con la hora actual cuando estas no
tienen ninguna. Un pipeline no realizado no recibe fechas.

### Pipelines que se quedan vacíos {#empty}

Cada día se cancelan los pipelines creados que nunca tuvieron una orden de trabajo, una vez pasada su fecha límite esperada. Ocurre,
por ejemplo, cuando una ubicación no tiene ningún activo al que se aplique el plan.

## Qué cambia {#effects}

Un pipeline no cambia sus órdenes de trabajo ni los activos de estas. Cambiar sus fechas, su prioridad o su responsable principal no
cambia los de las órdenes de trabajo. Lo que sí cambia su estado:

- Un pipeline *Completado*, *Cancelado* o *No realizado* queda inactivo y sale de los pipelines activos.
- Cuando el pipeline lo creó un plan de mantenimiento, la acción planificada a la que pertenece recibe el mismo estado: *Ejecución*
  (en curso), *Completado*, *Cancelada* o *No realizado*. Así, el [Programa de MPP](enrollments.md) de la ubicación muestra si se hizo
  su servicio.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Maintenance Agent**, **AI - Maintenance Manager**, **AI - Asset Insider Manager** | crean y cambian pipelines |
| **AI - Asset Insider Baseline User**, **AI - Asset Manager**, **AI - Read-only** | ven los pipelines |
| Asset Insider | crea los pipelines de los planes de mantenimiento, fija el estado y las fechas reales, cancela los pipelines vacíos |

## En detalle: el pipeline {#form}

### Nombre del pipeline y Descripción {#name}

Cuál es el trabajo. Cuando viene de un plan de mantenimiento, los dos vienen de la plantilla de pipeline.

### Responsable principal {#primary-assignee}

La persona responsable del trabajo en su conjunto. Cada orden de trabajo tiene su propio asignado primario.

### Prioridad {#priority}

Lo importante que es el trabajo completo. Es para su planificación y no cambia la prioridad de las órdenes de trabajo.

### Fecha de inicio esperada, Duración esperada y Fecha límite esperada {#dates}

Para cuándo está planificado el trabajo. En un pipeline de un plan de mantenimiento, la fecha de la acción planificada es su fecha de
inicio o su fecha límite, según diga la [Fecha de referencia del pipeline](maintenance-plan.md#action-date-type-location) del plan; la
duración da la otra.

Las fechas son del pipeline en su conjunto. La fecha límite también decide cuándo se cancela un pipeline vacío.

### Fecha de inicio real y Fecha de finalización real {#actual-dates}

Cuándo empezó y terminó el trabajo de verdad. Se rellenan desde las órdenes de trabajo. Compárelas con las fechas esperadas para ver
si el trabajo se hizo a tiempo.

### Órdenes de trabajo, número y coste {#work-orders}

El formulario muestra las órdenes de trabajo del pipeline como lista y como gráfico. El encabezado muestra cuántas hay y el **Coste
total real**, la suma de sus costes confirmados. Las órdenes de trabajo canceladas y no realizadas no cuentan en ninguno de los dos,
porque no se hizo ningún trabajo.

### Estado {#status-field}

| Estado | Significa |
|---|---|
| *Creado* | no ha empezado ninguna orden de trabajo |
| *En curso* | ha empezado al menos una orden de trabajo, y al menos una sigue abierta |
| *Completado* | todas están cerradas, y al menos una se completó |
| *No realizado* | todas están cerradas; ninguna se completó, y al menos una no se realizó |
| *Cancelado* | todas están canceladas, o el pipeline se quedó vacío |

### Galería {#gallery}

Las imágenes de todo el trabajo: las agregadas en el pipeline y las de todas sus órdenes de trabajo. Una vez completado o cancelado el
pipeline, sus propias imágenes ya no se pueden cambiar. Más en [Galería de imágenes](images-gallery.md).

### Origen {#origin}

De dónde viene el pipeline: el **Plan de mantenimiento**, la **Línea de inscripción** – la acción planificada – y la **Plantilla de
pipeline**. Los rellena el plan y no se pueden cambiar. Un pipeline creado a mano no tiene ninguno.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#ai-workorderpipeline-work-orders-guide}
