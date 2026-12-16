---
title: Costes e ingresos
keys: [ai_cost, ai_costcenter, ai_costtype, ai_costsetup]
area: cost-revenue
order: 10
source-hash: 65ef15bf511f
---

Cada coste o ingreso de un activo es una **transacción**: su compra, reparaciones, trabajos, artículos consumidos, pagos de
arrendamiento o su venta. Las encontrará en el activo, en la orden que las originó y en **Ajustes → Gestión de costes y beneficios →
Transacciones**.

## Transacciones {#transactions}

Una transacción tiene:

- **Tema** y **Activo**;
- **Tipo de flujo de caja**: *Costo* o *Ingresos*;
- **Fecha** e **Importe neto**;
- **Centro de costes** y **Tipo de costo**;
- **Origen**: el tipo de transacción del que procede, con un enlace a ella;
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

Los costes de transferencias, órdenes de servicio y garantías se añaden a mano, en la pestaña **Costes** o **Gastos** de la orden.

## Centros de P&L y tipos de transacción {#setup}

- Un **Centro de costes** es donde se registran los costes y los ingresos, por ejemplo un departamento. Pertenece a una unidad de
  negocio y tiene un **Tipo de centro**.
- Un **Tipo de costo** indica qué es el coste, por ejemplo mantenimiento o combustible.

Ambos se vinculan con las categorías y entre sí en sus pestañas **Asociados**.

## Configuración de costes {#cost-setup}

La configuración de costes rellena por usted el centro de costes y el tipo de transacción. En una categoría, añada una
**Configuración de costes** por **Proceso** (por ejemplo *Ordenes de compras*, *Orden de trabajo*, *Enajenación*, *Costo de
arrendamiento* o *Consumo de artículos*) con su **Centro de costes** y su **Tipo de costo**. Al elegir un activo o un grupo en una
orden o una transacción, estos datos se rellenan a partir de la configuración de su categoría. Añada solo una configuración por
categoría y proceso.
