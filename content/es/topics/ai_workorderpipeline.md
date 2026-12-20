---
title: Pipelines
keys: [ai_workorderpipeline]
area: maintenance
order: 20
source-hash: 2e114544dfd4
---

Un pipeline agrupa las órdenes de trabajo de un trabajo mayor – por ejemplo todas las revisiones del servicio anual de una
ubicación – para seguirlas como una sola. Los pipelines se abren desde **Mantenimiento → Pipelines**. Los planes de mantenimiento de
ubicaciones crean pipelines a partir de una **plantilla de pipeline**; también puede crear uno a mano.

## El formulario del pipeline {#form}

- **General** – **Nombre del pipeline**, **Descripción**, **Responsable principal** y **Prioridad**.
- **Timelines** – **Fecha de inicio esperada**, **Duración esperada** y **Fecha límite esperada**.
- **Execution** – **Fecha de inicio real** y **Fecha de finalización real**.
- **Reporting** y **Work Orders** – un gráfico y la lista de las órdenes de trabajo del pipeline.
- **Origin** – el **Plan de mantenimiento**, la **Línea de inscripción** y la **Plantilla de pipeline** de los que viene.

El encabezado muestra el número de órdenes de trabajo, el coste total real y el estado.

## Estado a partir de las órdenes {#status}

El estado del pipeline sigue a sus órdenes de trabajo:

- mientras haya una orden abierta – **En progreso** si alguna ha empezado, si no **Creado**;
- cuando no queda ninguna abierta – **Completado** si al menos una se completó, si no **No realizado** si alguna no se realizó, si no
  **Cancelada**.

Un pipeline cerrado se vuelve a abrir si una de sus órdenes se reabre. **Fecha de inicio real** es el inicio real más temprano de sus
órdenes; al completarse, **Fecha de finalización real** es el fin real más tardío.

Un administrador puede desactivarlo con la variable de entorno *Pipeline status from work orders*; el estado se fija entonces a mano.

## Cerrar un pipeline a mano {#close}

No puede poner un pipeline en **Completado** o **No realizado** mientras tenga órdenes abiertas: complételas, cancélelas o ciérrelas
antes. Al completarlo, las fechas reales vacías se rellenan.

Cada día se cancelan los pipelines creados que nunca tuvieron una orden de trabajo, una vez pasada su fecha límite esperada.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#ai-workorderpipeline-work-orders-guide}
