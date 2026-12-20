---
title: Solicitudes de servicio
keys: [ai_servicerequest, ai_bpf_servicerequest, ai_servicecategory, ai_problemtype]
area: service-requests
order: 10
source-hash: 55fab13cb8c0
---

Una solicitud de servicio informa de un problema o pide un servicio, normalmente para un activo. El equipo de mantenimiento la
evalúa y la convierte en una [orden de trabajo](ai_workorder.md). Abra las solicitudes de servicio desde
**Tareas → Solicitudes de servicio**.

## Crear una solicitud de servicio {#create}

1. Abra **Solicitudes de servicio** y seleccione **Nuevo**.
2. Rellene:
   - **Activo** – el activo afectado, si lo hay;
   - **Prioridad** – *Bajo*, *Medio*, *Importante* o *Urgente*;
   - **Categoría de servicio** y **Subcategoría de servicio** – qué tipo de servicio hace falta;
   - **Tipo de fallo** – opcional, para una falla;
   - **Descripción**, y una **Foto** si ayuda.
3. Seleccione **Guardar** y luego **Enviar**.

Al cambiar la categoría se borran la subcategoría y el tipo de falla. Después de enviar, los datos ya no se pueden cambiar.

## Estados y etapas {#stages}

| Estado de la solicitud de servicio | Etapa | Significa |
|---|---|---|
| **Creado** | Inicio; Envío en cuanto se abre el formulario | se está redactando |
| **Enviado** | Evaluación | espera al equipo de mantenimiento |
| **En progreso** | En progreso | se ha creado una orden de trabajo |
| **Completado** | Completado | la orden de trabajo está completada |
| **Cancelada** | Cancelada | cancelada, con un motivo |

Las etapas avanzan solas; no se pueden mover a mano.

## Enviar {#submit}

**Enviar** está disponible para la persona que creó la solicitud. Rellena **Enviado el**. Si hay un tipo de falla, al mismo tiempo
se crea un informe de fallo para el activo.

## Crear una orden de trabajo {#work-order}

Los agentes y los jefes de mantenimiento evalúan las solicitudes enviadas. En una solicitud con activo, seleccione
**Crear orden de trabajo**, rellene la orden de trabajo y guárdela. La solicitud queda vinculada a la orden de trabajo y pasa a
*En progreso*. Cuando la orden de trabajo se completa, la solicitud también se completa.

## Cancelar {#cancel}

Seleccione **Cancelar** en una solicitud creada o enviada, introduzca el **Motivo de cancelación** y confirme. Pueden cancelar la
persona que creó la solicitud, los agentes de mantenimiento y los jefes de mantenimiento.

## Categorías de servicio {#categories}

Las categorías de servicio y sus subcategorías se configuran en los ajustes de mantenimiento. Cada **Categoría de servicio** tiene
sus **Subcategorías de servicios**, y cada subcategoría lista los tipos de falla que le corresponden. Quien hace la solicitud solo
puede elegir una subcategoría de la categoría elegida y un tipo de falla de la subcategoría elegida. Vea también
[Tipos, causas y acciones de fallo](ai_workordertype.md#failures).

## Guías {#guides}

- [Guía de solicitudes de servicio](../guides/service-requests/index.md){#ai-servicerequest-service-requests-guide}
