---
title: Plantillas de órdenes de trabajo
keys: [ai_workordertemplate, ai_tasktemplate, ai_assigneetemplate, ai_itemtemplate, ai_pipelinetemplate]
area: maintenance
order: 40
source-hash: 5e908b45bcf9
---

Una plantilla describe un trabajo estándar una sola vez, para que cada orden de trabajo de ese trabajo empiece igual: el tipo, las
personas, los artículos y los pasos. Las plantillas están en **Configuración → Plantillas**. Los planes de mantenimiento las usan para
crear sus órdenes, y los usuarios eligen una en una orden nueva.

## Plantillas de órdenes de trabajo {#work-order-template}

**Configuración → Plantillas → Plantillas de órdenes de trabajo.**

- **Plantilla de la orden de trabajo** – el nombre.
- **Detalles** – **Tipo de orden de trabajo**, **Prioridad de la orden de trabajo** y **Descripción**.
- **Cronogramas** – **Duración esperada** en días laborables.
- **Asignación** – de dónde toma la orden la **Empresa**, la **Ubicación** y el **Asignado primario**. Para cada uno elija:
  - *Seleccionar manualmente* – el valor que elija aquí;
  - *Seleccionar parámetro* – el valor de un parámetro;
  - *Propiedad actual del activo* – la empresa, ubicación o asignado del propio activo.
- **Ejecución** – **Reservar activo**: reserva el activo mientras el trabajo está en curso.

Debajo, la plantilla enumera sus tareas, asignados y artículos. El encabezado muestra el coste de artículos, el de asignados y el
total.

## Plantillas de tareas {#tasks}

Los pasos del trabajo, copiados a la orden como tareas: **Tema**, **Descripción**, **Tipo de tarea** (*Verificación*,
*Instrucción*, *Parámetro personalizado* o *Texto*), **Prioridad**, **Secuencia** y **Obligatorio**. Una tarea de parámetro
personalizado indica el **Parámetro** cuyo valor recoge. Con un **Grupo asociado**, la tarea va al activo hijo de ese grupo.

## Plantillas de asignado {#assignees}

Las personas que necesita el trabajo, por **Rol**: **Número de asignados**, **Horas de trabajo estimadas (por asignado)** y **Costo
por hora**. **Coste total estimado** = horas × costo por hora × número de asignados. La orden recibe una fila de asignado por persona.

## Plantillas de artículos {#items}

Los artículos que consume el trabajo: **Grupo**, **Cantidad** y **Precio unitario** (tomado del grupo, se puede cambiar). **Costo
total estimado** = cantidad × precio unitario. La orden recibe un movimiento de artículo por cada uno, desde su ubicación.

## Plantillas de pipeline {#pipeline-template}

**Configuración → Plantillas → Plantillas de pipeline.** El modelo de los [pipelines](ai_workorderpipeline.md) que un plan de
mantenimiento crea en una ubicación: **Plantilla de pipeline** (nombre), **Descripción**, **Prioridad del pipeline** y **Duración
esperada**.

## Cambiar una plantilla {#changes}

Una plantilla cambiada se aplica a las órdenes que la elijan después. En una orden existente, volver a elegir la plantilla sustituye
solo las tareas, asignados y artículos que aún no han empezado.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#ai-workordertemplate-work-orders-guide}
- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#ai-workordertemplate-maintenance-plans-guide}
