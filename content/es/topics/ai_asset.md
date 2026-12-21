---
title: Activos
keys: [ai_asset, ai_assetevent, ai_attachedtool, ai_equipment, ai_image, ai_manageddevice, ai_document, ai_assetpin]
area: assets
order: 10
source-hash: da3ab7305c05
---

Un activo es todo lo que usted controla: una máquina, un vehículo, un portátil, una parte de un edificio. Abra los activos desde
**Activos → Activos**. Cada activo pertenece a una [categoría y un grupo](ai_group.md), está en una [ubicación](ai_location.md) de
una [empresa](account.md) y tiene un responsable: la persona a cargo de él.

## Crear un activo {#create}

1. Abra **Activos** y seleccione **Nuevo**.
2. Rellene **Activo** (el nombre), **Categoría** y **Grupo** – la lista de grupos ofrece solo los grupos de la categoría elegida.
3. Rellene **Empresa**, **Ubicación** y **Responsable**.
4. Si quiere, añada **Número de serie**, **Descripción**, **Foto del activo** y un **Activo principal**.
5. Seleccione **Guardar**. El activo recibe su **Número interno** automáticamente.

Los activos comprados mediante una orden de compra se crean al recibir la orden, con los datos de la compra ya rellenados.

Un activo nuevo está **Listo para usar**, **Operativo** y **Libre**.

## Números de serie {#serial-number}

Un número de serie debe ser único: la aplicación rechaza uno que ya tenga otro activo, una línea de orden de compra o una línea de
arrendamiento/alquiler, e indica dónde se usa. Una vez guardado, un número de serie se puede cambiar, pero no borrar.

## Ubicación, empresa y responsable {#stakeholders}

En un activo guardado, **Categoría**, **Grupo**, **Empresa**, **Ubicación**, **Responsable** y **Propiedad del activo** son de
solo lectura: los cambian las transacciones (órdenes de transferencia, transferencias rápidas, órdenes de servicio, enajenaciones,
arrendamientos/alquileres). Así el historial del activo queda completo.

- La unidad de negocio del activo sigue a su ubicación, de modo que las personas de esa unidad de negocio lo ven.
- Cuando cambia el responsable, el propietario del activo pasa a ser el usuario del responsable, si la persona tiene uno.

## Disponibilidad, condición y reserva {#status}

El encabezado muestra tres cosas:

- **Disponibilidad** – lo que hace el activo: *Listo para usar*, *Reservado*, *En uso*, *En tránsito*, *Para inspección*,
  *Faltante*, *Perdido*, *Enajenado* y más.
- **Condición** – *Operativo*, *Defectuoso*, *Roto* o *No reparable*. Las órdenes de trabajo la fijan al completarse.
- **Estado de la reserva** – la transacción que retiene el activo: *Libre*, *Orden de transferencia*, *Orden de trabajo*,
  *Transferencia rápida*, *Orden de servicio*, *Para inventario*, *Enajenación* o *Arrendamiento/Alquiler*.

Añadir un activo a una orden lo reserva; el activo vuelve a estar libre cuando la orden termina. Un activo reservado no puede
usarse en otra transacción.

## Activos secundarios {#children}

Fije **Activo principal** para crear una jerarquía de activos, por ejemplo una línea de producción con sus máquinas.
**Activos secundarios** lista los activos que hay debajo. Un activo secundario conserva su propia ubicación y empresa. Para ver o
reorganizar todo el árbol, use [Jerarquía](hierarchy-explorer.md).

## Parámetros {#parameters}

La pestaña **Parámetros** contiene los valores de los [parámetros personalizados](ai_parameter.md) del activo. Al elegir el grupo,
el activo recibe los parámetros configurados para su grupo y su categoría, con sus valores predeterminados. Los parámetros
obligatorios sin valor se señalan.

## Historial {#history}

La pestaña **Cronología** muestra el historial del activo: cada cambio de responsable, ubicación, empresa, disponibilidad,
condición y baja, con el valor anterior y el posterior y la orden que lo hizo. Vea [Cronología](asset-timeline.md).

## Herramientas y equipos {#tools}

- **Herramientas adjuntas** – herramientas (artículos de tipo *Herramientas*) acopladas al activo desde el inventario de su
  ubicación. Acoplar toma la herramienta del inventario; desacoplarla la devuelve.
- **Equipo** – un activo o artículos entregados a una persona. Mientras una persona tiene un activo, este está *En uso* y
  **En uso por** muestra a la persona; cuando se devuelve, vuelve a estar *Listo para usar*.

## Otras pestañas {#tabs}

- **Información de compra** – proveedor, fechas, precio, factura y la orden de compra de la que procede el activo.
- **Garantía** – la garantía del activo y sus acuerdos de garantía. Vea [Garantías](ai_warranty.md).
- **Ciclo de vida** – fechas, vida útil total, el plan de enajenación y la enajenación una vez que el activo se ha dado de baja.
- **Informes de fallos**, **MPP** y **Mantenimiento** – fallos, planes de mantenimiento y las cifras de mantenimiento y las
  órdenes de trabajo del activo. Vea [Órdenes de trabajo](ai_workorder.md).
- **Presupuesto** y **Costes** – líneas de presupuesto y los costes registrados en el activo.
- **Notas y documentos** – notas y archivos.
- **Dispositivo administrado por Intune** – se muestra cuando el activo está vinculado a un dispositivo administrado en Microsoft
  Intune; los datos del dispositivo se copian en los parámetros del activo.

## Comandos {#commands}

- **Acción rápida** – inicia una [acción rápida](ai_quickaction.md) para este activo, con su ubicación rellenada.
- **Jerarquía** – abre el activo en el [Explorador de jerarquías](hierarchy-explorer.md).
- **Mostrar galería** – abre las imágenes del activo.

## Guías {#guides}

- [Guía de activos](../guides/assets/index.md){#ai-asset-assets-guide}
- [Guía de primeros pasos](../guides/getting-started/index.md){#ai-asset-getting-started-guide}
