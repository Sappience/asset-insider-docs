---
title: Guía de activos
area: assets
order: 10
source-hash: 91304a58e49d
---

Esta guía muestra el trabajo diario con los activos: encuentra un activo, lee su formulario, crea o edita uno, ve dónde está en
la jerarquía de activos y sigue su historial en la cronología. Los cambios que tienen su propio proceso (un traslado, un nuevo
responsable, una reparación, una enajenación) se hacen con ese proceso, y la guía enlaza con él. Los detalles de referencia están
en [Activos](../../topics/ai_asset.md).

## Antes de empezar {#before}

- Cada activo necesita una [categoría y un grupo](../../topics/ai_group.md), una [ubicación](../../topics/ai_location.md) de una
  [empresa](../../topics/account.md) y un responsable: la persona a cargo de él. Compruebe que existen antes de crear activos.
- Los activos que compra se crean por usted cuando se
  [recibe una orden de compra](../purchase-orders/index.md#receive-assets). Cree activos a mano solo para lo que ya tiene.
- Ve los activos de su unidad de negocio. La unidad de negocio de un activo sigue a su ubicación.

## Encontrar un activo {#find}

1. Abra **Activos → Activos**. La lista muestra los activos activos con su número de serie, categoría, grupo, disponibilidad,
   condición, reserva, empresa, ubicación y responsable.

   ![La lista de activos](img/assets-list.png)

2. Para encontrar un activo, escriba en **Buscar**. Encuentra el activo por su nombre, **Número de serie** o **Número interno**,
   y por su categoría, grupo, ubicación, responsable, empresa, proveedor, proveedor de servicios de garantía u orden de compra.
3. Para acotar la lista, cambie la vista (por ejemplo *Mis activos activos*, *Activos gratuitos*, *Activos defectuosos*,
   *Activos faltantes* o *Garantía que vence en los próximos 30 días*) o filtre una columna desde su encabezado.
4. Haga doble clic en una fila para abrir el activo.

Para ver dónde están sus activos, abra **Resumen → Mapa**. Vea [Mapa](../../topics/asset-insider-map.md).

## Leer el formulario del activo {#form}

El encabezado muestra lo que hace el activo en este momento:

- **Disponibilidad**: por ejemplo *Listo para usar*, *En uso*, *Reservado*, *En tránsito* o *Faltante*;
- **Condición**: *Operativo*, *Defectuoso*, *Roto* o *No reparable*;
- **Estado de la reserva**: *Libre*, o el tipo de transacción que retiene el activo, por ejemplo *Orden de transferencia* u
  *Orden de trabajo*.

Más en [Disponibilidad, condición y reserva](../../topics/ai_asset.md#status).

La pestaña **General** tiene los detalles del activo:

- **Detalles del activo**: el nombre, **Foto del activo**, **Descripción**, **Número de serie**, **Número interno**,
  **Categoría**, **Grupo** y el **Activo principal** al que pertenece;
- **Interesados**: **Empresa**, **Ubicación**, **Responsable** (el responsable) y **Propiedad del activo**, y **En uso por**
  cuando una persona tiene el activo;
- a la derecha, los **Activos secundarios**, las **Herramientas adjuntas** y los repuestos y consumibles usados en él.

![La pestaña General de un activo: encabezado, detalles del activo, interesados y activos secundarios](img/asset-general.png)

Las otras pestañas:

| Pestaña | Muestra |
|---|---|
| **Información de compra** | proveedor, fechas de compra y de factura, precio, y la orden de compra o el arrendamiento/alquiler del que procede el activo |
| **Garantía** | si el activo tiene garantía, hasta cuándo, y sus [acuerdos de garantía](../../topics/ai_warranty.md) |
| **Ciclo de vida** | las fechas del activo, su plan de enajenación y, una vez dado de baja, la enajenación – vea [más abajo](#lifecycle) |
| **Parámetros** | los valores de los [parámetros personalizados](../../topics/ai_parameter.md#values) del activo |
| **Informes de fallos**, **MPP**, **Mantenimiento** | fallos, planes de mantenimiento y órdenes de trabajo – vea [más abajo](#maintenance) |
| **Presupuesto**, **Costes** | líneas de presupuesto y los [costes e ingresos](../../topics/ai_cost.md) registrados en el activo |
| **Cronología** | el historial del activo – vea [más abajo](#timeline) |
| **Galería** | las imágenes del activo – vea [más abajo](#gallery) |
| **Notas y documentos** | notas y archivos |

**Dispositivo administrado por Intune** solo aparece cuando el activo está vinculado a un dispositivo administrado en Microsoft
Intune.

## Crear un activo {#create}

1. En **Activos → Activos**, seleccione **Nuevo**.

   ![Un activo nuevo](img/new-asset.png)

2. En **Detalles del activo**, rellene **Activo** (el nombre) y elija la **Categoría** y luego el **Grupo**. Solo se ofrecen los
   grupos de la categoría elegida.
3. En **Interesados**, rellene **Empresa**, **Ubicación** y **Responsable**.
4. Si quiere, añada **Número de serie**, **Descripción**, **Foto del activo**, **ID de etiqueta NFC** y un **Activo principal**.
5. Seleccione **Guardar**.

El activo recibe su **Número interno** y los parámetros de su grupo y su categoría con sus valores predeterminados. Un activo
nuevo está *Listo para usar*, *Operativo* y *Libre*.

El **Número de serie** debe ser único: la aplicación rechaza uno que ya tenga otro activo, una línea de orden de compra o una
línea de arrendamiento/alquiler, e indica dónde se usa. Una vez guardado, se puede cambiar, pero no borrar.

Un activo también puede ser un lugar, por ejemplo un edificio con su propio mantenimiento: vea
[Activo que es una ubicación](../../topics/ai_asset.md#is-location).

## Editar un activo {#edit}

Abra el activo, cambie el campo y seleccione **Guardar**. Puede cambiar el nombre, **Descripción**, **Número de serie**,
**Foto del activo**, **ID de etiqueta NFC**, **Activo principal**, y los datos de **Información de compra**, **Garantía** y
**Ciclo de vida**.

**Categoría**, **Grupo**, **Empresa**, **Ubicación**, **Responsable** y **Propiedad del activo** son de solo lectura en un activo
guardado. Solo cambian mediante una transacción, así el historial del activo queda completo:

| Para | Use |
|---|---|
| cambiar la disponibilidad, el responsable o la condición de un activo libre | **Acción rápida** en la barra de comandos – vea la [Guía de acciones rápidas](../quick-actions/index.md#single) |
| entregar un activo a otra persona en mano | una [transferencia rápida](../quick-actions/index.md#quick-move) |
| mover un activo a otra ubicación | una [orden de transferencia](../transfer-orders/index.md) |
| notificar una avería | una [solicitud de servicio](../service-requests/index.md) |
| repararlo o mantenerlo | una [orden de trabajo](../work-orders/index.md) |
| venderlo, desecharlo o devolverlo | una [enajenación](../disposals/index.md) |

## Planificar la vida del activo {#lifecycle}

La pestaña **Ciclo de vida** contiene las fechas del activo y su plan de enajenación.

1. Abra el activo y seleccione la pestaña **Ciclo de vida**.
2. En **Fechas**, rellene:
   - **Fecha de nacimiento**: cuándo empezó la vida del activo, por ejemplo su fecha de fabricación;
   - **Fecha de instalación**: cuándo se instaló en su emplazamiento;
   - **Primera explotación**: cuándo se puso en servicio por primera vez.
3. En **Disposal Plan**, rellene:
   - **Vida total planificada [meses]**: cuántos meses desde la **Fecha de nacimiento** debe servir el activo;
   - **Periodo de uso planificado [meses]**: cuánto tiempo piensa usarlo; solo para planificar;
   - **Escenarios de enajenación**: cómo se va a dar de baja, por ejemplo *Venta*. Para *Otros*, descríbalo en
     **Otro escenario de enajenación**.
4. Seleccione **Guardar**.

![La pestaña Ciclo vital: fechas, plan de enajenación y vida útil total](img/asset-lifecycle.png)

**Vida útil total** cuenta desde la **Primera explotación**, o desde **Creado en** cuando está vacía. El formulario la muestra en
días.

Con una **Vida total planificada** y unos **Escenarios de enajenación**, se propone una [enajenación](../disposals/index.md)
para un activo libre cuando llega a esa edad. **Información de la enajenación** muestra la enajenación una vez que el activo se ha dado de baja, y
**Activo reemplazado** o **Activo de reemplazo** cuando una reparación lo sustituyó.

## Seguir el mantenimiento y los costes {#maintenance}

- **Informes de fallos** lista los fallos notificados en el activo.
- **MPP** muestra los [planes de mantenimiento](../maintenance-plans/index.md) en los que está inscrito el activo.
- **Mantenimiento** muestra las cifras del activo (**Tiempo medio de reparación**, **Tiempo medio entre fallos**,
  **Cumplimiento del mantenimiento preventivo [%]**, el tiempo de mantenimiento completado y los recuentos de órdenes de trabajo)
  y, en **Diario de mantenimiento**, sus órdenes de trabajo.
- **Costes** lista los costes e ingresos registrados en el activo, por ejemplo su adquisición y las reparaciones.

![La pestaña Mantenimiento: métricas de mantenimiento y las órdenes de trabajo del diario de mantenimiento](img/asset-maintenance.png)

Una orden de trabajo fija la **Condición** del activo cuando se completa. Un cambio de condición también puede iniciar una orden de
trabajo de un plan de mantenimiento, por ejemplo una reparación cuando el activo pasa a *Defectuoso*. Vea la
[Guía de órdenes de trabajo](../work-orders/index.md).

## Ver el lugar del activo en la jerarquía {#hierarchy}

Los activos pueden formar un árbol: un rack con sus servidores, un vehículo con su localizador. **Activo principal** vincula un
activo con el que tiene encima, y **Activos secundarios** en la pestaña **General** lista los que tiene debajo. Un activo
secundario conserva su propia ubicación y empresa.

1. Abra el activo y seleccione **Jerarquía** en la barra de comandos. El Explorador de jerarquías se abre con el activo
   seleccionado y su ruta abierta.

   ![El Explorador de jerarquías: un activo con su principal y sus secundarios](img/asset-hierarchy.png)

2. Cambie entre **Árbol** y **Diagrama**, y seleccione un activo para ver sus detalles en el panel lateral. Las pestañas listan
   lo que le pertenece, por ejemplo sus **Activos**, **Herramientas** y **Transacciones**.
3. Para mover un activo debajo de otro, seleccione **Cambiar padre…** y elija el **Nuevo padre**, o arrastre el activo sobre su
   nuevo principal en el diagrama. **Solo la misma empresa** y **Solo la misma ubicación** acotan la búsqueda.

Más en [Explorador de jerarquías](../../topics/hierarchy-explorer.md).

## Seguir el historial del activo {#timeline}

La pestaña **Cronología** lista los eventos del activo, del más reciente al más antiguo. Se escribe un evento cada vez
que cambia la **Responsable** (el responsable), la **Ubicación**, la **Empresa**, la **Disponibilidad**, la **Condición** o
**Enajenado** del activo. Cada evento muestra qué cambió, de qué valor a qué valor, y la orden que hizo el cambio (por ejemplo
una acción rápida o una orden de transferencia) o *Manualmente*.

![La pestaña Cronología de un activo: su adquisición y dos cambios de condición](img/asset-timeline.png)

- Filtre por **Tipo de evento** y **Periodo** con los chips, por disponibilidad, condición o quién hizo el cambio con
  **Editar filtros**, o busque en los eventos.
- Expanda un evento para ver su descripción, su foto y quién lo hizo.
- **Cargar eventos anteriores** muestra más.

La cronología solo muestra el historial: no se puede cambiar. Para el historial de todos los activos, abra
**Resumen → Cronología de activos**. Más en [Cronología de activos](../../topics/asset-timeline.md).

## Guardar imágenes en la galería {#gallery}

La pestaña **Galería** contiene las imágenes del activo, también las agregadas en sus órdenes de trabajo, verificaciones de inventario,
solicitudes de servicio, informes de fallos y enajenaciones. Los mismos pasos sirven en la pestaña **Galería** de esos registros.

![La pestaña Galería de un activo, agrupada por origen](img/asset-gallery.png)

### Agregar imágenes {#gallery-add}

1. Abra la pestaña **Galería** y seleccione **Agregar imágenes**, o suelte los archivos sobre la galería. Se pueden agregar imágenes JPG,
   PNG, GIF y BMP de hasta 10 MB.
2. Escriba una **Descripción** para cada imagen, o una **Descripción para todas las imágenes**. Es opcional, pero ayuda a encontrarlas
   después.
3. Seleccione **Agregar**.

En una verificación de inventario, abra primero la línea del activo y agregue allí la imagen.

### Encontrar y abrir una imagen {#gallery-open}

- Busque por nombre de archivo o descripción, o elija un **Origen**.
- Con **Agrupar por**, ordene las imágenes por *Origen* o *Mes*, o elija *Sin agrupar*.
- Seleccione una imagen para abrirla a tamaño completo. Allí también puede descargarla o abrirla en una pestaña nueva.

![Una imagen abierta con sus datos y comandos](img/gallery-picture.png)

### Cambiar una imagen {#gallery-change}

Seleccione **Más comandos** (⋮) en la imagen:

- **Editar descripción** – diga qué muestra la imagen.
- **Establecer como foto del activo** – la usa como **Foto del activo**. La foto anterior se conserva en la galería.
- **Reemplazar** – pone otro archivo en su lugar.
- **Eliminar** – la elimina definitivamente, en todas las galerías donde se muestra.

Para eliminar varias, apunte a las imágenes, marque sus casillas y seleccione **Eliminar** arriba.

Las imágenes de un registro completado o cancelado ya no se pueden cambiar. Más en
[Galería de imágenes](../../topics/images-gallery.md).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **Ubicación**, **Responsable** o **Empresa** no se pueden cambiar | Son de solo lectura en un activo guardado. Use una [acción rápida](../quick-actions/index.md), una [transferencia rápida](../quick-actions/index.md#quick-move) o una [orden de transferencia](../transfer-orders/index.md). |
| Se rechaza el número de serie | Ya lo tiene otro activo, una línea de orden de compra o una línea de arrendamiento/alquiler; el mensaje dice cuál. Revise el número en el activo. |
| No se ofrece el **Grupo** que necesita | Elija primero la **Categoría** correcta: solo se ofrecen sus grupos. Un grupo que falta lo añade un administrador, vea [Categorías y grupos](../../topics/ai_group.md). |
| *El activo está reservado para otra transacción.* | Una orden de transferencia, una orden de trabajo u otra transacción retiene el activo. **Estado de la reserva** muestra de qué tipo; termine o cancele primero esa transacción. |
| Falta un activo en la lista | Puede estar inactivo o en una unidad de negocio que usted no ve. Cambie la vista a *Activos inactivos* o pregunte a su administrador. |
| **Agregar imágenes** está en gris | El activo está inactivo o no puede cambiarlo. Apunte al comando para ver por qué. |
| **Parámetros** muestra valores obligatorios sin valor | Rellénelos en la pestaña **Parámetros**. Vea [Introducir valores](../../topics/ai_parameter.md#values). |
