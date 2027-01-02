---
title: Guía de costes e ingresos
area: cost-revenue
order: 10
source-hash: 3e22c7c24575
---

Esta guía muestra cómo se registran el dinero gastado en un activo y el dinero que aporta, y dónde se siguen. Cada coste o ingreso
es una **transacción**. La mayoría de las transacciones las registran los procesos: compras, artículos consumidos, órdenes de
trabajo, contratos de arrendamiento/alquiler y ventas. Las demás las añade usted a mano. Más en
[Costes e ingresos](../../topics/ai_cost.md).

## Antes de empezar {#before}

- Las transacciones están en el área **Configuración**, en **Gestión de costes y beneficios**. También las ve en el activo y en la orden
  que las originó.
- Pida a su administrador que configure los **Centros de P&L**, los **Tipos de transacción** y la configuración de
  costes de sus categorías: consulte [Configurar la configuración de costes](#cost-setup). Sin ellos, las transacciones
  registradas no tienen centro de costes ni tipo de costo, y no cuentan para un [presupuesto](../../topics/ai_budget.md).

## Ver todas las transacciones {#list}

1. Cambie al área **Configuración** y abra **Gestión de costes y beneficios → Transacciones**.
2. La vista **Todas las transacciones** muestra todas las transacciones, primero las más recientes: **Tema**, **Activo**,
   **Centro de costes**, **Tipo de transacción**, **Tipo de flujo de caja**, **Fecha**, **Importe neto** y **Origen**.

   ![La lista Transacciones en Configuración](img/transactions-list.png)

3. Para ver los totales, abra el panel de gráficos: **Costes por tipo de flujo de caja**, **Transacciones por origen**,
   **Transacciones por tipo** o **Coste por Centro de Coste**.

## Seguir los costes de un activo {#asset}

1. Abra el activo y seleccione la pestaña **Costes**.
2. La cuadrícula muestra las transacciones del activo. Debajo, un gráfico las suma por centro de costes.

   ![La pestaña Costes de un activo: transacciones de una compra, artículos consumidos y dos añadidas a mano](img/asset-costs.png)

La pestaña **Presupuesto**, a su lado, muestra las líneas presupuestarias del activo. Consulte
[Presupuestos](../../topics/ai_budget.md#actual).

## Transacciones que registran los procesos {#automatic}

No las crea usted. Aparecen cuando el proceso llega al paso indicado.

| Cuándo | Tema | Tipo de flujo de caja | Origen del costo |
|---|---|---|---|
| se recibe un activo comprado | Acquisition (adquisición) | *Coste* | *Orden de compra* |
| se consumen artículos directamente en un activo | el artículo y su cantidad | *Coste* | *Consumo* |
| se consumen artículos en una orden de trabajo | el artículo y su cantidad | *Coste* | *Orden de trabajo* |
| se completa una orden de trabajo | las horas trabajadas por cada asignado y un **Cost Adjustment** (ajuste de coste) por cualquier diferencia con el total confirmado | *Coste* | *Orden de trabajo* |
| se firma un contrato de arrendamiento o alquiler, y en cada periodo de pago | el pago inicial y luego cada cuota | *Coste* o *Ingresos* | *Contrato* |
| se vende un activo en una enajenación | Sold (vendido) | *Ingresos* | *Enajenación* |

El importe viene del proceso: el precio de la línea de la orden de compra, el valor de los artículos consumidos, las horas por el
coste por hora, el pago del contrato o el importe de la venta. El centro de costes y el tipo de costo vienen de la línea de la
orden o de la enajenación, o si no, de la configuración de costes de la categoría del activo.

Abra una transacción para ver los detalles. **Origen del coste** muestra de dónde procede. Una transacción de artículos
consumidos también enlaza su **Movimiento de artículos**. **Línea presupuestaria** muestra la línea presupuestaria a la que se
imputa; se rellena automáticamente.

![Una transacción registrada por artículos consumidos: origen del costo, movimiento de artículos y línea presupuestaria](img/transaction-automatic.png)

Más sobre cada proceso: [Órdenes de compra](../purchase-orders/index.md#receive-assets),
[Órdenes de trabajo](../work-orders/index.md#close), [Enajenaciones](../disposals/index.md#complete) y
[Arrendamiento/alquiler](../../topics/ai_leaserent.md#delivery).

## Añadir una transacción a mano {#manual}

Añada los costes y los ingresos que los procesos no registran: por ejemplo, una reparación en un taller externo o los ingresos
por alquilar el activo a terceros. Las órdenes de transferencia, las órdenes de servicio y las garantías también reciben sus
costes a mano.

1. Abra el activo y seleccione la pestaña **Costes**. Para un coste de una orden, abra en su lugar la pestaña **Costes** o
   **Gastos** de la orden.
2. Seleccione **Crear Transacción** encima de la cuadrícula. Se abre el formulario de creación rápida con el activo o la orden ya
   rellenados.

   ![El formulario de creación rápida de una nueva transacción](img/new-transaction.png)

3. Rellene:
   - **Tema**: qué es, por ejemplo *Tyre replacement – external workshop* (cambio de neumáticos en un taller externo);
   - **Activo**, si no está rellenado;
   - **Tipo de flujo de caja**: *Coste* para el dinero gastado en el activo, *Ingresos* para el dinero que aporta;
   - **Fecha** e **Importe neto**;
   - **Centro de costes**: solo se ofrecen los centros de la unidad de negocio del activo;
   - **Tipo de transacción**, por ejemplo *Maintenance & Repair*.
4. Seleccione **Guardar y cerrar**.

La unidad de negocio del activo se registra en la transacción, y la línea presupuestaria se busca cuando hay una que coincide.
**Origen del coste** pasa a ser *Manual* cuando la transacción no procede de una orden.

![Una transacción añadida a mano](img/transaction-manual.png)

En una transacción añadida desde una orden, **Centro de costes** y **Tipo de transacción** se rellenan a partir de la
[configuración de costes](#cost-setup). En una añadida desde la pestaña **Costes** del activo, elíjalos usted.

## Configurar la configuración de costes {#cost-setup}

La configuración de costes indica a la aplicación qué centro de costes y qué tipo de costo usar para cada proceso. Necesita acceso
a las categorías.

1. Abra **Categorías**, abra la categoría y seleccione la pestaña **Configuración de costes**.

   ![La pestaña Configuración de costos de una categoría: una fila por unidad de negocio y proceso](img/cost-setup.png)

2. Seleccione **Nuevo Configuración de costes** y rellene la **Categoría**, el **Proceso** – por ejemplo *Orden de compra*,
   *Orden de trabajo*, *Enajenación*, *Coste de arrendamiento*, *Ingreso por alquiler* o *Consumo de artículos* –, el
   **Centro de costes** y el **Tipo de transacción**.
3. Seleccione **Guardar**.

La configuración pertenece a la unidad de negocio de su centro de costes. Añada una configuración por categoría, proceso y unidad
de negocio: la aplicación toma la de la unidad de negocio del activo. Más en
[Configuración de costes](../../topics/ai_cost.md#cost-setup).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Una transacción registrada no tiene **Centro de costes** ni **Tipo de transacción** | La línea de la orden o la configuración de costes de la categoría no los tenía para ese proceso y esa unidad de negocio. Añada la configuración de costes y luego rellene los dos campos de la transacción a mano. |
| La transacción no tiene **Línea presupuestaria** | Ninguna línea presupuestaria coincide con su unidad de negocio, centro de costes, tipo de costo y mes. Revise el [presupuesto](../../topics/ai_budget.md#actual), o el centro de costes y el tipo de la transacción. |
| No se ofrece el centro de costes que necesita | Pertenece a otra unidad de negocio distinta de la del activo. Revise la ubicación del activo o pida a su administrador un centro de costes en esa unidad de negocio. |
| No hay transacción después de una orden de trabajo o una enajenación | Se registra cuando se completa la orden de trabajo, o cuando se completa la enajenación con un importe de venta. Revise el estado de la orden. |
| Una transacción es incorrecta | Corrija sus campos y guarde. Solo un administrador puede desactivar una transacción. |
