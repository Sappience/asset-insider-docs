---
title: Costes e ingresos
keys: [ai_cost, ai_costcenter, ai_costtype, ai_costsetup]
area: cost-revenue
order: 10
source-hash: 9d164cf7d68f
---

Cada coste o ingreso de un activo es una **transacción**: su compra, reparaciones, trabajos, artículos consumidos, pagos de
arrendamiento o su venta. Las encontrará en el activo, en la orden que las originó y en **Configuración → Gestión de costes y beneficios →
Transacciones**.

## Para qué sirve {#purpose}

El precio de un activo es solo el principio de lo que cuesta. Le siguen reparaciones, piezas, horas de trabajo y pagos de arrendamiento, y
al final quizá una venta. Asset Insider anota cada uno de ellos como una transacción en el activo, la mayoría sin que nadie escriba nada.
Así puede ver lo que un activo ha costado de verdad, qué departamento lo asume y si todavía merece la pena conservarlo.

## Cuándo usarlo {#use-cases}

- **Reparar o reemplazar** – una furgoneta está otra vez en el taller. Las transacciones de su pestaña **Costes** muestran lo que han
  costado juntas las últimas reparaciones.
- **Costes por departamento** – el mantenimiento del edificio va a Instalaciones, las reparaciones de portátiles a TI. La
  [configuración de costes](#cost-setup) los registra ahí cada vez.
- **Un coste externo** – la factura del transportista por mover un SAI, o la de una empresa de servicios. Usted la añade a mano en la orden
  a la que pertenece.
- **Plan frente a real** – las transacciones se imputan al [presupuesto](ai_budget.md#actual), así ve durante el año cuánto queda.

Cómo hacerlo, paso a paso: [Guía de costes e ingresos](../guides/cost-revenue/index.md).

## Cómo funciona {#how-it-works}

### Tres preguntas por importe {#questions}

Cada transacción responde a tres preguntas:

- **¿Para qué activo?** – el activo, y con él la unidad de negocio;
- **¿Quién lo asume?** – el **Centro de costes**;
- **¿Qué es?** – el **Tipo de transacción**.

### De dónde vienen las transacciones {#sources}

La mayoría las [registran los procesos](#automatic): cuando se recibe un activo, se completa una orden de trabajo o se vende un activo.
Las demás las [añade usted a mano](#manual), por ejemplo los costes de una transferencia.

### Cómo se rellenan el centro de costes y el tipo de transacción {#fill-in}

Nadie debería tener que saber el centro de costes correcto de cada reparación. La [configuración de costes](#cost-setup) contiene la
respuesta por categoría y proceso, y la aplicación la rellena en las órdenes y las transacciones. Puede elegir otros donde el campo esté
abierto.

### Cómo llega una transacción al presupuesto {#to-budget}

En cuanto se guarda una transacción, la aplicación busca la línea del [presupuesto](ai_budget.md) a la que pertenece. Las reglas están en
[Cómo encuentra un coste su línea](ai_budget.md#matching).

## Qué cambia {#effects}

- **El activo** muestra todos sus costes e ingresos en la pestaña **Costes**.
- **El presupuesto** suma el importe al coste o ingreso real de la línea que coincide.
- **La orden de trabajo** cuenta sus transacciones como gastos, salvo las de mano de obra, que ya cuenta como coste de tiempo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea y cambia todas las transacciones, centros de costes, tipos de transacción y configuraciones de costes |
| **AI - Financial Manager** | lo mismo para su propia unidad de negocio; los tipos de transacción los comparte toda la empresa |
| **AI - Asset Manager** | crea y cambia transacciones de su propia unidad de negocio y de las que dependen de ella |
| **AI - Maintenance Manager**, **AI - Maintenance Agent**, **AI - Purchasing Agent** | crean y cambian transacciones de su propia unidad de negocio |
| **AI - Inventory Manager**, **AI - Supply Chain Manager**, **AI - Warehouse Manager**, **AI - Warehouse Agent**, **AI - Read-only** | leen las transacciones |

## En detalle: la transacción {#transactions}

### Tema y Activo {#asset}

**Tema** dice en pocas palabras para qué es el importe. **Activo** es obligatorio cuando añade una transacción a mano. La unidad de negocio
del activo se asigna a la transacción, así que la ven las personas de esa unidad de negocio.

### Tipo de flujo de caja {#cash-flow}

*Coste* es dinero que sale; *Ingresos*, dinero que entra. Los dos se suman por separado en todas partes: en las líneas presupuestarias, en
las unidades presupuestarias y en los activos.

### Fecha e Importe neto {#amount}

**Fecha** es cuándo se produjo el coste o el ingreso; su año y su mes deciden a qué línea presupuestaria se puede imputar. **Importe neto**
es el importe en sí. Las transacciones que registra un proceso reciben el día en que se registran, no el día de la factura.

### Centro de costes y Tipo de transacción {#booking}

Solo se ofrecen los centros de costes de la unidad de negocio del activo que están vinculados a su categoría, y solo los tipos de
transacción vinculados a esa categoría. Cuando falta el que necesita, falta el [vínculo](#setup).

### Origen del coste {#origin}

El proceso del que procede el importe, por ejemplo *Orden de trabajo* (la columna **Origen** de la vista **Todas las transacciones**). Se rellena
por usted y no se puede cambiar:

| Origen del coste | El importe procede de |
|---|---|
| *Orden de compra* | un activo recibido, o un coste añadido en la orden |
| *Contrato* | un anticipo o una cuota de un [contrato de arrendamiento o alquiler](ai_leaserent.md) |
| *Orden de trabajo* | las horas, los artículos consumidos, los gastos y el ajuste de una [orden de trabajo](ai_workorder.md#costs) |
| *Consumo* | artículos consumidos en un activo sin orden de trabajo |
| *Enajenación* | la venta de un activo, o un coste añadido en la [enajenación](ai_disposal.md) |
| *Orden de transferencia*, *Orden de servicio*, *Garantía* | un coste añadido a mano en esa orden |
| *Manual* | una transacción introducida a mano sin orden, por ejemplo en el activo |

Las transacciones más antiguas introducidas a mano pueden no tener origen.

### Orden y Movimiento de artículos {#links}

La transacción enlaza con la orden de la que procede. Una transacción de artículos consumidos directamente en un activo enlaza en su lugar
su **Movimiento de artículos**, así puede ver qué inventario se usó.

### Mano de obra {#labour}

Las transacciones de las horas trabajadas en una orden de trabajo tienen **Mano de obra** = Sí. La orden ya cuenta ese trabajo como coste de
tiempo, así que no se suman a sus gastos. **Mano de obra** se fija automáticamente y no se puede cambiar en el formulario.

### Línea presupuestaria {#budget-line}

La línea del [presupuesto](ai_budget.md) a la que se imputa; se rellena automáticamente. Vacía significa fuera del presupuesto. Cuando la
transacción procede de una solicitud o una enajenación presupuestada, su activo, su fecha, su importe, su centro de costes y su tipo de
transacción quedan bloqueados.

## En detalle: transacciones creadas automáticamente {#automatic}

| Cuándo | Tema | Tipo de flujo de caja | Origen del coste |
|---|---|---|---|
| se recibe un activo comprado | Adquisición | Coste | *Orden de compra* |
| se firma un contrato de arrendamiento o alquiler | anticipo | Coste o Ingresos | *Contrato* |
| cada periodo de pago de un arrendamiento o alquiler | cuota del contrato | Coste o Ingresos | *Contrato* |
| se completa una orden de trabajo | las horas trabajadas por responsable y cualquier ajuste de coste | Coste | *Orden de trabajo* |
| se consumen artículos | el artículo y su cantidad | Coste | *Orden de trabajo* o *Consumo* |
| se vende un activo en una enajenación | Vendido | Ingresos | *Enajenación* |

Los costes de transferencias, órdenes de servicio y garantías se añaden a mano, en la pestaña **Costes** o **Gastos** de la orden.

### Compra de un activo {#auto-purchase}

Cada activo recibido recibe una transacción con el precio unitario de su línea en la [orden de compra](ai_purchaseorder.md#receive-assets).
El centro de costes y el tipo de transacción vienen de esa línea. Una línea sin precio no registra nada.

Los artículos de inventario recibidos tampoco registran nada. Su valor pasa a ser un coste cuando se consumen, así que comprar una caja de
filtros no carga ningún activo hasta que se monta un filtro.

### Arrendamiento y alquiler {#auto-lease}

- Cuando se firma el contrato, se registra el anticipo de cada activo, si lo hay.
- A partir de entonces, la aplicación comprueba cada día si vence el próximo pago. Si es así, registra una cuota por cada activo y adelanta
  el próximo pago según la frecuencia de pago: una semana, o 1, 3, 6 o 12 meses, contados desde la fecha del pago. La cuota
  lleva la fecha del pago. Los pagos atrasados se registran uno al día hasta que el contrato se pone al corriente.
- En la fecha de fin, el contrato pasa a *Expirado* y las cuotas se detienen.

Si es un coste o un ingreso depende del contrato: usted paga por lo que arrienda y cobra por lo que alquila a otros.

### Orden de trabajo {#auto-work-order}

Cuando se completa una [orden de trabajo](ai_workorder.md#complete):

- cada asignado con un coste real recibe una transacción con las horas, el rol y la persona en su tema, marcada como **Mano de obra**;
- cuando se introdujo un **Coste total confirmado** distinto del total calculado, un **Cost Adjustment** (ajuste de coste) registra la
  diferencia. Es negativo cuando el coste confirmado es menor.

Así, las transacciones juntas suman el coste confirmado. El centro de costes y el tipo de transacción son los de la orden de trabajo. Una
orden de trabajo sin activo registra transacciones sin activo, y estas no se pueden asignar a un presupuesto.

### Artículos consumidos {#auto-items}

Cuando se completa el [movimiento de elementos](ai_itemmovement.md), se registra el valor de los artículos. En una orden de trabajo usa el
centro de costes y el tipo de transacción de la orden. En un activo sin orden de trabajo usa la configuración de costes de la categoría del
activo para *Consumo de artículos*. Los artículos sin valor no registran nada.

### Venta de un activo {#auto-sale}

Una enajenación completada con el escenario *Venta* registra el **Importe de ventas** como ingreso. Los demás
[escenarios](ai_disposal.md#scenario) no registran nada; añada a mano lo que costó desechar o devolver el activo.

## En detalle: transacciones que añade a mano {#manual}

### En una orden o en el activo {#manual-where}

Añada el coste en la orden que lo originó, cuando la hay: entonces tiene el **Origen del coste** correcto, y el centro de costes y el tipo
de transacción se rellenan a partir de la configuración de costes de ese proceso. En la pestaña **Costes** del activo no hay proceso, así
que usted elige los dos. Pasos: [Añadir una transacción a mano](../guides/cost-revenue/index.md#manual).

### Evitar contar dos veces {#double}

No añada a mano lo que registra un proceso: el precio de un activo recibido, las horas de los asignados o los artículos consumidos. En una
orden de trabajo cuya factura difiere del coste calculado, rellene en su lugar el **Coste total confirmado**.

## En detalle: centros de costes y tipos de transacción {#setup}

- Un **Centro de costes** es donde se registran los costes y los ingresos, por ejemplo un departamento. Pertenece a una unidad de
  negocio y tiene un **Tipo de centro**.
- Un **Tipo de transacción** indica qué es el coste, por ejemplo mantenimiento o combustible.

Ambos se vinculan con las categorías y entre sí en sus pestañas **Asociados**.

### Unidad de negocio de un centro de costes {#center-business-unit}

La elige al crear el centro y no se puede cambiar después. Un centro solo se ofrece para activos de esa unidad de negocio, así que un
departamento que trabaja en dos unidades de negocio necesita dos centros.

### Tipo de centro {#center-type}

*Coste*, *Ingresos* o *Ganancia*: si el centro solo gasta, solo ingresa o hace ambas cosas. Es información para sus informes; no limita lo
que se puede registrar en él.

### Categorías, centros y tipos asociados {#associated}

Los vínculos mantienen cortas las listas y evitan registros incorrectos. Cuando el combustible solo está vinculado a los vehículos, nadie
puede registrar combustible en una impresora. En una [línea presupuestaria](ai_budget.md#pl-center), solo se ofrecen los tipos de
transacción vinculados al centro de costes elegido.

## En detalle: configuración de costes {#cost-setup}

La configuración de costes rellena por usted el centro de costes y el tipo de transacción. En la pestaña **Configuración de costes** de la
categoría hay una **Configuración de costes** por **Proceso**, con su **Centro de costes** y su **Tipo de transacción**. Al elegir un activo
o un grupo en una orden o una transacción, estos datos se rellenan a partir de la configuración de su categoría. Pasos:
[Configurar la configuración de costes](../guides/cost-revenue/index.md#cost-setup).

### Proceso {#process}

El mismo activo puede costar dinero de distintas formas, y cada una puede ir a un lugar distinto: la compra de una furgoneta a inversiones,
sus reparaciones al taller. Por eso hay una configuración por proceso:

| Proceso | Se usa en |
|---|---|
| *Orden de compra* | las líneas de una orden de compra |
| *Orden de trabajo* | la orden de trabajo: sus horas, artículos, gastos y ajuste |
| *Consumo de artículos* | artículos consumidos en un activo sin orden de trabajo |
| *Enajenación* | la enajenación |
| *Coste de arrendamiento*, *Coste de alquiler* | activos que arrienda o alquila de otros |
| *Ingresos por arrendamiento*, *Ingreso por alquiler* | activos que arrienda o alquila a otros |
| *Orden de transferencia*, *Orden de servicio*, *Garantía* | los costes que añade a mano en ellas |

### Una configuración por categoría, proceso y unidad de negocio {#setup-unique}

Una configuración pertenece a la unidad de negocio de su centro de costes: añada una configuración por categoría, proceso y unidad de
negocio, y la aplicación toma la de la unidad de negocio del activo.

### Cuando no se encuentra ninguna configuración {#setup-missing}

El centro de costes y el tipo de transacción quedan vacíos, y los elige usted. Solo se mira la categoría propia del activo: una
configuración de una categoría superior no cuenta. Una transacción sin ellos no se puede asignar a un presupuesto.

## Guías {#guides}

- [Guía de costes e ingresos](../guides/cost-revenue/index.md){#ai-cost-cost-revenue-guide}
