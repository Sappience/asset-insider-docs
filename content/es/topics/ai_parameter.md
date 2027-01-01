---
title: Parámetros
keys: [ai_parameter, ai_parametervalue, ai_parametertogroup, ai_parametertocategory, ai_dropdownoption, ai_multiplevaluesparameter, ai_dynamicparameter, ai_unitofmeasure, parameters-panel]
area: custom-parameters
order: 10
source-hash: 56f613abe363
---

Los parámetros son sus propios campos: cualquier dato que quiera registrar sobre activos, empresas, ubicaciones o personas y para el
que la aplicación no tiene campo, como una capacidad, una matrícula o una lectura de contador. Configúrelos en
**Configuración → Parámetros → Parámetros**; los valores están en la pestaña **Parámetros** de cada registro.

## Para qué sirve {#purpose}

Un SAI tiene una capacidad y una fecha de batería, un vehículo una matrícula y un kilometraje, un edificio una superficie. Ninguna
aplicación tiene un campo para todo, y no todos los activos necesitan todos los campos: un kilometraje en una impresora solo estorba.

Con los parámetros define el campo una vez y decide quién lo recibe: todos los activos, o solo los de un grupo o una categoría. Así todos
registran el mismo dato en el mismo sitio y en la misma unidad, y los datos obligatorios no se olvidan. Los valores también pueden
poner en marcha el trabajo: un plan de mantenimiento puede seguir un kilometraje, y una calificación de criticidad puede usar un tiempo
de reparación. Sin parámetros, esos datos acaban en notas y hojas de cálculo, donde nadie puede filtrarlos, compararlos ni actuar según
ellos.

## Cuándo usarlos {#use-cases}

- **Datos que difieren según la clase de activo** – los portátiles necesitan un tamaño de memoria, los vehículos una matrícula. Usted
  [asocia](#groups-categories) cada parámetro con su grupo o categoría, y un activo muestra solo lo que le corresponde.
- **Un contador o una medición** – las horas de funcionamiento o una temperatura se informan una y otra vez. Un parámetro
  [dinámico](#behavior) guarda cada [lectura](#readings), muestra la tendencia y la compara con un objetivo.
- **Datos que deben estar completos** – cada edificio necesita la fecha de un certificado de seguridad contra incendios. Un parámetro
  [obligatorio](#mandatory) se lo recuerda a las personas hasta que se rellena.
- **Un resultado a partir de otros valores** – la carga de un SAI como parte de su capacidad. Un [cálculo](#calculation) la obtiene y la
  mantiene al día.
- **Mantenimiento según el uso** – un [plan de mantenimiento](maintenance-plan.md) hace el servicio de los vehículos cada 10.000 km del
  kilometraje informado.

Mire primero si el registro ya tiene un campo para ello: un número de serie, una fecha de compra o una condición no necesitan un
parámetro. Para calificar lo crítico que es un activo, use la [Matriz de criticidad](criticality-matrix.md); un parámetro puede
alimentarla.

Cómo hacerlo, paso a paso: [Guía de parámetros personalizados](../guides/custom-parameters/index.md).

## Cómo funciona {#how-it-works}

### Definición, asociación y valor {#setup}

Tres cosas funcionan juntas:

| | Qué es | Dónde |
|---|---|---|
| Parámetro | la definición: nombre, tipo, unidad, quién puede tenerlo | **Configuración → Parámetros → Parámetros** |
| Asociación | la regla que da el parámetro a los activos de un grupo o una categoría | la pestaña **Activos** del parámetro, o la pestaña **Parámetros** del grupo o la categoría |
| Valor | lo que se registra para un activo, una empresa, una ubicación o una persona | la pestaña **Parámetros** del registro |

Un registro tiene como máximo un valor de cada parámetro. Un parámetro dinámico guarda sus lecturas bajo ese único valor.

### Cómo recibe un registro un parámetro {#ways}

- **Por su grupo o categoría** – solo activos, mediante una [asociación activa](#activate).
- **Al crearse** – cuando [Aplicar a nuevos](#apply-to-new) del parámetro está activado para esa clase de registro.
- **Eligiendo registros** – **Asociar** en la página del parámetro se lo da a [registros existentes](#associate-records).
- **A mano en el registro** – con [Nuevo parámetro](#new-parameter), para un solo registro.
- **Desde otro trabajo** – una tarea de una orden de trabajo, una verificación de inventario o un sistema de dispositivos conectado pueden
  [registrar un valor](#other-sources).

Todas estas vías solo añaden. Un valor que ya está nunca se sobrescribe, y un parámetro nunca se quita.

### Qué configuración cuenta: grupo, categoría o parámetro {#levels}

El mismo parámetro se puede configurar en tres niveles, con ajustes distintos. Para un activo decide el nivel más específico:

| Nivel | Cuenta cuando |
|---|---|
| 1. Asociación de grupo | el grupo del activo tiene una asociación activa con el parámetro |
| 2. Asociación de categoría | el grupo no tiene ninguna y la categoría del activo sí |
| 3. La configuración propia del parámetro | ni el grupo ni la categoría tienen una |

El nivel que cuenta lo decide todo: el valor predeterminado, **Obligatorio** y **Aplicar a los nuevos activos**. No se completa nada
desde el nivel inferior. Así, una asociación de grupo con **Aplicar a los nuevos activos** en *No* mantiene el parámetro fuera de los
activos nuevos de ese grupo, aunque la categoría lo añadiría.

Las empresas, las ubicaciones y las personas no tienen aquí grupos ni categorías: para ellas siempre cuenta la configuración propia del
parámetro.

### Dónde se usan los valores {#used}

- **Planes de mantenimiento** – los [disparadores](maintenance-plan.md#trigger), las condiciones y las
  [ramas](maintenance-plan.md#branches) pueden usar un parámetro: una fecha, una lectura, una opción.
- **Criticidad** – un [atributo](criticality-matrix.md#source) puede tomar su valor de un parámetro numérico obligatorio del activo.
- **Órdenes de trabajo y verificaciones de inventario** – las personas registran valores durante el trabajo.
- **Vistas, filtros e informes** – cuando el parámetro tiene su propia [columna](#create-column).

## Qué cambia {#effects}

- **Activar asociaciones** añade el parámetro, con su valor predeterminado, a los activos que aún no lo tienen
  ([Activar asociaciones](#activate)).
- **Elegir el grupo o la categoría de un activo** añade los parámetros configurados para ellos. Mover un activo a otro grupo no quita los
  parámetros del grupo anterior.
- **Un valor obligatorio que falta** marca el registro e impide guardar su formulario ([Obligatorio](#mandatory)).
- **Un valor nuevo o una lectura nueva** recalcula los [cálculos](#calculation) que lo usan, puede cambiar la calificación de criticidad
  del activo y puede iniciar el trabajo de un plan de mantenimiento.
- **Un parámetro con su propia columna** escribe cada valor en la columna del registro, y al revés.

## Quién hace qué {#roles}

### Roles {#permissions}

| Quién | Hace |
|---|---|
| **AI - Asset Manager**, **AI - Asset Insider Manager** | crean y cambian parámetros, opciones de la lista, unidades y asociaciones; activan asociaciones; introducen valores y lecturas |
| **AI - Master Data Manager** | crea y cambia parámetros, opciones de la lista, unidades y asociaciones; ve los valores |
| **AI - Maintenance Agent** | ve los valores y puede añadir un parámetro a un registro |
| Otros roles | ven los parámetros y los valores |
| Asset Insider | da a los registros sus parámetros, calcula, comprueba los obligatorios |

Activar asociaciones y asociar registros añade valores, así que hace falta el derecho de crear valores. Un **AI - Asset Manager** cambia
los valores de su propia unidad de negocio y de las que están por debajo. **Crear columna** necesita un derecho aparte. Sin el derecho
necesario, la página es de solo lectura y lo indica.

## En detalle: el parámetro {#create}

### La lista {#list}

La lista muestra cada parámetro con su tipo, comportamiento, unidad y las tablas a las que se aplica. **Asociaciones** cuenta los
activos, las empresas, las ubicaciones y las personas que tienen el parámetro; un contador aparece en gris cuando el parámetro no se
aplica a esa tabla. La lista muestra parámetros activos e inactivos; redúzcala con el filtro **Estado**. Seleccione un nombre para abrir
el parámetro.

La página del parámetro tiene una pestaña **Detalles** y, una vez guardado, una pestaña por cada tabla a la que se aplica: **Activos**,
**Empresas**, **Ubicaciones**, **Personas**.

### Nombre y descripción {#name}

**Nombre** es único, también entre los parámetros inactivos, y tiene como máximo 100 caracteres. Elíjalo con cuidado: no se puede cambiar
más adelante. **Descripción** se muestra como información sobre herramientas donde las personas introducen el valor: un buen lugar para
explicar cómo se mide.

### Comportamiento {#behavior}

| Comportamiento | Significado | Ejemplo |
|---|---|---|
| *Estático* | un solo valor que usted cambia cuando hace falta | una capacidad, una matrícula |
| *Dinámico* | una serie de lecturas a lo largo del tiempo; las anteriores se conservan | horas de funcionamiento, un kilometraje |

Un parámetro dinámico siempre es *Número*. Elija *Dinámico* cuando importa el historial, no solo el valor actual.

### Tipo {#type}

| Tipo | Contiene |
|---|---|
| *Fecha* | una fecha |
| *Número* | un número, con hasta dos decimales |
| *Texto* | texto libre |
| *Sí/No* | una de dos respuestas |
| *Desplegable* | una de las [opciones](#options) que usted define |
| *Relación* | un vínculo a otro registro; **Tipo de relación** indica a cuál: *Empresa*, *Ubicación*, *Persona* o *Activo* |
| *Cálculo* | un resultado obtenido de [otros valores](#calculation) |

Prefiera un *Desplegable* a un *Texto* cuando se conocen las respuestas posibles: así todos usan las mismas palabras, y los valores se
pueden filtrar y comparar.

### Aplicable a {#applicable-for}

Las tablas cuyos registros pueden tener el parámetro: *Activo*, *Empresa*, *Ubicación* y/o *Persona*. Se puede añadir una
tabla más adelante, pero no quitarla.

### Unidad de medida {#unit}

En qué se mide un número o un cálculo. Se muestra junto a cada valor, así nadie tiene que adivinar si una capacidad está en kVA o en kW.

### Valor predeterminado {#default-value}

El valor con el que empieza un registro cuando recibe el parámetro. Úselo cuando la mayoría de los registros tienen el mismo valor, y
déjelo vacío cuando una suposición sería peor que ningún valor. Una asociación de grupo o de categoría tiene su propio valor
predeterminado, que empieza siendo el del parámetro.

Un desplegable puede tener un valor predeterminado una vez guardadas sus opciones. Un cálculo no tiene ninguno.

### Valor objetivo {#target}

Para un parámetro dinámico: el valor con el que se comparan sus [lecturas](#readings). Se puede cambiar en cualquier momento.

### Orden de visualización {#display-order}

El lugar del parámetro en la pestaña **Parámetros** de un registro. El número más bajo va primero; los parámetros sin número van al
final, por orden alfabético.

### Obligatorio {#mandatory}

Todos los registros de esa tabla deben tener un valor. **Obligatorio** se establece para cada tabla en **Configuración** y, para los
activos, también en cada [asociación](#associations); decide el [nivel más específico](#levels).

- En la pestaña **Parámetros** el valor se marca como obligatorio y no se puede vaciar.
- Mientras un parámetro obligatorio no tenga valor, el formulario del registro muestra una advertencia con el nombre del parámetro, y los
  cambios del formulario no se pueden guardar hasta que haya un valor. Un parámetro dinámico necesita una lectura.
- Se comprueban los parámetros que tiene el registro. Un parámetro que el registro nunca recibió no se indica como pendiente.
- Los valores inactivos y los cálculos no se comprueban.

### Aplicar a nuevos {#apply-to-new}

Los registros nuevos de esa tabla reciben el parámetro solos cuando se crean. Se establece para cada tabla en **Configuración**. Para los
activos de un grupo o una categoría con su propia asociación, cuenta en su lugar **Aplicar a los nuevos activos** de la asociación.

Los registros existentes no se tocan: déles el parámetro con [Asociar](#associate-records).

### Crear columna {#create-column}

**Crear columna** añade además el parámetro como una columna real a las tablas a las que se aplica, para poder usarlo en vistas, filtros
e informes, y en planes de mantenimiento. La columna y el valor del parámetro se mantienen iguales: un cambio en uno llega al otro. Los
valores introducidos antes se copian a la columna nueva, que se crea en segundo plano.

Úselo para los pocos parámetros por los que filtra o informa, no para todos: una tabla solo admite un número limitado de columnas.
Pregunte al soporte antes de crear muchas. La elección no se puede deshacer.

### Lo que no se puede cambiar después {#locked}

El nombre, el comportamiento, el tipo, el tipo de relación y **Crear columna** no se pueden cambiar después de crear el parámetro, y
tampoco los lados y el operador de un cálculo. Los valores ya registrados perderían su sentido.

La **Unidad de medida** es solo una etiqueta junto al valor: elíjala con cuidado, porque los valores ya registrados no se convierten
cuando cambia.

Si algo de esto está mal, cree un parámetro nuevo y desactive **Aplicar a nuevos** (y **Aplicar a los nuevos activos** en sus
asociaciones) en el otro, para que los registros nuevos ya no lo reciban.

## En detalle: desplegables y unidades {#options}

### Opciones de la lista {#dropdown-options}

Un parámetro *Desplegable* tiene su propia lista de opciones, en **Opciones de la lista** una vez guardado el parámetro. Cada texto puede
aparecer solo una vez en la lista. Cuando elimina una opción que es el valor predeterminado, primero recibe un aviso.

### Unidades {#units}

Las unidades se guardan en **Configuración → Parámetros → Unidades de medida** (nombre y descripción); también puede añadir una con
**+** en la página del parámetro. Todos los parámetros comparten la lista, así que use una sola forma de escribir cada unidad.

## En detalle: cálculos {#calculation}

### Los dos lados {#calculation-sides}

Un parámetro de tipo *Cálculo* obtiene su valor a partir de dos lados y un operador (+, −, ×, ÷). Cada lado es otro parámetro o un número
fijo, y al menos un lado es un parámetro. Solo se pueden usar parámetros numéricos, no otro cálculo.

Para un parámetro dinámico, elija qué cifra de sus lecturas se usa: último valor notificado, mínimo, máximo, suma o promedio. La
**Fórmula** se escribe sola, así todos pueden leer cómo se obtiene el valor.

### Cuándo se recalcula {#calculation-update}

El valor se vuelve a calcular cada vez que se guarda el valor o una lectura de uno de sus lados. Nadie puede escribir encima. Ambos lados
necesitan un valor: cuando se vacía el valor de uno, el resultado también se vacía. Dividir entre cero también deja el resultado
vacío.

*Ejemplo:* un SAI tiene **Load** (dinámico, en kW) y **Capacity** (estático, en kW). Un cálculo con la última carga notificada ÷ la
capacidad da 0,72 para una carga de 36 y una capacidad de 50. Con la siguiente lectura, de 40, pasa a 0,8.

Un registro que recibe el cálculo recibe también los parámetros de sus dos lados, si aún no los tiene.

## En detalle: grupos y categorías {#groups-categories}

### Asociaciones {#associations}

Una asociación da un parámetro a los activos de un [grupo o una categoría](ai_group.md). Puede hacerla desde cualquiera de los dos lados:

- en la pestaña **Activos** del parámetro, con **Asociar** en **Categorías asociadas** o **Grupos asociados**: para un parámetro y varios
  grupos o categorías;
- en la pestaña **Parámetros** del grupo o de la categoría, con **Añadir parámetros**: para un grupo o una categoría.

Cada asociación tiene su propia configuración:

| Ajuste | Significado |
|---|---|
| **Valor predeterminado** | el valor con el que empiezan los activos; empieza siendo el valor predeterminado del parámetro |
| **Obligatorio** | los activos deben tener un valor |
| **Aplicar a los activos actuales** | añade el parámetro a los activos que ya están en el grupo o la categoría |
| **Aplicar a los nuevos activos** | lo añade a los activos que se creen más adelante en el grupo o la categoría, o que se muevan a él |
| **Asociar subcategorías** | para una categoría: incluye sus categorías secundarias, en todos los niveles |

Una [asociación de grupo prevalece](#levels) sobre una asociación de categoría para el mismo parámetro.

### Borrador y activa {#association-status}

Las asociaciones nuevas se guardan como borradores con **Guardar borrador**; nada llega a los activos hasta que las activa. Así puede
configurar primero todos los grupos y comprobarlos.

| | Borrador | Activa |
|---|---|---|
| Llega a los activos | no | sí |
| Se puede cambiar | todo | **Valor predeterminado**, **Obligatorio** y **Aplicar a los nuevos activos**; **Aplicar a los activos actuales** y **Asociar subcategorías** se quedan como estaban |
| Se puede eliminar | sí | no |

Un cambio en una asociación activa cuenta desde ese momento. No cambia los valores que los activos ya tienen.

### Cambiar varias a la vez {#bulk-edit}

Puede seleccionar varias asociaciones y editarlas juntas. Los dos lugares funcionan de forma distinta:

- en la página del **parámetro** solo se guardan los ajustes que cambia;
- en la pestaña del **grupo o de la categoría** todos los ajustes mostrados se guardan en todas las seleccionadas, también los que no
  tocó. Los interruptores empiezan en *No* y el valor predeterminado empieza vacío, así que establezca cada uno antes de guardar.

Un mismo valor predeterminado para varios parámetros solo es posible cuando tienen el mismo tipo. Los desplegables, y las relaciones con
tablas distintas, se editan de uno en uno.

### Activar asociaciones {#activate}

**Activar asociaciones** está en la página del propio parámetro, no en el grupo ni en la categoría. Abarca **todas** las asociaciones en
borrador del parámetro, también las de otros grupos y categorías, y se ejecuta en segundo plano. Un mensaje en la página muestra cuántos
borradores esperan y cuándo se está ejecutando la activación.

- Con **Aplicar a los activos actuales**, los activos del grupo o de la categoría que no tienen el parámetro lo reciben, con el valor
  predeterminado de la asociación. Primero van los grupos y después las categorías.
- Con **Asociar subcategorías**, cada categoría secundaria recibe su propia asociación con los mismos ajustes, salvo que ya tenga una.
  Puede cambiarla allí más adelante.
- Los valores que los activos ya tienen nunca se sobrescriben.

Mientras se ejecuta la activación, las asociaciones nuevas de ese parámetro tienen que esperar.

### Darlo a registros existentes {#associate-records}

En **Activos asociados**, y en las pestañas **Empresas**, **Ubicaciones** y **Personas**, **Asociar** da el parámetro a los registros que
elija, hasta 300 a la vez. Para empresas, ubicaciones y personas, **Asociar todo** toma todos los registros que aún no lo tienen. Las
cantidades grandes se procesan en segundo plano.

Los registros empiezan con el valor predeterminado del parámetro. Los que ya tienen el parámetro se quedan como están.

## En detalle: valores en un registro {#record-values}

### La pestaña Parámetros {#values}

La pestaña **Parámetros** de un activo, una empresa, una ubicación o una persona lista sus valores de parámetro, según su
[orden de visualización](#display-order). Cambie un valor en su sitio: se guarda al instante.

Un parámetro obligatorio se marca como obligatorio, con **Obligatorio para este grupo** u **Obligatorio para esta categoría** cuando lo
pide su grupo o su categoría.

### Nuevo parámetro {#new-parameter}

Añade un parámetro que el registro aún no tiene. Úselo para la excepción: un activo con algo especial. Cuando todos los activos de una
clase necesitan el parámetro, una [asociación](#associations) ahorra el trabajo y los mantiene iguales.

### Desactivar un valor {#deactivate-value}

Desactive un valor que ya no necesita y muestre los valores inactivos con la vista **Inactivos**. Un valor inactivo se oculta y no se
comprueba como obligatorio. Se conserva, y puede activarlo de nuevo.

### Valores desde otro trabajo {#other-sources}

- **Órdenes de trabajo** – una [tarea](ai_workorder.md#tasks) **Parámetro personalizado** escribe su valor en el activo cuando se completa
  la orden.
- **Verificaciones de inventario** – los valores registrados durante una [verificación de inventario](ai_inventorycheck.md) se escriben en los
  activos cuando se completa la verificación.
- **Microsoft Intune** – cuando la integración está configurada, los datos de los dispositivos pueden rellenar los parámetros que elija
  ([Módulos](ai_module.md)).

## En detalle: lecturas {#readings}

### Agregar lectura {#add-reading}

Un parámetro dinámico recibe sus valores como lecturas: un valor y una fecha, que es hoy salvo que la cambie. Cada lectura se añade a las
anteriores; no se sobrescribe nada.

El campo muestra la última lectura notificada: la de fecha más reciente. Puede añadir después una lectura más antigua; se une a las
anteriores y no cambia el último valor.

### Mostrar detalles {#reading-details}

**Mostrar detalles** muestra las lecturas como un gráfico de tendencia frente al **Objetivo**, de los últimos días, meses o todo el
tiempo, con la suma, el promedio, el mínimo y el máximo. Estos totales se recalculan según una programación, así que una lectura nueva
puede tardar un rato en llegar a ellos.

Fíjese en la cifra que encaja con el parámetro: para un kilometraje, el máximo es el estado actual; para una temperatura importan el
promedio y los extremos, y una suma solo tiene sentido para cantidades como el combustible repostado.

## Guías {#guides}

- [Guía de parámetros personalizados](../guides/custom-parameters/index.md){#ai-parameter-custom-parameters-guide}
