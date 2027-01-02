---
title: Guía de presupuestos
area: budgets
order: 10
source-hash: 088072f0320a
---

Esta guía muestra cómo planificar el gasto de un año en activos y seguirlo: crea un [presupuesto](../../topics/ai_budget.md),
añade unidades presupuestarias y líneas presupuestarias mes a mes, convierte los activos planificados en
[solicitudes de activos](../../topics/ai_assetrequest.md) y [enajenaciones](../../topics/ai_disposal.md), y compara el plan con
los [costes](../../topics/ai_cost.md) reales.

## Antes de empezar {#before}

- Para configurar presupuestos necesita acceso al área **Configuración**.
- El año presupuestario empieza en el **Primer mes del año fiscal** del [módulo](../../topics/ai_module.md#modules)
  Presupuestación. Revíselo antes de crear el primer presupuesto.
- Los costes se asignan a los presupuestos mediante **centros de costes** y **tipos de costo**. Configúrelos primero, como se
  explica en [Centros de costes y tipos de costo](../../topics/ai_cost.md#setup).
- Decida qué planifica:
  - líneas de *Cantidad*: activos que comprar o dar de baja: activos nuevos (*Crecimiento*), activos que sustituyen a otros
    antiguos (*Reemplazo*) o activos que salen sin sustitución (*Enajenación*);
  - líneas de *Valor*: un importe, por ejemplo para mantenimiento o consumibles, para toda una categoría, un grupo o un solo
    activo.

## Crear un presupuesto {#create}

1. Cambie al área **Configuración** y abra **Configuración de presupuestos → Presupuestos**.

   ![La lista Presupuestos en Configuración](img/budgets.png)

2. Seleccione **Nuevo**, elija el **Año** y seleccione **Guardar**.

El presupuesto recibe el nombre del año, por ejemplo *Budget CY2027*. Sus 12 **Meses presupuestarios** se añaden solos poco
después, a partir del primer mes del año fiscal; actualice el formulario para verlos. Hay un presupuesto por año, y el año no se
puede cambiar después de guardar.

![Un presupuesto con sus meses presupuestarios](img/budget.png)

## Añadir unidades presupuestarias {#units}

Una unidad presupuestaria agrupa las líneas de un mes para una unidad de negocio, una categoría de activo y un método
presupuestario. Muestra sus totales.

1. En **Meses presupuestarios**, abra el mes.
2. En **Unidades presupuestarias**, seleccione **Nuevo Unidad presupuestaria** y rellene: <!-- CHECK: button label on the Budget Units sub-grid -->
   - **Unidad de negocio** y **Categoría de activo**;
   - **Método presupuestario**: *De arriba hacia abajo* cuando le asignan un importe desde arriba, *De abajo hacia arriba*
     cuando el total de la unidad es simplemente la suma de sus líneas;
   - para *De arriba hacia abajo*, los dos importes que le han dado: **Importe presupuestado asignado (coste)** e **(ingresos)**;
     introduzca 0 en el que no tenga.
3. Seleccione **Guardar y cerrar**. La unidad recibe el nombre del mes y de la categoría, por ejemplo *July 2026 - Printing*.

![Un mes presupuestario con sus unidades presupuestarias](img/budget-month.png)

Cada mes solo puede tener una unidad por unidad de negocio, categoría de activo y método presupuestario.

## Añadir líneas presupuestarias {#lines}

Añada una línea por cada compra, enajenación o importe planificado.

1. Abra la unidad presupuestaria.
2. En **Líneas presupuestarias**, seleccione **Nuevo Línea presupuestaria**. El presupuesto, el mes, la categoría, la unidad de
   negocio y el método vienen de la unidad.
3. Rellene:
   - **Centro de costes** (solo se ofrecen los centros de la unidad de negocio) y **Tipo de transacción**;
   - **Tipo de presupuestación**: *Cantidad* o *Valor*;
   - **Nivel de presupuestación**: *Grupo* (y *Categoría* para de arriba hacia abajo) para las líneas de cantidad; *Categoría*,
     *Grupo* o *Activo* para las líneas de valor. Para una línea de valor, elija el **Grupo de activos** o el **Activo** que pide;
   - para una línea de cantidad, la **Ubicación** y el **Tipo de capital**:
     - *Crecimiento*: el **Grupo de activos** que comprar;
     - *Reemplazo*: el **Grupo de activos** que comprar, la **Enajenación de activo** (el activo al que sustituye) y los
       **Escenarios de enajenación**;
     - *Enajenación*: la **Enajenación de activo** y los **Escenarios de enajenación**.
   - **Importe total presupuestado (coste)** y/o **Importe total presupuestado (ingresos)**. Para *Crecimiento* y *Reemplazo*, el
     coste se rellena a partir del precio del grupo de activos.
4. Seleccione **Guardar y cerrar**.

![Una nueva línea presupuestaria: una línea de cantidad para un grupo de activos](img/new-budget-line.png)

Una línea de cantidad planifica un activo. Para planificar varios iguales, una línea de *Crecimiento* tiene **Cantidad** (de 1 a 10) una
vez elegido el grupo de activos: la aplicación añade las demás líneas. **Replicar hasta fin de año** copia la línea en todos los meses
siguientes del presupuesto.

Para planificar más para una línea de *Crecimiento* o *Reemplazo* (por ejemplo, su mantenimiento anual), abra la línea mientras su
**Estado de línea** sea *Creado* y añada líneas en **Presupuestación adicional**. Son líneas de valor para el activo, en el mes que
elija; con **Replicar hasta fin de año** se copian en todos los meses siguientes del año. Cuando se entrega el activo, reciben el
activo nuevo. Para copiar una línea en el mismo mes, selecciónela en las **Líneas presupuestarias** de la unidad y seleccione
**Replicar**. La copia no tiene activo, ni activo que se enajena, ni escenario de enajenación.


## Revisar el plan {#plan}

La unidad presupuestaria suma sus líneas: **Importe total presupuestado (coste)** e **(ingresos)**. En las unidades de arriba hacia
abajo, compárelos con el **Importe presupuestado asignado**.

![Una unidad presupuestaria con sus totales y sus líneas presupuestarias](img/budget-unit.png)

**Configuración de presupuestos → Líneas presupuestarias** muestra todas las líneas de todos los presupuestos, con su tipo de
capital, grupo de activos, estado de línea e importes.

## Solicitar y dar de baja desde el presupuesto {#request}

Cuando llegue el momento, convierta los activos planificados en solicitudes y enajenaciones:

1. Abra **Configuración de presupuestos → Líneas presupuestarias** y seleccione las líneas.
2. Seleccione:
   - **Solicitud**: crea una [solicitud de activo](../asset-requests/index.md) por ubicación y tipo de capital, marcada como
     **Presupuestado**, con una línea por cada línea presupuestaria. La aplicación muestra las nuevas solicitudes y abre
     **Solicitudes de activos**;
   - **Enajenación**: crea una [enajenación](../disposals/index.md) por línea, con el ingreso presupuestado como importe de venta.

![Líneas presupuestarias seleccionadas, con Solicitud y Enajenación](img/budget-lines.png)

Después, las solicitudes siguen como cualquier otra: envíelas para aprobación y elija cómo se cumple cada línea, como en la
[Guía de solicitudes de activos](../asset-requests/index.md#approval).

También puede añadir a mano una línea presupuestaria a una solicitud: cree una solicitud con **Presupuestado** marcado y el
**Presupuesto**, y elija la **Línea presupuestaria** en cada línea de la solicitud; consulte
[Añadir las líneas](../asset-requests/index.md#lines). Solo se ofrecen líneas abiertas del tipo de capital de la solicitud.

![Una solicitud de activo presupuestada creada a partir de una línea presupuestaria](img/budgeted-request.png)

**Estado de línea** en la línea presupuestaria sigue a la solicitud o a la enajenación:

| Estado de línea | Significa |
|---|---|
| **Creado** | todavía es un plan; también de nuevo cuando su solicitud o enajenación se rechazó, agotó el tiempo o se canceló |
| **En progreso** | se creó a partir de ella una línea de solicitud de activo o una enajenación |
| **Completado** | se entregó el activo solicitado, o se completó la enajenación |

## Seguir el gasto {#actual}

Los costes encuentran solos su línea presupuestaria, como **Línea presupuestaria** en la
[transacción](../../topics/ai_cost.md#transactions):

- la compra del activo de una solicitud presupuestada se imputa a la línea presupuestaria de esa solicitud;
- cualquier otro coste (reparaciones, órdenes de trabajo, artículos consumidos, pagos de arrendamiento) se imputa a una línea de
  *Valor* de la unidad de negocio del activo con el mismo **Centro de costes**, el mismo **Tipo de transacción** y el mismo mes: la
  línea propia del activo, si no la de su grupo, y si no la de su categoría.

**Importe total real (coste)** e **(ingresos)** en la línea y en la unidad muestran entonces lo gastado junto a lo planificado. Se
recalculan cuando un coste recibe su línea presupuestaria. Tras otros cambios se actualizan en segundo plano; seleccione el icono de
actualizar junto a un total para recalcularlo enseguida.

Un coste que no encuentra línea se queda sin **Línea presupuestaria**: no está presupuestado. Más en
[Planificado y real](../../topics/ai_budget.md#actual).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| El presupuesto no tiene **Meses presupuestarios** | Se añaden poco después de guardar. Actualice el formulario. Si siguen sin aparecer, compruebe que el módulo Presupuestación tiene un **Primer mes del año fiscal**. |
| Un error de duplicado al guardar un presupuesto | Ya existe un presupuesto para ese año. Ábralo. |
| Un error de duplicado al guardar una unidad presupuestaria | El mes ya tiene una unidad para esa unidad de negocio, categoría de activo y método presupuestario. Añada las líneas a esa unidad. |
| **Centro de costes** o **Tipo de transacción** no ofrece nada | Los centros de costes no están vinculados a la unidad de negocio, o los tipos de costo al centro de costes. Revise la [configuración de costes](../../topics/ai_cost.md#setup). |
| No se ofrece una línea presupuestaria en una línea de solicitud | Solo se ofrecen líneas del presupuesto y del tipo de capital de la solicitud con **Estado de línea** *Creado* y un grupo de activos. Una línea que ya está en una solicitud no se vuelve a ofrecer. |
| **Solicitud** o **Enajenación** no está en la barra de comandos | Seleccione primero al menos una línea. |
| *Las líneas presupuestarias seleccionadas ya están completadas.* | Ninguna de las líneas seleccionadas se puede solicitar o enajenar ya. Seleccione otras líneas. Revise antes **Estado de línea**: una línea que ya está en una solicitud no se descarta por sí sola. |
| Un coste no tiene **Línea presupuestaria** | Ninguna línea de valor coincide con su unidad de negocio, centro de costes, tipo de costo y mes. Añada una línea de valor para él o déjelo como gasto no presupuestado. |
| **Importe total real** todavía no muestra un coste nuevo | Los totales se actualizan en segundo plano. Seleccione el icono de actualizar junto al total. |
