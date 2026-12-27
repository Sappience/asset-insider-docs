---
title: Acciones rápidas
keys: [ai_quickaction, ai_quickactionline]
area: quick-actions
order: 10
source-hash: 9f8bfbf65243
---

Una acción rápida cambia una sola cosa en un activo o en muchos activos a la vez: la disponibilidad, el responsable o la condición,
o registra el mismo fallo en todos ellos. Abra las acciones rápidas desde **Tareas → Acciones rápidas**.

## Para qué sirve {#purpose}

La disponibilidad, el responsable y la condición de un activo dicen si se puede usar, quién lo tiene y si funciona. También cambian
fuera de los grandes procesos: un portátil pasa a un compañero, una impresora se avería, diez vehículos vuelven a estar listos. Una
acción rápida hace un cambio así en un momento, sin orden, aprobación ni envío, y aun así deja registrado quién cambió qué, en qué
activos y cuál era el valor anterior.

## Cuándo usarla {#use-cases}

- **Un nuevo usuario para un portátil** – el portátil se queda en la misma oficina, pero recibe otro responsable.
- **Toda una entrega está lista** – se han preparado veinte vehículos. Una sola acción rápida los pone a todos en *Listo para usar*.
- **Se ha averiado una impresora** – su condición pasa a *Roto*, para que nadie cuente con ella.
- **Una causa, muchos fallos** – una sobretensión dañó varios SAI. Un informe de fallo se copia a cada uno de ellos.
- **El cambio estaba equivocado** – una acción rápida completada no se puede deshacer; una nueva con el valor correcto lo corrige.

Use otra cosa cuando el activo también cambia de ubicación ([transferencia rápida](ai_quickmove.md) u [orden de
transferencia](ai_transferorder.md)), cuando alguien tiene que repararlo ([solicitud de servicio](ai_servicerequest.md) u [orden de
trabajo](ai_workorder.md)), o cuando se va para siempre ([enajenación](ai_disposal.md)).

Cómo se hace, paso a paso: [Guía de acciones rápidas](../guides/quick-actions/index.md).

## Cómo funciona {#how-it-works}

Una acción rápida tiene un tipo y un valor nuevo. El valor se aplica a sus activos cuando la acción rápida se completa. Hay dos maneras
de llegar ahí: desde el propio activo, o con una lista de activos.

### Tipos de acción rápida {#types}

| Tipo de acción rápida | Qué cambia |
|---|---|
| **Cambio de estado de disponibilidad** | la disponibilidad del activo, por ejemplo *En uso*, *Listo para usar* o *Para reparación en garantía* |
| **Cambio de asignado** | el responsable; la empresa pasa a ser la del nuevo responsable |
| **Cambio de condición** | la condición del activo |
| **Informe de fallo** | crea un informe de fallo para cada activo, con el mismo tipo, causa, acción y detalles |

Solo se muestra el campo del tipo elegido. El tipo y el valor nuevo no se pueden cambiar después de guardar.

### Un activo {#single}

En un activo, **Acción rápida** en la barra de comandos abre un panel con el tipo y el valor nuevo. Al guardarlo, el cambio se aplica
en el acto, y la acción rápida se completa y se cierra. Su línea se añade sola.

- La disponibilidad y el responsable solo se pueden cambiar en un activo que no esté reservado por una transferencia, una orden de
  trabajo u otra transacción. Si no, aparece *El activo está reservado para otra transacción.*
- La condición también se puede cambiar en un activo reservado.
- El panel no tiene informes de fallo. Para eso, cree la acción rápida desde **Acciones rápidas**.

Paso a paso: [Cambiar un activo](../guides/quick-actions/index.md#single).

### Muchos activos {#many}

Una acción rápida desde **Tareas → Acciones rápidas** se guarda primero, con su tipo y su valor nuevo. Después usted añade los activos
como líneas, y en ellos todavía no cambia nada. En los cambios de disponibilidad y de responsable solo se pueden añadir activos libres;
en un cambio de responsable, solo activos de ubicaciones del nuevo responsable.

Cuando pone **Estado de la acción rápida** en *Completado* y confirma, el cambio se aplica a cada activo y queda registrado en su
historial. El **Valor anterior** de cada línea conserva el valor del activo de antes del cambio. *Cancelada* cierra la acción rápida
sin cambiar nada.

Paso a paso: [Cambiar muchos activos a la vez](../guides/quick-actions/index.md#many).

## Qué cambia {#effects}

Cuando la acción rápida se completa:

- cada activo recibe el valor nuevo, o un informe de fallo nuevo;
- la [cronología](asset-timeline.md#events) del activo muestra un evento *Cambio rápido* con el valor anterior y el posterior, hecho
  por *Acción rápida*. Un activo que en ese momento está reservado no recibe ningún evento;
- la acción rápida y sus líneas se cierran y quedan de solo lectura.

La ubicación y la reserva del activo no cambian, no se registra ningún coste y no se pide aprobación a nadie. Las órdenes de trabajo y
los planes de mantenimiento se quedan como están, salvo cuando una condición pasa a *No reparable*: entonces Asset Insider crea una
[enajenación](ai_disposal.md#from-asset) para el activo.

Con muchos activos, el cambio se ejecuta en segundo plano, así que puede pasar un momento hasta que todos muestren el valor nuevo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Manager**, **AI - Asset Insider Manager** | crean, completan y cancelan acciones rápidas |
| **AI - Supply Chain Manager** | lo mismo, para las acciones rápidas de su propia unidad de negocio |
| **AI - Read-only** | lee las acciones rápidas |
| Asset Insider | aplica el cambio a los activos, conserva los valores anteriores y escribe los eventos |

## En detalle: el valor nuevo {#details}

### Nuevo estado de disponibilidad {#availability}

Si el activo se puede usar ahora. Puede elegir:

- *Disponible para transferencia* – aquí nadie lo necesita; puede ir a otro sitio;
- *En uso* – alguien trabaja con él;
- *Listo para usar* – funciona y espera a un usuario;
- *Para reparación en garantía* y *Para reparación fuera de garantía* – tiene que salir a reparar, a cargo del proveedor de garantía o
  a su cargo.

Otras disponibilidades, como *En tránsito*, *Reservado* o *Perdido*, no se ofrecen: vienen de las órdenes y las verificaciones. Vea
la [disponibilidad en el activo](ai_asset.md#status).

### Nuevo asignado {#assignee}

La persona que recibe el activo. La empresa del activo pasa a ser la de esa persona, así que los costes y los informes siguen al nuevo
usuario. La ubicación sigue siendo la misma; si el activo también se mueve, use una [transferencia rápida](ai_quickmove.md).

En una lista de activos, solo se pueden añadir activos libres de las ubicaciones vinculadas al nuevo responsable. Si no se ofrece nada,
compruebe a qué [ubicaciones](ai_location.md) está vinculada la persona. Para un solo activo, desde su barra de comandos, este límite
no se aplica.

### Nueva condición {#condition}

Cómo funciona el activo:

- *Operativo* – funciona;
- *Defectuoso* – funciona, pero no como debería;
- *Roto* – no funciona, pero se puede reparar;
- *No reparable* – no se puede reparar. Se crea una enajenación para él, así que elíjalo solo cuando esté seguro.

Una condición no dice nada sobre quién repara el activo. Cree una [solicitud de servicio](ai_servicerequest.md) cuando alguien tenga
que actuar.

### Informe de fallo {#failure-report}

Un informe de fallo sirve de modelo: elija uno existente o añada uno nuevo. Cuando la acción rápida se completa, cada activo recibe su
propio informe de fallo con el mismo tipo, causa, acción y detalles, y con la categoría del propio activo. Una vez que la acción rápida
tiene líneas, solo se ofrecen los informes de fallo de esos activos.

Úselo cuando varios activos han fallado por el mismo motivo, para que el historial de fallos esté completo en cada uno de ellos.

## En detalle: líneas y estado {#line-details}

### Líneas de acción rápida relacionadas {#lines}

Los activos para los que es la acción rápida, una línea por cada uno. Los activos que puede elegir dependen del tipo:

| Tipo de acción rápida | Activos que se ofrecen |
|---|---|
| **Cambio de estado de disponibilidad** | activos libres |
| **Cambio de asignado** | activos libres de las ubicaciones del nuevo responsable |
| **Cambio de condición** | todos los activos |
| **Informe de fallo** | todos los activos |

El activo de una línea no se puede cambiar después de guardar.

### Valor anterior {#previous-value}

La disponibilidad, el responsable o la condición que tenía antes el activo. Se rellena cuando usted elige el activo y se fija de nuevo
cuando la acción rápida se completa, así que siempre muestra el valor de justo antes del cambio. Úselo para volver a dejar un activo
como estaba. En los informes de fallo se queda vacío, porque en el activo no se sustituye nada.

### Estado de la acción rápida {#status}

| Estado | Significa |
|---|---|
| *Abierto* | en preparación; los activos no han cambiado |
| *Completado* | el cambio está aplicado; la acción rápida es de solo lectura |
| *Cancelada* | cerrada sin ningún cambio; de solo lectura |

El campo se muestra una vez guardada la acción rápida, hasta que se completa o se cancela. Una acción rápida solo se puede completar
cuando tiene al menos una línea. Desde *Completado* o *Cancelada* no hay vuelta atrás: cree una acción rápida nueva en su lugar.

### Vistas {#views}

- **Acciones rápidas abiertas** – lo que todavía espera completarse. Es la primera vista que aparece; revísela por si hay alguna
  olvidada.
- **Acciones rápidas completadas** – lo que se cambió, incluidos los cambios hechos desde la barra de comandos de un activo.
- **Acciones rápidas canceladas** y **Todas las acciones rápidas** – el resto.

## Guías {#guides}

- [Guía de acciones rápidas](../guides/quick-actions/index.md){#ai-quickaction-quick-actions-guide}
