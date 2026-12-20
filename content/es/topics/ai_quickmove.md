---
title: Transferencias rápidas
keys: [ai_quickmove, ai_quickmoveline]
area: transfer-orders
order: 20
source-hash: fbe4ff40da4b
---

Una transferencia rápida pasa activos y artículos de una persona a otra, y de una ubicación a otra, en un solo paso, sin
aprobación ni envío. Úsela para entregas sencillas; use una [orden de transferencia](ai_transferorder.md) cuando la mercancía se
envía.

## Crear una transferencia rápida {#create}

1. Elija **Asignación desde** y **Ubicación Desde**: quién tiene ahora los activos y dónde.
2. Elija **Responsable destino** y luego **Ubicación a**: quién los recibe y dónde.
3. Seleccione **Guardar**.
4. Añada los **Activos**: solo se pueden elegir activos libres del responsable de origen. Cada uno queda reservado para la
   transferencia rápida.
5. Añada el inventario que se entrega en **Artículos**.

## Completar o cancelar {#status}

Ponga **Estado de la transferencia rápida** en:

- **Completado** – cada activo toma como responsable la persona de **Responsable destino**, como ubicación la de **Ubicación a** y la
  empresa del nuevo responsable, y vuelve a estar *Listo para usar* y libre. Los artículos se mueven.
- **Cancelada** – los activos vuelven a estar libres y los movimientos de elementos se cancelan.

Una transferencia rápida completada o cancelada pasa a ser de solo lectura.

## Guías {#guides}

- [Guía de acciones rápidas](../guides/quick-actions/index.md){#ai-quickmove-quick-actions-guide}
