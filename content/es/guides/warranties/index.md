---
title: Guía de garantías
area: warranties
order: 10
source-hash: 867bff9b433c
---

Esta guía muestra cómo funcionan las garantías en Asset Insider: cómo se crea una garantía (al recibir una orden de compra o a
mano), qué activos y ubicaciones cubre, cómo ver qué garantías vencen pronto y cómo un activo vuelve al proveedor para una
reparación en garantía. Los detalles de referencia están en [Garantías](../../topics/ai_warranty.md) y
[Órdenes de servicio](../../topics/ai_serviceorder.md).

## Antes de empezar {#before}

- Las garantías se abren desde **Mantenimiento → Garantías**.
- La empresa que da la garantía y repara bajo ella (el **Proveedor de servicios de garantía**) debe existir como empresa. La
  búsqueda muestra primero la vista **Proveedores de servicio**: las empresas cuyo tipo las convierte en proveedor de servicios.
- Una garantía cuenta en un activo a través de las fechas de garantía del propio activo, en su pestaña **Garantía**: **Inicio de
  garantía** y **Duración de la garantía (en meses)**. Las listas de activos en garantía y fuera de garantía, y las reparaciones
  en garantía, usan estas fechas.

## Una garantía desde una orden de compra {#from-purchase-order}

La mayoría de las garantías se crean solas. Cuando compra activos con una [orden de compra](../purchase-orders/index.md#lines),
la línea de activos indica si tienen garantía: **Tiene garantia**, **Duración de la garantía (en meses)** y **Proveedor de
servicios de garantía**, rellenados con la garantía predeterminada del grupo. Un documento de garantía o su enlace en la línea
también se traslada.

Cuando se [recibe](../purchase-orders/index.md#receive-assets) el primer activo de esa línea, Asset Insider crea una garantía
*Principal* para la línea y vincula a ella cada activo recibido de la línea. Consulte
[Garantías desde pedidos de compra](../../topics/ai_warranty.md#from-purchase-orders).

<!-- CHECK: in dev-ai the purchase order flow (PO - Create Asset) links the received assets to the warranty only through the
Warranty to Asset table. The warranty's Assets grid and the asset's Warranty Agreements grid use another relationship and stay
empty, and the asset's Warranty Start, Warranty Duration (in months) and Warranty Service Provider are not filled in. Confirm
what users should see before publishing; until it is fixed, users must fill in the asset's warranty dates themselves. -->

## Crear una garantía a mano {#create}

Cree usted mismo una garantía para activos que no compró con una orden de compra, o para una extensión que compra más tarde.

1. Abra **Mantenimiento → Garantías** y seleccione **Nuevo**.

   ![La lista de garantías](img/warranties-list.png)

2. En **Resumen de garantía**, rellene:
   - **Proveedor de servicios de garantía**: quién da la garantía y repara bajo ella;
   - **Tipo de garantía**: *Principal* para la garantía original, *Extensión* para una garantía ampliada;
   - para una extensión, **Duración**: *Sí* cuando tiene su propia duración, y luego **Duración de la garantía (en meses)**; y
     **Cobertura**: *Sí* cuando tiene sus propias condiciones, y luego **Descripción**;
   - para una garantía principal, **Duración de la garantía (en meses)** y **Descripción**.
3. En **Documentos**, suba el certificado a **Documento de garantía** o ponga su enlace en **URL del documento de garantía**.
4. Seleccione **Guardar**. La garantía recibe su número (*AIWD-…*). El proveedor, el tipo y la duración ya no se pueden cambiar
   después.

**Descripción** admite hasta 100 caracteres: diga en pocas palabras qué se cubre y guarde las condiciones completas en el
documento.

## Vincular activos y ubicaciones {#coverage}

Después de guardar, añada lo que cubre la garantía:

1. En **Activos asociados**, añada a **Activos** los activos con esta garantía.
   <!-- CHECK: exact label of the sub-grid's add button (Add Existing Asset) in en / bg / es -->
2. Para una garantía de todo un emplazamiento o edificio, añada las ubicaciones a **Ubicaciones**.

![Una garantía creada a mano: una extensión con sus activos y su ubicación](img/warranty-extension.png)

Un activo puede tener más de una garantía, por ejemplo una garantía principal y una extensión. Aparecen en la pestaña
**Garantía** del activo, en **Acuerdos de garantía**.

## Rellenar las fechas de garantía del activo {#asset-dates}

Abra el activo y su pestaña **Garantía**. En **Resumen de garantía**:

1. Elija el **Proveedor de servicios de garantía**.
2. Introduzca el **Inicio de garantía**: el día en que empieza la garantía, normalmente la fecha de entrega.
3. Introduzca la **Duración de la garantía (en meses)** y guarde.

Asset Insider calcula el resto: **Fin de garantía** es el inicio más la duración, **Días de garantía restantes** cuenta los días
hasta ese fin, y **Tiene garantia** es *Sí* mientras la garantía está vigente.

![La pestaña Garantía de un activo: las fechas de garantía y los acuerdos de garantía](img/asset-warranty-tab.png)

## Ver qué garantías vencen pronto {#expiry}

Abra **Activos** y elija una de las vistas de garantía:

| Vista | Muestra |
|---|---|
| **En garantía** | los activos activos con días de garantía restantes |
| **Garantía que vence en los próximos 30 días** | los activos activos cuyo **Fin de garantía** cae en los próximos 30 días |
| **Fuera de garantía** | los activos activos cuya garantía ha terminado o que no tienen garantía |

![Activos cuya garantía vence en los próximos 30 días](img/warranty-expiring.png)

Revise con regularidad la lista de garantías que vencen: es el momento de comprar una extensión o de enviar a reparar un activo
averiado mientras sigue cubierto. El panel **Garantías** da la visión general; consulte
[Elegir otro panel](../analysis/index.md#choose-dashboard).

<!-- CHECK: dev-ai has no flow or notification on warranty expiry – only these views and the dashboard. Confirm nothing else
(for example a reminder mail) is expected. -->

Cuando una garantía ha terminado y ya no la necesita en las listas activas, ábrala y seleccione **Desactivar**. Pasa a
**Garantías inactivas** y conserva su historial.

## Enviar un activo a reparación en garantía {#repair}

Un activo averiado en garantía vuelve a su proveedor de servicios de garantía con una
[orden de servicio](../../topics/ai_serviceorder.md).

1. Ponga la disponibilidad del activo en *Para reparación en garantía* con su botón **Acción rápida**: **Tipo de acción rápida**
   *Cambio de estado de disponibilidad*, **Nuevo estado de disponibilidad** *Para reparación en garantía*. Consulte
   [Cambiar un activo](../quick-actions/index.md#single). Para muchos activos a la vez, use una sola acción rápida para todos.
2. Abra **Órdenes de servicio** y seleccione **Nuevo**.
   <!-- CHECK: Service Orders has no entry in the Asset Insider site map. Confirm where users open them before publishing. -->
3. Rellene:
   - **Tipo de orden de servicio**: *Reparación en garantía*;
   - **Ubicación Desde**: dónde están ahora los activos; **Ubicación de reparación** toma la misma ubicación; cámbiela cuando la
     reparación se haga en otro sitio;
   - **Proveedor de servicio**: el proveedor de servicios de garantía;
   - si quiere, **Empresa de transporte** y **Fecha de devolución esperada**.
4. Seleccione **Guardar**. Estos campos ya no se pueden cambiar después.
5. En **Activos**, seleccione **Nuevo**, elija el **Activo** y guarde. La búsqueda solo ofrece activos libres, *Para reparación
   en garantía* y que aún tienen días de garantía restantes. El activo queda reservado para la orden de servicio.

   ![Una orden de servicio de reparación en garantía con sus activos](img/service-order.png)

6. Cuando el activo sale, abra su línea y marque **Enviar**. El activo pasa a *En tránsito* hacia la ubicación de reparación, con
   el proveedor de servicio como su empresa.

<!-- CHECK: the line quick create's script (ai_JS_ServiceOrderLine, Sdk.SetFilter) should limit the assets to those of the
order's service provider, but builds its filter from undefined values. Confirm which assets the lookup offers. -->

## Registrar lo que volvió {#return}

1. Abra la línea del activo y elija la **Resolución del servicio**: *Reparado*, *No reparado*, *Garantía rechazada* o
   *Reemplazado*. Para *Reemplazado*, introduzca el **Número de serie (Reemplazo)**.
2. Marque **Devuelto** y guarde. La línea queda *Completado*.

![Una línea de orden de servicio devuelta: reparada en garantía](img/service-order-line.png)

El activo vuelve a **Ubicación Desde** y queda libre de nuevo: *Listo para usar* después de una reparación. Con *Garantía
rechazada* se le quita la garantía y pasa a *Para reparación fuera de garantía*; con *Reemplazado* un activo nuevo asume sus
garantías. La lista completa está en [Órdenes de servicio](../../topics/ai_serviceorder.md#return). Cuando todas las líneas se
han devuelto, la orden de servicio queda *Completado*. Los costes de la reparación van en su pestaña **Costes**.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| El activo no se ofrece en la línea de la orden de servicio | Debe estar libre (no reservado por otra orden), *Para reparación en garantía* y tener **Días de garantía restantes**. Revise su disponibilidad y las fechas de garantía en su pestaña **Garantía**. |
| Un activo con garantía no muestra **Fin de garantía** ni **Días de garantía restantes** | Su **Inicio de garantía** o su **Duración de la garantía (en meses)** está vacío. Rellénelos en la pestaña **Garantía** del activo. |
| La garantía tiene un proveedor, un tipo o una duración incorrectos | No se pueden cambiar después de guardar. Cree una garantía nueva con los valores correctos, vincule los activos y desactive la incorrecta. |
| **Descripción** no admite las condiciones completas | Admite 100 caracteres. Ponga las condiciones en **Documento de garantía** o en **URL del documento de garantía**. |
| El proveedor rechazó la garantía | La **Resolución del servicio** *Garantía rechazada* de la línea pone el activo en *Para reparación fuera de garantía*. Envíelo con una orden de servicio de tipo *Reparación fuera de garantía*. |
