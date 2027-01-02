---
title: Presupuestos
keys: [ai_budget, ai_budgetline, ai_budgetunit]
area: budgets
order: 10
source-hash: eb7741b9da20
---

Un presupuesto planifica los gastos e ingresos del año en activos (activos nuevos, reemplazos y enajenaciones) mes a mes, y compara
el plan con los costes reales. Configure los presupuestos en **Configuración → Configuración de presupuestos**.

## Para qué sirve {#purpose}

Un presupuesto responde a tres preguntas: cuánto podemos gastar en activos este año, en qué, y cuánto se ha gastado ya. El plan no es
solo un conjunto de cifras. Cada compra, reemplazo o enajenación que planifica es una línea que más tarde convierte en la solicitud o la
enajenación real, y los costes que siguen se suman a esa misma línea. Así, los importes planificados y los reales están siempre uno junto
al otro sin que nadie los copie de una lista a otra.

## Cuándo usarlo {#use-cases}

- **Comprar equipos nuevos** – la oficina de Sofía necesita un portátil para un empleado nuevo en marzo. Usted planifica una línea de
  *Crecimiento* en marzo y la convierte en una solicitud de activo cuando llega el momento.
- **Reemplazar lo que está gastado** – a una furgoneta de reparto le toca el reemplazo y se venderá. Una línea de *Reemplazo* planifica
  el precio de la furgoneta nueva y el dinero que espera por la vieja.
- **Vender o desechar** – unas impresoras viejas dejan la empresa en junio. Las líneas de *Enajenación* planifican lo que cuesta o lo que
  aporta.
- **Costes de funcionamiento** – el mantenimiento de todos los vehículos, más o menos el mismo importe cada mes. Las líneas de *Valor*
  planifican el importe, y cada coste que coincide se imputa a ellas.

Para seguir lo que ha costado un activo, sin un plan con el que compararlo, bastan sus [transacciones](ai_cost.md).

Cómo hacerlo, paso a paso: [Guía de presupuestos](../guides/budgets/index.md).

## Cómo funciona {#how-it-works}

### Año, meses, unidades y líneas {#levels}

Un presupuesto tiene cuatro niveles:

| Nivel | Qué es |
|---|---|
| **Presupuesto** | el plan de toda la empresa para un año; hay uno por año |
| **Mes presupuestario** | uno de sus 12 meses, que se añaden por usted |
| **Unidad presupuestaria** | la parte de un mes para una categoría de activo, una unidad de negocio y un método presupuestario |
| **Línea presupuestaria** | una compra, un reemplazo, una enajenación o un importe planificado |

### Crear un presupuesto {#create}

Usted solo elige el **Año**. El presupuesto recibe el nombre del año, y sus 12 **Meses presupuestarios** se añaden un momento después de
guardar. El año empieza en el **Primer mes del año fiscal** del [módulo](ai_module.md#modules) Presupuestación. Si es julio, el
presupuesto de 2027 va de julio de 2027 a junio de 2028.

El año no se puede cambiar después de guardar. Pasos: [Crear un presupuesto](../guides/budgets/index.md#create).

### Del plan a la compra {#actions}

Una línea de cantidad es un plan hasta que actúa sobre ella. En las listas de líneas presupuestarias y en los paneles del catálogo
presupuestario, seleccione líneas y después:

- **Solicitud** – crea [solicitudes de activos](ai_assetrequest.md), una por presupuesto, ubicación y tipo de capital, marcadas como
  presupuestadas. Cada línea presupuestaria pasa a ser una línea de solicitud, con el grupo de activos, el activo que se reemplaza y el
  coste presupuestado como precio unitario;
- **Enajenación** – crea una [enajenación](ai_disposal.md) por línea, planificada y presupuestada, con el ingreso presupuestado como
  importe de venta. El escenario, el centro de costes y el tipo de transacción vienen de la línea.

Para una línea de *Reemplazo* use solo **Solicitud**: la enajenación del activo reemplazado sale de la solicitud, con el escenario de la
línea.

Los dos paneles **Solicitudes de activos – catálogo de solicitudes presupuestadas** y **Solicitudes de activos – catálogo de eliminaciones
presupuestadas** muestran las líneas que aún esperan. Sin nada seleccionado en ellos, **Solicitud no presupuestada** y **Enajenación no
presupuestada** inician una solicitud o una enajenación fuera del presupuesto.

Pasos: [Solicitar y dar de baja desde el presupuesto](../guides/budgets/index.md#request).

### Planificado y real {#actual}

Los costes se asignan a las líneas presupuestarias automáticamente. Hay dos formas, y se usa la primera que se aplica:

- **Por proceso** – un coste de una transacción presupuestada (por ejemplo, la compra de una solicitud de activo presupuestada) va a la
  línea presupuestaria de esa transacción. Es la única forma en que una línea de cantidad recibe importes reales.
- **Por el tipo de coste** – cualquier otro coste va a una línea de valor de la misma unidad de negocio, centro de costes, tipo de
  transacción y mes: la del activo, si no la de su grupo, y si no la de su categoría.

Un coste que no coincide con ninguna línea no tiene línea presupuestaria: está fuera del presupuesto. Cada línea y cada unidad suman su
coste e ingreso reales a partir de estos [costes](ai_cost.md). Las reglas en detalle están en
[Cómo encuentra un coste su línea](#matching).

## Qué cambia {#effects}

- **Las solicitudes de activos y las enajenaciones** iniciadas desde una línea quedan marcadas como presupuestadas y conservan el vínculo
  con ella.
- **Las transacciones** reciben su **Línea presupuestaria** de la asignación. Las que proceden de una solicitud o una enajenación
  presupuestada toman además el centro de costes y el tipo de transacción de la línea, y ya no se pueden cambiar a mano.
- **Los activos reservados** – cuando se solicita un reemplazo, el activo que se va queda reservado para su enajenación.
- **Nada se bloquea.** Un presupuesto compara; no impide una compra que cuesta más de lo planificado ni un coste sin línea.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea y cambia presupuestos, unidades y líneas de todas las unidades de negocio |
| **AI - Financial Manager** | crea y cambia presupuestos de la empresa, y las unidades y líneas de su propia unidad de negocio |
| **AI - Asset Manager**, **AI - Supply Chain Manager**, **AI - Read-only** | leen el presupuesto |

Para solicitar o enajenar desde una línea también hace falta el derecho a crear [solicitudes de activos](ai_assetrequest.md) o
[enajenaciones](ai_disposal.md).

## En detalle: unidades presupuestarias {#units}

Las líneas se agrupan en **Unidades presupuestarias** por mes, categoría de activo, unidad de negocio y método presupuestario. Primero
va la unidad: la añade al mes presupuestario y después añade sus líneas. Cada mes solo puede tener una unidad por unidad de negocio,
categoría de activo y método presupuestario. Estos cuatro datos no se pueden cambiar en el formulario después de guardar.

Pasos: [Añadir unidades presupuestarias](../guides/budgets/index.md#units).

### Método presupuestario {#method}

El método dice de dónde vienen las cifras.

| Método | Úselo cuando | Importes asignados |
|---|---|---|
| *De arriba hacia abajo* | la dirección da un importe a cada unidad de negocio y usted planifica cómo usarlo | rellena los dos: **Importe presupuestado asignado (coste)** y **(ingresos)** |
| *De abajo hacia arriba* | las unidades de negocio listan lo que necesitan, y el total es el presupuesto | no se muestran |

El método también decide los niveles de una línea de cantidad: *Categoría* solo se ofrece en los presupuestos de arriba hacia abajo.

### Importe presupuestado asignado {#allocated}

Los importes que recibió la unidad, de coste y de ingresos. Ambos son obligatorios en *De arriba hacia abajo*; introduzca 0 donde no
espere ninguno. Sirven para comparar: las líneas de la unidad pueden sumar más, y la aplicación no se lo impide.

### Importe total presupuestado e Importe total real {#unit-totals}

Las unidades muestran los totales: **Importe total presupuestado** e **Importe total real**, de coste y de ingresos. El presupuestado es
la suma de todas las líneas de la unidad. El real es la suma de los importes netos de las transacciones de esas líneas.

Cuando una transacción recibe su línea presupuestaria, los totales de la línea y de su unidad se recalculan enseguida. Tras otros
cambios, como una línea nueva o un importe cambiado, se actualizan en segundo plano, lo que puede tardar unas horas. Use el icono de
actualizar junto a un total para recalcularlo enseguida.

## En detalle: líneas presupuestarias {#lines}

Añada una **Línea presupuestaria** en una [unidad presupuestaria](#units) por cada gasto o ingreso planificado en ese mes. El
presupuesto, el mes, la categoría, la unidad de negocio y el **Método presupuestario** vienen de la unidad. Después de guardar, no se puede
cambiar para qué es la línea; los importes presupuestados, sí.

Pasos: [Añadir líneas presupuestarias](../guides/budgets/index.md#lines).

### Tipo de presupuestación {#type}

- *Cantidad* – un activo que comprar o enajenar. La línea es una tarea por hacer: desde ella solicita o enajena.
- *Valor* – un importe, por ejemplo un año de mantenimiento. Desde ella no se solicita nada; los costes que coinciden se imputan a ella.

### Nivel de presupuestación {#level}

El nivel dice lo precisa que es la línea.

| Nivel | Línea de *Cantidad* | Línea de *Valor* |
|---|---|---|
| *Categoría* | solo de arriba hacia abajo: cualquier activo de la categoría de la unidad | los costes de todos los activos de la categoría |
| *Grupo* | un activo de un grupo, por ejemplo un modelo de portátil | los costes de los activos de un grupo |
| *Activo* | – | los costes de un activo |

Gana la línea de valor más precisa: cuando una furgoneta tiene su propia línea y su grupo también tiene una, los costes de la furgoneta
van a la línea de la furgoneta.

### Tipo de capital {#capital-type}

Para una línea de cantidad. Dice qué ocurre con el número de activos que tiene y qué más se rellena:

| Tipo de capital | Significado | También rellena |
|---|---|---|
| *Crecimiento* | activos nuevos; tendrá uno más | el grupo de activos |
| *Reemplazo* | un activo nuevo en lugar de uno existente | el grupo, el activo que se enajena y el escenario de enajenación |
| *Enajenación* | un activo se va sin sucesor | el activo y el escenario de enajenación; en el nivel *Grupo*, también el grupo |

### Ubicación {#location}

Dónde se necesita el activo nuevo o dónde está el que se enajena. Una línea de cantidad la necesita, y solo se ofrecen ubicaciones de la
unidad de negocio de la unidad. Las líneas con la misma ubicación y el mismo tipo de capital acaban en la misma solicitud de activo.

### Enajenación de activo y Escenarios de enajenación {#disposal-asset}

El activo que se va, y cómo: *Venta*, *Desmontaje*, *Volver*, *Desecho* u *Otros*. Los [escenarios](ai_disposal.md#scenario) son los de
una enajenación. Usted elige entre los activos del grupo o de la categoría de la línea. Un activo puede ser el activo a enajenar de una
sola línea presupuestaria, así que no se puede planificar que se vaya dos veces.

### Centro de costes y Tipo de transacción {#pl-center}

Dónde se registra el importe y qué tipo de coste es. Usted elige entre los centros de costes de la unidad de negocio y después entre los
tipos de transacción [vinculados a ese centro](ai_cost.md#setup). En una línea de valor, estos dos datos deciden qué costes se imputan a
ella, así que use los mismos que su [configuración de costes](ai_cost.md#cost-setup) rellena en las órdenes.

### Coste e ingreso presupuestados {#amounts}

| Línea | Coste | Ingresos |
|---|---|---|
| *Crecimiento* | obligatorio; se rellena a partir del precio del grupo de activos, y puede cambiarlo | – |
| *Reemplazo* o *Enajenación*, escenario *Venta* | obligatorio | obligatorio |
| *Reemplazo* o *Enajenación*, otro escenario | opcional | – |
| *Valor* | al menos uno de los dos | al menos uno de los dos |

En *Reemplazo*, el coste también se rellena a partir del precio del grupo de activos.

### Cantidad y Replicar hasta fin de año {#quantity}

Una línea presupuestaria representa un activo. Para planificar más, deje que la aplicación añada las demás líneas por usted. Los dos
campos aparecen en una línea nueva una vez elegido el **Grupo de activos**:

- **Cantidad** – para líneas de *Crecimiento*, de 1 a 10. Con 5, al guardar se añaden cuatro líneas más al mismo mes.
- **Replicar hasta fin de año** – copia la línea en todos los meses siguientes del presupuesto. Con una cantidad de 5, cada uno de esos
  meses recibe cinco líneas. Una línea sin cantidad, por ejemplo una importada, cuenta como una.

Las unidades que faltan en los meses siguientes se crean con los importes asignados de la primera unidad, así que revíselas en un
presupuesto de arriba hacia abajo. Las copias son líneas independientes: cambiar la primera no las cambia.

### Replicar {#replicate}

El botón **Replicar** copia una línea seleccionada en la lista de una unidad, en el mismo mes. La copia conserva el tipo, el grupo, la
ubicación, el centro de costes, el tipo de transacción y los importes, pero no el activo, el activo que se enajena ni el escenario: esos
pertenecen a una sola línea.

### Presupuestación adicional {#additional}

Un activo nuevo cuesta más que su precio. Para planificar más importes para el activo de una línea de *Crecimiento* o *Reemplazo* (por
ejemplo, su mantenimiento anual), añada líneas en **Presupuestación adicional** mientras su **Estado de línea** sea *Creado*. Son líneas
de valor para el activo, en el mes que elija; con **Replicar hasta fin de año** se copian en todos los meses siguientes del año. Su unidad
se crea cuando no existe.

El activo aún no existe, así que estas líneas esperan. Cuando se entrega el activo solicitado, reciben el activo y aparecen entre las
líneas presupuestarias activas, y sus costes se imputan a ellas. Sus importes están en los totales de la unidad desde el principio.

### Líneas desde el activo {#from-asset}

Un activo que ya tiene se puede planificar desde su propia pestaña **Presupuesto**. Las líneas que se añaden allí son líneas de valor para
ese activo; usted elige el presupuesto y el mes.

### Estado de línea {#line-status}

| Estado de línea | Significado |
|---|---|
| *Creado* | planificada; sin solicitud ni enajenación abierta |
| *En progreso* | se creó una solicitud de activo o una enajenación a partir de ella |
| *Completado* | se entregó el activo solicitado, o se completó la enajenación |

El estado sigue por sí solo a la solicitud o a la enajenación. La línea vuelve a *Creado*, y puede solicitarla o enajenarla otra vez,
cuando:

- la solicitud de activo se rechaza, agota el tiempo o se cancela antes de enviarse;
- la enajenación se rechaza, agota el tiempo o se cancela.

Una línea de *Reemplazo* sigue a su solicitud de activo, no a la enajenación del activo reemplazado.

## En detalle: cómo encuentra un coste su línea {#matching}

La asignación se hace cuando se crea una [transacción](ai_cost.md#transactions), y otra vez cuando cambia su activo, su fecha, su centro de
costes o su tipo de transacción.

### Costes de solicitudes y enajenaciones presupuestadas {#matching-process}

Cuando la compra, la transferencia, el arrendamiento o el alquiler procede de una línea de solicitud presupuestada, o la enajenación de una
línea presupuestaria, la transacción va a esa línea. Toma el centro de costes y el tipo de transacción de la línea, diga lo que diga la
orden, y después queda bloqueada: su activo, su fecha, su importe, su centro de costes y su tipo de transacción se quedan como están.

### Todos los demás costes {#matching-value}

La aplicación busca una línea de *Valor* que tenga lo mismo:

- la unidad de negocio del activo,
- el centro de costes y el tipo de transacción,
- el mes y el año: el mes presupuestario de la fecha de la transacción, también cuando su año fiscal no empieza en enero.

Toma la primera que encuentra: una línea para el activo, si no para el grupo del activo, y si no para su categoría. Solo cuenta la
categoría propia del activo, no las categorías superiores.

Una transacción sin **Fecha** no recibe línea presupuestaria hasta que se rellena la fecha.

### Cuando un coste no tiene línea presupuestaria {#unbudgeted}

Una transacción se queda sin línea presupuestaria cuando nada coincide, o cuando no tiene activo, centro de costes o tipo de transacción.
Es entonces un coste no presupuestado: cuenta para el activo, no para el presupuesto.

Una línea que añade más tarde no recoge los costes que ya están registrados. Solo se vuelven a asignar cuando cambia uno de los cuatro
campos anteriores. Así que planifique las líneas antes de que lleguen los costes.

## En detalle: listas y paneles {#views}

| Lista | Muestra |
|---|---|
| **Líneas de presupuesto activas** | todas las líneas del plan, salvo la presupuestación adicional que aún espera su activo |
| **Catálogo de solicitudes de activos presupuestados** | líneas de *Crecimiento* y *Reemplazo* que siguen en *Creado*: lo que puede solicitar |
| **Catálogo de eliminaciones presupuestadas** | líneas de *Enajenación* que siguen en *Creado*: lo que puede enajenar |

Los dos paneles usan los catálogos. En **Líneas presupuestarias** ve todas las líneas, también las ya solicitadas: revise **Estado de
línea** antes de seleccionar allí **Solicitud**.

## Guías {#guides}

- [Guía de presupuestos](../guides/budgets/index.md){#ai-budget-budgets-guide}
