---
title: Solicitudes de activos
keys: [ai_assetrequest, ai_assetrequestline, ai_bpf_assetrequest]
area: asset-requests
order: 10
source-hash: 8987cb31852f
---

Una solicitud de activo pide activos nuevos o de reemplazo para una ubicación. Una vez aprobada, se cumple comprando activos nuevos
o moviendo activos del inventario. Abra las solicitudes de activos desde **Suministro → Solicitudes de activos**.

## Crear una solicitud de activo {#create}

1. Abra **Solicitudes de activos** y seleccione **Nuevo**.
2. Rellene **Ubicación**, **Tipo de capital** (*Crecimiento* o *Reemplazo*) y **Fecha de entrega**.
3. Si la solicitud está en un presupuesto, marque **Presupuestado** y elija el **Presupuesto**.
4. Seleccione **Guardar** y añada las **Líneas de solicitud de activo**: una línea por activo, con su **Grupo de activos**,
   **Precio unitario** y, en un reemplazo, la **Enajenación de activo**: el activo al que sustituye.

Un activo a dar de baja queda reservado para la enajenación en cuanto se guarda su línea.

## Las etapas {#stages}

| Etapa | Qué ocurre |
|---|---|
| **Crear** | la solicitud y sus líneas |
| **Aprobación** | solo si se aplica una política de aprobación: enviar para aprobación y esperar el resultado |
| **Confirmación del método de cumplimiento** | elija cómo se cumple cada línea y luego **Enviar** |
| **Recibir** | llegan los activos; la solicitud se completa sola |

**Estado de la solicitud** muestra *En progreso*, *Completado* o *Cancelada*.

## Aprobación {#approval}

Si se aplica una [política de aprobación](ai_approvalpolicy.md) a la ubicación de la solicitud (y a su categoría), la solicitud debe
aprobarse antes de seguir. Active **Enviar para aprobación**. El resultado de la aprobación se copia en cada línea.

- **Aprobado** – se pasa al cumplimiento. Ya no se pueden añadir líneas.
- **Rechazado** – la solicitud se cancela.
- **No se encontraron aprobadores** – la política no encontró a nadie que apruebe; corrija la política y envíela de nuevo.

## Cumplimiento {#fulfillment}

Para cada línea, una persona autorizada (Asset Manager, Supply Chain Manager, Warehouse Manager) elige el
**Método de cumplimiento**:

- **Nueva compra** – con el **Proveedor** al que se compra;
- **Desde inventario** – con el activo existente que se mueve.

**Enviar** solo es posible cuando cada línea tiene un método de cumplimiento. Al enviar se crean todas las transacciones de una vez:

- una [orden de compra](ai_purchaseorder.md) por proveedor para las líneas *Nueva compra*, ya aprobada y confirmada;
- una [orden de transferencia](ai_transferorder.md) por ubicación de origen para las líneas *Desde inventario*, ya en envío;
- una [enajenación](ai_disposal.md) por cada línea con un activo a dar de baja.

## Finalización {#complete}

Cada línea sigue a su transacción: *OC creada* → *Orden de compra recibida*, u *OT creada* → *OT recibida*. Cuando se han recibido
todas las líneas, la solicitud se completa y se cierra.

## Guías {#guides}

- [Guía de solicitudes de activos](../guides/asset-requests/index.md){#ai-assetrequest-asset-requests-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-assetrequest-approvals-guide}
