---
title: Planes de mantenimiento
keys: [maintenance-plan, ai_maintenanceplanv2, ai_maintenanceplan, ai_maintenanceplanversion, ai_maintenanceplanevent, ai_trigger, ai_filtergroup, ai_filter, ai_action, ai_branch]
area: maintenance-plans
order: 20
source-hash: e83e05b5f158
---

Un plan de mantenimiento es una regla para el mantenimiento planificado: qué activos o ubicaciones cubre, cuándo toca el trabajo y
qué se crea entonces. Los planes se abren desde **Mantenimiento → Planes de mantenimiento**.

## Para qué sirve {#purpose}

Los equipos duran más y fallan menos cuando se cuidan a tiempo. Con cientos de activos, nadie puede tener en la cabeza cada fecha de
inspección y de servicio, y una lista en una hoja de cálculo queda desfasada en cuanto un activo se compra, se mueve o se da de baja.

Un plan de mantenimiento describe el trabajo una sola vez, para todos los activos o ubicaciones que lo necesitan. A partir de ahí,
Asset Insider planifica las fechas de cada uno, crea las [órdenes de trabajo](ai_workorder.md) cuando toca y, si usted quiere, incluye
por sí mismo los activos nuevos. Sin un plan, alguien tiene que acordarse de cada servicio, o solo se da cuenta cuando el equipo ya ha
fallado.

## Cuándo usarlo {#use-cases}

- **Un servicio periódico** – cada SAI se revisa cada trimestre y sus baterías se prueban una vez al año. Un plan de tipo *Calendario*
  con dos [frecuencias de acción](#action-action-frequency) cubre ambas cosas, y
  [Restringir la superposición del calendario](#restrict-schedule-overlapping) omite la revisión trimestral cuando toca la anual.
- **Cada activo tiene su propia fecha** – la inspección de un vehículo toca un año después de su propia matriculación. El calendario se
  basa en una [fecha del activo](#schedule-based-on), así que los vehículos del mismo plan tienen fechas distintas.
- **Trabajo según el uso** – un vehículo pasa el servicio cada 10 000 km. Un plan de tipo *Evento* sigue las lecturas que se informan y
  actúa cuando se alcanza un [umbral](#interval-step).
- **Una reacción a una avería** – cuando se informa de que una impresora está averiada, un plan de tipo *Evento* crea la orden de
  trabajo de reparación.
- **Una ronda por un edificio** – un plan para [ubicaciones](#plan-object) crea un solo
  [pipeline de órdenes de trabajo](ai_workorderpipeline.md) para el edificio, junto con el trabajo en los activos que hay en él.
- **Un solo plan, pequeñas diferencias** – las unidades de refrigeración críticas necesitan un servicio más a fondo que las demás. Las
  [ramas](#branches) les dan otra plantilla de orden de trabajo sin un segundo plan.

Para un trabajo suelto, cree directamente una [orden de trabajo](ai_workorder.md). Para ver lo que está planificado para un activo o
una ubicación, use su [Programa de MPP](enrollments.md); para las acciones planificadas de todos los planes, use
[Inscripciones](ai_enrollmentline.md).

Cómo hacerlo, paso a paso: [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md).

## Cómo funciona {#how-it-works}

### Del plan a la orden de trabajo {#plan-flow}

Un plan es una cadena de respuestas, y cada una se apoya en la anterior:

| Parte | La pregunta que responde |
|---|---|
| [General](#general) | ¿El plan es para activos o para ubicaciones, y sigue un calendario o un evento? |
| [Disparador](#trigger) | ¿Qué activos o ubicaciones cubre, y desde qué fecha o lectura cuenta? |
| [Bifurcación](#branching-section) (opcional) | ¿Necesitan algunos un trabajo distinto? |
| [Acciones](#actions) | ¿Qué ocurre, con qué frecuencia y qué se crea? |
| [Configuración de inscripción](#enrollment-setup-section) | ¿Cómo entran los activos o las ubicaciones en el plan y cómo salen de él? |

Cuando activa el plan, cada activo o ubicación que entra en él recibe una **inscripción**: su propia participación en el plan. La
inscripción tiene **líneas**, una por cada acción planificada. Cuando a una línea le llega la fecha, crea su resultado: una orden de
trabajo a partir de una [plantilla de orden de trabajo](ai_workordertemplate.md), un pipeline o una inscripción en otro plan. Después,
el estado de la orden de trabajo vuelve a la línea, así que el plan siempre muestra lo que se ha hecho y lo que sigue abierto.

### Planes por calendario y planes por evento {#scheduled-or-event}

| | Calendario | Evento |
|---|---|---|
| Parte de | una fecha: la misma para todos, o la propia de cada uno | una lectura, un valor cambiado o un informe de fallo |
| Adecuado para | trabajo que puede planificar por adelantado | trabajo que depende del uso o de algo que ha ocurrido |
| Líneas | planificadas por adelantado para toda la [duración](#duration) | creadas cuando llega el evento |
| Objeto | activos o ubicaciones | solo activos |

### Configurar y activar {#plan-status}

Mientras configura un plan, su estado indica la parte en la que está trabajando: *Disparador*, *Ramificación*, *Acciones*,
*Inscripción*. Al confirmar una parte, esta se cierra y se abre la siguiente. No se inscribe nada ni se crea ningún trabajo hasta que el
plan se activa. La activación se ejecuta en segundo plano: el estado es *Activación en curso* y después *Activado*.

Un plan activado no se puede editar directamente. Se cambia en una [versión borrador](#draft-versions) o se detiene con
[Desactivar](#deactivate).

### Lo que ocurre por sí solo {#plan-daily}

Una vez al día, Asset Insider recorre los planes activados:

- crea las órdenes de trabajo y los pipelines de las líneas a las que les ha llegado la fecha;
- inscribe los activos y las ubicaciones que ahora cumplen las condiciones, cuando el plan inscribe los nuevos;
- anula la inscripción de los que ya no cumplen las condiciones, cuando el plan así lo indica;
- añade las acciones siguientes a los planes con una [ventana deslizante](#sliding-window).

Los planes por evento no esperan a la comprobación diaria: reaccionan cuando se guarda la lectura, el valor cambiado o el informe de
fallo. Un activo que ya está en un plan por evento no recurrente no recibe un segundo conjunto de acciones mientras está inscrito.

Cuando se cierra la última línea abierta de una inscripción, la inscripción termina. Con *Nueva inscripción automática* empieza un ciclo
nuevo.

## Qué cambia {#effects}

- **Órdenes de trabajo y pipelines** – los crea el plan. Una orden de trabajo creada por un plan muestra el plan del que viene.
- **Las fechas siguientes** – con [Reprogramación automática](#automatic-reschedule), un trabajo que termina tarde mueve las acciones
  que vienen después.
- **La pestaña MPP del activo o la ubicación** – sus inscripciones, acciones planificadas, cifras clave y costes están en el
  [Programa de MPP](enrollments.md).
- **Anular la inscripción** – las líneas que no han empezado se cancelan. El trabajo terminado se mantiene, y también las órdenes de
  trabajo ya creadas, salvo las de un plan por evento que siguen en *Creado* cuando
  [las condiciones ya no se cumplen](#un-enrollment).
- **Publicar un borrador** – cambia solo las inscripciones nuevas, o también las líneas de las inscripciones existentes que no han
  empezado ([Versiones borrador](#draft-versions)).

Los datos del propio activo solo cambian a través de ese trabajo, como con cualquier otra orden de trabajo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Maintenance Manager**, **AI - Master Data Manager**, **AI - Asset Insider Manager** | crean, activan, cambian y desactivan planes; inscriben activos y ubicaciones y anulan su inscripción; mantienen la lista de exclusión |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | ven los planes y sus inscripciones |
| Asset Insider | inscribe y anula inscripciones según las reglas del plan, planifica las líneas, crea las órdenes de trabajo y los pipelines, mueve las fechas |

## En detalle: General {#general}

### Nombre {#plan-name}

Entrada de texto libre: puede actualizarla cuando sea necesario.

### Tipo de mantenimiento {#maintenance-type}

La clasificación del plan de mantenimiento, definida por su organización. Es obligatoria. Su Tipo de trabajo decide si el trabajo del plan cuenta como preventivo o correctivo en los informes y las cifras clave; también se usa para agrupar y filtrar. No afecta al disparador, al calendario ni a las acciones generadas.

Los valores disponibles provienen de la tabla «Tipos de mantenimiento», donde pueden añadirse, renombrarse o desactivarse en cualquier momento. Aquí solo se ofrecen los tipos activos.

### Objeto {#plan-object}

Seleccione si este plan de mantenimiento se aplica a activos o a ubicaciones. La elección determina qué objetos se inscriben, qué campos están disponibles en las condiciones del disparador y en los filtros, y para qué se crean las acciones.

El objeto solo puede elegirse mientras se crea el plan y no puede cambiarse después. Los planes basados en ubicaciones son siempre de tipo Calendario y, además de las propias ubicaciones, puede definir condiciones para los activos situados en ellas.

### Tipo {#plan-type}

Elija cómo se activa este plan de mantenimiento:

- Calendario - para trabajo preventivo y recurrente regido por un calendario definido: una fecha de calendario fija o un parámetro de tipo fecha de cada objeto.
- Evento - para trabajo reactivo activado por datos informados: un evento recurrente en intervalos numéricos definidos (por ejemplo, cada 10 000 km) o un evento no recurrente, como un cambio de parámetro o una falla informada.

El tipo solo puede elegirse mientras se crea el plan y no puede cambiarse después. Los planes basados en ubicaciones solo admiten Calendario.

### Versiones borrador {#draft-versions}

Un plan activado se cambia mediante una versión borrador, de modo que la configuración en vigor sigue funcionando hasta que los cambios están listos.

- Editar plan de mantenimiento activo abre el borrador (hay como máximo uno por plan; cualquiera con acceso puede continuarlo). Un banner muestra quién lo empezó y cuándo.
- Un borrador puede cambiar elementos, añadir o cancelar frecuencias de acción, y cambiar las [ramas](#branches), las [condiciones del disparador](#conditions), los eventos y la Configuración de inscripción. El tipo de disparador, Programar basado en, la duración, la ventana deslizante y la activación o desactivación de la bifurcación quedan bloqueados.
- **Publicar borrador** aplica todos los cambios a la vez. A quién llegan los cambios: Solo inscripciones nuevas (las líneas existentes se quedan como están) o Inscripciones nuevas y existentes (solo cambian las líneas que aún no han empezado).
- **Cancelar borrador** descarta el borrador; el plan en vigor no se toca.
- Versiones muestra las versiones publicadas: cada una se puede abrir en modo de solo lectura.

El nombre, la descripción, el tipo de mantenimiento y los documentos no forman parte de las versiones.

### Desactivar {#deactivate}

Desactivar hace que el plan deje de inscribir objetos: las comprobaciones diarias solo miran los planes activados.

- Cuando hay objetos inscritos, se le pregunta si también quiere anular su inscripción. Desactivar y dar de baja termina todas las inscripciones en segundo plano: sus líneas abiertas se cancelan; las órdenes de trabajo y los pipelines ya creados se quedan.
- Solo desactivar deja las inscripciones como están: sus líneas en cola se siguen ejecutando cuando les llega la fecha.
- Reactivar vuelve a activar el plan. No vuelve a inscribir los objetos cuya inscripción se anuló: inscríbalos a mano o deje que Inscribir nuevos los recoja.

### Exportar a Excel e importar desde Excel {#excel}

Exportar a Excel guarda los planes que muestra la lista (se aplican la búsqueda, los filtros y los chips): un archivo por clase de plan, Planes programados o Planes por evento, cada uno solo con sus columnas (una lista con las dos clases pregunta cuál). Hojas: Instrucciones, Planes, Disparadores, Filtros, Eventos (planes por evento), Frecuencias de acción / Grupos de acciones, Elementos y [Ramas](#branches). Cada hoja tiene botones de filtro en su fila de encabezado; las columnas Id ocultas devuelven cada fila a su registro. Un archivo admite como máximo 50 planes y 20.000 filas: para más, reduzca la lista.

Importar desde Excel lee un archivo así y primero muestra una vista previa: filas nuevas, cambiadas, por quitar, por elegir, con errores y sin cambios, plan por plan. No se guarda nada hasta que elige Importar.

- Un Id vacío es una fila nueva; Quitar quita una fila. Las filas que no están en el archivo quedan como están. Una fila nueva que ya existe (o está dos veces en el archivo) se rechaza: un archivo no se importa dos veces por error.
- Los archivos de planes programados tienen una fila de Disparadores por plan: en un plan de ubicaciones sus columnas Activos – … guardan los ajustes de los activos de sus ubicaciones (el Operador de Filtros de activos, la inscripción). Una fila de Filtros indica su Objeto (Ubicación o Activo; obligatorio). Los Disparadores no tienen columna Quitar: los disparadores de un plan vienen y se van con el plan. El Operador y el Operador del grupo son obligatorios.
- Una acción programada nueva recibe el nombre de su frecuencia (p. ej. Every 6 months): las filas nuevas de Elementos y Ramas la nombran así en su columna Acción.
- Los cambios hechos en la página después de exportar se mantienen: una celda que no cambió conserva el valor de la página; un valor cambiado en los dos sitios es un error. Un plan cambiado en la página entre la vista previa e Importar no se guarda: vuelva a comprobar el archivo.
- La importación respeta las reglas de la página: el disparador se comprueba como en «Confirmar disparador» (un aviso en un plan en configuración, un error en un borrador), cada disparador conserva una condición, un grupo nuevo necesita una condición, los campos de solo lectura no cambian y la rama «Criteria Not Meet» se mantiene (solo cambia su acción).
- Un nombre que coincide con más de un registro muestra Elegir: elija el correcto para cada fila.
- Los planes activados se cambian en su [borrador](#draft-versions); el nombre, la descripción y el tipo de mantenimiento van directamente al plan. Un plan con una fila con error se omite entero; los demás se importan. Como máximo 1.000 cambios por plan y 5.000 por importación.
- Tras la importación, el resultado muestra el siguiente paso de cada plan en la página y un botón para él cuando nada lo impide («Confirmar disparador», «Confirmar acciones», «Activar», «Publicar»): el plan se abre con el diálogo propio de ese paso. Descargar el archivo actualizado devuelve los planes importados, con los Id de las filas nuevas.
- Mientras se lee el archivo y mientras se ejecuta la importación o una publicación, la página queda bloqueada. Publicar todos (n) al pie del resultado, junto a Importar y Cancelar, publica los borradores de todos los planes importados que estén listos, con una sola confirmación (solo para las inscripciones nuevas o también para las existentes). Si cierra el resultado después de importar, se conserva: Última importación … Mostrar resultado sobre la lista lo vuelve a abrir; Borrar lo oculta.

## En detalle: Disparador {#trigger}

### Tipo de disparador {#event-trigger-type}

El tipo de disparador puede ser:

- Evento recurrente: Se activa en intervalos numéricos definidos (parámetro del sistema o personalizado; por ejemplo, cada 10.000 km). La acción se ejecuta una vez por intervalo cuando se informa el valor umbral.
- Evento no recurrente: Se activa por cualquier cambio de valor de un parámetro o por un informe específico de evento/fallo para activos elegibles.

### Parámetro {#parameter-rucuring-event}

Seleccione el parámetro sobre el que se calcularán los intervalos.

### Paso de intervalo {#interval-step}

Especifica el incremento del intervalo utilizado para los cálculos.

### Valor máximo {#max-value}

Define el valor máximo para la creación de intervalos.

### Ventana deslizante {#sliding-window-recurring}

Cuando está habilitado, mantiene un número fijo de intervalos planificados. Después de completar una acción, se genera automáticamente un nuevo intervalo.

### Número de acciones {#action-number}

El número de acciones (intervalos) planificadas que mantiene la ventana deslizante.

### Programar basado en (Activos) {#schedule-based-on}

Elija cómo se determina el inicio del calendario:

- Fecha de calendario (estática) - todos los activos del plan comparten la misma fecha seleccionada.
- Fecha de parámetro (dinámica) - el calendario se basa en un parámetro de tipo fecha del activo, del sistema o personalizado, por lo que cada activo sigue su propio calendario individual.

### Programar basado en (Ubicaciones) {#schedule-based-on-location}

Elija cómo se determina el inicio del calendario:

- Fecha de calendario (estática) - todas las ubicaciones del plan comparten la misma fecha seleccionada.
- Fecha de parámetro (dinámica) - el calendario se basa en un parámetro de tipo fecha de la ubicación, del sistema o personalizado, por lo que cada ubicación sigue su propio calendario individual.

### Fecha (Activos) {#date}

Seleccione una fecha de calendario. Esta fecha se aplica a todos los activos incluidos en el plan y es el punto de partida a partir del cual se calcula el calendario de las acciones.

### Fecha (Ubicaciones) {#date-location}

Seleccione una fecha de calendario. Esta fecha se aplica a todas las ubicaciones incluidas en el plan y es el punto de partida a partir del cual se calcula el calendario de las acciones.

### Parámetro (Activos) {#parameter}

Seleccione un parámetro de tipo fecha del activo, del sistema o personalizado. Cada activo sigue su propio calendario, calculado a partir de la fecha almacenada en ese parámetro, por lo que los activos inscritos en el mismo plan pueden programarse en fechas diferentes.

### Parámetro (Ubicaciones) {#parameter-location}

Seleccione un parámetro de tipo fecha de la ubicación, del sistema o personalizado. Cada ubicación sigue su propio calendario, calculado a partir de la fecha almacenada en ese parámetro, por lo que las ubicaciones inscritas en el mismo plan pueden programarse en fechas diferentes.

### Duración {#duration}

Introduzca con cuánta antelación se planifica el plan, como valor y unidad; por ejemplo, 12 Meses. Junto con la frecuencia de cada frecuencia de la acción, esto determina cuántas ocurrencias se generan: una frecuencia de la acción mensual con una duración de 12 Meses produce 12 ocurrencias, y una semanal produce 52.

Si la ventana deslizante está habilitada, la duración no es un final fijo, sino el horizonte que se mantiene por delante: cada frecuencia de la acción sigue ampliando su propio calendario según su propia frecuencia mientras el plan permanezca activo.

En un plan basado en ubicaciones, la misma duración se aplica también a la configuración de los activos.

### Ventana deslizante {#sliding-window}

Convierte el plan en un calendario deslizante en lugar de uno con un final fijo. Cada acción amplía su propio calendario según su propia frecuencia: una acción planificada cada semana obtiene una ocurrencia semanal adicional cada semana, y una acción planificada cada mes obtiene una ocurrencia mensual adicional cada mes. La duración determina hasta dónde se mantiene el calendario por delante, y esa ventana sigue deslizándose hacia adelante mientras el plan permanezca activo.

Cuando está habilitada, cada acción debe definir además un Modo de expansión de ventana deslizante, que determina cómo se construye cada nueva ocurrencia añadida. Las acciones con frecuencia Personalizado no se amplían y conservan su calendario definido manualmente.

### Bifurcación {#branching}

Un mismo plan de mantenimiento puede atender activos que requieren un tratamiento ligeramente distinto. El parámetro de bifurcación es la característica del activo por la que desea diferenciarlos: por ejemplo, criticidad, fabricante o tipo de ubicación.

Una vez seleccionada, se define una rama para cada valor relevante. Al inscribir un activo, el plan consulta esa característica y aplica la rama correspondiente, de modo que una bomba crítica puede recibir una plantilla de orden de trabajo distinta a la de una estándar sin necesidad de crear un segundo plan.

- Los activos cuyo valor no coincide con ninguna rama siguen la rama de reserva, para que ningún caso quede sin cubrir. Lo mismo ocurre cuando la característica está vacía en el activo, así que elija una que se mantenga de forma fiable.
- Para características de tipo conjunto de opciones y búsqueda, todas las ramas pueden generarse automáticamente, una por cada valor disponible.

### Excluir activos enajenados {#exclude-disposed-assets}

Determina si los activos enajenados se incluyen en las condiciones siguientes.

### Condiciones del disparador {#conditions}

Las condiciones deciden qué objetos (activos o ubicaciones) inscribe el plan. Se construyen con grupos de condiciones:

- Cada condición compara una columna de la tabla con un valor. Los campos de búsqueda también pueden usar los operadores de jerarquía: Por debajo de, Igual o por debajo de, Por encima de, Igual o por encima de y No por debajo de; por ejemplo, todos los activos por debajo de una ubicación.
- Una condición sobre el propio activo o la propia ubicación elige registros directamente.
- Todas / Alguna: dentro de un grupo, Todas significa que deben cumplirse todas las condiciones y Alguna, que basta con una. Los grupos se combinan del mismo modo.
- [Excluir activos enajenados](#exclude-disposed-assets) deja fuera los activos enajenados, digan lo que digan las condiciones.

Vista previa muestra los objetos que cumplen las condiciones ahora, con búsqueda y filtros de columna, antes de que se inscriba nada. En un plan de ubicaciones, las condiciones de los activos acotan los activos de las ubicaciones que coinciden.

## En detalle: Bifurcación {#branching-section}

### Parámetro {#branching-parameter}

Seleccione el parámetro cuyo valor determina qué rama sigue cada activo inscrito. Puede ser un campo del sistema o personalizado de cualquier tipo: número, texto, opción, fecha o sí/no.

Las ramas se evalúan en el orden en que aparecen, y la primera rama cuya condición sobre este parámetro se cumple determina qué hace la acción para ese activo: mantener el resultado predeterminado, ejecutar un resultado personalizado o no hacer nada. Los activos cuyo valor no cumple la condición de ninguna rama se gestionan mediante la rama para objetos que no cumplen los criterios.

Una vez creadas las ramas, el parámetro ya no puede cambiarse: elimine primero las ramas.

### Ramas {#branches}

Una rama decide qué ocurre con los objetos cuyo [parámetro de bifurcación](#branching-parameter) tiene un valor determinado.

- Condición de la rama: el operador y el valor o los valores del parámetro de bifurcación que cubre esta rama. Las ramas se comprueban en su orden; se usa la primera que coincide.
- La rama de reserva (Criteria Not Meet) cubre todos los objetos que no coinciden con ninguna otra rama y los objetos con el valor vacío.
- Configuración de acción de la rama: Frecuencia predeterminada de la acción usa el tipo de acción y el resultado de la acción; Acción de rama personalizada fija un tipo de acción y un resultado propios (plantilla de orden de trabajo o plan de mantenimiento) para esta rama.

Las ramas del plan se copian en cada acción, donde una rama puede recibir su propia configuración de acción; un elemento suelto también puede tener sus propias ramas. Un cambio en una rama del plan pasa a las copias de las acciones y quita las ramas propias de los elementos. Cuando se inscribe un objeto, la rama que le corresponde decide el resultado de cada una de sus líneas.

## En detalle: Acciones {#actions}

### Frecuencia de la acción {#action-action-frequency}

Define con qué frecuencia se repite la acción. Introduzca un número y seleccione la unidad: por ejemplo, 2 y Meses significa que la acción se ejecuta cada 2 meses.

- Semanas: puede seleccionar además los días de la semana en los que debe ubicarse la acción.
- Meses: puede seleccionar además los días del mes, incluido el último día del mes.
- Personalizado: la acción no tiene un calendario repetitivo. Cada ejecución se añade manualmente como un elemento independiente, y solo estos elementos pueden eliminarse individualmente.

Para Días, Trimestres y Años, la primera ejecución puede desplazarse mediante el desplazamiento de programación. Para Semanas y Meses, la ubicación la determinan los días seleccionados, por lo que el desplazamiento no se aplica.

### Desplazamiento de programación (días) {#action-schedule-offset}

Permite desplazar el inicio de la primera acción planificada. De forma predeterminada (0), la primera acción se programa al final del primer periodo de frecuencia. Por ejemplo, si la frecuencia es mensual y el desfase es 0, la primera acción ocurrirá al final del primer mes.

Si el desfase se establece en un número positivo de días, la primera acción se programará esa cantidad de días después del final del primer periodo. Todas las acciones posteriores seguirán este calendario ajustado. Si el desfase es un número negativo de días, la primera acción se adelantará dentro del periodo hasta el punto más temprano permitido (el primer día de ese periodo). Las acciones posteriores seguirán este calendario desplazado.

### Ejecutar todas las acciones al activar el plan {#action-act-instantly}

Cuando está habilitado (Sí), todos los resultados de las acciones para toda la duración del plan se generan inmediatamente en el momento de la activación del plan.

Cuando está deshabilitado (No), cada acción ejecuta su resultado solo cuando llega su fecha programada.

Este comportamiento también puede ajustarse mediante el «Desplazamiento de la acción».

### Desplazamiento predeterminado de la acción (días) {#action-action-offset}

Permite desplazar la fecha de ejecución de la acción para que ocurra antes o después de la fecha programada. Por ejemplo, si la Fecha de inicio/fin de una Orden de trabajo está programada para el final del mes, aplicar un desfase creará la Orden de trabajo el número de días seleccionado antes o después de esa fecha de referencia (inicio/fin), según se use un desfase positivo o negativo.

### Tipo de acción de activo predeterminado {#action-type}

Establece el tipo de acción predeterminado para la plantilla de acciones generada. Puede ajustarse más adelante para cada acción individual una vez creada la plantilla.

### Tipo de acción de ubicación predeterminado (Ubicaciones) {#action-type-location}

Lo que hace la acción para la propia ubicación (planes de ubicaciones):

- Crear pipeline - la acción crea un pipeline a partir de la [Plantilla de pipeline predeterminada](#default-pipeline-template) en la fecha de la acción.
- Sin acción - no se crea nada para la ubicación; solo se ejecutan las acciones de sus activos.

Los activos de la ubicación siguen su propio tipo de acción ([Tipo de acción de activo predeterminado](#action-type)). Es el valor predeterminado de todos los elementos generados y todavía puede cambiarse en cada elemento.

### Plantilla de pipeline predeterminada (Ubicaciones) {#default-pipeline-template}

La plantilla de pipeline que se usa cuando el tipo de acción de ubicación es Crear pipeline. Cada acción de la ubicación crea un pipeline a partir de ella en la fecha de la acción.

- Es obligatoria cuando el tipo de acción de ubicación es Crear pipeline.
- Es el valor predeterminado de todos los elementos de la acción; un elemento o una línea de inscripción sueltos pueden usar otra plantilla.
- Al cambiarla en la acción se actualizan los elementos que siguen usando la plantilla de la acción.

### Plantilla de orden de trabajo {#outcome-create-wo}

Seleccione la plantilla predeterminada de Orden de trabajo que se aplicará a todas las acciones del tipo «Crear orden de trabajo». Esta selección puede modificarse más adelante para acciones individuales.

### Plan de mantenimiento {#outcome-handover-to-mp}

Seleccione el Plan de mantenimiento predeterminado para asociarlo a todas las acciones del tipo «Transferir a otro plan de mantenimiento». Esto puede ajustarse más adelante para acciones individuales en la plantilla generada.

### Fecha de referencia de la orden de trabajo {#action-date-type}

Indica si la fecha programada de la Acción debe usarse como Fecha de inicio o Fecha de fin en la Orden de trabajo generada a partir de esta Acción.

### Fecha de referencia del pipeline (Ubicaciones) {#action-date-type-location}

Indica si la fecha programada de la acción se usa como Fecha de inicio o Fecha de fin del pipeline que crea la acción. Después, el [Desplazamiento de la acción](#action-action-offset) mueve el momento en que se crea el pipeline antes o después de esa fecha.

### Reprogramación automática {#automatic-reschedule}

Cuando está habilitado, el calendario se ajusta automáticamente si se producen retrasos durante la ejecución de la Orden de trabajo. Se detecta un retraso cuando la Fecha de fin real supera la Fecha de fin esperada, y las siguientes acciones planificadas se desplazan hacia adelante por el mismo periodo de retraso.

### Modo de expansión de ventana deslizante {#expansion-behavior}

Define cómo la ventana deslizante amplía el calendario:

- Seguir la plantilla - Reproduce la plantilla completa de acciones, incluidas todas las personalizaciones a nivel de acción.
- Copiar última acción - Amplía el plan duplicando únicamente la última acción original programada.
- Copiar acción predeterminada - Amplía el plan usando solo la configuración predeterminada, ignorando plantillas de acciones personalizadas.

### Restringir la superposición del calendario {#restrict-schedule-overlapping}

Impide que se planifiquen acciones de distintas frecuencias en el mismo período del calendario. Cuando varias frecuencias coinciden en un período, solo se conserva la acción de la frecuencia menos frecuente y las demás se eliminan.

El período es el de la acción más frecuente: una acción anual planificada el 9 de septiembre elimina la acción trimestral de ese trimestre, las acciones mensuales de ese mes de septiembre, las acciones semanales de la semana en la que cae el 9 de septiembre y las acciones diarias del propio 9 de septiembre.

- En un plan basado en una fecha de calendario todos los objetos comparten las mismas fechas, por lo que las superposiciones se resuelven de inmediato en el propio calendario.
- En un plan basado en un parámetro de tipo fecha cada objeto tiene sus propias fechas, por lo que la misma comprobación se aplica a cada objeto en el momento de su inscripción.
- Los calendarios personalizados nunca se ven afectados.
- La opción solo está disponible si existen al menos dos frecuencias no personalizadas.
- La opción se aplica de inmediato. Los elementos eliminados no se pueden restaurar y cualquier frecuencia añadida posteriormente se comprueba de la misma manera.
- Una vez que la opción haya eliminado elementos, ya no podrá desactivarse; hasta entonces puede desactivarse de nuevo.
- En un plan activado se cambia en un borrador y se aplica al publicar el borrador.

### Elementos {#items}

Los elementos son las repeticiones planificadas de una acción: la plantilla de la que cada objeto inscrito recibe sus líneas.

- La página los genera a partir de la [frecuencia de la acción](#action-action-frequency) y de la duración del disparador: en un plan con fecha de calendario, cada elemento tiene una fecha; en un plan con fecha de parámetro, un día contado desde la fecha propia de cada objeto; en un plan de evento recurrente, un valor del parámetro.
- Un elemento puede cambiar su fecha o su día, Ejecutar inmediatamente, el [Desplazamiento de la acción](#action-action-offset), el tipo de acción y el resultado (o la plantilla de pipeline); por ejemplo, una inspección al año que necesita otra plantilla de orden de trabajo.
- Las acciones personalizadas no tienen un calendario repetitivo: sus elementos se añaden, editan y eliminan a mano.
- Un cambio en la frecuencia de la acción elimina los elementos de la acción (con los cambios hechos en elementos sueltos y sus [ramas propias](#branches)) y los genera de nuevo.
- Con [Restringir la superposición del calendario](#restrict-schedule-overlapping) activado, se quitan los elementos de una acción más frecuente que caen en el mismo período que un elemento de una acción menos frecuente.

## En detalle: Configuración de inscripción {#enrollment-setup-section}

### Inscripción (Activos) {#enrollment-setup}

Define cómo entran los activos en el plan de mantenimiento:

- Permitir inscripción manual - si los activos pueden añadirse al plan manualmente después de su activación.
- Inscribir existentes - si todos los activos que cumplen actualmente las condiciones del disparador se inscriben al activar el plan.
- Inscribir nuevos - si los activos que empiezan a cumplir las condiciones del disparador más adelante se inscriben automáticamente.

Estas opciones pueden modificarse hasta que la configuración de inscripción quede bloqueada.

### Inscripción (Ubicaciones) {#enrollment-setup-location}

Define cómo entran las ubicaciones en el plan de mantenimiento:

- Permitir inscripción manual - si las ubicaciones pueden añadirse al plan manualmente después de su activación.
- Inscribir existentes - si todas las ubicaciones que cumplen actualmente las condiciones del disparador se inscriben al activar el plan.
- Inscribir nuevos - si las ubicaciones que empiezan a cumplir las condiciones del disparador más adelante se inscriben automáticamente.

Estas opciones pueden modificarse hasta que la configuración de inscripción quede bloqueada.

### Inscripción (Ubicaciones – Activos) {#enrollment-setup-location-assets}

Define cómo entran en el plan de mantenimiento los activos situados en las ubicaciones inscritas:

- Permitir inscripción manual - si dichos activos pueden añadirse al plan manualmente después de su activación.
- Inscribir existentes - si los activos que ya se encuentran allí y cumplen las condiciones de activo se inscriben al activar el plan.
- Inscribir nuevos - si los activos que se trasladan a esas ubicaciones más adelante, o que empiezan a cumplir las condiciones de activo, se inscriben automáticamente.

Estas opciones pueden modificarse hasta que la configuración de inscripción quede bloqueada.

### Reinscripción (Activos) {#re-enrollment}

Define cómo pueden inscribirse los activos de nuevo en el mismo plan de mantenimiento después de haberlo abandonado:

- Permitir nueva inscripción manual - si un activo cuya inscripción se anuló anteriormente, de forma manual o automática, puede volver a añadirse al mismo plan manualmente.
- Nueva inscripción automática - si el activo se inscribe de nuevo automáticamente una vez completada la última acción de su ciclo de inscripción actual, iniciando un nuevo ciclo.

### Reinscripción (Ubicaciones) {#re-enrollment-location}

Define cómo pueden inscribirse las ubicaciones de nuevo en el mismo plan de mantenimiento después de haberlo abandonado:

- Permitir nueva inscripción manual - si una ubicación cuya inscripción se anuló anteriormente, de forma manual o automática, puede volver a añadirse al mismo plan manualmente.
- Nueva inscripción automática - si la ubicación se inscribe de nuevo automáticamente una vez completada la última acción de su ciclo de inscripción actual, iniciando un nuevo ciclo.

### Reinscripción (Ubicaciones – Activos) {#re-enrollment-location-assets}

Define cómo pueden volver a inscribirse los activos situados en las ubicaciones inscritas después de haber salido del plan:

- Permitir nueva inscripción manual - si dicho activo, cuya inscripción se anuló anteriormente de forma manual o automática, puede volver a añadirse al mismo plan manualmente.
- Nueva inscripción automática - si el activo se inscribe de nuevo automáticamente una vez completada la última acción de su ciclo de inscripción actual, iniciando un nuevo ciclo.

### Anulación de inscripción (Activos) {#un-enrollment}

Define cómo salen los activos del plan de mantenimiento:

- Permitir anulación manual de la inscripción - si un activo inscrito puede quitarse del plan manualmente. Todas sus acciones que aún no han comenzado se cancelan.
- Las condiciones del disparador ya no se cumplen - si un activo inscrito se quita automáticamente en cuanto sus datos dejan de cumplir las condiciones del disparador. En un plan por evento esto ocurre con el propio cambio (por ejemplo, Condición vuelve a Operativo tras Defectuoso): las órdenes de trabajo del activo generadas por el plan que siguen en Creado se cancelan con el motivo; las que ya están planificadas, programadas o en progreso se mantienen.

### Anulación de inscripción (Ubicaciones) {#un-enrollment-location}

Define cómo salen las ubicaciones del plan de mantenimiento:

- Permitir anulación manual de la inscripción - si una ubicación inscrita puede quitarse del plan manualmente. Todas sus acciones que aún no han comenzado se cancelan.
- Las condiciones del disparador ya no se cumplen - si una ubicación inscrita se quita automáticamente en cuanto sus datos dejan de cumplir las condiciones del disparador.

### Anulación de inscripción (Ubicaciones – Activos) {#un-enrollment-location-assets}

Define cómo salen del plan de mantenimiento los activos situados en las ubicaciones inscritas:

- Permitir anulación manual de la inscripción - si dicho activo inscrito puede quitarse del plan manualmente. Todas sus acciones que aún no han comenzado se cancelan.
- Las condiciones del disparador ya no se cumplen - si el activo se quita automáticamente en cuanto deja de cumplir las condiciones de activo, por ejemplo, después de trasladarlo a una ubicación no cubierta por el plan.

## En detalle: Objetos excluidos {#excluded-objects}

### Objetos excluidos {#exclusion-list}

La lista de exclusión del plan: activos o ubicaciones que el plan nunca inscribe por sí mismo, aunque cumplan las [condiciones del disparador](#conditions). La lista pertenece al plan, no a una versión.

- Existente al activar - al activar un plan por calendario con Inscribir existentes desactivado e Inscribir nuevos activado, todos los objetos que cumplen las condiciones en ese momento pasan a la lista, para que la comprobación diaria no los tome por nuevos.
- Excluido manualmente - Agregar aquí, Excluir en la pestaña Inscripciones (si el objeto está inscrito, primero se anula su inscripción) o Excluir en la Vista previa del disparador.
- Dado de baja - Anular inscripción con «Añadirlo también a la lista de exclusión» (marcado cuando Nueva inscripción automática está activado).

La comprobación diaria, la activación, Publicar y los eventos nunca inscriben un objeto de la lista; la propia lista nunca anula ninguna inscripción. Los recuentos antes de Activar y Publicar indican cuántos objetos que coinciden quedan fuera.

- Quitar de la lista - el plan puede volver a inscribir el objeto: con Inscribir nuevos activado, la siguiente comprobación diaria lo inscribe si cumple las condiciones.
- Inscribir un objeto a mano (después de un aviso) también lo quita de la lista.
- Los planes de ubicaciones tienen las pestañas Ubicaciones y Activos: la activación solo pone ubicaciones en la lista (sus activos entran a través de una ubicación inscrita); los activos se pueden añadir a mano.
- Guardar como empieza con una lista vacía; la [exportación e importación de Excel](#excel) no la incluye.

Columnas: las del panel Agregar, más Motivo, Excluido el y Excluido por; Editar columnas, Editar filtros y los chips Excluido el y Motivo funcionan como en las demás listas.

## En detalle: Inscripciones {#enrollments}

### Líneas de inscripción {#enrollment-lines}

Las líneas de una inscripción son las acciones planificadas del propio objeto, hechas a partir de los elementos del plan cuando se inscribe.

- Estado: Borrador y En espera de aprobación aún no están listas; las líneas En cola se ejecutan en su fecha (la fecha movida por el [Desplazamiento de la acción](#action-action-offset), o de inmediato con [Ejecutar inmediatamente](#action-act-instantly)); Creado significa que la orden de trabajo o el pipeline existe; después, Ejecución, Completado, o bien Cancelada.
- Solo se pueden editar o cancelar las líneas que no han empezado (Borrador, En espera de aprobación, En cola); su resultado se crea cuando se ejecutan.
- Ejecutar ejecuta ahora una línea a la que le ha llegado la fecha.
- Se puede añadir una línea a mano (en los planes por calendario, para una [frecuencia de la acción Personalizado](#action-action-frequency)); se marca como Añadido manualmente.
- En un plan de ubicaciones, una línea de ubicación tiene debajo las líneas de sus activos: siguen su fecha y se ejecutan con ella.

### Activos elegibles {#eligible-assets}

Activos elegibles – en la pestaña Inscripciones de un plan por evento activado: los activos activos que cumplen las [condiciones del disparador](#conditions) del plan y que el plan inscribe cuando llega su evento ([tipo de disparador](#event-trigger-type)).

- No se muestran: los activos que ya están en el plan (Creado o Inscrito), los activos de la [lista de exclusión](#exclusion-list) del plan y los activos inactivos.
- Planes de ubicación: los activos de las ubicaciones que selecciona el disparador de ubicaciones.
- El recuento indica cuántos hay; la lista muestra los primeros 50 por nombre, una página cada vez. La búsqueda, los filtros de columna, Editar columnas y Editar filtros abarcan todos.
- Excluir (menú ⋯ de la fila): pone el activo en la lista de exclusión del plan: el evento no lo inscribe y sale de esta lista. Quítelo de la lista de exclusión para que vuelva a ser elegible.
- Haga doble clic en una fila para abrir el activo.

## Guías {#guides}

- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#maintenance-plan-maintenance-plans-guide}
