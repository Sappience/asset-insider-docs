---
title: Solicitudes de servicio
keys: [ai_servicerequest, ai_bpf_servicerequest, ai_servicecategory, ai_problemtype]
area: service-requests
order: 10
source-hash: 5f659390a1a7
---

Una solicitud de servicio informa de un problema o pide un servicio, normalmente para un activo. Abra las solicitudes de servicio
desde **Tareas → Solicitudes de servicio**.

## Para qué sirve {#purpose}

Una solicitud de servicio es la puerta de entrada del mantenimiento. Las personas que usan los activos dicen qué va mal, en un solo
sitio y con los datos que necesita el equipo de mantenimiento. El equipo evalúa la solicitud y la convierte en una
[orden de trabajo](ai_workorder.md), y la persona que la creó puede seguirla hasta que el trabajo está hecho.

Sin ella, los problemas llegan por teléfono, por correo o no llegan. Nadie puede decir cuáles están esperando, y el historial del
activo no muestra cuántas veces ha fallado.

## Cuándo usarla {#use-cases}

- **Algo se ha averiado** – un empleado ve que la impresora de la segunda planta se atasca. Crea una solicitud con el activo, una
  descripción breve y una foto. Un agente de mantenimiento crea la orden de trabajo desde ella, con los datos ya rellenados.
- **Un fallo que hay que atender enseguida** – un servidor informa de un fallo de hardware. La solicitud lleva el tipo de fallo, y un
  [plan de mantenimiento](maintenance-plan.md#plan-type) por evento para ese fallo crea la orden de trabajo sin que nadie tenga que
  evaluarla.
- **Un servicio sin activo** – una sala de reuniones necesita otro enchufe. La solicitud se crea sin activo. El equipo añade el activo
  más tarde, cuando se sabe para cuál es el trabajo.
- **Revisar lo que está esperando** – cada mañana, el jefe de mantenimiento abre las solicitudes enviadas, empieza por las más
  urgentes y cancela las que se crearon dos veces.

Use otra cosa cuando ya conoce el trabajo y puede planificarlo usted mismo ([orden de trabajo](ai_workorder.md)), cuando el activo sale
a reparar a un proveedor de servicio ([orden de servicio](ai_serviceorder.md)), o cuando quiere un activo nuevo
([solicitud de activo](ai_assetrequest.md)).

Cómo se hace, paso a paso: [Guía de solicitudes de servicio](../guides/service-requests/index.md).

## Cómo funciona {#how-it-works}

Una solicitud se redacta, se envía, se evalúa y luego sigue a su orden de trabajo hasta el final. Usted usa los botones **Enviar**,
**Crear orden de trabajo** y **Cancelar**; el estado y la etapa avanzan solos.

### Crear una solicitud {#create}

Cualquiera que tenga acceso a Asset Insider puede crear una solicitud. Hasta que se envía solo existe un borrador: usted todavía puede
cambiarlo todo, y el equipo de mantenimiento aún no trabaja en ella.

Paso a paso: [Informar de un problema](../guides/service-requests/index.md#report).

### Enviar {#submit}

**Enviar** está disponible para la persona que creó la solicitud, y para un administrador del sistema, mientras la solicitud está
*Creado*. Rellena **Enviado el** y pasa la solicitud al equipo de mantenimiento. A partir de ahí, los datos ya no se pueden cambiar.
Si hay un tipo de fallo, al mismo tiempo se crea un informe de fallo para el activo.

Paso a paso: [Enviar](../guides/service-requests/index.md#submit).

### De la solicitud a la orden de trabajo {#work-order}

Los agentes y los jefes de mantenimiento evalúan las solicitudes enviadas. Una solicitud enviada se convierte en una orden de trabajo
de una de estas dos maneras:

- **Por una persona** – en una solicitud con activo, **Crear orden de trabajo** abre una orden de trabajo nueva. El activo, la
  prioridad, la descripción, el tipo de fallo y el informe de fallo se toman de la solicitud, y se pueden cambiar. Una vez guardada la
  orden de trabajo, la solicitud queda vinculada a ella y pasa a *En progreso*. Si la orden de trabajo nueva se cierra sin guardar, la
  solicitud sigue en *Enviado*.
- **Por un plan de mantenimiento** – cuando el tipo de fallo y el activo coinciden con un
  [plan de mantenimiento](maintenance-plan.md#plan-type) por evento activo para fallos notificados, el plan crea la orden de trabajo a
  partir del informe de fallo. La solicitud pasa a *En progreso* con esa orden de trabajo.

Paso a paso: [Qué ocurre después](../guides/service-requests/index.md#next).

### Estados y etapas {#stages}

| Estado de la solicitud de servicio | Etapa | Significa |
|---|---|---|
| **Creado** | Inicio; Envío en cuanto se abre el formulario | se está redactando |
| **Enviado** | Evaluación | espera al equipo de mantenimiento |
| **En progreso** | En Progreso | se ha creado una orden de trabajo |
| **Completado** | Completado | la orden de trabajo está completada |
| **Cancelada** | Cancelada | cancelada, con un motivo |

Las etapas avanzan solas; no se pueden mover a mano.

### Cancelar {#cancel}

**Cancelar** detiene una solicitud creada o enviada, por ejemplo una que se creó dos veces. Pide el **Motivo de cancelación**. Pueden
cancelar la persona que creó la solicitud, los agentes de mantenimiento y los jefes de mantenimiento, y también un administrador del
sistema. Cuando ya existe una orden de trabajo, la solicitud se cancela cancelando la orden de trabajo. Si esa orden de trabajo quedó
como *No realizado*, **Cancelar** vuelve a estar disponible en la solicitud.

Paso a paso: [Cancelar una solicitud](../guides/service-requests/index.md#cancel).

## Qué cambia {#effects}

Una solicitud por sí sola no cambia nada en el activo: el activo no se reserva, y su condición y su disponibilidad se quedan como
están. Lo que cambia son los registros del fallo y del trabajo:

- **Al enviar**, con un **Tipo de fallo** – se crea un informe de fallo para el activo, con la categoría del activo. Forma parte del
  historial de fallos del activo y puede poner en marcha un plan de mantenimiento.
- **Al crear la orden de trabajo** – la orden de trabajo y la solicitud se indican una a otra.

### Cuando se cierra la orden de trabajo {#work-order-closes}

Una solicitud no se cierra a mano. Sigue a su orden de trabajo:

| La orden de trabajo está | La solicitud |
|---|---|
| *Completado* | *Completado*; se rellena **Completado el** |
| *Cancelada* | *Cancelada*, con el **Motivo de cancelación** de la orden de trabajo |
| *No realizado* | sigue *En progreso* y vinculada a la orden de trabajo no realizada: el trabajo no se hizo, así que la necesidad sigue ahí. **Crear orden de trabajo** y **Cancelar** vuelven a estar disponibles en la solicitud |

Una solicitud completada o cancelada pasa a inactiva y sale de las solicitudes abiertas.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| Todos los que tienen el rol **AI - Asset Insider Baseline User** | crean solicitudes, envían y cancelan las suyas, y ven solo las suyas |
| **AI - Maintenance Agent**, **AI - Maintenance Manager** | evalúan las solicitudes enviadas de su unidad de negocio, crean las órdenes de trabajo, cancelan solicitudes |
| **AI - Asset Manager** | crea y cambia solicitudes en su propia unidad de negocio y en las unidades que dependen de ella |
| **AI - Asset Insider Manager** | crea y cambia solicitudes de toda la organización |
| **AI - Read-only** | ve las solicitudes de su propia unidad de negocio |
| Asset Insider | crea el informe de fallo, avanza las etapas, y completa o cancela la solicitud junto con su orden de trabajo |

Los botones tienen su propia regla: **Enviar** es para el propietario de la solicitud, **Crear orden de trabajo** para los agentes y
los jefes de mantenimiento, **Cancelar** para todos ellos. Un administrador del sistema puede usar los tres.

Una solicitud con activo pertenece a la unidad de negocio del activo. Así llega al equipo de mantenimiento que se ocupa del activo,
aunque la persona que la creó trabaje en otro sitio.

## En detalle: la solicitud {#details}

### Activo {#asset}

El activo que tiene el problema. No es obligatorio, pero solo se puede crear una orden de trabajo una vez rellenado. Un **Activo**
vacío es el único dato que todavía se puede rellenar después de enviar.

Rellénelo antes de enviar cuando pueda: el informe de fallo toma el activo en ese momento, y solo un informe de fallo con activo puede
poner en marcha un plan de mantenimiento.

### Prioridad {#priority}

Lo urgente que es la solicitud para usted: *Bajo*, *Medio*, *Importante* o *Urgente*. Ayuda al equipo a decidir qué atiende primero, y
pasa a ser la **Prioridad de la orden de trabajo** de la orden de trabajo nueva. No fija ningún plazo.

### Categoría de servicio y Subcategoría de servicio {#category-fields}

Qué tipo de servicio hace falta. Las dos son obligatorias. Las subcategorías que se ofrecen dependen de la categoría, y los tipos de
fallo que se ofrecen dependen de la subcategoría. Al cambiar la categoría se borran la subcategoría y el tipo de fallo; al cambiar la
subcategoría se borra el tipo de fallo.

### Tipo de fallo {#failure-type}

Qué ha fallado, cuando se trata de un fallo; por ejemplo *Atasco de papel*. Déjelo vacío cuando no ha fallado nada y pide un servicio.
Hace más que describir el problema:

- crea el informe de fallo cuando usted envía la solicitud;
- puede poner en marcha un plan de mantenimiento por evento para ese fallo;
- lo toma la orden de trabajo, así que más tarde puede ver qué fallos ocurren con más frecuencia.

### Descripción y Foto {#description}

**Descripción** dice con sus propias palabras qué ve, dónde y desde cuándo. Pasa a ser la **Descripción de la orden de trabajo**.
**Foto** muestra el problema, para que el equipo pueda llevar las piezas adecuadas. La foto se queda en la solicitud.

### Galería {#gallery}

Más imágenes del problema. También se muestran en la galería del activo y del informe de fallo de la solicitud. La pestaña aparece cuando
la solicitud tiene un **Activo**; una vez completada o cancelada, sus imágenes ya no se pueden cambiar. Más en
[Galería de imágenes](images-gallery.md).

### Informe de fallo {#failure-report}

El informe de fallo creado al enviar. Se muestra solo cuando existe. La causa y la acción se añaden allí una vez que se conocen
([informes de fallo](ai_workorder.md#failure-reports)).

### Orden de trabajo {#work-order-field}

La orden de trabajo que atiende la solicitud. Se muestra solo cuando existe, y no se puede cambiar a mano.

### Enviado el, Completado el y Motivo de cancelación {#dates}

**Enviado el** es cuándo se pasó la solicitud al equipo. **Completado el** es cuándo se completó o se canceló. Juntos muestran cuánto
tardó la solicitud. **Motivo de cancelación** se muestra solo en una solicitud cancelada; es el motivo que usted introdujo, o el de la
orden de trabajo cancelada.

## En detalle: categorías y vistas {#setup-views}

### Categorías de servicio {#categories}

Las categorías de servicio y sus subcategorías se configuran en los ajustes de mantenimiento: **Configuración → Mantenimiento →
Categorías de servicio** y **Subcategorías de servicios**. Cada **Categoría de servicio** tiene sus **Subcategorías de servicios**, y
cada subcategoría lista los tipos de fallo que le corresponden. Quien hace la solicitud solo puede elegir una subcategoría de la
categoría elegida y un tipo de fallo de la subcategoría elegida. Vea también
[Tipos, causas y acciones de fallo](ai_workordertype.md#failures).

Por ejemplo, la categoría *Equipos informáticos* tiene las subcategorías *Impresión* y *Red*, e *Impresión* ofrece los tipos de fallo
*Atasco de papel* y *Mala calidad de impresión*. Mantenga las listas cortas y con las palabras de quienes crean las solicitudes. Una
**Descripción** en cada una les ayuda a elegir.

**AI - Asset Insider Manager**, **AI - Asset Manager**, **AI - Maintenance Manager** y **AI - Master Data Manager** pueden crearlas y
cambiarlas.

### Vistas {#views}

- **Solicitudes de servicio abiertas** (predeterminada) – todo lo que no está completado ni cancelado.
- **Solicitudes de servicio en espera de evaluación** – enviadas, esperan al equipo de mantenimiento. Úsela como bandeja de entrada del
  equipo: Asset Insider no envía ningún mensaje cuando se envía una solicitud.
- **Solicitudes de servicio en progreso** – con una orden de trabajo que no ha terminado.
- **Solicitudes de servicio urgentes abiertas** – en progreso con la prioridad *Urgente*. Una solicitud enviada sin orden de trabajo no
  está en ella.
- **Solicitudes de servicio con órdenes de trabajo** – en cualquier estado.
- **Solicitudes de servicio completadas**, **Solicitudes de servicio canceladas** y **Todas las solicitudes de servicio**.

## Guías {#guides}

- [Guía de solicitudes de servicio](../guides/service-requests/index.md){#ai-servicerequest-service-requests-guide}
