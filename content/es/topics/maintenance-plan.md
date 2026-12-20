---
title: Planes de mantenimiento
keys: [maintenance-plan, ai_maintenanceplanv2, ai_maintenanceplan, ai_maintenanceplanversion, ai_maintenanceplanevent, ai_trigger, ai_filtergroup, ai_filter, ai_action, ai_branch]
area: maintenance-plans
order: 20
source-hash: 4323c46dbd6f
---

## General {#general}

### Name {#plan-name}

Entrada de texto libre: puede actualizarla cuando sea necesario.

### Maintenance Type {#maintenance-type}

Clasificación opcional del plan de mantenimiento, definida por su organización. Se utiliza únicamente para agrupar, filtrar y generar informes: no afecta al disparador, al calendario ni a las acciones generadas.

Los valores disponibles provienen de la tabla «Tipos de mantenimiento», donde pueden añadirse, renombrarse o desactivarse en cualquier momento. Aquí solo se ofrecen los tipos activos.

### Objeto {#plan-object}

Seleccione si este plan de mantenimiento se aplica a activos o a ubicaciones. La elección determina qué objetos se inscriben, qué campos están disponibles en las condiciones del disparador y en los filtros, y para qué se crean las acciones.

El objeto solo puede elegirse mientras se crea el plan y no puede cambiarse después. Los planes basados en ubicaciones son siempre de tipo Scheduled y, además de las propias ubicaciones, puede definir condiciones para los activos situados en ellas.

### Type {#plan-type}

Elija cómo se activa este plan de mantenimiento:

- Scheduled - para trabajo preventivo y recurrente regido por un calendario definido: una fecha de calendario fija o un parámetro de tipo fecha de cada objeto.
- Event - para trabajo reactivo activado por datos informados: un evento recurrente en intervalos numéricos definidos (por ejemplo, cada 10 000 km) o un evento no recurrente, como un cambio de parámetro o una falla informada.

El tipo solo puede elegirse mientras se crea el plan y no puede cambiarse después. Los planes basados en ubicaciones solo admiten Scheduled.

### Draft versions {#draft-versions}

An activated plan is changed through a draft version, so the live setup keeps working until the changes are ready.

- Edit Active Maintenance Plan opens the draft (there is at most one per plan; anyone with access can continue it). A banner shows who started it and when.
- A draft can change items, add or cancel action frequencies, [branches](#branches), the [trigger conditions](#conditions), events and the Enrollment Setup. Trigger type, Schedule Based On, duration, sliding window and branching on / off stay locked.
- Publish applies all changes at once. Apply updates on: New enrollments only (existing lines stay) or New and existing (only lines not started yet are changed).
- Discard throws the draft away; the live plan is not touched.
- Versions lists the published versions - each one can be opened read-only.

Name, description and documents are not versioned.

### Deactivate {#deactivate}

Deactivate stops the plan from enrolling objects: the daily checks look only at activated plans.

- When objects are enrolled, you are asked whether to un-enroll them too. Deactivate and un-enroll ends every enrollment in the background: their open lines are canceled; Work Orders and pipelines already created stay.
- Deactivate only leaves the enrollments as they are: their queued lines still run when they come due.
- Reactivate makes the plan active again. Un-enrolled objects are not enrolled again by it: enroll them by hand, or let Enroll New Objects pick them up.

### Export / Import from Excel {#excel}

Exportar a Excel guarda los planes que muestra la lista (se aplican la búsqueda, los filtros y los chips): un archivo por clase de plan, Planes programados o Planes por evento, cada uno solo con sus columnas (una lista con las dos clases pregunta cuál). Hojas: Instrucciones, Planes, Disparadores, Filtros, Eventos (planes por evento), Frecuencias de acción / Grupos de acciones, Elementos y [Ramas](#branches). Cada hoja tiene botones de filtro en su fila de encabezado; las columnas Id ocultas devuelven cada fila a su registro. Un archivo admite como máximo 50 planes y 20.000 filas: para más, reduzca la lista.

Importar desde Excel lee un archivo así y primero muestra una vista previa: filas nuevas, cambiadas, por quitar, por elegir, con errores y sin cambios, plan por plan. No se guarda nada hasta que elige Importar.

- Un Id vacío es una fila nueva; Quitar quita una fila. Las filas que no están en el archivo quedan como están. Una fila nueva que ya existe (o está dos veces en el archivo) se rechaza: un archivo no se importa dos veces por error.
- Los archivos de planes programados tienen una fila de Disparadores por plan: en un plan de ubicaciones sus columnas Activos – … guardan los ajustes de los activos de sus ubicaciones (el Operador de Filtros de activos, el registro). Una fila de Filtros indica su Objeto (Ubicación o Activo; obligatorio). Los Disparadores no tienen columna Quitar: los disparadores de un plan vienen y se van con el plan. El Operador y el Operador del grupo son obligatorios.
- Una acción programada nueva recibe el nombre de su frecuencia (p. ej. Every 6 months): las filas nuevas de Elementos y Ramas la nombran así en su columna Acción.
- Los cambios hechos en la página después de exportar se mantienen: una celda que no cambió conserva el valor de la página; un valor cambiado en los dos sitios es un error. Un plan cambiado en la página entre la vista previa e Importar no se guarda: vuelva a comprobar el archivo.
- La importación respeta las reglas de la página: el disparador se comprueba como en «Confirmar disparador» (un aviso en un plan en configuración, un error en un borrador), cada disparador conserva una condición, un grupo nuevo necesita una condición, los campos de solo lectura no cambian y la rama «Criteria Not Meet» se mantiene (solo cambia su acción).
- Un nombre que coincide con más de un registro muestra Elegir: elija el correcto para cada fila.
- Los planes activados se cambian en su [borrador](#draft-versions); el nombre, la descripción y el tipo de mantenimiento van directamente al plan. Un plan con una fila con error se omite entero; los demás se importan. Como máximo 1.000 cambios por plan y 5.000 por importación.
- Tras la importación, el resultado muestra el siguiente paso de cada plan en la página y un botón para él cuando nada lo impide («Confirmar disparador», «Confirmar acciones», «Activar», «Publicar»): el plan se abre con el diálogo propio de ese paso. Descargar el archivo actualizado devuelve los planes importados, con los Id de las filas nuevas.
- Mientras se lee el archivo y mientras se ejecuta la importación o una publicación, la página queda bloqueada. Publicar todo (n) al pie del resultado, junto a Importar y Cancelar, publica los borradores de todos los planes importados que estén listos, con una sola confirmación (solo para los registros nuevos o también para los existentes). Si cierra el resultado después de importar, se conserva: Última importación … Mostrar resultado sobre la lista lo vuelve a abrir; Borrar lo oculta.

## Disparador {#trigger}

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

### Programar basado en (Assets) {#schedule-based-on}

Elija cómo se determina el inicio del calendario:

- Calendar Date (Static) - todos los activos del plan comparten la misma fecha seleccionada.
- Parameter Date (Dynamic) - el calendario se basa en un parámetro de tipo fecha del activo, del sistema o personalizado, por lo que cada activo sigue su propio calendario individual.

### Programar basado en (Locations) {#schedule-based-on-location}

Elija cómo se determina el inicio del calendario:

- Calendar Date (Static) - todas las ubicaciones del plan comparten la misma fecha seleccionada.
- Parameter Date (Dynamic) - el calendario se basa en un parámetro de tipo fecha de la ubicación, del sistema o personalizado, por lo que cada ubicación sigue su propio calendario individual.

### Date (Assets) {#date}

Seleccione una fecha de calendario. Esta fecha se aplica a todos los activos incluidos en el plan y es el punto de partida a partir del cual se calcula el calendario de las acciones.

### Date (Locations) {#date-location}

Seleccione una fecha de calendario. Esta fecha se aplica a todas las ubicaciones incluidas en el plan y es el punto de partida a partir del cual se calcula el calendario de las acciones.

### Parámetro (Assets) {#parameter}

Seleccione un parámetro de tipo fecha del activo, del sistema o personalizado. Cada activo sigue su propio calendario, calculado a partir de la fecha almacenada en ese parámetro, por lo que los activos registrados en el mismo plan pueden programarse en fechas diferentes.

### Parámetro (Locations) {#parameter-location}

Seleccione un parámetro de tipo fecha de la ubicación, del sistema o personalizado. Cada ubicación sigue su propio calendario, calculado a partir de la fecha almacenada en ese parámetro, por lo que las ubicaciones registradas en el mismo plan pueden programarse en fechas diferentes.

### Duración {#duration}

Introduzca con cuánta antelación se planifica el plan, como valor y unidad; por ejemplo, 12 Month(s). Junto con la frecuencia de cada frecuencia de la acción, esto determina cuántas ocurrencias se generan: una frecuencia de la acción mensual con una duración de 12 Month(s) produce 12 ocurrencias, y una semanal produce 52.

Si la ventana deslizante está habilitada, la duración no es un final fijo, sino el horizonte que se mantiene por delante: cada frecuencia de la acción sigue ampliando su propio calendario según su propia frecuencia mientras el plan permanezca activo.

En un plan basado en ubicaciones, la misma duración se aplica también a la configuración de los activos.

### Ventana deslizante {#sliding-window}

Convierte el plan en un calendario deslizante en lugar de uno con un final fijo. Cada acción amplía su propio calendario según su propia frecuencia: una acción planificada cada semana obtiene una ocurrencia semanal adicional cada semana, y una acción planificada cada mes obtiene una ocurrencia mensual adicional cada mes. La duración determina hasta dónde se mantiene el calendario por delante, y esa ventana sigue deslizándose hacia adelante mientras el plan permanezca activo.

Cuando está habilitada, cada acción debe definir además un Modo de expansión de ventana deslizante, que determina cómo se construye cada nueva ocurrencia añadida. Las acciones con frecuencia Custom no se amplían y conservan su calendario definido manualmente.

### Bifurcación {#branching}

Un mismo plan de mantenimiento puede atender activos que requieren un tratamiento ligeramente distinto. El parámetro de bifurcación es la característica del activo por la que desea diferenciarlos: por ejemplo, criticidad, fabricante o tipo de ubicación.

Una vez seleccionada, se define una rama para cada valor relevante. Al registrar un activo, el plan consulta esa característica y aplica la rama correspondiente, de modo que una bomba crítica puede recibir una plantilla de orden de trabajo distinta a la de una estándar sin necesidad de crear un segundo plan.

- Los activos cuyo valor no coincide con ninguna rama siguen la rama alternativa, para que ningún caso quede sin cubrir. Lo mismo ocurre cuando la característica está vacía en el activo, así que elija una que se mantenga de forma fiable.
- Para características de tipo conjunto de opciones y búsqueda, todas las ramas pueden generarse automáticamente, una por cada valor disponible.

### Excluir activos dados de baja {#exclude-disposed-assets}

Determina si los activos dados de baja se incluyen en las condiciones siguientes.

### Trigger conditions {#conditions}

The conditions decide which objects (assets or locations) the plan enrolls. They are built from groups of conditions:

- Each condition compares a column of the table with a value. Lookups can also use the hierarchy operators: Under, Under or equal, Above, Above or equal and Not under - for example all assets under a location.
- A condition on the asset or location itself picks records directly.
- All / Any: within a group, All means every condition must be met, Any means one is enough. The groups are combined the same way.
- [Exclude Disposed Assets](#exclude-disposed-assets) leaves disposed assets out, whatever the conditions say.

Preview shows the objects that match the conditions now, with search and column filters, before anything is enrolled. On a location plan the asset conditions narrow down the assets at the matching locations.

## Bifurcación {#branching-section}

### Parámetro {#branching-parameter}

Seleccione el parámetro cuyo valor determina qué rama sigue cada activo registrado. Puede ser un campo del sistema o personalizado de cualquier tipo: número, texto, opción, fecha o sí/no.

Las ramas se evalúan en el orden en que aparecen, y la primera rama cuya condición sobre este parámetro se cumple determina qué hace la acción para ese activo: mantener el resultado predeterminado, ejecutar un resultado personalizado o no hacer nada. Los activos cuyo valor no cumple la condición de ninguna rama se gestionan mediante la rama para objetos que no cumplen los criterios.

Una vez creadas las ramas, el parámetro ya no puede cambiarse: elimine primero las ramas.

### Ramas {#branches}

A branch decides what happens for the objects whose [branching parameter](#branching-parameter) has a given value.

- Branch condition: the operator and the value(s) of the branching parameter this branch covers. The branches are checked in their order; the first that matches is used.
- The fallback branch (Not meet criteria) covers every object that matches no other branch, and objects with an empty value.
- Branch action setup: Action Frequency Default uses the action type and outcome of the action; Custom Branch Action sets its own action type and outcome (Work Order template or Maintenance Plan) for this branch.

The plan's branches are copied onto every action, where a branch can get its own action setup; a single item can also get its own branches. A change to a plan branch goes onto the actions' copies and removes the items' own branches. When an object is enrolled, its matching branch decides the outcome of each of its lines.

## Acciones {#actions}

### Frecuencia de la acción {#action-action-frequency}

Define con qué frecuencia se repite la acción. Introduzca un número y seleccione la unidad: por ejemplo, 2 y Mes(es) significa que la acción se ejecuta cada 2 meses.

- Semana(s): puede seleccionar además los días de la semana en los que debe ubicarse la acción.
- Mes(es): puede seleccionar además los días del mes, incluido el último día del mes.
- Personalizado: la acción no tiene un calendario repetitivo. Cada ejecución se añade manualmente como un elemento independiente, y solo estos elementos pueden eliminarse individualmente.

Para Día(s), Trimestre(s) y Año(s), la primera ejecución puede desplazarse mediante el desplazamiento de programación. Para Semana(s) y Mes(es), la ubicación la determinan los días seleccionados, por lo que el desplazamiento no se aplica.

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

### Tipo de acción de ubicación predeterminado (Locations) {#action-type-location}

What the action does for the location itself (location plans):

- Create Pipeline - the action creates a pipeline from the [Default Pipeline Template](#default-pipeline-template) on the action date.
- No Action - nothing is created for the location; only the actions of its assets run.

The assets at the location follow their own action type ([Default Asset Action Type](#action-type)). It is the default for all generated items and can still be changed on each item.

### Plantilla de pipeline predeterminada (Locations) {#default-pipeline-template}

The pipeline template used when the location action type is Create Pipeline. Each action of the location creates a pipeline from it on the action date.

- Required when the location action type is Create Pipeline.
- It is the default for all items of the action; a single item or enrollment line can use another template.
- Changing it on the action updates the items that still use the action's template.

### Work Order Template {#outcome-create-wo}

Seleccione la plantilla predeterminada de Orden de trabajo (WO) que se aplicará a todas las acciones del tipo “Crear WO”. Esta selección puede modificarse más adelante para acciones individuales.

### Maintenance Plan {#outcome-handover-to-mp}

Seleccione el Plan de mantenimiento (MP) predeterminado para asociarlo a todas las acciones del tipo “Transferir a otro MP”. Esto puede ajustarse más adelante para acciones individuales en la plantilla generada.

### Fecha de referencia de la orden de trabajo {#action-date-type}

Indica si la fecha programada de la Acción debe usarse como Fecha de inicio o Fecha de fin en la Orden de trabajo generada a partir de esta Acción.

### Pipeline Date Reference (Locations) {#action-date-type-location}

Indicates whether the action's scheduled date is used as the Start Date or the End Date of the pipeline created by the action. The [Action Offset](#action-action-offset) then moves the moment the pipeline is created before or after that date.

### Reprogramación automática {#automatic-reschedule}

Cuando está habilitado, el calendario se ajusta automáticamente si se producen retrasos durante la ejecución de la Orden de trabajo. Se detecta un retraso cuando la Fecha de fin real supera la Fecha de fin esperada, y las siguientes acciones planificadas se desplazan hacia adelante por el mismo periodo de retraso.

### Modo de expansión de ventana deslizante {#expansion-behavior}

Define cómo la ventana deslizante amplía el calendario:

- Seguir la plantilla - Reproduce la plantilla completa de acciones, incluidas todas las personalizaciones a nivel de acción.
- Copiar la última acción - Amplía el plan duplicando únicamente la última acción original programada.
- Copiar la acción predeterminada - Amplía el plan usando solo la configuración predeterminada, ignorando plantillas de acciones personalizadas.

### Restringir la superposición del calendario {#restrict-schedule-overlapping}

Impide que se planifiquen acciones de distintas frecuencias en el mismo período del calendario. Cuando varias frecuencias coinciden en un período, solo se conserva la acción de la frecuencia menos frecuente y las demás se eliminan.

El período es el de la acción más frecuente: una acción anual planificada el 9 de septiembre elimina la acción trimestral de ese trimestre, las acciones mensuales de ese mes de septiembre, las acciones semanales de la semana en la que cae el 9 de septiembre y las acciones diarias del propio 9 de septiembre.

- En un plan basado en una fecha de calendario todos los objetos comparten las mismas fechas, por lo que las superposiciones se resuelven de inmediato en el propio calendario.
- En un plan basado en un parámetro de tipo fecha cada objeto tiene sus propias fechas, por lo que la misma comprobación se aplica a cada objeto en el momento de su registro.
- Los calendarios personalizados nunca se ven afectados.
- La opción solo está disponible si existen al menos dos frecuencias no personalizadas.
- La opción se aplica de inmediato. Los elementos eliminados no se pueden restaurar y cualquier frecuencia añadida posteriormente se comprueba de la misma manera.
- Una vez que la opción haya eliminado elementos, ya no podrá desactivarse; hasta entonces puede desactivarse de nuevo.
- En un plan activado se cambia en un borrador y se aplica al publicar el borrador.

### Items {#items}

Items are the planned occurrences of an action – the template from which every enrolled object gets its lines.

- The page generates them from the [action frequency](#action-action-frequency) and the trigger duration: on a calendar-date plan each item has a date; on a parameter-date plan a day counted from each object's own date; on a recurring-event plan a parameter value.
- An item can change its date or day, Execute Instantly, the [Action Offset](#action-action-offset), the action type and the outcome (or pipeline template) - for example one inspection a year that needs another Work Order template.
- Custom actions have no repeating schedule: you add, edit and delete their items by hand.
- A change to the action frequency deletes the action's items (with the changes made on single items and their [own branches](#branches)) and generates them again.
- With [Restrict Schedule Overlapping](#restrict-schedule-overlapping) on, items of a more frequent action that fall in the same period as an item of a less frequent action are removed.

## Configuración de registro {#enrollment-setup-section}

### Registro (Assets) {#enrollment-setup}

Define cómo entran los activos en el plan de mantenimiento:

- Permitir registro manual - si los activos pueden añadirse al plan manualmente después de su activación.
- Registrar existente - si todos los activos que cumplen actualmente las condiciones del disparador se registran al activar el plan.
- Registrar nuevo - si los activos que empiezan a cumplir las condiciones del disparador más adelante se registran automáticamente.

Estas opciones pueden modificarse hasta que la configuración de registro quede bloqueada.

### Registro (Locations) {#enrollment-setup-location}

Define cómo entran las ubicaciones en el plan de mantenimiento:

- Permitir registro manual - si las ubicaciones pueden añadirse al plan manualmente después de su activación.
- Registrar existente - si todas las ubicaciones que cumplen actualmente las condiciones del disparador se registran al activar el plan.
- Registrar nuevo - si las ubicaciones que empiezan a cumplir las condiciones del disparador más adelante se registran automáticamente.

Estas opciones pueden modificarse hasta que la configuración de registro quede bloqueada.

### Registro (Locations – Assets) {#enrollment-setup-location-assets}

Define cómo entran en el plan de mantenimiento los activos situados en las ubicaciones registradas:

- Permitir registro manual - si dichos activos pueden añadirse al plan manualmente después de su activación.
- Registrar existente - si los activos que ya se encuentran allí y cumplen las condiciones de activo se registran al activar el plan.
- Registrar nuevo - si los activos que se trasladan a esas ubicaciones más adelante, o que empiezan a cumplir las condiciones de activo, se registran automáticamente.

Estas opciones pueden modificarse hasta que la configuración de registro quede bloqueada.

### Nuevo registro (Assets) {#re-enrollment}

Define cómo pueden registrarse los activos de nuevo en el mismo plan de mantenimiento después de haberlo abandonado:

- Permitir nuevo registro manual - si un activo dado de baja anteriormente, de forma manual o automática, puede volver a añadirse al mismo plan manualmente.
- Nuevo registro automático - si el activo se registra de nuevo automáticamente una vez completada la última acción de su ciclo de registro actual, iniciando un nuevo ciclo.

### Nuevo registro (Locations) {#re-enrollment-location}

Define cómo pueden registrarse las ubicaciones de nuevo en el mismo plan de mantenimiento después de haberlo abandonado:

- Permitir nuevo registro manual - si una ubicación dada de baja anteriormente, de forma manual o automática, puede volver a añadirse al mismo plan manualmente.
- Nuevo registro automático - si la ubicación se registra de nuevo automáticamente una vez completada la última acción de su ciclo de registro actual, iniciando un nuevo ciclo.

### Nuevo registro (Locations – Assets) {#re-enrollment-location-assets}

Define cómo pueden volver a registrarse los activos situados en las ubicaciones registradas después de haber salido del plan:

- Permitir nuevo registro manual - si dicho activo, dado de baja anteriormente de forma manual o automática, puede volver a añadirse al mismo plan manualmente.
- Nuevo registro automático - si el activo se registra de nuevo automáticamente una vez completada la última acción de su ciclo de registro actual, iniciando un nuevo ciclo.

### Anulación de registro (Assets) {#un-enrollment}

Define cómo salen los activos del plan de mantenimiento:

- Permitir anulación manual del registro - si un activo registrado puede eliminarse del plan manualmente. Todas sus acciones que aún no han comenzado se cancelan.
- Las condiciones del disparador ya no se cumplen - si un activo registrado se elimina automáticamente en cuanto sus datos dejan de cumplir las condiciones del disparador. En un plan por evento esto ocurre con el propio cambio (por ejemplo, Condición vuelve a Operativo tras Defectuoso): las órdenes de trabajo del activo generadas por el plan que siguen en Creado se cancelan con el motivo; las que ya están planificadas, programadas o en progreso se mantienen.

### Anulación de registro (Locations) {#un-enrollment-location}

Define cómo salen las ubicaciones del plan de mantenimiento:

- Permitir anulación manual del registro - si una ubicación registrada puede eliminarse del plan manualmente. Todas sus acciones que aún no han comenzado se cancelan.
- Las condiciones del disparador ya no se cumplen - si una ubicación registrada se elimina automáticamente en cuanto sus datos dejan de cumplir las condiciones del disparador.

### Anulación de registro (Locations – Assets) {#un-enrollment-location-assets}

Define cómo salen del plan de mantenimiento los activos situados en las ubicaciones registradas:

- Permitir anulación manual del registro - si dicho activo registrado puede eliminarse del plan manualmente. Todas sus acciones que aún no han comenzado se cancelan.
- Las condiciones del disparador ya no se cumplen - si el activo se elimina automáticamente en cuanto deja de cumplir las condiciones de activo, por ejemplo, después de trasladarlo a una ubicación no cubierta por el plan.

## Exclusion List {#excluded-objects}

### Exclusion List {#exclusion-list}

The plan's Exclusion List: assets or locations the plan never enrolls by itself, even when they meet the [trigger conditions](#conditions). The list belongs to the plan, not to a version.

- Existed at activation - activating a scheduled plan with Enroll existing off and Enroll new on puts every object that meets the conditions then on the list, so the daily check doesn't take them as new.
- Excluded by hand - Add here, Exclude on the Enrollments tab (an enrolled one is un-enrolled first) or Exclude in the trigger's Preview.
- Un-enrolled - Un-Enroll with "Also put it on the exclusion list" (ticked when Automatic re-enrollment is on).

The daily check, activation, Publish and events never enroll an object on the list; the list itself never un-enrolls anything. The counts before Activate and Publish say how many matching objects stay out.

- Remove from list - the plan may enroll the object again: with Enroll new on, the next daily check enrolls it when it meets the conditions.
- Enrolling an object by hand (after a warning) also takes it off the list.
- Location plans have Locations and Assets tabs: activation lists locations only (their assets join through an enrolled location); assets can be listed by hand.
- Save As starts with an empty list; the [Excel export and import](#excel) don't carry it.

Columns: those of the Add panel, plus Reason, Excluded on and Excluded by; Edit columns, Edit filters and the Excluded on and Reason chips work as in the other lists.

## Registros {#enrollments}

### Enrollment lines {#enrollment-lines}

The lines of an enrollment are the object's own planned actions, made from the plan's items when it is enrolled.

- Status: Draft and Waiting for Approval are not ready yet; Queued lines run on their date (the date moved by the [Action Offset](#action-action-offset), or at once with [Execute Instantly](#action-act-instantly)); Created means the Work Order or pipeline exists; then In Progress, Completed - or Canceled.
- Only lines that have not started (Draft, Waiting for Approval, Queued) can be edited or canceled; their outcome is created when they run.
- Execute runs a due line now.
- A line can be added by hand (on scheduled plans for a [Custom action frequency](#action-action-frequency)); it is marked Manually Added.
- On a location plan, a location line has the lines of its assets under it: they follow its date and run with it.

### Activos elegibles {#eligible-assets}

Activos elegibles – en la pestaña Registros de un plan por evento activado: los activos activos que cumplen las [condiciones del disparador](#conditions) del plan y que el plan registra cuando llega su evento ([tipo de disparador](#event-trigger-type)).

- No se muestran: los activos que ya están en el plan (Creado o Registrado), los activos de la [lista de exclusión](#exclusion-list) del plan y los activos inactivos.
- Planes de ubicación: los activos de las ubicaciones que selecciona el disparador de ubicaciones.
- El recuento indica cuántos hay; la lista muestra los primeros 50 por nombre, una página cada vez. La búsqueda, los filtros de columna, Editar columnas y Editar filtros abarcan todos.
- Excluir (menú ⋯ de la fila): pone el activo en la lista de exclusión del plan: el evento no lo registra y sale de esta lista. Quítelo de la lista de exclusión para que vuelva a ser elegible.
- Haga doble clic en una fila para abrir el activo.

## Guías {#guides}

- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#maintenance-plan-maintenance-plans-guide}
