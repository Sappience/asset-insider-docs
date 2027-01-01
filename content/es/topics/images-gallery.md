---
title: Galería de imágenes
keys: [images-gallery, ai_image]
area: assets
order: 25
source-hash: 72f9ba4a7d32
---

La galería guarda las imágenes de un activo y del trabajo que se hace en él. Ábrala desde la pestaña **Galería** de un
[activo](ai_asset.md), una [orden de trabajo](ai_workorder.md), un [pipeline](ai_workorderpipeline.md), una
[verificación de inventario](ai_inventorycheck.md), una línea de inventario, una [solicitud de servicio](ai_servicerequest.md), una
[enajenación](ai_disposal.md) o un [informe de fallo](ai_workorder.md#failure-reports).

## Para qué sirve {#purpose}

Una imagen dice más que una descripción: dónde está la abolladura, qué pone la placa de características, cómo estaba la máquina antes de la
reparación. Cuando esas imágenes se quedan en teléfonos y correos, después nadie las encuentra. La galería las guarda con el registro al
que pertenecen y las reúne en el activo, de modo que toda su historia en imágenes está en un solo lugar.

## Cuándo usarla {#use-cases}

- **Antes y después** – un técnico fotografía una bomba antes y después de la reparación. Las imágenes están en la orden de trabajo y en la
  galería de la bomba.
- **Daño en la devolución** – un vehículo vuelve con una abolladura. Las imágenes muestran cuándo se vio y quién las agregó.
- **La placa de características** – el número de serie y los datos técnicos de un SAI, legibles sin ir a la sala de servidores.
- **Prueba de un recuento** – en una verificación de inventario, una imagen en la línea muestra que el activo estaba realmente allí.
- **El estado en la enajenación** – las imágenes de la enajenación muestran en qué condición se vendió un portátil.

Para manuales, certificados y otros archivos, use las [notas y los documentos](ai_asset.md#documents) del activo.

Cómo hacerlo, paso a paso: [Guía de activos](../guides/assets/index.md#gallery).

## Cómo funciona {#how-it-works}

### Una imagen, varias galerías {#where-shown}

Una imagen pertenece al registro en el que se agregó. También se muestra en la galería del activo de ese registro. Solo la agrega una vez.

| La galería de | Muestra |
|---|---|
| un activo | sus propias imágenes y las de todas sus órdenes de trabajo, pipelines, líneas de inventario, solicitudes de servicio, enajenaciones e informes de fallos |
| una orden de trabajo, una línea de inventario, una solicitud de servicio o una enajenación | las imágenes agregadas en ella |
| un pipeline | sus propias imágenes y las de todas sus órdenes de trabajo |
| una verificación de inventario | las imágenes de todas sus líneas |
| un informe de fallo | sus propias imágenes y las de su solicitud de servicio |

### Registros sin activo {#no-asset}

Una orden de trabajo, una solicitud de servicio, una enajenación o un informe de fallo muestra la pestaña **Galería** solo cuando tiene un
activo. Elija el activo y la pestaña aparece. Un pipeline siempre tiene la pestaña, porque puede abarcar varios activos.

### Cuándo se pueden agregar y cambiar imágenes {#when}

El registro debe estar guardado. Una vez cerrado, sus imágenes se quedan como están: se pueden abrir, pero no agregar, reemplazar ni
eliminar.

| Registro | Las imágenes ya no se pueden cambiar cuando está |
|---|---|
| Activo, informe de fallo | inactivo |
| Orden de trabajo, pipeline, solicitud de servicio, enajenación | completado o cancelado |
| Línea de inventario | en una verificación que no está *En progreso* |

Esto vale en cualquier lugar donde vea la imagen: la de una orden de trabajo completada tampoco se puede eliminar en la galería del activo.

## Qué cambia {#effects}

- **La foto del activo** – solo con **Establecer como foto del activo**. La [foto](ai_asset.md#name) es una copia: eliminar la imagen
  después no la cambia.
- **La foto anterior del activo** – se conserva. Cuando la foto de un activo se reemplaza o se quita, aquí, en el formulario del activo o
  por una verificación de inventario, la anterior se agrega a la galería del activo con la descripción *Previous asset photo*. La foto del
  grupo no se vuelve a guardar, ni una que ya está en la galería.
- **Nada más** – agregar o eliminar imágenes no cambia ningún estado, fecha ni coste.

## Quién hace qué {#roles}

Para agregar o cambiar imágenes también necesita permiso para cambiar el registro al que pertenecen.

| Quién | Hace |
|---|---|
| **AI - Read-only** | abre y descarga imágenes |
| **AI - Asset Insider Baseline User** | además agrega y reemplaza imágenes y cambia descripciones |
| Todos los que tienen otro rol de Asset Insider para el trabajo diario | además eliminan imágenes |
| Administrador del sistema | configura [dónde se guardan las imágenes](ai_module.md#image-gallery) |
| Asset Insider | conserva la foto anterior del activo |

## En detalle: la galería {#gallery}

### Grupos {#group-by}

**Agrupar por** ordena las imágenes. Su elección se recuerda.

- *Origen* – por el registro del que proceden, los más recientes primero. El título nombra el registro y lo abre. En una verificación de
  inventario hay un grupo por línea.
- *Mes* – por el mes en que se agregaron.
- *Sin agrupar* – todas juntas, las más recientes primero.

La galería muestra las 5000 imágenes más recientes.

Los registros cuyas imágenes proceden todas de un mismo lugar, como una orden de trabajo, no tienen grupos.

### Origen y búsqueda {#find}

**Origen** limita la galería a un tipo de registro, por ejemplo *Orden de trabajo* o *Inventario*. *Entrada manual* significa que se agregó
en el propio activo. La búsqueda encuentra imágenes por nombre de archivo y descripción. Ninguno de los dos se recuerda, así que siempre
empieza con todas las imágenes.

### Mosaicos {#tiles}

Un mosaico muestra una versión pequeña de la imagen con su descripción, o con el nombre del archivo si no tiene. Apunte a él para ver quién
la agregó y cuándo. El mosaico marcado con **Foto del activo** es la imagen usada como foto del activo. La marca falta cuando la foto se
eligió en otro lugar y no está entre las imágenes.

### La imagen abierta {#opened}

Seleccione un mosaico para abrir la imagen a tamaño completo, con su descripción, su origen, quién la agregó y cuándo. Las flechas llevan a
la imagen anterior y a la siguiente. **Descargar** guarda el archivo en su dispositivo; **Abrir en una pestaña nueva** la abre aparte.

## En detalle: agregar y cambiar {#changes}

### Agregar imágenes {#add}

Elija uno o varios archivos, o suéltelos sobre la galería. Se pueden agregar imágenes JPG, PNG, GIF y BMP de hasta 10 MB. Los archivos que
no se pueden agregar se nombran, y los demás continúan.

Antes de guardarlas, puede escribir una **Descripción** para cada una. **Descripción para todas las imágenes** se usa en las que deje sin
una propia.

En una verificación de inventario, las imágenes se agregan en la línea del activo, no en la verificación.

### Editar descripción {#description}

Qué muestra la imagen, por ejemplo el lado del activo o el tipo de daño. Es lo que se busca más adelante, así que unas palabras ayudan.

### Reemplazar {#replace}

Pone otro archivo en el lugar de la imagen. La descripción, el origen y la fecha se mantienen. El archivo anterior se elimina.

### Establecer como foto del activo {#set-photo}

Convierte la imagen en la **Foto del activo**, que se muestra en el formulario, en el [mapa](asset-insider-map.md) y en la jerarquía. Se
ofrece en la galería del activo, para imágenes de cualquier origen, a quienes pueden cambiar el activo. Si el activo ya tiene una foto, se
pide confirmación antes.

### Eliminar {#delete}

Elimina la imagen definitivamente, en todas las galerías donde se muestra. Para eliminar varias, selecciónelas: apunte a un mosaico y marque
su casilla, o use **Seleccionar todo**, que toma las imágenes mostradas. La confirmación indica cuántas se eliminarán, cuántas no se pueden
eliminar y por qué.

## En detalle: mensajes {#messages}

| Ve | Significa |
|---|---|
| **Guarde primero el registro** | el registro es nuevo; guárdelo y luego agregue imágenes |
| El comando está en gris | apunte a él: indica si el registro está cerrado, si no puede cambiarlo, o si la imagen es de la solicitud de servicio y se cambia allí |
| *El almacenamiento de imágenes no está configurado* | las imágenes se guardan fuera de Dataverse y la configuración no ha terminado; consulte al administrador del sistema |
| *Esta imagen pertenece a otro entorno* | está en una copia del entorno; la imagen solo se puede cambiar en el original |
| *El almacenamiento de imágenes no respondió* | ahora no se puede acceder al almacenamiento; inténtelo de nuevo más tarde |
| Un mosaico sin miniatura | la imagen está en SharePoint o Azure Blob Storage y procede de la galería anterior; se abre, y un administrador puede [prepararla](ai_module.md#storage-existing) |

## Guías {#guides}

- [Guía de activos](../guides/assets/index.md#gallery){#images-gallery-assets-guide}
- [Guía de administración](../guides/administration/index.md#image-storage){#images-gallery-administration-guide}
