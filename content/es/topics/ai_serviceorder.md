---
title: Órdenes de servicio
keys: [ai_serviceorder, ai_serviceorderline]
area: service-requests
order: 20
source-hash: 402d923469d8
---

Una orden de servicio envía activos a un proveedor de servicio para su reparación, en garantía o no, y registra lo que vuelve.

## Para qué sirve {#purpose}

Cuando un activo sale a reparar, lo tiene otra empresa. Una orden de servicio lo controla: qué activos salieron, a qué proveedor de
servicio, cuándo se espera que vuelvan y qué hizo el proveedor con cada uno. Mientras tanto, el activo está reservado y figura en el
proveedor, así que nadie lo planifica, lo mueve ni lo busca en la estantería.

Sin una orden de servicio, un activo en reparación parece uno disponible. Una garantía rechazada o un equipo reemplazado nunca llega
al registro del activo.

## Cuándo usarla {#use-cases}

- **Reparación en garantía** – fallan tres monitores en garantía. Los envía al proveedor de servicios de garantía con una sola orden de
  servicio y registra para cada uno si se reparó o se reemplazó.
- **Reparación de pago** – un portátil está fuera de garantía, pero vale la pena repararlo. Va a una empresa de reparaciones, y la
  factura se añade en la pestaña **Costes**.
- **El proveedor devuelve otro equipo** – un teléfono averiado se cambia por uno nuevo. La orden de servicio crea el activo nuevo con
  su número de serie, y se propone la enajenación del antiguo.
- **Garantía rechazada** – el proveedor encuentra daños por agua. El activo pierde su garantía y se puede enviar de nuevo como
  reparación de pago.

Use otra cosa cuando la reparación la hacen sus propias personas, o la visita de un contratista se planifica como un trabajo con tareas
y horas ([orden de trabajo](ai_workorder.md)), y cuando un activo solo pasa a otro sitio de su organización
([orden de transferencia](ai_transferorder.md) o [transferencia rápida](ai_quickmove.md)).

Cómo se hace, paso a paso: [Enviar un activo a reparación en garantía](../guides/warranties/index.md#repair).

## Cómo funciona {#how-it-works}

Una orden de servicio es para un solo proveedor de servicio, una sola ubicación de partida y una sola clase de reparación. Cada activo
es una línea y sigue su propio camino: se añade, se envía y vuelve con un resultado. Cuando se han devuelto todas las líneas, la orden
de servicio se completa.

### La orden y sus activos {#create}

Una orden de servicio dice qué clase de reparación es, dónde están ahora los activos, quién los repara y dónde. Los activos se añaden
como líneas una vez guardada la orden. Cada activo queda reservado para la orden de servicio en cuanto se guarda su línea.

Antes de eso, la disponibilidad del activo dice que necesita una reparación: *Para reparación en garantía* o *Para reparación fuera de
garantía*, que se pone con una [acción rápida](ai_quickaction.md). Solo se pueden añadir activos así (vea [Activo](#asset)).

### Enviar {#send}

**Enviar** se marca en una línea cuando el activo sale. El activo pasa a *En tránsito* hacia la ubicación de reparación, con el
proveedor de servicio como empresa. No se puede deshacer. Las líneas se pueden enviar en días distintos.

### Devolución {#return}

Cuando el activo vuelve, la línea recibe una **Resolución del servicio** – lo que hizo el proveedor – y se marca **Devuelto**. La línea
se completa, y el activo se actualiza según la resolución. Las líneas se pueden devolver en días distintos, cada una con su propia
resolución.

Paso a paso: [Registrar lo que volvió](../guides/warranties/index.md#return).

## Qué cambia {#effects}

### Mientras el activo está fuera {#asset-out}

| Cuándo | El activo |
|---|---|
| Se guarda la línea | *Reservado*, para la orden de servicio |
| Se marca **Enviar** | *En tránsito*, en la **Ubicación de reparación**, con el **Proveedor de servicio** como empresa |
| Se marca **Devuelto** | según diga su **Resolución del servicio**, vea más abajo |

### Cuando vuelve {#resolutions}

El activo vuelve a Ubicación Desde, con la empresa de esa ubicación, y queda libre de nuevo, salvo uno reemplazado:

| Resolución del servicio | El activo |
|---|---|
| **Reparado** | *Listo para usar*, condición *Operativo* |
| **No reparado** | *Listo para usar*, condición sin cambios |
| **Garantía rechazada** | *Para reparación fuera de garantía*; se le quita la garantía |
| **Reemplazado** | se crea un activo nuevo con el nuevo número de serie, que asume las garantías; el activo antiguo pasa a *Reemplazar* y se crea una enajenación para él |

Cada paso queda registrado en el historial del activo.

### El activo de reemplazo {#replacement-asset}

Con *Reemplazado*, el activo nuevo toma del antiguo el nombre, la categoría, el grupo, el responsable, el activo principal y el
proveedor. Está en Ubicación Desde, *Listo para usar* y *Operativo*, y los dos activos se indican uno a otro. Si el activo antiguo
estaba en garantía, sus garantías, el inicio de garantía, la duración y el proveedor de servicios pasan al activo nuevo.

El activo antiguo se queda en la ubicación de reparación, porque no vuelve. Su [enajenación](ai_disposal.md#from-asset) tiene el
escenario *Reemplazar* y espera a que alguien la revise y la complete. Los demás datos, como el precio de compra y los parámetros, no
se copian al activo nuevo.

### Costes {#costs}

Una orden de servicio no registra costes por sí misma. Los costes de la reparación – la factura, el transporte – van en la pestaña
**Costes**, cada uno para uno de los activos de la orden. Vea [Costes e ingresos](ai_cost.md).

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Maintenance Agent**, **AI - Maintenance Manager** | crean y cambian órdenes de servicio en su propia unidad de negocio |
| **AI - Asset Insider Manager** | crea y cambia todas las órdenes de servicio |
| **AI - Warehouse Agent** | cambia órdenes de servicio existentes en su propia unidad de negocio, por ejemplo marca activos como enviados o devueltos; no puede crear ninguna |
| **AI - Asset Manager**, **AI - Read-only** | las ven |
| Asset Insider | reserva los activos, los mueve con **Enviar** y **Devuelto**, crea el activo de reemplazo, completa la orden |

Una orden de servicio pertenece a la unidad de negocio de su **Ubicación Desde**.

## En detalle: la orden {#details}

### Tipo de orden de servicio {#type}

*Reparación en garantía* o *Reparación fuera de garantía*. Decide qué activos se pueden añadir. Todos los activos de una orden tienen el
mismo tipo, así que un activo cuya garantía se rechaza va en una orden nueva para la reparación de pago. No se puede cambiar después de
guardar.

### Ubicación Desde {#location-from}

Dónde están ahora los activos, y adónde vuelven. Solo se pueden añadir activos de esta ubicación. No se puede cambiar después de
guardar.

### Proveedor de servicio {#provider}

La empresa que repara los activos. Un activo enviado tiene esta empresa hasta que vuelve. En una reparación en garantía, es el
**Proveedor de servicios de garantía** de los activos. No se puede cambiar después de guardar.

### Ubicación de reparación {#repair-location}

Dónde se reparan los activos. Toma **Ubicación Desde**, para una reparación in situ, y se puede cambiar cuando los activos van a otro
sitio. Con la misma ubicación, un activo enviado se queda allí, pero aun así está *En tránsito*, con el proveedor como empresa, hasta
que se devuelve. No se puede cambiar después de guardar.

### Empresa de transporte y Fecha de devolución esperada {#planning}

Las dos son opcionales y para su información. En la fecha de devolución esperada no ocurre nada por sí solo, así que revise con
regularidad las órdenes abiertas.

### Estado de la orden de servicio {#status}

| Estado | Significa |
|---|---|
| *En progreso* | desde el principio hasta que se devuelve el último activo |
| *Completado* | se han devuelto todas las líneas; la orden está inactiva |
| *Cancelada* | detenida; la orden está inactiva |

**Cantidad asignada**, en el encabezado, es el número de activos de la orden.

## En detalle: las líneas {#line-details}

### Activo {#asset}

Los activos que se ofrecen dependen del tipo de la orden. Deben estar en **Ubicación Desde** y libres – no reservados por otra
transacción – y además:

| Tipo de orden de servicio | Se ofrecen |
|---|---|
| *Reparación en garantía* | activos *Para reparación en garantía*, con días de garantía restantes, cuyo **Proveedor de servicios de garantía** es el proveedor de servicio de la orden |
| *Reparación fuera de garantía* | activos *Para reparación fuera de garantía* |

El número interno y el número de serie del activo se copian a la línea. El activo no se puede cambiar después de guardar.

### Resolución del servicio {#resolution}

Lo que hizo el proveedor. Se puede elegir una vez marcado **Enviar**, y queda bloqueada una vez guardada:

- *Reparado* – el activo funciona de nuevo. Su condición pasa a *Operativo*.
- *No reparado* – vuelve como estaba. De todos modos queda *Listo para usar*, así que cambie su condición o su disponibilidad, o cree
  una enajenación, cuando no se pueda usar.
- *Garantía rechazada* – el proveedor no acepta la garantía. Se quitan el inicio de garantía, la duración y el proveedor de servicios
  del activo, terminan sus vínculos con las garantías y se registra el día del rechazo.
- *Reemplazado* – volvió otro equipo. Vea [El activo de reemplazo](#replacement-asset).

### Devuelto {#returned}

Se marca cuando el activo ha vuelto. Está disponible una vez elegida la resolución y, con *Reemplazado*, una vez rellenado el nuevo
número de serie. Completa la línea y pone en marcha los cambios en el activo.

### Número de serie (Reemplazo) y Reemplazo {#replacement}

**Número de serie (Reemplazo)** es el número de serie del equipo que recibió en su lugar. Es solo para *Reemplazado*. **Reemplazo**
muestra después el activo nuevo, una vez creado.

### Estado de línea {#line-status}

*En progreso* hasta que se devuelve el activo, luego *Completado*. Una línea *Cancelada* está inactiva y no mantiene abierta la orden.
El estado no se puede cambiar a mano en el formulario.

## Guías {#guides}

- [Guía de garantías](../guides/warranties/index.md){#ai-serviceorder-warranties-guide}
- [Guía de solicitudes de servicio](../guides/service-requests/index.md){#ai-serviceorder-service-requests-guide}
