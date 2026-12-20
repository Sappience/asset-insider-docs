---
title: Costes e ingresos
keys: [ai_cost, ai_costcenter, ai_costtype, ai_costsetup]
area: cost-revenue
order: 10
source-hash: 30c390878d3b
---

Cada coste o ingreso de un activo es una **transacción**: su compra, reparaciones, trabajos, artículos consumidos, pagos de
arrendamiento o su venta. Las encontrará en el activo, en la orden que las originó y en **Configuración → Gestión de costes y beneficios →
Transacciones**.

## Transacciones {#transactions}

Una transacción tiene:

- **Tema** y **Activo**;
- **Tipo de flujo de caja**: *Costo* o *Ingresos*;
- **Fecha** e **Importe neto**;
- **Centro de costes** y **Tipo de transacción**;
- **Origen del coste**: el proceso del que procede, por ejemplo *Orden de trabajo* (la columna **Origen** de la vista
  **Costes activos**). Una transacción de artículos consumidos también enlaza su **Movimiento de artículos**;
- **Línea presupuestaria**: la línea del [presupuesto](ai_budget.md) a la que se imputa; se rellena automáticamente.

La unidad de negocio del activo se asigna a la transacción.

## Transacciones creadas automáticamente {#automatic}

| Cuándo | Tema | Tipo de flujo de caja |
|---|---|---|
| se recibe un activo comprado | Adquisición | Costo |
| se firma un contrato de arrendamiento o alquiler | anticipo | Costo o Ingresos |
| cada periodo de pago de un arrendamiento o alquiler | cuota del contrato | Costo o Ingresos |
| se completa una orden de trabajo | las horas trabajadas por responsable y cualquier ajuste de coste | Costo |
| se consumen artículos | el artículo y su cantidad | Costo |
| se vende un activo en una enajenación | Vendido | Ingresos |

Las transacciones de las horas trabajadas en una orden de trabajo tienen **Mano de obra** = Sí. La orden ya cuenta ese trabajo como
coste de tiempo, así que no se suman a sus gastos. **Mano de obra** se fija automáticamente y no se puede cambiar en el formulario.

Los costes de transferencias, órdenes de servicio y garantías se añaden a mano, en la pestaña **Costes** o **Gastos** de la orden.

## Centros de P&L y tipos de transacción {#setup}

- Un **Centro de costes** es donde se registran los costes y los ingresos, por ejemplo un departamento. Pertenece a una unidad de
  negocio y tiene un **Tipo de centro**.
- Un **Tipo de transacción** indica qué es el coste, por ejemplo mantenimiento o combustible.

Ambos se vinculan con las categorías y entre sí en sus pestañas **Asociados**.

## Configuración de costes {#cost-setup}

La configuración de costes rellena por usted el centro de costes y el tipo de transacción. En la pestaña
**Configuración de costes** de la categoría, añada una **Configuración de costes** por **Proceso** (por ejemplo
*Orden de compra*, *Orden de trabajo*, *Enajenación*, *Costo de arrendamiento*, *Ingreso por alquiler* o *Consumo de artículos*)
con su **Centro de costes** y su **Tipo de transacción**. Al elegir un activo o un grupo en una orden o una transacción, estos datos se
rellenan a partir de la configuración de su categoría. La configuración pertenece a la unidad de negocio de su centro de costes:
añada una configuración por categoría, proceso y unidad de negocio, y la aplicación toma la de la unidad de negocio del activo.

## Guías {#guides}

- [Guía de costes e ingresos](../guides/cost-revenue/index.md){#ai-cost-cost-revenue-guide}
