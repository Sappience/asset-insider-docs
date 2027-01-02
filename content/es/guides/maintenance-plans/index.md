---
title: Guía de planes de mantenimiento
area: maintenance-plans
order: 10
source-hash: aba1d2c2e8e0
---

Esta guía muestra cómo planificar el mantenimiento preventivo: crea un plan de mantenimiento, indica cuándo se ejecuta y qué
activos cubre, elige qué hace con ellos, lo activa y sigue las órdenes de trabajo que crea. También muestra cómo cambiar un plan
que ya está en marcha. Los ejemplos usan un plan por calendario para activos: una revisión de tomas e interruptores de cada PDU de
rack los días 1 y 15 de cada mes. Cada campo se explica en [Planes de mantenimiento](../../topics/maintenance-plan.md).

## Véalo en dos minutos {#video}

![Los planes de mantenimiento en dos minutos: la lista de planes, un plan nuevo, disparador, acciones, configuración de inscripción y los activos inscritos](video/maintenance-plans.webm)

*Voz: generada por ordenador.*

## Antes de empezar {#before}

- Los planes están en **Mantenimiento → Planes de mantenimiento**. Necesita permiso para crear y cambiar planes de mantenimiento.
- Prepare la [plantilla de orden de trabajo](../../topics/ai_workordertemplate.md#work-order-template) del trabajo en
  **Configuración → Plantillas → Plantillas de órdenes de trabajo**: su tipo, tareas, personas y artículos pasan a cada orden de trabajo
  que crea el plan.
- Cada plan necesita un **Tipo de mantenimiento** (**Configuración → Mantenimiento → Tipos de mantenimiento**), por ejemplo
  mantenimiento preventivo.
- Decida qué cubre el plan (activos o ubicaciones) y qué lo pone en marcha:
  - *Calendario*: trabajo que se repite en fechas: una fecha de inicio para todos, o una fecha de cada activo (por ejemplo, su
    fecha de compra);
  - *Evento*: trabajo según datos informados: cada 10 000 km, un valor que cambia o una avería informada.

## Crear un plan {#create}

1. Abra **Mantenimiento → Planes de mantenimiento**. La lista muestra cada plan con su estado y su configuración.

   ![La lista Planes de mantenimiento](img/plans-list.png)

2. Seleccione **Nuevo**. El plan empieza en su pestaña **General**, y el recuadro de arriba muestra los pasos que vienen:
   **Crear plan**, **Disparador**, **Acciones**, **Inscripción** y **Activar**, con una lista de lo que aún necesita el paso actual.
3. Rellene **Nombre** y **Tipo de mantenimiento** y, si quiere, una **Descripción**.
4. Elija el **Objeto** (*Activo* o *Ubicación*) y el **Tipo** (*Calendario* o *Evento*). Ninguno de los dos se puede cambiar una
   vez creado el plan. Los planes de ubicaciones son siempre por calendario.
5. Seleccione **Crear plan**.

![Un plan de mantenimiento nuevo: la pestaña General y los pasos del plan](img/new-plan.png)

El plan se guarda con el estado *Disparador*, y las pestañas siguientes se abren una a una a medida que confirma cada paso.
Mientras no esté activado, **Eliminar plan** lo quita; **Guardar como** copia cualquier plan como uno nuevo.

## Indicar cuándo se ejecuta el plan y qué cubre {#trigger}

Abra la pestaña **Disparador**.

1. Indique cuándo se ejecuta el plan. En un plan por calendario:
   - **Programar basado en**: *Fecha de calendario (estática)* y luego la **Fecha** desde la que empiezan todos los activos, o
     *Fecha de parámetro (dinámica)* y luego el **Parámetro**: cada activo empieza desde su propia fecha
     ([más](../../topics/maintenance-plan.md#schedule-based-on));
   - **Duración**: hasta cuándo se planifican las acciones por adelantado, por ejemplo *18 Meses*;
   - **Ventana deslizante**: mantener la duración planificada por delante mientras el plan esté activo, en lugar de un final fijo.

   Un plan por evento tiene en su lugar un **Tipo de disparador**: *Evento recurrente* (un **Parámetro**, un
   **Paso de intervalo** y un **Valor máximo**) o *Evento no recurrente* (los eventos de la pestaña **Eventos**: un campo que
   cambia o una avería que se informa). Vea [Disparador](../../topics/maintenance-plan.md#event-trigger-type).
2. Bajo los filtros, en la pestaña **Filtros de activo**, añada las condiciones que eligen los activos, por ejemplo **Grupo**
   *es igual a* el modelo de PDU. Dentro de un grupo, las condiciones deben cumplirse *todas* o *alguna de* ellas; **Agregar grupo**
   añade otro grupo. Los campos de búsqueda también pueden usar *Por debajo de*, por ejemplo todos los activos por debajo de una
   ubicación ([más](../../topics/maintenance-plan.md#conditions)).
3. Seleccione **Guardar filtros**. El recuento muestra cuántos activos coinciden ahora; **Vista previa** los muestra.
4. Deje activado **Excluir activos enajenados**, salvo que el plan también sea para activos enajenados.
5. Para dar un trabajo distinto a algunos activos (por ejemplo, a los críticos), active **Bifurcación**. El plan recibe entonces
   un paso **Bifurcación** ([Bifurcación](../../topics/maintenance-plan.md#branching)).
6. Cuando la lista de arriba esté en verde, seleccione **Confirmar disparador**. Se comprueba el disparador y se abre la pestaña
   siguiente.

![La pestaña Disparador: el calendario y los filtros de activo](img/trigger.png)

En un plan con bifurcación, abra la pestaña **Bifurcación**, elija el parámetro en **Ramificar activos por**, añada una rama por
cada valor que necesite su propio trabajo (o use **Autogenerar** para crear una por valor) y seleccione **Confirmar bifurcación**.
Los activos que no coinciden con ninguna rama siguen la rama de reserva ([Ramas](../../topics/maintenance-plan.md#branches)).

## Elegir qué hace el plan {#actions}

Abra la pestaña **Acciones**. Un plan por calendario tiene **Frecuencias de acción** (un plan por evento tiene
**Grupos de acciones**).

1. Seleccione **Agregar frecuencia de la acción**.
2. En **Cuándo**, indique la **Frecuencia de la acción**, por ejemplo *1 Meses*, y (para semanas y meses) los días en que cae, por
   ejemplo el 1 y el 15. *Personalizado* no tiene un calendario que se repite: usted añade cada fecha.
3. En **Momento**, indique **Desplazamiento de programación (días)** y **Desplazamiento predeterminado de la acción (días)** si la
   primera acción o las órdenes de trabajo deben moverse, y **Ejecutar todas las acciones al activar el plan** si todas las órdenes
   de trabajo deben crearse de una vez ([Acciones](../../topics/maintenance-plan.md#actions)).
4. En **Después**, elija el **Tipo de acción de activo predeterminado** (*Crear orden de trabajo*) y la
   **Plantilla de orden de trabajo**. Elija si la fecha de la acción es el inicio o el fin de la orden de trabajo
   (**Fecha de referencia de la orden de trabajo**) y si los retrasos mueven las acciones siguientes
   (**Reprogramación automática**).
5. Seleccione **Guardar y cerrar**. El plan genera los **elementos** de la acción: sus repeticiones planificadas durante la
   duración. La tarjeta muestra cuántos hay; ábrala para verlos en una cuadrícula o en una cronología, y cambie un elemento suelto
   cuando una repetición necesite otro trabajo ([Elementos](../../topics/maintenance-plan.md#items)).
6. Añada más frecuencias de acción si hace falta, por ejemplo una revisión mensual y un mantenimiento anual.
   **Restringir la superposición del calendario** conserva solo la acción menos frecuente cuando dos caen en el mismo periodo
   ([más](../../topics/maintenance-plan.md#restrict-schedule-overlapping)).
7. Seleccione **Confirmar acciones**.

![La pestaña Acciones: una frecuencia de acción que crea una orden de trabajo dos veces al mes](img/actions.png)

## Configurar la inscripción {#enrollment-setup}

Abra la pestaña **Configuración de inscripción**. Decide cómo entran los activos en el plan y cómo salen de él:

- **Inscripción**: **Permitir inscripción manual**, **Inscribir existentes** (inscribe los activos que coinciden al activar) y
  **Inscribir nuevos** (inscribe los activos que empiezan a coincidir más tarde);
- **Reinscripción**: si un activo puede volver, a mano o automáticamente cuando termina su ciclo;
- **Anulación de inscripción**: **Permitir anulación manual de la inscripción**, y si un activo sale cuando
  **Las condiciones del disparador ya no se cumplen**.
  En un plan por evento, las órdenes de trabajo del plan de ese activo que siguen en *Creado* se cancelan (por ejemplo,
  cuando su **Condición** vuelve a *Operativo*).

La **Exclusion List**, junto a las opciones, contiene los activos que el plan nunca inscribe por sí mismo, aunque coincidan
([Exclusion List](../../topics/maintenance-plan.md#exclusion-list)).

![La pestaña Configuración de inscripción con la Exclusion List](img/enrollment-setup.png)

## Activar el plan {#activate}

1. Seleccione **Activar**. La confirmación indica cuántos activos se inscribirán.
2. Confirme. El plan muestra *Activación en curso* mientras el motor de planes inscribe los activos en segundo plano, y luego
   *Activado*.

Cada activo inscrito recibe una **inscripción** con sus propias **líneas**: una por acción planificada, con su fecha. Un plan con
**Inscribir nuevos** busca cada día activos que empiezan a coincidir.

Para volver a un paso anterior antes de activar, use **Volver a …** en el recuadro de los pasos. Desbloquea de nuevo ese paso.
<!-- CHECK: should the guide name the security role or permission needed to activate a plan? -->

## Seguir los activos inscritos {#enrollments}

Abra la pestaña **Inscripciones** de un plan activado.

![La pestaña Inscripciones de un plan activado](img/enrollments.png)

- Los botones de estado muestran los activos **Inscritos**, **Inscripción en curso**, **Inscripción anulada** y
  **Inscripción fallida**.
- Seleccione una inscripción para abrirla: sus líneas con sus fechas, estados y órdenes de trabajo.
- **Nueva inscripción** inscribe un activo a mano (cuando el plan permite la inscripción manual). **Anular inscripción** termina una
  inscripción: sus líneas que no han empezado se cancelan; las órdenes de trabajo ya creadas se quedan. **Volver a inscribir**
  inscribe un activo de nuevo, o reintenta una inscripción fallida.
- En un plan por evento, **Activos elegibles** muestra los activos que inscribirá el próximo evento
  ([más](../../topics/maintenance-plan.md#eligible-assets)).

Para un activo, su pestaña **MPP** muestra todos sus planes, líneas, cronología y costes
([Programa de MPP](../../topics/enrollments.md#about)).

## Las órdenes de trabajo que crea {#work-orders}

Cada línea pasa por estos estados ([Estados de las acciones](../../topics/ai_enrollmentline.md#statuses)):

| Estado de la acción | Significa |
|---|---|
| **Borrador**, **En cola** | planificada; todavía no se ha creado nada |
| **Creado** | la orden de trabajo existe |
| **Ejecución** | su trabajo ha empezado |
| **Completado** | su trabajo está hecho |
| **Cancelada** | se canceló la línea o su orden de trabajo |
| **No realizado** | el trabajo no se hizo a tiempo |

Cuando le llega la fecha a una línea *En cola* (su fecha, movida por el **Desplazamiento de la acción**), el motor de planes crea
su orden de trabajo a partir de la plantilla. La pestaña **Origen** de la orden de trabajo indica el **Plan de mantenimiento** y la
**Línea de inscripción** ([Origen](../../topics/ai_workorder.md#origin)); a partir de ahí se gestiona como cualquier otra orden de
trabajo ([Guía de órdenes de trabajo](../work-orders/index.md#plan)). Su estado vuelve a la línea.

Para ver las acciones planificadas de todos los planes, abra **Mantenimiento → Inscripciones**. Las vistas
**Calendario de mantenimiento**, **Acciones activas**, **Acciones pasadas** y **Calendario solapado** las muestran de todos los
planes ([Inscripciones](../../topics/ai_enrollmentline.md#views)). **Mantenimiento → Programa de MPP** muestra las cifras clave de
cada activo y ubicación: lo que vence, lo que está atrasado y lo que está hecho
([El área de trabajo de MPP](../../topics/enrollments.md#sitemap)).

![Mantenimiento → Inscripciones: las acciones planificadas de todos los planes](img/enrollment-lines.png)

## Cambiar un plan en marcha {#change}

Un plan activado sigue funcionando mientras usted prepara un cambio en una **versión borrador**.

1. Seleccione **Editar plan de mantenimiento activo**. Un banner muestra el borrador, quién lo empezó y cuándo. Hay como máximo un
   borrador por plan.
2. Cambie lo que necesite: acciones y elementos, ramas, filtros, eventos y la configuración de inscripción. El tipo de disparador, el
   inicio del calendario, la duración y la ventana deslizante se quedan como están. **Nombre**, **Tipo de mantenimiento** y
   **Descripción** cambian directamente, sin borrador.
3. Seleccione **Publicar borrador** y elija a quién llegan los cambios: *Solo nuevas inscripciones* o *Inscripciones nuevas y existentes*
   (entonces solo cambian las líneas que no han empezado). O seleccione **Cancelar borrador** para descartar los cambios.

**Versiones** muestra las versiones publicadas con lo que cambió en cada una; abra una para ver su configuración, de solo lectura
([Versiones borrador](../../topics/maintenance-plan.md#draft-versions)).

![El Historial de versiones de un plan](img/versions.png)

Para parar un plan, seleccione **Desactivar**. Usted elige si sus activos también dejan de estar inscritos; si no, sus líneas en
cola se siguen ejecutando ([Desactivar](../../topics/maintenance-plan.md#deactivate)). Para otro tipo de disparador u otro inicio
del calendario, copie el plan con **Guardar como** y configure la copia.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| No se puede seleccionar **Confirmar disparador** | Lea la lista del recuadro de los pasos: falta un campo del calendario, la pestaña **Filtros de activo** no tiene ninguna condición o tiene una sin terminar, o los filtros no están guardados. Una línea sobre los filtros o los eventos abre su pestaña. |
| Ningún activo coincide, o la activación dice que no se inscribirá ninguno | Revise los filtros con **Vista previa**. En un plan con *Fecha de parámetro (dinámica)*, los activos sin esa fecha no se inscriben hasta que se rellena. |
| Un activo que coincide no está inscrito | Puede estar en la **Exclusion List** del plan, o **Inscribir nuevos** está desactivado. Quítelo de la lista o inscríbalo con **Nueva inscripción**. |
| **Inscripción fallida** | Abra la inscripción y lea su mensaje, corrija la causa y seleccione **Volver a inscribir**. <!-- CHECK: where the page shows the reason of a failed enrollment (History tab or message on the enrollment). --> |
| Una línea se queda *En cola* y no aparece ninguna orden de trabajo | A la línea aún no le ha llegado la fecha: su fecha, movida por el **Desplazamiento de la acción**, todavía no ha pasado. Revise el tipo de acción y la **Plantilla de orden de trabajo** de la acción. |
| No se puede cambiar el plan | Hay un trabajo en marcha para él (activación, publicación, creación de órdenes de trabajo): inténtelo de nuevo cuando termine. Un plan activado se cambia con **Editar plan de mantenimiento activo**. |
| Los cambios no llegan a los activos | El borrador aún no está publicado, o se publicó para *Solo nuevas inscripciones*. Publíquelo de nuevo con *Inscripciones nuevas y existentes*. |
