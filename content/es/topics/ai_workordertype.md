---
title: Ajustes de mantenimiento
keys: [ai_workordertype, ai_maintenancetype, ai_role, ai_failuretype, ai_failurecause, ai_failureaction, ai_resolution, ai_rootcause, ai_nonworkingday]
area: maintenance
order: 50
source-hash: afbf5c7b98e3
---

Las listas entre las que eligen las órdenes de trabajo y los planes de mantenimiento. Un administrador las configura una vez, en
**Configuración**, y las mantiene al día. Cada lista tiene una vista **Activos** y una **Inactivos**: desactive una entrada que ya no use
en lugar de eliminarla, para que las órdenes de trabajo anteriores conserven sus valores.

## Tipos de órdenes de trabajo {#work-order-types}

**Configuración → Mantenimiento → Tipos de órdenes de trabajo.** El tipo de trabajo de una orden, por ejemplo *Inspección*, *Reparación* o
*Calibración*. Toda orden de trabajo y toda plantilla de orden de trabajo necesita uno.

- **Tipo de orden de trabajo** – el nombre que eligen los usuarios.
- **Informar como inactividad** – marca las órdenes de este tipo como inactividad; una orden de trabajo toma el valor de su tipo.
- **Descripción** – para qué sirve el tipo.

## Tipos de mantenimiento {#maintenance-types}

**Configuración → Mantenimiento → Tipos de mantenimiento.** El tipo de mantenimiento que hace un plan de mantenimiento.

- **Tipo de mantenimiento** – el nombre.
- **Tipo de trabajo** – *preventivo* (trabajo planificado) o *correctivo* (trabajo que responde a una avería). Lo usan las cifras
  del programa de MPP: proporción preventiva, cumplimiento, trabajo planificado y costes.
- **Descripción**.

## Roles {#roles}

**Configuración → Mantenimiento → Roles.** Las habilidades u oficios que hacen el trabajo, por ejemplo *Electricista* o *Técnico*. Una
orden de trabajo pide personas por rol (pestaña **Recursos**), y una plantilla de orden de trabajo enumera los roles que necesita.

- **Rol** y **Descripción**.
- **Coste por hora** – el coste de una hora de este rol, usado para el coste de tiempo de las órdenes de trabajo.
- **Personas asociadas** – las personas que tienen este rol.

## Tipos, causas y acciones de fallo {#failures}

**Configuración → Mantenimiento → Tipos de fallo.** Una lista de tres niveles para registrar qué ha fallado:

1. **Tipo de fallo** – qué falló, con un nombre, un código opcional y una descripción. En la pestaña **Asociaciones**, vincúlelo a
   las categorías de activos a las que se aplica.
2. **Causas de fallo** – en el formulario del tipo de falla: por qué falló, cada una con un código opcional.
3. **Acciones de falla** – en el formulario de la causa: qué hacer ante esa causa.

Una orden de trabajo y una solicitud de servicio llevan un **Tipo de fallo**. Un informe de fallo registra el tipo, la causa y la
acción encontrados para un activo.

## Resoluciones y causas raíz {#resolutions}

**Configuración → Mantenimiento → Resoluciones** y **Causas raíz.** Listas cortas (nombre y descripción) que cierran una orden de trabajo:
en la sección **Resolución** de la orden, el usuario elige cómo se resolvió el problema y qué lo causó.

## Días no laborables {#non-working-days}

**Configuración → General → Días no laborables.** Festivos oficiales y días libres de la empresa: **Nombre del día**, **Tipo de día**
(*Día festivo* o *Específico de la empresa*) y **Fecha**.

Cuando Asset Insider calcula una duración en días – de una orden de trabajo, una tarea o un pipeline – omite los fines de semana y
los días de esta lista. Añada los festivos del año siguiente antes de que empiece.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#ai-workordertype-work-orders-guide}
