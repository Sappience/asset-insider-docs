---
title: Garantías
keys: [ai_warranty, ai_warrantytoasset, ai_warrantytocompany, ai_warrantytolocation]
area: warranties
order: 10
source-hash: 59650f03353b
---

Una garantía registra qué cubre un proveedor o fabricante. Se abren desde **Mantenimiento → Garantías**.

## Para qué sirve {#purpose}

Una garantía guarda en un solo sitio quién cubre un activo, durante cuánto tiempo y en qué condiciones, junto con el certificado.
Muestra qué activos tiene que reparar todavía un proveedor, para que usted no pague una reparación cubierta, y qué garantías terminan
pronto, para que pueda actuar a tiempo.

## Cuándo usarla {#use-cases}

- **Llega equipo nuevo** – recibe diez portátiles con tres años de garantía en un pedido de compra. La garantía se crea y se vincula a
  los diez automáticamente.
- **Compra una extensión** – el proveedor ofrece dos años más para los servidores. Añade una segunda garantía del tipo *Extensión*
  junto a la principal.
- **Se avería un activo** – antes de pagar una reparación, comprueba si sigue en garantía. Si lo está, va al proveedor de servicios de
  garantía con una [orden de servicio](ai_serviceorder.md).
- **Está cubierto todo un emplazamiento** – un instalador da garantía sobre todo lo que hay en un edificio. Vincula la garantía a la
  ubicación.

Cómo se hace, paso a paso: [Guía de garantías](../guides/warranties/index.md).

## Cómo funciona {#how-it-works}

Una garantía se crea desde un pedido de compra o [a mano](../guides/warranties/index.md#create), y después se vincula a los activos y
las ubicaciones que cubre. Cada activo lleva la cuenta atrás de su propia garantía a partir de las fechas de su pestaña **Garantía**.

### Garantías desde pedidos de compra {#from-purchase-orders}

Cuando un pedido de compra recibe activos nuevos, Asset Insider crea su garantía y la vincula a cada activo. El proveedor de
servicios de garantía y la duración vienen del artículo del pedido de compra; para un artículo nuevo se rellenan con el proveedor y
la duración de garantía predeterminados del grupo del activo.

### Qué registra una garantía {#create}

- **Proveedor de servicios de garantía** – la empresa que da la garantía (obligatorio).
- **Tipo de garantía** – *Principal* para la garantía original, *Extensión* para una garantía ampliada (obligatorio).
- **Duración de la garantía (en meses)** y las opciones **Duración** y **Cobertura**.
- **Descripción** – qué cubre y qué no.

El proveedor, el tipo y la duración no se pueden cambiar después de guardar.

### Activos y ubicaciones {#coverage}

Después de guardar, añada lo que cubre la garantía:

- **Activos** – los activos con esta garantía.
- **Ubicaciones** – las ubicaciones que cubre, para una garantía de todo un emplazamiento o edificio.

Una garantía puede cubrir muchos activos, y un activo puede tener más de una garantía (una principal y una extensión).

### Cuándo está un activo en garantía {#asset-dates}

El **Inicio de garantía** del activo más su **Duración de la garantía (en meses)** da el **Fin de garantía**, y **Días de garantía
restantes** cuenta los días hasta ese fin. Las vistas **En garantía**, **Garantía que vence en los próximos 30 días** y **Fuera de
garantía** de la lista de activos usan estas fechas.

## Qué cambia {#effects}

- **En el activo** – los activos recibidos en un pedido de compra reciben su inicio de garantía, su duración y su proveedor de
  servicios. Para una garantía que crea a mano, [rellene las fechas en el activo](../guides/warranties/index.md#asset-dates).
- **Para las reparaciones** – solo los activos con días de garantía restantes pueden ir en una orden de servicio del tipo *Reparación
  en garantía*.
- **Después de una reparación en garantía** – *Garantía rechazada* quita la garantía del activo; con *Reemplazado*, el activo nuevo
  asume las garantías del antiguo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Supply Chain Manager**, **AI - Maintenance Manager**, **AI - Asset Insider Manager** | crean y cambian garantías |
| Proveedor de servicios de garantía | la empresa que da la garantía y repara con cargo a ella; es un registro de empresa, no un usuario |

## En detalle: las condiciones {#details}

### Proveedor de servicios de garantía {#provider}

La empresa que da la garantía y se ocupa de las reparaciones en garantía. A menudo es el proveedor, pero también puede ser el
fabricante o una empresa de reparaciones. No se puede cambiar después de guardar.

El activo tiene su propio **Proveedor de servicios de garantía**, en su pestaña **Garantía**. Una reparación en garantía va a esa
empresa, así que mantenga los dos iguales.

### Tipo de garantía {#type}

- *Principal* – la garantía original que viene con el activo. Siempre tiene una duración y una descripción.
- *Extensión* – algo que se añade después: más tiempo, más cobertura o las dos cosas. **Duración** y **Cobertura** dicen entonces qué
  añade.

No se puede cambiar después de guardar.

### Duración y Cobertura {#extension}

Estas dos se muestran solo en una extensión:

- **Duración** – *Sí* cuando la extensión tiene su propia duración; entonces **Duración de la garantía (en meses)** es obligatoria.
- **Cobertura** – *Sí* cuando la extensión tiene sus propias condiciones; descríbalas en **Descripción**.

Una extensión que solo añade cobertura, por ejemplo daños accidentales, tiene **Duración** en *No*.

### Duración de la garantía (en meses) {#duration}

Cuánto dura la garantía, en meses: 36 para tres años. En una garantía de un pedido de compra viene del artículo del pedido. No se puede
cambiar después de guardar.

### Descripción {#description}

Qué cubre la garantía y qué no, en pocas palabras: piezas, mano de obra, servicio in situ, exclusiones. Admite hasta 100 caracteres;
guarde las condiciones completas en el documento.

### Documentos {#documents}

Guarde el certificado de garantía con el registro: súbalo a **Documento de garantía**, o ponga un enlace en **URL del documento de
garantía** cuando esté guardado en otro sitio (SharePoint, el portal del proveedor).

## En detalle: las fechas de garantía del activo {#asset-warranty}

### Inicio de garantía {#start}

El día en que empieza la garantía en este activo. En los activos recibidos en un pedido de compra es el día de la recepción. Los activos
de una misma garantía pueden tener fechas de inicio distintas, por ejemplo cuando se entregaron por partes.

### Fin de garantía y Días de garantía restantes {#end}

Los dos se calculan: el fin es el inicio más la duración, y los días restantes cuentan los días hasta él. **Tiene garantía** es *Sí*
mientras la garantía está vigente. Cuando el inicio o la duración están vacíos, el activo cuenta como fuera de garantía.

### Una extensión y las fechas del activo {#extension-dates}

Vincular una extensión a un activo no cambia las fechas del activo. Para contar el tiempo adicional, cambie la **Duración de la garantía
(en meses)** del activo a la duración completa: 36 meses más una extensión de 24 meses son 60.

### Activos reemplazados {#replaced}

Cuando una reparación en garantía termina con *Reemplazado*, el activo nuevo asume las garantías y el inicio de garantía del antiguo.
La garantía no empieza de nuevo.

## En detalle: costes y fin de una garantía {#end-details}

### Costes {#costs}

La pestaña **Costes** muestra los costes registrados contra la garantía, por ejemplo el precio de una extensión.

### Desactivar una garantía {#deactivate}

Cuando una garantía ha terminado y ya no quiere verla en las listas activas, seleccione **Desactivar**. Pasa a **Garantías
inactivas** y conserva su historial.

Desactivar una garantía no cambia las fechas de sus activos.

## Guías {#guides}

- [Guía de garantías](../guides/warranties/index.md){#ai-warranty-warranties-guide}
