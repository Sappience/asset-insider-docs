---
title: Programa de MPP
keys: [enrollments, ai_systemlog]
area: maintenance-plans
order: 40
source-hash: 4791e5afd65d
---

El Programa de MPP muestra el mantenimiento planificado de un activo o una ubicación: sus planes, fechas, resultados y costes. Se abre
desde la pestaña **MPP** del activo o la ubicación, o para todos a la vez desde
**Mantenimiento → Programa de MPP (versión preliminar)**.

## Para qué sirve {#purpose}

Un [plan de mantenimiento](maintenance-plan.md) cubre muchos activos a la vez. Sobre el terreno, la pregunta suele ser sobre uno de
ellos: ¿cuándo toca el próximo servicio de este generador, se hizo el último, cuánto cuesta su mantenimiento? El Programa de MPP da la
vuelta a los planes y responde desde el lado del activo o la ubicación.

También muestra lo que va mal. El trabajo vencido, un cumplimiento que baja y un activo que no está en ningún plan se ven aquí antes de
convertirse en una avería. Sin él, tendría que buscar el activo en cada plan.

## Cuándo usarlo {#use-cases}

- **Antes de una visita** – un técnico va a un edificio. El [Calendario](#calendar) de los activos de la ubicación muestra qué más toca
  esa semana, para poder hacer el trabajo en una sola visita.
- **Una revisión del trabajo atrasado** – abre [Vencidas](#overdue) para ver qué trabajo no ha empezado o no ha terminado a tiempo, y
  qué hacer primero.
- **Un activo que nadie mantiene** – una nueva unidad de refrigeración no tiene ningún plan activo. Lo ve de un vistazo y
  [la inscribe](#new-enrollment) a mano.
- **Mover trabajo** – una sala de servidores está cerrada la semana que viene. Arrastra las acciones afectadas a otro día en la
  [Cronología](#timeline).
- **Reparar o sustituir** – los [costes](#cost-kinds) de los últimos meses y los previstos para los próximos ayudan a decidir sobre un
  SAI antiguo.

Para cambiar lo que hace un plan, para todos sus activos, abra el [plan de mantenimiento](maintenance-plan.md). Para una sola lista de
acciones planificadas de todos los planes, use [Inscripciones](ai_enrollmentline.md). Para todo lo que le ha ocurrido a un activo, no
solo el mantenimiento planificado, use la [Cronología del activo](asset-timeline.md).

Cómo hacerlo, paso a paso: [Guía de planes de mantenimiento – inscripciones](../guides/maintenance-plans/index.md#enrollments).

## Cómo funciona {#page}

### Qué muestra la página {#about}

MPP – mantenimiento preventivo planificado. Una inscripción vincula un activo o una ubicación con un plan de mantenimiento. El motor de planes crea las líneas de la inscripción – las acciones planificadas con sus fechas – y las órdenes de trabajo a partir de ellas.

La página muestra las inscripciones del registro, sus líneas, la programación, las cifras clave y los costes, una vista por pestaña.

La página lee las líneas de 24 meses atrás y 24 meses adelante; la Cronología y el Calendario se detienen ahí.

En una ubicación, Mostrar cambia entre las inscripciones y líneas propias de la ubicación y las de sus activos – nunca las dos juntas. Vea [Ubicación: esta ubicación o sus activos](#location-show).

Los registros inactivos se omiten: activos inactivos, planes inactivos y sus inscripciones y líneas. En un activo o una ubicación inactivos la página es de solo lectura.

### Ubicación: esta ubicación o sus activos {#location-show}

En una ubicación la página muestra uno de dos conjuntos, nunca los dos juntos. Elija con Mostrar en la cinta; la elección se recuerda.

- Esta ubicación: las inscripciones y líneas propias de la ubicación – sus planes de ubicación.
- Sus activos: las inscripciones y líneas de los activos activos de la ubicación, con el nombre del activo junto a cada plan.

Cada pestaña, cifra y coste sigue la elección. Nueva inscripción inscribe la ubicación, por eso solo está disponible con «Esta ubicación».

### Resumen a la izquierda {#summary}

Las cifras clave del registro de un vistazo, en cuatro grupos: Planes, Programación, Rendimiento y Coste. Cada cifra se explica en [KPI de programación y rendimiento](#active-plans) y [Costes](#cost-kinds).

- Señale el icono ⓘ para una explicación corta; haga clic para abrir la completa aquí.
- Haga clic en una cifra para abrir la pestaña con las inscripciones, líneas o costes correspondientes.

## Qué cambia {#effects}

Consultar la página no cambia nada: las cifras se calculan a partir de las inscripciones, sus líneas y sus órdenes de trabajo. Estas
acciones sí cambian la programación:

| Acción | Qué hace |
|---|---|
| [Nueva inscripción](#new-enrollment) | pone el activo o la ubicación en un plan; se planifican sus líneas |
| [Dar de baja](#unenroll) | termina la inscripción; sus líneas abiertas se cancelan, el trabajo hecho se mantiene |
| [Volver a inscribir](#reenroll) | empieza una nueva inscripción en el mismo plan |
| [Quitar de la lista](#excluded) | retira el activo o la ubicación de la lista de exclusión de un plan, para que el plan pueda volver a inscribirlo |
| Mover una línea en la [Cronología](#timeline) o en el [Calendario](#calendar) | da otra fecha a esa única acción, después de guardar |

Solo afectan a este activo o ubicación. El propio plan y los demás que están en él se quedan como están.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Maintenance Manager**, **AI - Master Data Manager**, **AI - Asset Insider Manager** | inscriben, dan de baja y vuelven a inscribir; mueven, editan y cancelan acciones planificadas |
| **AI - Asset Manager**, **AI - Maintenance Agent**, **AI - Read-only** | ven la programación, las cifras y los costes |
| Asset Insider | planifica las líneas, crea las órdenes de trabajo, actualiza las cifras |

## En detalle: Planes {#enrollments-section}

### La cuadrícula de inscripciones {#enrollments}

Una fila por inscripción del registro. El filtro Estado muestra Inscrito por defecto; elija Todos u otro estado para ver las dadas de baja y las fallidas.

Haga doble clic en una fila o en el nombre del plan para abrir el plan.

### Próximo vencimiento, Estado, 12 meses atrás · adelante, Últimos 12 m {#row-details}

Cifras por inscripción, calculadas a partir de sus líneas y sus órdenes de trabajo:

- Próximo vencimiento: la fecha de la primera línea abierta de la inscripción desde hoy. Abierta = no completada, cancelada ni cerrada de otro modo; una línea cuya orden de trabajo existe pero no ha terminado sigue abierta. Un plan por evento sin línea planificada muestra «en evento».
- Estado (de las líneas): vencidas (rojo, con el número) cuando hay líneas pasadas de fecha sin orden de trabajo; a tiempo (verde) cuando tiene líneas abiertas y ninguna vencida; en espera (gris) para un plan por evento sin nada planificado.
- 12 meses atrás · adelante: dos barras a cada lado de la línea roja de hoy – los últimos 12 meses a la izquierda, los próximos 12 a la derecha – cada una dividida por estado con los colores de la Cronología: hecho, abierto, vencido, cancelado. Señale una parte para ver su número de líneas; haga clic para ver esas líneas en Acciones.
- Últimos 12 m: el coste real de las líneas de la inscripción cuyo coste cae en los últimos 12 meses ([qué día cuenta un coste](#cost-day)). Los costes previstos y estimados no se incluyen.

### Configuración del plan {#plan-setup}

Cómo elige el plan lo que mantiene: una lista estática de registros o un filtro dinámico, sobre activos o sobre ubicaciones. El filtro Configuración del plan filtra la cuadrícula por ella.

### Nueva inscripción {#new-enrollment}

Inscribe el registro a mano en uno o varios planes. El panel lista los planes que permiten la inscripción manual y en los que el registro aún no está, con cualquier estado.

Un plan cuya lista de exclusión contiene el registro lo muestra en la columna Lista de exclusión; el motor no lo inscribe allí.

Si el motor rechaza una inscripción, el mensaje indica el motivo.

### Dar de baja {#unenroll}

Termina la inscripción seleccionada, si el plan lo permite. El motor cancela sus líneas abiertas; el trabajo hecho se mantiene.

### Volver a inscribir {#reenroll}

Vuelve a inscribir el registro en el plan de la inscripción seleccionada: una dada de baja obtiene una nueva inscripción (si el plan permite volver a inscribir), una fallida se intenta de nuevo.

### Excluido de {#excluded}

Qué significa: los planes cuya lista de exclusión contiene el registro. Sus reglas de inscripción lo omiten, así que no se inscribe automáticamente aunque cumpla el filtro del plan.

Cómo se cuenta: las entradas de exclusión que apuntan a este activo o ubicación.

Quitar de la lista retira el registro de las listas seleccionadas; necesita permiso para eliminar entradas de exclusión, y el cambio se vuelve a comprobar en el servidor. Se muestra en naranja cuando hay al menos una.

## En detalle: Acciones {#actions-section}

### Las acciones {#actions}

Cada línea de las inscripciones del registro: la acción planificada, su fecha, su estado y su orden de trabajo.

- No iniciada: borrador, en espera de aprobación o en cola – aún sin orden de trabajo.
- Vencida: no iniciada y con fecha anterior a hoy.
- Cerrada: completada, cancelada o terminada de otro modo.

Haga doble clic en una línea para abrirla en el panel lateral. Exportar a Excel guarda las líneas mostradas, con la búsqueda, los filtros y el orden.

## En detalle: Cronología {#timeline-section}

### La cronología {#timeline}

Las líneas en un eje temporal, una fila por plan: el trabajo hecho, abierto y vencido de un vistazo. Desplácese o haga zoom (rueda del ratón) para moverse por los meses, hasta 24 meses atrás y adelante.

- Los planes van en este orden, cada uno marcado en su cabecera: De la ubicación (un plan del activo que vino de su ubicación), Propio, Por evento y, en una ubicación que muestra sus activos, Del activo.
- Un plan contraído muestra sus líneas en una fila; cuando varias caen el mismo día, se muestra el punto de la frecuencia más larga. Expanda un plan para ver una fila por acción.
- Señale un punto para ver su fecha, estado y nota; haga clic para ver su tarjeta. Un punto con una pequeña marca arriba a la derecha tiene una nota.
- Arrastre un punto a otro día para mover la línea, si aún puede moverse (la sugerencia dice por qué no); los movimientos esperan en la barra de guardar hasta que los guarde o descarte.

## En detalle: Calendario {#calendar-section}

### El calendario {#calendar}

Las líneas por día, en vista de año, mes o semana, hasta 24 meses atrás y adelante.

- Cada día, mes o semana muestra sus recuentos por tipo: los iconos de activo, ubicación y evento con un número (señale un icono para ver qué cuenta).
- Año: una tarjeta por mes; haga clic en un mes para abrirlo. Mes: haga clic en la etiqueta de un día, p. ej. Dec 1 (2), para abrir su semana. Semana: haga clic en el título para volver al mes.
- Haga clic en un día para ver sus líneas, con sus notas. Una línea con nota termina con un icono de nota.
- Arrastre una línea a otro día para moverla; los movimientos esperan en la barra de guardar hasta que los guarde o descarte.

## En detalle: KPI de programación y rendimiento {#kpi}

### Planes activos {#active-plans}

Qué significa: en cuántos planes de mantenimiento está inscrito el registro ahora.

Cómo se cuenta: las inscripciones del registro con estado Inscrito, divididas en planes programados (por calendario o contador) y planes por evento (se inscribe cuando ocurre un evento). Las dadas de baja y las fallidas no cuentan.

En una ubicación la cifra sigue a Mostrar: las inscripciones propias de la ubicación, o las de sus activos ([más](#location-show)).

### Planes por evento aplicables {#eligible}

Qué significa: planes por evento que inscribirían este activo cuando ocurra su evento, pero en los que aún no está.

Cómo se cuenta: planes por evento activados cuyo filtro de activos cumple el activo, en los que no tiene inscripción y en cuya lista de exclusión no está. Solo activos.

### Próximo vencimiento {#next-due}

Qué significa: cuándo está previsto el próximo mantenimiento del registro.

Cómo se mide: la fecha más temprana, desde hoy, de las líneas abiertas del registro (no completadas, canceladas ni cerradas). La línea de abajo muestra su plan (y el activo, cuando una ubicación muestra sus activos).

«Nada planificado» significa que ninguna línea abierta tiene fecha futura.

### Vencidas {#overdue}

Qué significa: mantenimiento planificado que debía haber empezado y no lo ha hecho – un indicador de trabajo acumulado.

Cómo se cuenta: líneas no iniciadas (borrador, en espera de aprobación o en cola – sin orden de trabajo) con fecha anterior a hoy, y líneas cuya orden de trabajo está creada o en curso pero no terminada en su fecha límite (el fin previsto, si no la fecha). La línea de abajo da la fecha de la más antigua.

Bien: 0. En la página del menú la cifra abarca todos los activos y ubicaciones.

### Cumplimiento (del mantenimiento preventivo) {#compliance}

Qué significa: cuánto del trabajo preventivo planificado se hizo a tiempo – el KPI de cumplimiento del mantenimiento preventivo (SMRP PM compliance; EN 15341 separa el trabajo preventivo del correctivo).

Cómo se mide, en los últimos 12 meses:

- Se cuentan: las líneas con orden de trabajo o flujo que vencen en el periodo (vencimiento = la fecha de fin prevista de la línea, si no su fecha), no canceladas, de planes cuyo tipo de mantenimiento es preventivo (su Tipo de trabajo).
- No se cuentan: las líneas de planes correctivos – el Tipo de trabajo de su tipo de mantenimiento es Correctivo (p. ej. un Informe de fallo o una alarma de temperatura) – su fecha la fija el fallo, no un plan; las reparaciones se miden por el tiempo de respuesta y de reparación.
- A tiempo: todas las órdenes de trabajo de la línea están Completadas y su fin real es igual o anterior al vencimiento.
- No a tiempo: aún sin orden de trabajo, una orden todavía abierta o terminada después del vencimiento.

Cumplimiento = a tiempo ÷ contadas × 100 %.

Cómo leerlo: verde desde el 90 %, naranja desde el 70 %, rojo por debajo. «Sin trabajo previsto» cuando ninguna línea vencía.

### Trabajo planificado {#planned-work}

Qué significa: cuánto del trabajo del registro es trabajo preventivo planificado y no reactivo (EN 15341: proporción de órdenes de trabajo preventivas).

Cómo se mide: las órdenes de trabajo del registro creadas en los últimos 12 meses.

- Planificadas: de un plan cuyo tipo de mantenimiento es preventivo (su Tipo de trabajo).
- No planificadas: órdenes sin plan (reparaciones, solicitudes) y trabajo de planes correctivos – el Tipo de trabajo de su tipo de mantenimiento es Correctivo (p. ej. un Informe de fallo o una alarma de temperatura).

Trabajo planificado = planificadas ÷ todas × 100 %. Una proporción mayor suele significar menos averías; la buena práctica apunta al 80 % o más.

Esta proporción cuenta órdenes de trabajo; la Proporción preventiva de la pestaña Costes las pondera por coste.

## En detalle: Costes {#costs}

### Real, previsto y estimado {#cost-kinds}

Cada coste de la página es de uno de tres tipos, del más al menos seguro:

- Real: el coste de una orden de trabajo completada – su coste total confirmado, si no su coste total calculado (del tiempo, materiales y gastos registrados).
- Previsto: una orden de trabajo aún no completada – su coste calculado esperado (tiempo y materiales planificados), si no lo registrado en ella hasta ahora. Una orden completada sin coste registrado también queda como prevista.
- Estimado: una línea aún sin orden de trabajo – el coste total de la plantilla de orden de trabajo de la línea. Una línea de flujo antes de que exista el flujo: la suma de las líneas de sus activos.

Una suma es tan incierta como su parte más débil: una estimación la convierte en estimación. Las líneas sin nada de esto se cuentan como «sin estimación». Los importes están en la divisa base.

Cada coste cuenta en su propio día – vea [Qué día cuenta un coste](#cost-day).

### Qué día cuenta un coste {#cost-day}

Cada cifra, gráfico y cuadrícula de costes pone un coste en un día, según su tipo ([Real, previsto y estimado](#cost-kinds)):

- Real: la Fecha de fin real de la línea – cuándo terminó su orden de trabajo o flujo; si no, su Fecha de finalización esperada; si no, su Fecha.
- Previsto: la Fecha de finalización esperada de la línea – cuándo debe terminar su orden de trabajo o flujo abierto; si no, su Fecha.
- Estimado: la Fecha de la línea.
- Órdenes de trabajo no planificadas: real – su fin real; previsto – su fecha de vencimiento programada, si no, el día en que se crearon.

Una línea de flujo cuenta una vez, con sus órdenes de trabajo sumadas, en las fechas de la línea. Los días están en su zona horaria. Las cifras que el motor de planes guarda para las páginas de planes de mantenimiento siguen la misma regla.

### Coste, últimos 12 meses {#cost-past}

Qué significa: lo que ha costado mantener el registro en los últimos 12 meses.

Cómo se mide: el coste real de las órdenes de trabajo del registro terminadas en el periodo ([qué día](#cost-day)) – trabajo de plan y no planificado. Las órdenes sin coste registrado se omiten; su coste previsto se muestra bajo la cifra («+ … previstos en órdenes abiertas»).

La línea de abajo separa la parte no planificada.

### Previsión, próximos 12 meses {#forecast}

Qué significa: lo que probablemente costará el mantenimiento planificado en los próximos 12 meses – la necesidad de presupuesto de mantenimiento.

Cómo se mide: las líneas del registro cuyo coste cae desde mañana hasta 12 meses adelante ([qué día](#cost-day)), no canceladas y con una acción de trabajo. Cada línea cuenta con el coste de su orden de trabajo (real, si no previsto) o, sin orden, con la estimación de su plantilla.

Las líneas sin coste se cuentan aparte («n líneas sin estimación»); dé a sus plantillas de orden de trabajo un Coste total para completar la previsión. El trabajo no planificado no se prevé.

### Proporción preventiva {#preventive}

Qué significa: la proporción del coste de mantenimiento destinada a trabajo preventivo y no correctivo – indicador de EN 15341 del coste de mantenimiento preventivo.

Cómo se mide: del coste real de los últimos 12 meses, la parte de trabajo preventivo ÷ el total × 100 %. Preventivo: planes cuyo tipo de mantenimiento es preventivo (su Tipo de trabajo). Correctivo: órdenes no planificadas y planes cuyo tipo de mantenimiento es correctivo.

Cómo leerlo: verde desde el 60 %, naranja desde el 40 %, rojo por debajo. Una proporción baja significa que el dinero se va en averías.

### Coste / valor {#cost-value}

Qué significa: el coste de mantenimiento frente al valor del activo – indicador económico E1 de EN 15341 (coste total de mantenimiento ÷ valor de reposición del activo).

Cómo se mide: el coste real de los últimos 12 meses ÷ el precio de compra × 100 %. Asset Insider guarda el precio de compra, que sustituye al valor de reposición. Para una ubicación: la suma de los precios de compra de sus activos (el número se muestra abajo).

Cómo leerlo: unos pocos por ciento al año es habitual; una proporción que no deja de subir indica que el activo debe sustituirse. «–» cuando no hay precio de compra.

### Por plan y el gráfico de costes {#cost-chart}

Por plan y el gráfico cubren 12 meses atrás y 12 adelante. El gráfico muestra el coste mes a mes o trimestre a trimestre (Mensual / Trimestral) con la línea acumulada; Por plan muestra el total de cada plan, el trabajo no planificado al final. Haga clic en la barra de un plan para ver sus partidas.

El selector sobre ambos elige cómo se dividen las barras; una leyenda sirve para los dos:

- Tipo de coste: real, previsto y estimado ([Real, previsto y estimado](#cost-kinds)).
- Preventivo · correctivo: la división de EN 15341 ([Proporción preventiva](#preventive)); el trabajo no planificado es correctivo.
- Categoría: mano de obra, material, otros y sin desglose ([Mano de obra, material y otros](#cost-split)).

Señale una barra para ver sus importes. Sus elecciones se recuerdan.

### Mano de obra, material y otros {#cost-split}

Cada coste se divide en categorías:

- Mano de obra: el coste del tiempo registrado (previsto: el tiempo planificado; estimado: el Coste de asignados de la plantilla de orden de trabajo).
- Material: el coste de los materiales usados (previsto: los materiales planificados; estimado: el Coste de artículos de la plantilla).
- Otros: gastos. Solo costes reales.
- Sin desglose: la parte de un importe que no está en las categorías anteriores, p. ej. un coste total confirmado.

Una línea de flujo suma sus órdenes de trabajo (antes de que exista el flujo: sus plantillas).

### La cuadrícula de partidas {#cost-items}

Cada orden de trabajo y línea estimada con su coste:

- Fecha: el día en que cuenta el coste ([qué día](#cost-day)).
- Plan de mantenimiento; Resultado – previsto: la plantilla de orden de trabajo o de flujo; real y estimado: la orden de trabajo o el flujo (si no, la plantilla).
- Tipo de coste, Importe y Mano de obra, Material y Otros ([categorías](#cost-split)) – vacíos cuando son 0.

La cinta de la cuadrícula: Exportar a Excel (las filas mostradas, con los filtros y el orden), los filtros con Restablecer, Editar columnas y Editar filtros. Sus filtros se aplican solo a esta cuadrícula. Los enlaces del plan y del resultado abren sus registros; el doble clic no abre nada.

## En detalle: todas las inscripciones (desde el menú) {#sitemap-section}

### El área de trabajo de MPP {#sitemap}

Desde el menú la página es el área de trabajo de MPP: el mantenimiento planificado de una zona, en un solo lugar:

- La barra de ámbito arriba: unidad de negocio (con o sin subunidades; Todas = lo que su rol puede leer), ubicación (con sus sububicaciones), Ubicaciones o Activos (inscripciones y líneas de ubicaciones o de activos, con los planes por evento y los activos de un plan de ubicación; uno a la vez), plan, tipo de mantenimiento y, para activos, categoría y criticidad. Se abre con su unidad de negocio y sus subunidades; Restablecer vuelve a ellas. Guarde un ámbito como vista (Vista) para volver a él. Todo lo de abajo sigue el ámbito.
- El resumen a la izquierda: Planes (inscritos, fallidos), Programación (en 30 días, vencidas, atraso en semanas), Rendimiento de 12 meses (cumplimiento PM, hechas en la semana prevista, trabajo planificado), Cobertura (activos sin plan), Coste (últimos 12 meses, previsión, parte preventiva, coste / precio de compra, coste por activo), En el ámbito (activos, ubicaciones) y los planes con más líneas vencidas.
- Planes: Por plan y Por ubicación (los indicadores guardados de las inscripciones: inscritos, fallidos, vencidas, próximo vencimiento, cumplimiento, coste); un doble clic baja un nivel: de un plan a sus ubicaciones, de una ubicación a sus inscripciones. Inscripciones: todas las inscripciones.
- Acciones: las líneas, agrupadas por semana de vencimiento al ordenar por fecha. La línea de un plan de ubicación aparece una vez, en su ubicación, con el número de sus activos.
- Cronología: una fila por plan o por ubicación, un punto por día con su número. Calendario: las líneas por día, o Carga de trabajo: líneas abiertas por ubicación y semana; un clic las abre en Acciones. Ambos siguen los filtros de Acciones, no su fecha.
- Costes: 12 meses atrás y 12 adelante, por tipo de coste o preventivo / correctivo, mensual o trimestral, y el coste por unidad de negocio, ubicación o plan (un clic en una barra reduce el ámbito).
- Excepciones: lo que hay que corregir en el ámbito, un grupo a la vez con su número y cómo corregirlo: órdenes de trabajo vencidas, inscripciones fallidas, activos sin plan, plantillas sin coste, inscripciones programadas sin línea futura, dados de baja pero aún elegibles, planes por evento con filtro sin configurar, planes cuyos eventos o programación no coinciden con su tipo, activos críticos sin plan preventivo, trabajo vencido en activos críticos, fallos repetidos (3 o más órdenes de trabajo correctivas en 12 meses), antigüedad del atraso (trabajo abierto con más de 4 semanas de retraso), órdenes de trabajo cerradas sin datos reales (90 días), planes que no inscriben nada, activos sin datos de planificación, activos inactivos con líneas abiertas y planes que cuestan más que la estimación de su plantilla (los 12 meses reales más de un 25 % por encima de la estimación de los próximos 12).

### Inscritos {#enrolled}

Qué significa: cuántas inscripciones de activos y ubicaciones están vigentes.

Cómo se cuenta: las inscripciones activas con estado Inscrito, en todos los planes. Un registro en tres planes cuenta tres veces.

### En 30 días {#due30}

Qué significa: la carga de trabajo inmediata – trabajo que debe empezar pronto.

Cómo se cuenta: líneas aún no iniciadas (borrador, en espera de aprobación o en cola) con fecha en los próximos 30 días.

### Vencidas {#sitemap-overdue}

Qué significa: mantenimiento planificado que debía haber empezado y no lo ha hecho – un indicador de trabajo acumulado.

Cómo se cuenta: líneas no iniciadas (borrador, en espera de aprobación o en cola – sin orden de trabajo) con fecha anterior a hoy, y líneas cuya orden de trabajo está creada o en curso pero no terminada en su fecha límite (el fin previsto, si no la fecha). La línea de abajo da la fecha de la más antigua.

Bien: 0. En la página del menú la cifra abarca todos los activos y ubicaciones.

### Completadas, 3 meses {#done3}

Qué significa: cuánto del trabajo planificado reciente está terminado.

Cómo se mide: las líneas con orden de trabajo o flujo con fecha en los últimos 3 meses y no canceladas; completadas ÷ todas × 100 %.

Mide la finalización, no la puntualidad; si el trabajo fue a tiempo lo indica el Cumplimiento de cada activo o ubicación.

### Inscripciones fallidas {#failed}

Qué significa: inscripciones que el motor de planes no pudo completar – esos registros no reciben mantenimiento de esos planes.

Cómo se cuenta: las inscripciones con estado Fallida. Abra una inscripción para ver el motivo; Volver a inscribir lo intenta de nuevo.

## Guías {#guides}

- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#enrollments-maintenance-plans-guide}
