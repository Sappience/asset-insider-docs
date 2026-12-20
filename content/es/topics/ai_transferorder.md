---
title: Órdenes de transferencia
keys: [ai_transferorder, ai_transferorderline, new_transferorder]
area: transfer-orders
order: 10
source-hash: 1c0262f298ae
---

Una orden de transferencia envía activos y artículos de una ubicación a otra, con una aprobación opcional y pasos separados de envío
y recepción. Abra las órdenes de transferencia desde **Suministro → Órdenes de transferencia**. Las
[solicitudes de activos](ai_assetrequest.md) aprobadas crean órdenes de transferencia para las líneas que se cumplen desde el
inventario.

## Crear una orden de transferencia {#create}

1. Abra **Órdenes de transferencia** y seleccione **Nuevo**.
2. Rellene **Ubicación Desde**, **Ubicación a** (deben ser distintas) y **Responsable destino**: la persona que recibe los activos.
3. Si quiere, añada **Empresa de transporte**, **Envío planificado**, **Recepción planificada** y **Modo de envío**.
4. Seleccione **Guardar**. Las ubicaciones y el responsable ya no se pueden cambiar después.
5. Añada los **Activos**: solo se pueden elegir activos libres de la ubicación de origen. Cada activo queda reservado para la
   transferencia en el acto.
6. Añada el inventario que se envía en **Artículos salientes**.

Se pueden añadir activos y artículos hasta que empieza el envío o hasta que la orden se envía para aprobación.

## Las etapas {#stages}

| Etapa | Qué ocurre | Estado de la orden de transferencia |
|---|---|---|
| **Crear orden de transferencia** | la orden, sus activos y sus artículos | Solicitado |
| **Etapa de aprobación** | solo si se aplica una política de aprobación | Solicitado → Preparado |
| **Etapa de envío** | se envían los activos y los artículos | Enviado |
| **Etapa de recepción** | se reciben en la ubicación de destino | Recibida |

Una etapa no se puede devolver atrás. Una orden de transferencia recibida o cancelada pasa a ser de solo lectura.

## Aprobación {#approval}

Las políticas de aprobación de la ubicación de envío y de la ubicación de recepción se eligen solas; cuando todos los activos son de
una misma categoría, gana una política para esa categoría. Si se aplica alguna, active **Enviar para aprobación**. Cuando todos han
aprobado, la orden pasa a *Preparado*. Una orden rechazada o con tiempo agotado se cancela, y sus activos vuelven a estar libres.

## Enviar {#ship}

1. Active **Iniciar envío** y confirme. Cada línea de activo y cada artículo saliente queda marcado como listo para el envío.
2. En cada línea de activo, ponga **Estado de línea** en *Enviado*.
3. Cuando todas las líneas están enviadas, la orden pasa a *Enviado*: sus activos quedan *En tránsito* y los artículos salientes
   salen del inventario de la ubicación de origen.

## Recibir {#receive}

Ponga cada línea de activo en *Recibida* cuando llegue el activo; puede recibir por partes. Un activo recibido toma:

- **Ubicación** = la ubicación de destino, y su empresa;
- **Responsable** (el responsable) = la persona de **Responsable destino**;
- las coordenadas de la ubicación;
- *Listo para usar* y libre.

Reciba los artículos en **Artículos entrantes** (vea [Movimientos de elementos](ai_itemmovement.md#receive)). Cuando se han recibido
todos los activos y artículos, la orden pasa a *Recibida*. Una línea enviada o recibida no se puede devolver atrás.

## Cancelar un activo {#cancel}

Para quitar un activo de la orden antes de que empiece el envío, marque **Cancelar** en su línea y confirme. La línea se cancela y
el activo vuelve a estar libre. Una vez empezado el envío, las líneas no se pueden cancelar.

Si las ubicaciones de envío y de recepción pertenecen a unidades de negocio distintas, las personas de la unidad de negocio
receptora pueden ver la orden.

## Guías {#guides}

- [Guía de órdenes de transferencia](../guides/transfer-orders/index.md){#ai-transferorder-transfer-orders-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-transferorder-approvals-guide}
