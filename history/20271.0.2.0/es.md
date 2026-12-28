---
title: Asset Insider 27.1 – versión 20271.0.2.0
source-hash: d45e04222ea9
version: 20271.0.2.0
release: 27.1
hotfix: 2
date: 2026-12-13
---

Esta versión trae nuevos diálogos para órdenes de trabajo y tareas, aprobadores gestionados directamente en la política de aprobación, una exportación e importación de Excel de planes de mantenimiento más sencilla y nueve correcciones.

## Nuevo {#new}

- (maintenance) **Completar una tarea** desde la lista de tareas: seleccione una tarea y elija el botón para completarla.
- (maintenance) **Botón No realizado en la orden de trabajo**, junto a Cancelar. Pide el motivo y marca la orden como no realizada.
- (approvals) **Aprobadores en la política de aprobación.** Añada, cambie, desactive y quite aprobadores directamente en la política, en un panel lateral. Solo se ofrecen los roles destinados a aprobaciones, y los aprobadores secuenciales mantienen su orden automáticamente.

## Mejorado {#improved}

- (maintenance) **Nuevos diálogos.** Devolver equipo, separar un accesorio, cancelar una orden de trabajo o una solicitud de servicio y completar una tarea se abren en un nuevo diálogo con etiquetas y botones claros.
- (maintenance-plans) **La exportación e importación de Excel de planes de mantenimiento** es más sencilla: una fila de Disparadores por plan, las acciones nuevas reciben el nombre de su frecuencia, Publicar todos para los borradores importados y un resultado de la importación que puede volver a abrir.
- (maintenance) **Pipelines cerrados a mano.** Cuando su organización cierra los pipelines a mano, las órdenes de trabajo abiertas ya no impiden cerrar un pipeline como Completado o No realizado.

## Corregido {#fixed}

- (maintenance) Los diálogos anteriores mostraban etiquetas y botones vacíos.
- (approvals) Los aprobadores desactivados ya no reciben solicitudes de aprobación.
- (approvals) Las aprobaciones de órdenes de trabajo llegan ahora a los aprobadores definidos por rol.
- (maintenance-plans) Los usuarios que pueden cambiar una inscripción pueden ejecutar sus acciones, añadir líneas y dar de baja todas sin derechos adicionales sobre órdenes de trabajo y pipelines.
- (administration) La barra espaciadora vuelve a funcionar en el cuadro de búsqueda de las vistas de las páginas de Asset Insider.
- (assets) La Cronología de activos ya no muestra el botón de mantenimiento planificado.
- (maintenance-plans) La importación de Excel rechaza una fila de filtro con un objeto que el plan no tiene, e indica como obligatorio un operador o un valor borrado.
- (maintenance-plans) Los mensajes de la importación de Excel sobre una opción o un operador incorrectos indican que se elija de la lista de la celda.
- (maintenance) Los pipelines completados, cancelados o no realizados vuelven a quedar inactivos.
