---
title: Presupuestos
keys: [ai_budget, ai_budgetline, ai_budgetunit]
area: budgets
order: 10
source-hash: d7ac9bcb4e01
---

Un presupuesto planifica los gastos e ingresos del año en activos (activos nuevos, reemplazos y enajenaciones) mes a mes, y compara
el plan con los costes reales. Configure los presupuestos en **Configuración → Configuración de presupuestos**.

## Crear un presupuesto {#create}

1. Abra **Presupuestos** y seleccione **Nuevo**.
2. Elija el **Año** y seleccione **Guardar**. El presupuesto recibe el nombre del año y se añaden sus 12 **Meses presupuestarios**. El
   año empieza en el **Primer mes del año fiscal** del [módulo](ai_module.md#modules) de presupuestación.

El año no se puede cambiar después de guardar.

## Líneas presupuestarias {#lines}

Añada una **Línea presupuestaria** en una [unidad presupuestaria](#units) por cada gasto o ingreso previsto en ese mes. El
presupuesto, el mes, la categoría, la unidad de negocio y el **Método presupuestario** vienen de la unidad. Rellene:

- **Tipo de presupuestación**: *Cantidad* (un activo que comprar o dar de baja) o *Valor* (un importe);
- **Nivel de presupuestación**: *Grupo* (y *Categoría* para de arriba hacia abajo) para las líneas de cantidad; *Categoría*,
  *Grupo* o *Activo* para las líneas de valor;
- para una línea de cantidad, la **Ubicación** y el **Tipo de capital**: *Crecimiento* (activos nuevos; necesita el grupo de
  activos), *Reemplazo* (necesita el grupo, el activo que se da de baja y el escenario de enajenación) o *Enajenación* (necesita
  el activo y el escenario);
- **Centro de costes** y **Tipo de transacción**;
- el coste y/o el ingreso presupuestado.

Una línea de cantidad planifica un activo: añada una línea por activo. Para planificar más importes para el activo de una línea
de *Crecimiento* o *Reemplazo* (por ejemplo, su mantenimiento anual), añada líneas en **Presupuestación adicional** mientras su
**Estado de línea** sea *Creado*. Son líneas de valor para el activo, en el mes que elija; con **Replicar hasta fin de año** se
copian en todos los meses siguientes del año.

## Unidades presupuestarias {#units}

Las líneas se agrupan en **Unidades presupuestarias** por mes, categoría de activo, unidad de negocio y método presupuestario.
Cree primero las unidades: abra el mes presupuestario y añada una unidad; después, añada sus líneas. Cada mes solo puede tener
una unidad por unidad de negocio, categoría de activo y método presupuestario. Las unidades muestran los totales:
**Importe total presupuestado** e **Importe total real**, de coste y de ingresos. En los presupuestos de arriba hacia abajo,
rellene el **Importe presupuestado asignado**.

## Previsto y real {#actual}

Los costes se asignan a las líneas presupuestarias automáticamente:

- un coste de una transacción presupuestada (por ejemplo, la compra de una solicitud de activo presupuestada) va a la línea
  presupuestaria de esa transacción;
- cualquier otro coste va a una línea de valor de la misma unidad de negocio, centro de costes, tipo de transacción y mes: la del
  activo, si no la de su grupo, y si no la de su categoría.

Cada línea y cada unidad suman su coste e ingreso reales a partir de estos [costes](ai_cost.md).

## Solicitar y enajenar desde el presupuesto {#actions}

En las listas de líneas presupuestarias y en los paneles del catálogo presupuestario, seleccione líneas y después:

- **Solicitud**: crea [solicitudes de activos](ai_assetrequest.md), una por ubicación y tipo de capital, marcadas como presupuestadas;
- **Enajenación**: crea una [enajenación](ai_disposal.md) por línea, planificada y presupuestada, con el ingreso presupuestado como
  importe de venta.

Sin nada seleccionado, **Solicitud no presupuestada** y **Enajenación no presupuestada** inician una solicitud o una enajenación fuera del
presupuesto.

Cuando se entrega una línea de solicitud de activo presupuestada, su línea presupuestaria se completa.

## Guías {#guides}

- [Guía de presupuestos](../guides/budgets/index.md){#ai-budget-budgets-guide}
