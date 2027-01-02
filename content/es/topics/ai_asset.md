---
title: Activos
keys: [ai_asset, ai_assetevent, ai_attachedtool, ai_equipment, ai_manageddevice, ai_document, ai_assetpin]
area: assets
order: 10
source-hash: 4a2fd06f45f2
---

Un activo es todo lo que usted controla: una máquina, un vehículo, un portátil, una parte de un edificio. Abra los activos desde
**Activos → Activos**.

## Para qué sirve {#purpose}

El registro del activo es el único lugar que dice qué tiene o usa usted, dónde está, quién responde de ello, en qué estado se
encuentra y cuánto ha costado. Cada activo pertenece a una [categoría y un grupo](ai_group.md), está en una
[ubicación](ai_location.md) de una [empresa](account.md) y tiene un responsable: la persona a cargo de él. Todo lo demás en Asset
Insider (traslados, reparaciones, mantenimiento, verificaciones de inventario, costes, enajenación) trabaja con este registro y
escribe en él su resultado.

## Cuándo usarlo {#use-cases}

- **Un registro de activos** – cada portátil, impresora y vehículo tiene un registro con su número de serie, su ubicación y su
  responsable, así que puede responder a un auditor o a una aseguradora en cualquier momento.
- **Saber qué está disponible** – antes de comprar otra impresora, busca una que esté *Listo para usar* y *Libre*.
- **Seguir la vida de los equipos caros** – un SAI tiene su compra, garantía, mantenimiento, fallos y costes en un solo lugar, lo
  que muestra cuándo sale más barato reemplazarlo que repararlo otra vez.
- **Máquinas hechas de partes** – una línea de producción es un activo con sus máquinas debajo, cada una con su propio historial.
- **Entregar equipos** – un técnico recibe un aparato de medición o un juego de herramientas, y el activo muestra quién lo tiene.

Use en cambio un [artículo](ai_item.md) para lo que cuenta y no controla uno a uno: piezas de repuesto, consumibles y herramientas
en inventario.

Cómo hacerlo, paso a paso: [Guía de activos](../guides/assets/index.md).

## Cómo funciona {#how-it-works}

### Cómo se crea un activo {#create}

Un activo se crea a mano o desde una orden:

- **A mano** – le pone nombre y elige su **Categoría**, **Grupo**, **Empresa**, **Ubicación** y **Responsable**. La lista de grupos
  ofrece solo los grupos de la categoría elegida. Paso a paso: [Crear un activo](../guides/assets/index.md#create).
- **Desde una orden de compra** – los activos comprados mediante una [orden de compra](ai_purchaseorder.md) se crean al recibir la
  orden, con los datos de la compra ya rellenados. Vea [Activos de una orden de compra](#from-purchase-order).
- **Desde una reparación** – cuando una [orden de servicio](ai_serviceorder.md) termina con *Reemplazado*, el activo de reemplazo se
  crea por usted.

Un activo nuevo está **Listo para usar**, **Operativo** y **Libre**. Recibe automáticamente su **Número interno**, la unidad de
negocio de su ubicación y los parámetros de su grupo y su categoría.

### Las transacciones cambian el activo, no el formulario {#stakeholders}

En un activo guardado, **Categoría**, **Grupo**, **Empresa**, **Ubicación**, **Responsable** y **Propiedad del activo** son de solo
lectura. Así el historial del activo queda completo: cada cambio tiene una orden que lo explica. La ubicación, la empresa, el
responsable y la propiedad los cambian las transacciones: órdenes de transferencia, transferencias rápidas, acciones rápidas,
órdenes de servicio y arrendamientos/alquileres.

| Para | Use |
|---|---|
| mover el activo a otra ubicación, con envío y recepción | [orden de transferencia](ai_transferorder.md) |
| entregarlo en el acto | [transferencia rápida](ai_quickmove.md) |
| cambiar solo la disponibilidad, el responsable o la condición | [acción rápida](ai_quickaction.md) |
| repararlo o mantenerlo con su propio personal | [orden de trabajo](ai_workorder.md) |
| enviarlo a un proveedor de servicios | [orden de servicio](ai_serviceorder.md) |
| alquilarlo a otros, o tomar uno en arrendamiento | [arrendamiento o alquiler](ai_leaserent.md) |
| retirarlo del uso | [enajenación](ai_disposal.md) |

### Disponibilidad, condición y reserva {#status}

El encabezado muestra tres cosas. Responden a tres preguntas distintas:

- **Disponibilidad** – lo que hace el activo: *Listo para usar*, *Reservado*, *En uso*, *En tránsito*, *Para inspección*,
  *Faltante*, *Perdido*, *Enajenado* y más.
- **Condición** – si funciona: *Operativo*, *Defectuoso*, *Roto* o *No reparable*. Las órdenes de trabajo la fijan al completarse.
- **Estado de la reserva** – la transacción que retiene el activo: *Libre*, *Orden de transferencia*, *Orden de trabajo*,
  *Transferencia rápida*, *Orden de servicio*, *Para inventario*, *Enajenación* o *Arrendamiento/Alquiler*.

Añadir un activo a una orden lo reserva; el activo vuelve a estar libre cuando la orden termina. Una
[orden de trabajo](ai_workorder.md#reserve) es distinta: retiene el activo solo mientras el trabajo está en curso, y solo si está
configurada para reservarlo. Un activo reservado no puede usarse en otra transacción. Esto evita que dos personas planifiquen el
mismo activo al mismo tiempo.

Todos los valores se explican en [En detalle: disponibilidad, condición y reserva](#status-details).

### Activos secundarios {#children}

Fije **Activo principal** para crear una jerarquía de activos, por ejemplo una línea de producción con sus máquinas.
**Activos secundarios** lista los activos que hay debajo. Un activo secundario conserva su propia ubicación y empresa. Para ver o
reorganizar todo el árbol, use [Jerarquía](hierarchy-explorer.md).

## Qué cambia {#effects}

- **Quién ve el activo** – la unidad de negocio del activo sigue a su ubicación, de modo que las personas de esa unidad de negocio
  lo ven.
- **De quién es el registro** – cuando cambia el responsable, el propietario del activo pasa a ser el usuario del responsable, si la
  persona tiene uno. Si la persona no tiene usuario, el propietario sigue siendo el mismo.
- **Parámetros** – el grupo y la categoría deciden qué [parámetros personalizados](ai_parameter.md) tiene el activo.
- **Criticidad** – el activo recibe su calificación de la [matriz de criticidad](criticality-matrix.md) que corresponde a su
  ubicación y su categoría. La calificación se calcula de nuevo cuando cambia una de ellas.
- **Planes de mantenimiento** – un activo nuevo o modificado se compara con los [planes de mantenimiento](maintenance-plan.md)
  activos. Un plan cuyas condiciones cumple puede inscribirlo.
- **Enajenación** – un activo que pasa a *No reparable*, *Perdido*, *Vendido* o *Reemplazar* recibe una
  [enajenación](ai_disposal.md#from-asset) para revisar y completar.
- **Historial** – cada cambio importante se escribe en la [cronología](#history).

### Qué hace cada transacción con el activo {#transaction-effects}

| Transacción | Mientras está abierta | Cuando termina |
|---|---|---|
| Orden de transferencia | *Reservado*; *En tránsito* una vez enviado | nueva ubicación, con su empresa y sus coordenadas, y nuevo responsable; *Listo para usar* |
| Transferencia rápida | *Reservado* | nueva ubicación y nuevo responsable, la empresa del responsable; la disponibilidad que tenía antes |
| Orden de trabajo que reserva el activo | *Reservado* mientras está en curso | *Listo para usar*, con la condición de la orden de trabajo |
| Orden de servicio | *Reservado*; una vez enviado, *En tránsito*, en el proveedor de servicios | depende del resultado – vea [Después de una reparación](#after-repair) |
| Verificación de inventario | *Reservado* para el recuento | vea [Después de una verificación de inventario](#after-inventory) |
| Enajenación | reservado para la enajenación | *Enajenado* e inactivo |
| Alquiler a otros | *Reservado*; *En tránsito* una vez firmado el contrato | *Listo para usar* en la ubicación del arrendatario |

Cuando se cancela una orden de transferencia o una orden de trabajo, el activo vuelve a estar *Listo para usar* y *Libre*. Después de
una transferencia rápida cancelada queda *Libre*, con la disponibilidad que tenía antes.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea y cambia todos los activos |
| **AI - Asset Manager** | crea y cambia los activos de su unidad de negocio y de las que dependen de ella |
| **AI - Maintenance Agent**, **AI - Maintenance Manager** | entregan equipos y acoplan herramientas, como los dos roles anteriores; usan **Volver** y **Separar** |
| Los demás con un rol de Asset Insider | ven los activos que permiten su rol y su unidad de negocio; **AI - Asset Insider Baseline User** ve los suyos |
| Asset Insider | fija la disponibilidad, la condición, la reserva, la ubicación y el responsable cuando terminan las transacciones |

## En detalle: identidad {#details}

### Activo, Descripción y Foto del activo {#name}

**Activo** es el nombre que se ve en cada lista y búsqueda. Haga que se reconozca sin abrir el registro, por ejemplo con el modelo
y su uso.

**Descripción** dice más. En un activo de una orden de compra, es la **Descripción OEM** de su grupo.

**Foto del activo** se muestra en el formulario, en el [mapa](asset-insider-map.md) y en la jerarquía. Un activo sin foto propia
recibe la de su grupo cuando se recibe de una orden de compra, o cuando cambia la foto del grupo. Cualquier imagen de la
[galería](images-gallery.md#set-photo) puede ser la foto del activo, y la anterior se conserva allí.

### Número interno {#internal-number}

Su propio número para el activo. Se asigna automáticamente al guardar el activo y no se puede cambiar. Úselo en etiquetas y
mensajes: a diferencia del nombre, nunca es igual en dos activos. Puede buscar por él.

### Número de serie {#serial-number}

El número del fabricante. Un número de serie debe ser único: la aplicación rechaza uno que ya tenga otro activo, una línea de orden
de compra o una línea de arrendamiento/alquiler, e indica dónde se usa. Una vez guardado, un número de serie se puede cambiar, pero
no borrar.

La comprobación abarca también las órdenes que aún no se han recibido. Así el mismo dispositivo no se puede registrar una vez a mano
y otra desde la orden con la que llegó.

### Categoría y Grupo {#category-group}

La **Categoría** es la clase amplia; el **Grupo**, el tipo de cosa dentro de ella. Deciden los parámetros y la criticidad del
activo, y las políticas y los planes que se le aplican, así que elíjalos con cuidado: no se pueden cambiar en el formulario de un
activo guardado. Vea [Qué reciben los activos de su grupo y su categoría](ai_group.md#inheritance).

### Es ubicación y Ubicación relacionada {#is-location}

Ponga **Es ubicación** en *Sí* cuando el activo es también un lugar, por ejemplo un edificio con su propio mantenimiento o una
furgoneta de servicio que lleva inventario. **Ubicación relacionada** es entonces obligatoria e indica la
[ubicación](ai_location.md#is-asset). Los dos registros quedan vinculados uno a uno: la ubicación se marca como activo
automáticamente.

Volver a ponerlo en *No* pide confirmación y quita el vínculo en ambos lados. Si elige una ubicación que estaba vinculada a otro
activo, ese activo pierde su vínculo.

## En detalle: interesados {#stakeholder-details}

### Empresa {#company}

La empresa que tiene el activo. Suele depender de otra elección: después de una transferencia es la empresa de la nueva ubicación;
después de una transferencia rápida o un cambio de responsable, la empresa del nuevo responsable. Mientras el activo está fuera en
reparación, es el proveedor de servicios.

### Ubicación {#location}

Dónde está el activo. La ubicación decide la unidad de negocio del activo y forma parte de su criticidad. Un activo sin coordenadas
propias aparece en el mapa en la posición de su ubicación.

### Responsable {#assignee}

La [persona](contact.md) responsable del activo. No tiene por qué ser quien lo usa: eso es **En uso por**. Cuando el responsable
está vinculado a un usuario, ese usuario pasa a ser el propietario del activo y lo ve entre sus propios activos.

### En uso por {#in-use-by}

La persona que tiene el activo en la mano. Se rellena cuando el activo se entrega a alguien como [equipo](#equipment), y se vacía
cuando se devuelve. No se puede cambiar en el activo.

### Propiedad del activo y Arrendatario {#ownership}

**Propiedad del activo** dice en qué condiciones tiene usted el activo: *Propio*, *Arrendamiento*, *Alquiler* u *Otros*. Un contrato
de [arrendamiento o alquiler](ai_leaserent.md) firmado lo fija por usted. **Arrendatario** muestra quién le alquila el activo, y
solo aparece cuando tiene valor.

## En detalle: disponibilidad, condición y reserva {#status-details}

### Valores de disponibilidad {#availability}

| Disponibilidad | Significa | Suele fijarla |
|---|---|---|
| *Listo para usar* | se puede usar o añadir a una transacción | un activo nuevo, una transacción terminada o una acción rápida |
| *Reservado* | lo retiene una transacción abierta | añadirlo a una orden |
| *En uso* | lo tiene una persona | entregarlo como equipo, o una acción rápida |
| *En tránsito* | está en camino | una orden de transferencia enviada, una orden de servicio enviada, un contrato firmado |
| *Para inspección* | hay que revisarlo antes de volver a usarlo | – |
| *Para reparación en garantía* | hay que repararlo en garantía | una acción rápida |
| *Para reparación fuera de garantía* | hay que repararlo a cargo de usted | una reparación cuya reclamación de garantía se rechazó, o una acción rápida |
| *Disponible para transferencia* | se puede dar a otra ubicación | una acción rápida |
| *Mal ubicado* | encontrado en una ubicación donde no estaba registrado | una [verificación de inventario](ai_inventorycheck.md#complete) |
| *Faltante* | no se encontró donde debería estar | una verificación de inventario |
| *Perdido* | se da por perdido; se crea una enajenación | – |
| *Vendido* | vendido; se crea una enajenación | – |
| *Reemplazar* | reemplazado por otro activo; se crea una enajenación | una reparación con el resultado *Reemplazado* |
| *Enajenado* | fuera de uso para siempre | una [enajenación](ai_disposal.md#complete) completada |

Un guion significa que ninguna orden ni acción rápida fija el valor.

*Faltante* y *Perdido* no son lo mismo. *Faltante* es una pregunta: el activo puede aparecer en el próximo recuento. *Perdido* es
una decisión: inicia la enajenación.

### Valores de condición {#condition}

- *Operativo* – funciona como debe.
- *Defectuoso* – funciona, pero no como debe.
- *Roto* – no funciona.
- *No reparable* – no se puede reparar. Se crea una enajenación con el escenario *Desecho*.

La condición la fija una orden de trabajo completada, una acción rápida, una verificación de inventario que la registró o una
reparación. Un cambio de condición también puede iniciar un trabajo: un [plan de mantenimiento](maintenance-plan.md) puede crear una
reparación cuando un activo pasa a *Defectuoso*.

### Estado de la reserva {#reservation}

Indica el tipo de transacción que retiene el activo. Cuando no pueda añadir un activo a una orden, mire primero aquí, y luego
termine o cancele esa transacción. La reserva se quita por usted; no se borra a mano.

### Después de una reparación {#after-repair}

Cómo termina una [orden de servicio](ai_serviceorder.md#return) decide qué pasa con el activo:

| Resultado | El activo |
|---|---|
| *Reparado* | *Listo para usar* y *Operativo*, de vuelta en su ubicación y su empresa |
| *No reparado* | *Listo para usar*, otra vez libre; la condición no cambia |
| *Garantía rechazada* | *Para reparación fuera de garantía*; se quita su garantía |
| *Reemplazado* | *Reemplazar*, con una enajenación; un activo nuevo hereda su nombre, categoría, grupo, responsable y garantía, con el nuevo número de serie |

### Después de una verificación de inventario {#after-inventory}

Mientras dura una [verificación de inventario](ai_inventorycheck.md), los activos libres de su ubicación quedan retenidos como
*Para inventario*. Cuando se completa:

- un activo encontrado vuelve a la disponibilidad que tenía antes; uno que estaba *Faltante* pasa a *Listo para usar*;
- un activo que no se encontró pasa a *Faltante*;
- un activo de otra ubicación que se encontró aquí pasa a *Mal ubicado*. Se mueve a la ubicación verificada y a su empresa, y se
  asigna a la persona responsable de la verificación.

Una condición, una foto o un valor de parámetro registrados durante el recuento se copian al activo.

## En detalle: compra y garantía {#purchase-warranty}

### Información de compra {#purchase}

| Campo | Significado |
|---|---|
| **Entrada manual** | *Sí* en un activo que creó a mano; *No* en uno de una orden de compra |
| **Proveedor**, **Precio de compra** | a quién se lo compró y por cuánto; si viene de una orden de compra, están rellenados y no se pueden cambiar |
| **Fecha de compra** | cuándo se compró; si viene de una orden de compra, la fecha en que se recibió |
| **Condición de adquisición** | *nuevo*, *Reacondicionado* o *Usado*: su estado cuando lo obtuvo, no la **Condición** de hoy |
| **Fecha de factura**, **Número de factura**, **Enlace a la factura** | la factura del proveedor; si viene de una orden de compra, están rellenados |
| **Orden de compra**, **Línea de orden de compra** | la orden de la que procede el activo |
| **Número de orden de compra**, **Enlace de orden de compra** | en un activo introducido a mano: la orden en su otro sistema |
| **Arrendamiento/Alquiler**, **Línea de arrendamiento/alquiler** | el contrato al que pertenece el activo; se rellena cuando se firma |

### Activos de una orden de compra {#from-purchase-order}

Cuando se [recibe](ai_purchaseorder.md#receive-assets) una orden de compra, se crea un activo por cada pieza recibida. Este obtiene:

- el nombre de la línea de la orden, el número de serie introducido en la recepción, y la foto y la descripción de su grupo;
- la ubicación de destino del envío, con su empresa, su unidad de negocio y sus coordenadas;
- la **Persona principal** de la ubicación como responsable: cámbiela después con una acción rápida o una transferencia rápida cuando
  otra persona reciba el activo;
- los datos de su proveedor, precio, factura y garantía;
- un coste de tipo *Adquisición*, cuando la línea de la orden tiene precio unitario. Vea [Costes e ingresos](ai_cost.md#automatic).

### Garantía {#warranty}

La pestaña **Garantía** muestra si el activo está cubierto hoy y hasta cuándo:

- **Tiene garantía** es *Sí* mientras la garantía tiene inicio y duración y no ha terminado;
- **Fin de garantía** es el inicio más la duración en meses, y **Días de garantía restantes** cuenta los días que faltan;
- **Proveedor de servicios de garantía** es la empresa que lo repara en garantía. Una orden de servicio para una reparación en
  garantía ofrece solo activos de su proveedor;
- **Acuerdos de garantía** lista los contratos que la respaldan. Vea [Garantías](ai_warranty.md#asset-dates).

## En detalle: vida y enajenación {#lifecycle}

### Fechas {#dates}

- **Fecha de nacimiento** – cuándo empezó la vida del activo, por ejemplo su fecha de fabricación. La vida planificada se cuenta
  desde ella.
- **Fecha de instalación** – cuándo se instaló en su emplazamiento.
- **Primera explotación** – cuándo se puso en servicio por primera vez. **Vida útil total** cuenta desde ella.

### Vida útil total {#total-lifetime}

Cuánto tiempo lleva el activo en servicio, contado desde la **Primera explotación**, o desde **Creado en** cuando está vacía, y
mostrado en días. Se usa para el **Tiempo medio entre fallos**, así que rellene **Primera explotación** en los equipos que ya
estaban en uso antes de que los registrara.

### Plan de enajenación {#disposal-plan}

- **Vida total planificada [meses]** – cuántos meses desde la **Fecha de nacimiento** debe servir el activo.
- **Periodo de uso planificado [meses]** – cuánto tiempo piensa usarlo; solo para planificar.
- **Escenarios de enajenación** – qué debe pasar al final: *Venta*, *Desmontaje*, *Devolución*, *Desecho* u *Otros*. *Otros* debe
  describirse en **Otro escenario de enajenación**.

Con una fecha de nacimiento, una vida total planificada y un escenario, un activo libre se
[propone para enajenación](ai_disposal.md#proposals) cuando llega a esa edad.

### Información de la enajenación {#disposal-info}

Se muestra una vez que el activo se ha enajenado: **Enajenado**, **Fecha de enajenación** y la **Enajenación**. Un activo enajenado
está inactivo; lo encuentra en la vista *Activos enajenados*. **Activo de reemplazo** y **Activo reemplazado** vinculan un activo
con el que lo sustituyó, o con el que él sustituyó.

## En detalle: mantenimiento {#maintenance}

Las pestañas **Informes de fallos**, **MPP** y **Mantenimiento** muestran los fallos del activo, sus
[planes de mantenimiento](enrollments.md) y sus [órdenes de trabajo](ai_workorder.md). Las órdenes de trabajo se listan en
**Diario de mantenimiento**.

Las cifras de **Mantenimiento** se recalculan cuando se completa una orden de trabajo del activo. *No planificado* son las órdenes
de trabajo con [Informar como inactividad](ai_workorder.md#downtime); *planificado*, todas las demás.

### Tiempo medio de reparación {#mttr}

El tiempo del trabajo no planificado completado dividido entre el número de órdenes de trabajo no planificadas completadas: cuánto
dura de media una reparación. Si sube, revise los repuestos, la capacitación o la edad del activo.

### Tiempo medio entre fallos {#mtbf}

La vida útil total sin el tiempo de mantenimiento no planificado, dividida entre el número de órdenes de trabajo no planificadas
completadas: cuánto tiempo funciona el activo antes de fallar. Si baja, el activo falla más a menudo.

### Cumplimiento del mantenimiento preventivo [%] {#compliance}

Las órdenes de trabajo planificadas completadas como parte de todas las planificadas. Un valor bajo significa que el mantenimiento
planificado se va aplazando.

### Porcentaje de mantenimiento planificado [%] {#planned-percentage}

El tiempo del trabajo planificado completado como parte de todo el tiempo de mantenimiento completado. Un valor bajo significa que
la mayor parte del trabajo es una reacción a los fallos.

### Tiempos y recuentos {#maintenance-totals}

Los demás campos son aquello de lo que se componen las cuatro cifras: el tiempo completado del trabajo no planificado, planificado
y preventivo (preventivo es el trabajo de un plan de mantenimiento), el tiempo esperado del trabajo planificado, y el número de
órdenes de trabajo, todas y completadas.

## En detalle: parámetros e historial {#parameters-history}

### Parámetros {#parameters}

La pestaña **Parámetros** contiene los valores de los [parámetros personalizados](ai_parameter.md) del activo. Al elegir el grupo,
el activo recibe los parámetros configurados para su grupo y su categoría, con sus valores predeterminados. Los parámetros
obligatorios sin valor se señalan.

Cuando el grupo y la categoría configuran el mismo parámetro, vale la configuración del grupo. Los parámetros solo se añaden: los
valores que el activo ya tiene se conservan, también cuando pasa a otro grupo.

### Historial {#history}

La pestaña **Cronología** muestra el historial del activo: cada cambio de responsable, ubicación, empresa, disponibilidad,
condición y enajenación, con el valor anterior y el posterior y la orden que lo hizo. Vea [Cronología](asset-timeline.md).

Un cambio hecho sin una orden se marca como *Manualmente*. Los cambios hechos mientras el activo está *Reservado* no se listan uno
a uno: se ve el resultado de la orden.

## En detalle: herramientas y equipos {#tools}

Dos listas se parecen, pero responden a preguntas distintas: **Herramientas adjuntas** dice qué hay en el activo; **Equipo**, qué
tiene una persona.

### Herramientas adjuntas {#attached-tools}

Herramientas (artículos de tipo *Herramientas*) acopladas al activo desde el inventario de su ubicación, por ejemplo un gato que se
guarda en un vehículo. Acoplar toma la herramienta del inventario; desacoplarla la devuelve. No puede acoplar más de lo que hay
disponible allí. Cada línea conserva sus fechas de acoplamiento y desacoplamiento y está *Adjunto* o *Separado*. Seleccione
**Separar** para quitar una herramienta.

### Equipo {#equipment}

Un activo o artículos entregados a una persona. Se añade en la **Lista de equipos** de la [persona](contact.md#equipment). Mientras
una persona tiene un activo, este está *En uso* y **En uso por** muestra a la persona; cuando se devuelve, vuelve a estar
*Listo para usar*.

- Solo se ofrecen los activos y las herramientas que están en las **Ubicaciones** de la persona.
- El activo se comparte con el usuario de la persona, para que lo vea. El acceso compartido termina cuando se devuelve.
- Cuando el activo se da a otra persona, la primera entrega se cierra automáticamente como *Devuelto*.
- Las herramientas salen del inventario al entregarse y vuelven cuando se devuelven.

Entregar equipos no cambia el responsable ni la ubicación. Cuando también cambia la responsabilidad, use una
[transferencia rápida](ai_quickmove.md).

## En detalle: otras pestañas {#tabs}

- **Información de compra** – proveedor, fechas, precio, factura y la orden de compra de la que procede el activo. Vea
  [más arriba](#purchase).
- **Garantía** – la garantía del activo y sus acuerdos de garantía. Vea [Garantías](ai_warranty.md).
- **Ciclo de vida** – fechas, vida útil total, el plan de enajenación y la enajenación una vez que el activo se ha enajenado.
- **Informes de fallos**, **MPP** y **Mantenimiento** – fallos, planes de mantenimiento y las cifras de mantenimiento y las
  órdenes de trabajo del activo. Vea [más arriba](#maintenance).

### Presupuesto y Costes {#costs}

**Presupuesto** lista las líneas de [presupuesto](ai_budget.md) del activo. **Costes** lista los [costes e ingresos](ai_cost.md)
registrados en él: lo que pagó por él, lo que costaron sus reparaciones, lo que aportó su venta. Juntos muestran cuánto cuesta el
activo a lo largo de toda su vida.

### Repuestos y consumibles {#spare-parts}

En la pestaña **General**: los [movimientos de artículos](ai_itemmovement.md) de este activo, para que vea qué piezas se usaron en
él.

### Notas y documentos {#documents}

Notas y archivos del activo, por ejemplo su manual o su acta de recepción.

### Imágenes {#images}

La pestaña **Galería** contiene más imágenes además de la **Foto del activo**, por ejemplo de un daño o de la placa de características.
También muestra las imágenes agregadas en las órdenes de trabajo, verificaciones de inventario, solicitudes de servicio, informes de fallos
y enajenaciones del activo. Una imagen puede ocupar hasta 10 MB. Más en [Galería de imágenes](images-gallery.md).

### Dispositivo administrado por Intune {#intune}

Se muestra cuando el activo está vinculado a un dispositivo administrado en Microsoft Intune; los datos del dispositivo se copian en
los parámetros del activo. Los datos se actualizan con la importación diaria y no se pueden cambiar aquí. Un dispositivo pertenece a
un solo activo. Cuando se quita el vínculo, se vacían los valores de parámetros que venían del dispositivo.

La conexión con Intune se configura en [Módulos](ai_module.md).

### Marcadores del activo {#pins}

Etiquetas en el modelo 3D del activo, por ejemplo en una válvula o un filtro. Se muestran cuando abre el modelo.

## En detalle: comandos y vistas {#commands-views}

### Comandos {#commands}

- **Acción rápida** – inicia una [acción rápida](ai_quickaction.md) para este activo, con su ubicación rellenada.
- **Jerarquía** – abre el activo en el [Explorador de jerarquías](hierarchy-explorer.md).

### Vistas {#views}

La lista se abre con todos los activos activos. Otras vistas responden a una pregunta de inmediato:

| Quiere saber | Vistas |
|---|---|
| de qué es usted responsable | sus propios activos activos |
| qué se puede usar en una transacción y qué está retenido | activos libres, activos reservados |
| quién tiene qué | activos en uso por una persona |
| qué necesita atención | activos por condición; activos faltantes y perdidos |
| qué está cubierto | activos en garantía, fuera de garantía y con una garantía que vence en los próximos 30 días |
| qué espera una reparación | activos libres para reparación en garantía y fuera de garantía |
| qué va junto | activos con un activo principal; activos que también son ubicaciones |
| qué ya no está | activos enajenados e inactivos |

## Guías {#guides}

- [Guía de activos](../guides/assets/index.md){#ai-asset-assets-guide}
- [Guía de primeros pasos](../guides/getting-started/index.md){#ai-asset-getting-started-guide}
