---
title: Presupuestos
keys: [ai_budget, ai_budgetline, ai_budgetunit]
area: budgets
order: 10
source-hash: 49aaa12575db
---

Un presupuesto planifica los gastos e ingresos del año en activos (activos nuevos, reemplazos y enajenaciones) mes a mes, y compara
el plan con los costes reales. Configure los presupuestos en **Ajustes → Configuración de presupuestos**.

## Crear un presupuesto {#create}

1. Abra **Presupuestos** y seleccione **Nuevo**.
2. Elija el **Año** y seleccione **Guardar**. El presupuesto recibe el nombre del año y se añaden sus 12 **Meses presupuestarios**. El
   año empieza en el **Primer mes del año fiscal** del [módulo](ai_module.md#modules) de presupuestación.

El año no se puede cambiar después de guardar.

## Líneas presupuestarias {#lines}

Añada una **Línea presupuestaria** por cada gasto o ingreso previsto en un mes:

- **Tipo de presupuestación**: *Cantidad* (un número de activos) o *Valor* (un importe);
- **Nivel de presupuestación**: *Categoría*, *Grupo* o *Activo*;
- **Método presupuestario**: *De arriba hacia abajo* o *De abajo hacia arriba*;
- **Tipo de capital**: *Crecimiento* (activos nuevos; necesita el grupo de activos), *Reemplazo* (necesita el grupo, el activo que se
  da de baja y el escenario de enajenación) o *Enajenación* (necesita el activo y el escenario);
- **Centro de costes** y **Tipo de costo**;
- el coste y/o el ingreso presupuestado.

En una cantidad, la línea se copia una vez por activo. Con **Replicar hasta fin de año**, también se copia en cada mes siguiente del
año. Use **Presupuestación adicional** en una línea para planificar importes adicionales para activos concretos.

## Unidades presupuestarias {#units}

Las líneas se agrupan en **Unidades presupuestarias** por mes, categoría de activo, unidad de negocio y método presupuestario. Las
unidades se crean con las líneas y muestran los totales: **Importe total presupuestado** e **Importe total real**, de coste y de
ingresos. En los presupuestos de arriba hacia abajo, rellene el **Importe presupuestado asignado**.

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

Sin nada seleccionado, **Solicitud no presupuestada** y **Baja no presupuestada** inician una solicitud o una enajenación fuera del
presupuesto.

Cuando se entrega una línea de solicitud de activo presupuestada, su línea presupuestaria se completa.
