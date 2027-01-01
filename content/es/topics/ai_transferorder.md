---
title: Órdenes de transferencia
keys: [ai_transferorder, ai_transferorderline, new_transferorder]
area: transfer-orders
order: 10
source-hash: bdbd0e10df16
---

Una orden de transferencia envía activos y artículos de una ubicación a otra, con una aprobación opcional y pasos separados de envío
y recepción. Abra las órdenes de transferencia desde **Suministro → Órdenes de transferencia**.

## Para qué sirve {#purpose}

Cuando los activos viajan, hay un tiempo en el que no están en ninguna de las dos ubicaciones. Una orden de transferencia lo cubre:
los activos quedan reservados mientras se prepara el envío, *En tránsito* por el camino, y en la nueva ubicación solo cuando alguien
los ha recibido allí. Ambas partes ven qué se envió y qué llegó, así que una caja perdida se nota en el acto y no en la siguiente
verificación de inventario.

## Cuándo usarla {#use-cases}

- **Inventario para una sucursal** – el almacén central envía 20 portátiles y una caja de tóner a una sucursal. La sucursal los
  recibe pieza a pieza.
- **Un SAI se traslada a otro edificio** – una empresa de transporte lo recoge el lunes y lo entrega el miércoles. Hasta entonces
  aparece *En tránsito*, y nadie planifica trabajo en él.
- **Ambas partes deben estar de acuerdo** – el centro que envía tiene que ceder un vehículo y el que recibe tiene que aceptarlo.
  Cada ubicación tiene su propia política de aprobación.
- **Una solicitud que se cumple desde el inventario** – una solicitud de activo aprobada encuentra la impresora en otro almacén, y
  la orden de transferencia se crea por usted.

Use otra cosa cuando los activos cambian de manos en el acto y nadie tiene que enviarlos ni recibirlos ([transferencia
rápida](ai_quickmove.md)), cuando solo cambia un dato del activo ([acción rápida](ai_quickaction.md)), o cuando el activo va a un
proveedor de servicios y vuelve ([orden de servicio](ai_serviceorder.md)).

Cómo hacerlo, paso a paso: [Guía de órdenes de transferencia](../guides/transfer-orders/index.md).

## Cómo funciona {#how-it-works}

Una orden va de una ubicación a otra ubicación y a una persona. Usted lista los activos y los artículos, consigue la aprobación si
una política la pide, inicia el envío y marca lo que sale. La otra parte marca lo que llega. La orden se cierra sola cuando se ha
recibido todo.

### De dónde vienen las órdenes de transferencia {#create}

- **A mano** – usted elige **Ubicación Desde**, **Ubicación a** y **Responsable destino**, y añade los activos y los **Artículos
  salientes**. Paso a paso: [Crear una orden de transferencia](../guides/transfer-orders/index.md#create).
- **Desde una solicitud de activo** – cuando se envía una [solicitud de activo](ai_assetrequest.md), crea una orden por ubicación
  de origen para sus líneas *Desde inventario*. La orden ya está aprobada y lista para el envío, y su
  **Responsable destino** es la persona principal de Ubicación a.

### Las etapas {#stages}

| Etapa | Qué ocurre | Estado de la orden de transferencia |
|---|---|---|
| **Crear orden de transferencia** | la orden, sus activos y sus artículos | *Solicitado* |
| **Etapa de aprobación** | solo si se aplica una política de aprobación | *Solicitado* → *Preparado* |
| **Etapa de envío** | se envían los activos y los artículos | *Enviado* |
| **Etapa de recepción** | se reciben en Ubicación a | *Recibida* |

Una etapa no se puede devolver atrás. Sin política de aprobación, la orden sigue en *Solicitado* hasta que se envía.

### Aprobación {#approval}

Las políticas de aprobación de la ubicación de envío y de la ubicación de recepción se eligen solas; cuando todos los activos son de
una misma categoría, gana una política para esa categoría. Si se aplica alguna, active **Enviar para aprobación**. Cuando todos han
aprobado, la orden pasa a *Preparado*. Una orden rechazada o con tiempo agotado se cancela, sus activos vuelven a estar
libres y sus artículos ya no están reservados suavemente.

### Envío {#ship}

**Iniciar envío** indica que la preparación ha terminado: cada línea de activo y cada artículo saliente queda marcado como listo para
el envío. Después, cada línea de activo se pone en *Enviado* y cada artículo saliente se confirma. Cuando todo está hecho, la orden
pasa a *Enviado*: sus activos quedan *En tránsito* y los artículos salientes han salido del inventario de Ubicación Desde.

### Recepción {#receive}

Ponga cada línea de activo en *Recibida* cuando llegue el activo; puede recibir por partes. Reciba los artículos en **Artículos
entrantes** (vea [Movimientos de artículos](ai_itemmovement.md#receive)). Cuando se han recibido todos los activos y artículos, la
orden pasa a *Recibida*. Una línea enviada o recibida no se puede devolver atrás.

## Qué cambia {#effects}

| Cuándo | Activos | Artículos |
|---|---|---|
| Se añaden a la orden | reservados para la transferencia: *Reservado*, estado de la reserva *Orden de transferencia* | la cantidad queda reservada suavemente en Ubicación Desde |
| Se marcan como *Enviado* o se confirman | – | la cantidad sale del inventario disponible y queda en reserva firme |
| Toda la orden está en *Enviado* | *En tránsito* | fuera de Ubicación Desde; en tránsito a Ubicación a, donde se crea el artículo si hace falta |
| Se reciben | en Ubicación a, *Listo para usar* y libres | se suman al inventario disponible de Ubicación a |
| La orden se rechaza o se agota el tiempo | *Listo para usar* y libres, en Ubicación Desde | los movimientos de artículos quedan en *Cancelada*; la cantidad ya no está reservada suavemente |

Un activo recibido toma:

- **Ubicación** = Ubicación a, y su empresa;
- **Responsable** = Responsable destino;
- las coordenadas de la ubicación;
- *Listo para usar* y libre.

Si la orden procede de una solicitud de activo, la línea de la solicitud se completa en cuanto se recibe su activo.

### La unidad de negocio receptora {#sharing}

Si las ubicaciones de envío y de recepción pertenecen a unidades de negocio distintas, las personas de la unidad de negocio
receptora pueden ver la orden. Se comparte con ellas en cuanto se crea, para que sepan lo que va a llegar.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Warehouse Manager**, **AI - Asset Insider Manager** | crean y cambian órdenes de transferencia |
| **AI - Warehouse Agent** | envía y recibe órdenes existentes; no puede crearlas |
| Aprobadores de la ubicación de envío y de la de recepción | aprueban o rechazan la orden, cuando una política de aprobación lo pide |
| **AI - Read-only** | ve las órdenes de transferencia |

## En detalle: la orden {#order-details}

### Ubicación Desde y Ubicación a {#locations}

De dónde salen los activos y los artículos y adónde llegan. Deben ser distintas, y ambas son obligatorias. Ubicación Desde decide
qué puede añadir: solo sus activos libres y su inventario. También da a la orden su unidad de negocio. Las dos ubicaciones deciden
qué políticas de aprobación se aplican.

### Responsable destino {#assignee}

La persona que recibe los activos a la llegada. Puede elegir entre las personas de Ubicación a, así que elija antes la ubicación. La
persona es la responsable de todos los activos de la orden; para activos que van a personas distintas, cree una orden por persona o
cambie el responsable después.

Las ubicaciones y el responsable no se pueden cambiar después de guardar.

### Envío planificado y Recepción planificada {#planned-dates}

Las fechas con las que planifica. No mueven nada por sí solas, pero una orden abierta cuya **Recepción planificada** ha pasado
aparece en **Órdenes de transferencia retrasadas**. Las fechas reales de envío y de recepción se rellenan cuando la orden se envía y
se recibe.

### Empresa de transporte y Modo de envío {#transport}

**Empresa de transporte** es la empresa logística que lleva el envío. **Modo de envío** es la condición de entrega, uno de los
Incoterms como *EXW*, *DAP* o *DDP*. Ambos son informativos. El modo de envío no se puede cambiar una vez que la orden se envía para
aprobación o el envío ha empezado.

### Totales del encabezado {#totals}

- **Activos asignados** – los activos de la orden, sin las líneas canceladas.
- **Artículos asignados** – la cantidad total de artículos de la orden.
- **Costes acumulados totales** – los costes registrados para la orden en la pestaña **Gastos**, como la factura del transporte.

## En detalle: activos y artículos {#lines}

### Activos {#asset-lines}

Solo se pueden elegir activos libres de Ubicación Desde. Cada uno queda reservado en el acto, así que ninguna otra transacción puede
tomarlo. El activo de una línea no se puede cambiar: cancele la línea y añada otra.

### Artículos salientes y Artículos entrantes {#item-lines}

**Artículos salientes** lista el inventario que se envía, como [movimientos de elementos](ai_itemmovement.md#send) de Ubicación
Desde. Cuando la orden se envía, **Artículos entrantes** ocupa su lugar: las mismas cantidades, que se reciben en Ubicación a. El
inventario conserva su valor: llega con el coste promedio que tenía en Ubicación Desde.

### Cuándo se pueden añadir {#adding}

Se pueden añadir activos y artículos hasta que empieza el envío o hasta que la orden se envía para aprobación. Después de *No se
encontraron aprobadores* puede volver a añadir.

### Estado de línea {#line-status}

| Estado de línea | Significa |
|---|---|
| *Solicitado* | en la orden, en espera |
| *Preparado* | listo para salir (opcional; úselo para mostrar lo que ya está embalado) |
| *Enviado* | ha salido de Ubicación Desde |
| *Recibida* | ha llegado a Ubicación a |
| *Cancelada* | retirado de la orden |

Puede cambiarlo una vez empezado el envío. *Recibida* solo es posible cuando toda la orden está en *Enviado*; antes, la aplicación
responde «El activo aún no se ha enviado». Una línea enviada o recibida no se puede devolver atrás.

### Cancelar un activo {#cancel}

Para quitar un activo de la orden antes de que empiece el envío, marque **Cancelar** en su línea y confirme. La línea se cancela y
el activo vuelve a estar libre. Una vez empezado el envío, las líneas no se pueden cancelar. Elegir *Cancelada* en **Estado de
línea** no se acepta; use **Cancelar**.

## En detalle: aprobación {#approval-details}

### Dos políticas {#policies}

Cada parte puede tener su propia política: una para enviar desde Ubicación Desde y otra para recibir en Ubicación a. En cada parte,
una política de la ubicación va antes que una global, y una política para la categoría va primero cuando todos los activos comparten
esa categoría. Los artículos de la orden no cuentan para la categoría.

### Una aprobación para ambas {#send}

La orden se envía una sola vez. Primero se pregunta a los aprobadores de la parte que envía, después a los de la parte que recibe y
después a los aprobadores secuenciales, uno a uno. La orden solo sigue cuando toda la aprobación ha terminado.

### Estado de aprobación {#approval-status}

| Estado de aprobación | Qué significa para la orden |
|---|---|
| *Enviado* | se ha preguntado a los aprobadores; el envío aún no puede empezar |
| *Aprobado* | la orden está en *Preparado* y puede pasar a la Etapa de envío |
| *Rechazado*, *Tiempo agotado* | la orden y sus líneas de activo quedan en *Cancelada*; los activos están *Listo para usar* y libres |
| *No se encontraron aprobadores* | la política de ninguna de las partes encontró a quién preguntar; corrija la política y envíe de nuevo |

Vea [Políticas de aprobación](ai_approvalpolicy.md).

## En detalle: envío y recepción {#shipping-details}

### Iniciar envío {#start-shipping}

Está disponible en la **Etapa de envío** y pregunta «La orden está lista para el envío?». Con una política de aprobación, esa etapa
solo se abre después de la aprobación. A partir de entonces la lista es definitiva: no se puede añadir ni cancelar nada.

### Confirmar los artículos salientes {#confirm-items}

Cada artículo saliente necesita **Confirmar**. Comprueba el inventario: no puede confirmar más de la cantidad disponible. Las líneas
de activo y los artículos cuentan juntos: una orden con todos los activos enviados espera hasta que se confirma su último artículo.

### Estado de la orden de transferencia {#status}

*Solicitado*, *Preparado*, *Enviado*, *Recibida* o *Cancelada*. Lo establece la aplicación; usted no lo elige. Una orden de
transferencia recibida o cancelada pasa a ser de solo lectura.

## En detalle: vistas {#views}

| Vista | Muestra |
|---|---|
| **Órdenes de transferencia abiertas** | órdenes solicitadas, preparadas y enviadas |
| **Pendiente de aprobación** | enviadas para aprobación, a la espera de los aprobadores |
| **Recepción pendiente** | enviadas, en camino hacia usted |
| **Órdenes de transferencia retrasadas** | abiertas, y la recepción planificada ha pasado |
| **Órdenes de transferencia recibidas completamente** | han llegado por completo |
| **Órdenes de transferencia rechazadas** | rechazadas, o sin respuesta a tiempo |

## Guías {#guides}

- [Guía de órdenes de transferencia](../guides/transfer-orders/index.md){#ai-transferorder-transfer-orders-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-transferorder-approvals-guide}
