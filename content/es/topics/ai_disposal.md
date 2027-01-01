---
title: Enajenaciones
keys: [ai_disposal]
area: disposals
order: 10
source-hash: ec2e7b371915
---

Una enajenación retira un activo del uso. Abra las enajenaciones desde **Tareas → Enajenaciones**.

## Para qué sirve {#purpose}

Una enajenación es el final controlado de la vida de un activo: vendido, desechado, devuelto, desmontado o reemplazado. Registra por qué
y cómo se va el activo, obtiene la aprobación cuando hace falta, registra el ingreso de una venta y se asegura de que nadie siga
manteniendo, planificando ni usando el activo.

## Cuándo usarla {#use-cases}

- **Vender equipo usado** – se venden portátiles antiguos a un comprador. Cada enajenación registra el cliente y el importe, y el
  ingreso queda registrado.
- **Desechar lo que no se puede reparar** – un activo pasa a *No reparable*, y se crea su enajenación para que usted la revise y la
  complete.
- **Fin de la vida prevista** – cada día se propone la enajenación de los activos libres que han llegado al final de su vida prevista,
  para que nada siga en uso solo porque se olvidó.
- **Reemplazar un activo** – un activo nuevo toma el relevo del antiguo. La enajenación lo indica como sucesor.

Use otra cosa cuando un activo solo se mueve ([transferencia rápida](ai_quickmove.md) u [orden de transferencia](ai_transferorder.md)),
recibe otro responsable ([acción rápida](ai_quickaction.md)), o sale a reparar y vuelve ([orden de servicio](ai_serviceorder.md)).

Cómo se hace, paso a paso: [Guía de enajenaciones](../guides/disposals/index.md).

## Cómo funciona {#how-it-works}

Una enajenación empieza como *Solicitado* y reserva el activo en el acto, así que ninguna otra transacción puede usarlo. Cuando necesita
aprobación, está *En progreso* una vez aprobada. Usted la completa cuando el activo se ha ido de verdad, o la cancela. Una enajenación
es para un solo activo.

### De dónde vienen las enajenaciones {#origin}

**Origen de la enajenación** muestra cómo se creó una enajenación:

- **Manualmente** – creada a mano o desde una línea presupuestaria;
- **Propuesta** – propuesta cada día para los activos libres que han llegado al final de su vida prevista (**Enajenación planificada**
  está marcada);
- **Automáticamente** – desde una [solicitud de activo](ai_assetrequest.md) que reemplaza un activo, o cuando la condición de un
  activo pasa a *No reparable*, o su disponibilidad pasa a *Perdido*, *Vendido* o *Reemplazar* (por ejemplo, tras un reemplazo
  en una [orden de servicio](ai_serviceorder.md)).

El activo queda reservado para la enajenación en cuanto esta se crea.

### Escenarios de enajenación {#create}

**Escenarios de enajenación** dice qué pasa con el activo: *Venta*, *Desmontaje*, *Volver*, *Desecho* u *Otros* (descrito en
**Otro escenario de enajenación**).

- Para *Venta*, la enajenación contiene el **Cliente** y el **Importe de ventas** y, si quiere, el centro de costes y el tipo de
  transacción.
- Cuando un activo nuevo toma el relevo, se marca **Activo sucesor disponible** y se elige el **Activo sucesor**.

Paso a paso: [Crear una enajenación](../guides/disposals/index.md#create).

### Aprobación {#approval}

Cuando se aplica una [política de aprobación](ai_approvalpolicy.md) a la ubicación y la categoría del activo, la enajenación muestra
**Sujeto de aprobación**. Marque **Enviar para aprobación** y confirme. Una enajenación aprobada pasa a *En progreso*; una rechazada
o con tiempo agotado se cancela.

## Qué cambia {#effects}

### Completar o cancelar {#complete}

Marque **Completo** y confirme. Entonces el activo:

- queda marcado como enajenado, con el escenario de enajenación, y pasa a inactivo;
- se quita de sus planes de mantenimiento; sus órdenes de trabajo abiertas se cancelan;
- en una venta, el importe de ventas se registra como ingreso.

Marque **Cancelar** en su lugar para detener la enajenación: el activo vuelve a estar libre. Los costes de la enajenación van en
la pestaña **Costes**.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Manager**, **AI - Asset Insider Manager** | crean, revisan, completan y cancelan enajenaciones |
| Aprobadores | aprueban o rechazan, cuando se aplica una [política de aprobación](ai_approvalpolicy.md) |
| Asset Insider | propone enajenaciones cada día y las crea para los activos perdidos, vendidos, reemplazados o no reparables |

## En detalle: el activo y el escenario {#details}

### Activo enajenado {#disposed-asset}

El activo que se retira del uso. Debe estar libre: un activo reservado por otra transacción no se puede enajenar hasta que esa
transacción termine. Al guardar la enajenación, el activo queda reservado y su número interno y su número de serie se copian a la
enajenación.

El activo no se puede cambiar después de guardar. Si no es el correcto, cancele la enajenación y cree una nueva.

### Escenarios de enajenación {#scenario}

Qué pasa con el activo. Usted elige uno de estos:

- *Venta* – el activo se vende. **Importe de ventas** es obligatorio, y el importe se registra como ingreso cuando la enajenación se
  completa.
- *Desmontaje* – el activo se desmonta en piezas.
- *Volver* – el activo vuelve a su propietario o a su proveedor.
- *Desecho* – el activo se tira o se recicla.
- *Otros* – cualquier otra cosa; entonces **Otro escenario de enajenación** es obligatorio.

Otros tres escenarios aparecen en las enajenaciones que Asset Insider crea a partir de la disponibilidad del activo: *Perdido*,
*Vendido* y *Reemplazar*. Una enajenación de un activo *No reparable* recibe *Desecho*.

El escenario no se puede cambiar una vez guardado, ni una vez enviada la enajenación para aprobación. Cuando la enajenación se completa,
el escenario también se escribe en el activo.

### Activo sucesor {#successor}

El activo que toma el relevo del enajenado. Marque **Activo sucesor disponible** para elegirlo. En el escenario *Reemplazar* se marca
solo y el sucesor es obligatorio; tras una reparación con el resultado *Reemplazado*, se rellena con el activo de reemplazo.

### Cliente, Importe de ventas, Centro de costes y Tipo de transacción {#sale}

Son de una venta:

- **Cliente** – a quién va el activo. Opcional.
- **Importe de ventas** – por cuánto se vendió el activo.
- **Centro de costes** y **Tipo de transacción** – cómo se clasifica el ingreso en sus [costes e ingresos](ai_cost.md#setup).

### Enajenación planificada {#planned}

*Sí* cuando la enajenación estaba planificada: se propuso para un activo al final de su vida prevista, o viene de una solicitud de
activo presupuestada. Úsela para distinguir en sus informes los reemplazos planificados de las pérdidas y las averías.

### Línea presupuestaria y línea de solicitud de activo {#sources}

La línea del [presupuesto](ai_budget.md) o de la [solicitud de activo](ai_assetrequest.md) de la que viene la enajenación. Se muestran
solo cuando están rellenadas, y no se pueden cambiar.

Una línea presupuestaria que enajena desde el presupuesto sigue a su enajenación: *En progreso* y después *Completado*, o de nuevo
*Creado* si la enajenación se cancela, se rechaza o agota el tiempo. Vea [Estado de línea](ai_budget.md#line-status).

## En detalle: enajenaciones creadas automáticamente {#automatic}

### Propuestas diarias {#proposals}

Una vez al día, Asset Insider propone una enajenación para cada activo que cumple todo esto:

- está libre – no reservado por otra transacción – y aún no se ha enajenado;
- tiene una **Fecha de nacimiento**, una **Vida total planificada [meses]** y un valor en **Escenarios de enajenación** en su pestaña
  **Ciclo de vida**;
- su fecha de nacimiento más su vida total planificada ya ha pasado.

La enajenación toma el escenario del activo y se marca como **Enajenación planificada**. Un activo sin alguno de los tres valores no se
propone nunca, así que rellénelos en los activos cuyo final de vida quiera gestionar.

Si cancela una propuesta y el activo sigue cumpliendo las condiciones, se propone de nuevo al día siguiente. Para conservar el activo
más tiempo, amplíe su **Vida total planificada [meses]**.

### Enajenaciones a partir de la condición o la disponibilidad de un activo {#from-asset}

Se crea una enajenación en cuanto se pone uno de estos valores en un activo:

| En el activo | Escenario de la enajenación |
|---|---|
| Condición *No reparable* | *Desecho* |
| Disponibilidad *Perdido* | *Perdido* |
| Disponibilidad *Vendido* | *Vendido* |
| Disponibilidad *Reemplazar* | *Reemplazar* |

Sigue en *Solicitado* hasta que alguien la revisa y la completa o la cancela.

## En detalle: aprobación y estado {#status-details}

### Estado de la enajenación {#status}

| Estado | Significa |
|---|---|
| *Solicitado* | creada; el activo está reservado |
| *En progreso* | aprobada; espera que se complete |
| *Completado* | hecha; el activo está enajenado y la enajenación es de solo lectura |
| *Cancelada* | detenida a mano, rechazada o con tiempo agotado; el activo vuelve a estar libre |

Una enajenación cancelada no se puede volver a usar: cree una nueva.

### Sujeto de aprobación y Política de aprobación {#policy}

Asset Insider busca una [política de aprobación](ai_approvalpolicy.md) activa para enajenaciones. Una política para la ubicación del
activo va antes que una general, y una para su categoría antes que una sin categoría. Las enajenaciones propuestas y automáticas
reciben su política de la misma manera.

Cuando se encuentra una política, **Sujeto de aprobación** es *Sí* y se rellena la política. Sin ella, la enajenación no necesita
aprobación.

### Estado de aprobación {#approval-status}

- *Enviado* – se ha preguntado a los aprobadores. Aparecen en la pestaña **Aprobadores**.
- *Aprobado* – la enajenación pasa a *En progreso*, y se rellena **Fecha de aprobación**.
- *Rechazado* o *Tiempo agotado* – la enajenación se cancela.
- *No se encontraron aprobadores* – la política no encontró a nadie a quien preguntar. **Enviar para aprobación** vuelve a *No*, así
  que puede enviarla de nuevo una vez corregida la política.

### Costes {#costs}

La pestaña **Costes** muestra lo que pertenece a la enajenación: el ingreso de una venta, registrado automáticamente como *Sold*, y
otros costes que usted añade, por ejemplo la tarifa por retirar el activo.

### Galería {#gallery}

Imágenes que muestran el estado del activo cuando salió. También se muestran en la galería del activo. La pestaña aparece cuando la
enajenación tiene un activo; una vez completada o cancelada, sus imágenes ya no se pueden cambiar. Más en
[Galería de imágenes](images-gallery.md).

## Guías {#guides}

- [Guía de enajenaciones](../guides/disposals/index.md){#ai-disposal-disposals-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-disposal-approvals-guide}
