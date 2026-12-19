---
title: Explorador de jerarquías
keys: [hierarchy-explorer, asset-hierarchy-explorer]
area: assets
order: 40
source-hash: 49067ffc6e3a
---

El Explorador de jerarquías muestra un registro con todo lo que tiene por encima y por debajo, como árbol o como diagrama.
Seleccione **Jerarquía** en un activo, una empresa, una ubicación, una categoría, un grupo o una unidad de negocio: en el
formulario, o en una lista con una fila seleccionada (o ninguna).

| Abierto desde | Muestra |
|---|---|
| Activo | el árbol de activos según **Activo principal** |
| Categoría o grupo | las categorías, con sus grupos |
| Empresa | las empresas según la empresa matriz |
| Ubicación | las ubicaciones según la ubicación principal, por empresa |
| Unidad de negocio | las unidades de negocio |

## Orientarse {#navigate}

- Cambie entre la vista de **Árbol** y la de **Diagrama**.
- Seleccione un registro para ver sus detalles y recuentos en el panel lateral.
- Las pestañas listan lo que pertenece al registro seleccionado: **Activos**, **Herramientas**, **Transacciones**, **Costes**,
  **Artículos**, **Personas** o **Ubicaciones**, según la jerarquía. Exporte una pestaña a Excel.
- **Historial** abre la [cronología](asset-timeline.md) del activo.

Un registro que es su propio antecesor se marca como **Bucle**; corrija su padre.

## Cambiar el padre {#change-parent}

Seleccione **Cambiar padre…**, o arrastre un registro sobre otro en el diagrama. Necesita permiso para cambiar ambos registros.

- Para los activos, **Solo la misma empresa** y **Solo la misma ubicación** acotan la búsqueda del nuevo padre. El activo conserva
  su propia ubicación y empresa.
- Mover una unidad de negocio pide confirmación.

Aquí no se pueden crear ni eliminar registros.

## Guías {#guides}

- [Guía de activos](../guides/assets/index.md){#hierarchy-explorer-assets-guide}
- [Guía de datos maestros](../guides/master-data/index.md){#hierarchy-explorer-master-data-guide}
