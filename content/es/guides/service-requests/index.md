---
title: Guía de solicitudes de servicio
area: service-requests
order: 10
source-hash: f95432172e3f
---

Esta guía sigue una solicitud de servicio de principio a fin: informa de un problema en un activo, envía la solicitud, el equipo
de mantenimiento la convierte en una [orden de trabajo](../../topics/ai_workorder.md) y la solicitud se cierra cuando el trabajo
está hecho. Los detalles están en [Solicitudes de servicio](../../topics/ai_servicerequest.md).

## Antes de empezar {#before}

- Cualquiera que pueda abrir **Solicitudes de servicio** puede informar de un problema. Para crear la orden de trabajo hace falta
  el rol **AI - Maintenance Agent** o **AI - Maintenance Manager**.
- Las listas **Categoría de servicio**, **Subcategoría de servicio** y **Tipo de fallo** se configuran en los ajustes de
  mantenimiento. Vea [Categorías de servicio](../../topics/ai_servicerequest.md#categories).
- Tenga a mano los datos del activo: su nombre o número y, si puede, una foto del problema.

## Informar de un problema {#report}

1. En el mapa del sitio, en **Tareas**, abra **Solicitudes de servicio**.

   ![La lista Solicitudes de servicio](img/service-requests.png)

2. Seleccione **Nuevo** y rellene:
   - **Activo** – el activo con el problema;
   - **Prioridad** – *Bajo*, *Medio*, *Importante* o *Urgente*; ayuda al equipo de mantenimiento a decidir qué atender primero;
   - **Categoría de servicio** y luego **Subcategoría de servicio** – qué tipo de servicio hace falta. Solo se ofrecen las
     subcategorías de la categoría elegida;
   - **Tipo de fallo** – para una falla, qué ha fallado. Solo se ofrecen los tipos de falla de la subcategoría elegida;
   - **Descripción** – qué ve, dónde y desde cuándo;
   - **Foto**, si ayuda.
3. Seleccione **Guardar**. La solicitud recibe su número y el **Estado de la solicitud de servicio** *Creado*.

![Una solicitud de servicio guardada, todavía sin enviar](img/new-request.png)

Al cambiar la categoría se borran la subcategoría y el tipo de falla; al cambiar la subcategoría se borra el tipo de falla.
Mientras no la envíe, puede cambiarlo todo.

## Enviar {#submit}

1. En la solicitud guardada, seleccione **Enviar**.
2. Confirme con **Aceptar**.

![La confirmación Enviar solicitud de servicio](img/submit-confirm.png)

La solicitud pasa a *Enviado*: **Enviado el** muestra cuándo, y la barra del proceso de negocio pasa a la etapa **Evaluación**.
Si rellenó un **Tipo de fallo**, al mismo tiempo se crea un **Informe de fallo** para el activo, vinculado a la solicitud.

Después de enviarla, los datos ya no se pueden cambiar. Solo se puede rellenar todavía un **Activo** vacío.

**Enviar** solo está disponible para la persona que creó la solicitud (y para los administradores), y solo mientras la solicitud
está *Creado*.

## Qué pasa después {#next}

Una solicitud enviada se convierte en una orden de trabajo de una de estas dos maneras.

**Sola.** Cuando el tipo de falla y la categoría del activo coinciden con un
[plan de mantenimiento](../../topics/maintenance-plan.md#plan-type) por evento activo para fallas notificadas, el plan crea la
orden de trabajo a partir del informe de fallo. La solicitud pasa a *En progreso* con la orden de trabajo rellenada, sin que nadie
seleccione ningún botón.

**Por el equipo de mantenimiento.** Un agente o un jefe de mantenimiento abre la solicitud enviada y la evalúa.

![Una solicitud de servicio enviada, con Crear orden de trabajo](img/submitted-request.png)

1. Seleccione **Crear orden de trabajo**. Se abre una orden de trabajo nueva con el **Activo** de la solicitud, su prioridad
   como **Prioridad de la orden de trabajo**, su descripción como **Descripción de la orden de trabajo**, su **Tipo de fallo** y
   su **Informe de fallo** ya rellenados. Puede cambiarlos.
2. Rellene la orden de trabajo: si quiere, una **Plantilla de la orden de trabajo**, y luego **Tipo de orden de trabajo**,
   **Prioridad de la orden de trabajo**, **Fecha de inicio esperada**, **Fecha de vencimiento esperada** y los demás campos que
   necesite. Vea [Crear una orden de trabajo](../../topics/ai_workorder.md#create).
3. Seleccione **Guardar y cerrar**.

![La orden de trabajo nueva, abierta desde una solicitud de servicio](img/create-work-order.png)

La solicitud queda vinculada a la orden de trabajo y pasa a *En progreso*.

**Crear orden de trabajo** solo está disponible para una solicitud con activo que esté enviada, o cuya orden de trabajo quedó como
*No realizado*, y solo para los agentes de mantenimiento, los jefes de mantenimiento y los administradores.

## Seguir la solicitud {#follow}

El **Estado de la solicitud de servicio** en el encabezado y la etapa de la barra del proceso de negocio muestran en qué punto
está la solicitud:

| Estado de la solicitud de servicio | Etapa | Significa |
|---|---|---|
| **Creado** | Envío | guardada, todavía sin enviar |
| **Enviado** | Evaluación | espera al equipo de mantenimiento |
| **En progreso** | En progreso | hay una orden de trabajo; ábrala desde **Orden de trabajo** |
| **Completado** | Completado | la orden de trabajo está completada; **Completado el** muestra cuándo |
| **Cancelada** | Cancelada | cancelada; **Motivo de cancelación** dice por qué |

![Una solicitud de servicio en progreso, con su orden de trabajo](img/in-progress.png)

Las etapas avanzan solas. No se pueden mover a mano: use los botones de la barra de comandos.

Para ver el trabajo en sí, abra la orden de trabajo desde **Orden de trabajo**. Su pestaña **Origen** muestra la
**Solicitud de servicio** y el **Informe de fallo** de los que procede. Cómo se hace el trabajo está en la
[Guía de órdenes de trabajo](../work-orders/index.md).

## Cerrar la solicitud {#close}

Una solicitud no se cierra a mano. Sigue a su orden de trabajo:

- cuando la orden de trabajo se [completa](../../topics/ai_workorder.md#complete), la solicitud pasa a *Completado* y se rellena
  **Completado el**;
- cuando la orden de trabajo se [cancela](../../topics/ai_workorder.md#cancel), la solicitud pasa a *Cancelada* con el
  **Motivo de cancelación** de la orden de trabajo;
- cuando la orden de trabajo se marca como [no realizada](../../topics/ai_workorder.md#cancel), la solicitud sigue *En progreso*.
  Seleccione **Crear orden de trabajo** para una nueva, o **Cancelar** si el trabajo ya no hace falta.

![Una solicitud de servicio completada](img/completed-request.png)

Una solicitud completada o cancelada pasa a inactiva y sale de las vistas de registros activos.

### Cancelar una solicitud {#cancel}

Cuando la solicitud ya no hace falta (el problema se resolvió solo, se creó dos veces o es del activo equivocado), cancélela
mientras está *Creado* o *Enviado*:

1. Seleccione **Cancelar**.
2. Introduzca el **Motivo de cancelación**.
3. Seleccione **Guardar y cerrar**.

Pueden cancelarla la persona que creó la solicitud, los agentes de mantenimiento y los jefes de mantenimiento. Si ya existe una
orden de trabajo, cancele la orden de trabajo en su lugar, salvo que haya quedado como *No realizado*: entonces cancele la solicitud.

## Cuando la reparación la hace un proveedor de servicio {#service-order}

Algunas reparaciones las hace una empresa externa, por ejemplo en garantía. Entonces el activo sale con una
[orden de servicio](../../topics/ai_serviceorder.md): registra el **Proveedor de servicio**, la **Ubicación de reparación**, cuándo
sale el activo y qué ha vuelto (**Resolución del servicio**). Las órdenes de servicio no están vinculadas a una solicitud de
servicio; mencione la orden de servicio en la descripción de la orden de trabajo para que el historial de la solicitud quede
completo.

<!-- CHECK: Service Orders has no entry in the Asset Insider site map, and dev-ai has no service orders. Confirm where users open
them (and whether they belong in this guide) before publishing. -->

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| No hay botón **Enviar** | La solicitud ya está enviada, o no la creó usted. Solo la persona que la creó (o un administrador) puede enviarla. |
| **Subcategoría de servicio** o **Tipo de fallo** no ofrece nada que encaje | Revise primero la **Categoría de servicio**: solo se ofrecen sus subcategorías y los tipos de falla de estas. Pida a su administrador que añada el que falta en los ajustes de mantenimiento. |
| Necesita cambiar una solicitud enviada | Los datos quedan bloqueados después de **Enviar**. Cancélela con un motivo e informe del problema de nuevo. |
| No hay botón **Crear orden de trabajo** | La solicitud debe tener un **Activo** y estar *Enviado*, o *En progreso* con una orden de trabajo *No realizado*, y usted necesita el rol AI - Maintenance Agent o AI - Maintenance Manager. |
| **No se permiten acciones manuales.** | Las etapas de la barra del proceso de negocio no se pueden mover a mano. Use **Enviar**, **Crear orden de trabajo** o **Cancelar**. |
| La solicitud sigue *En progreso* | Su orden de trabajo aún no ha terminado, o quedó como *No realizado*. Ábrala desde **Orden de trabajo** y revise su estado. Después de una no realizada, cree otra orden de trabajo o cancele la solicitud. |
| La solicitud se canceló, pero nadie la canceló | Se canceló su orden de trabajo. **Motivo de cancelación** muestra el motivo de la orden de trabajo. |
