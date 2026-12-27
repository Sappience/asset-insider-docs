---
title: Ubicaciones
keys: [ai_location]
area: master-data
order: 30
source-hash: 7b2509356db4
shape: setup
---

Una ubicación es un lugar donde se guardan activos y artículos: un emplazamiento, un edificio, un almacén, una sala. Abra las
ubicaciones desde **Partes interesadas → Ubicaciones**.

## Para qué sirve {#purpose}

Las ubicaciones responden a la pregunta *dónde está*, y de la respuesta depende mucho más. La ubicación de un activo decide quién lo
ve, quién aprueba sus órdenes, qué criticidad tiene y dónde aparece en el mapa. El inventario se cuenta por ubicación, los activos
se mueven de una ubicación a otra y las verificaciones de inventario se hacen ubicación por ubicación.

Usos típicos:

- **Oficinas y edificios** – una sede central con sus plantas y salas, para encontrar una impresora sin tener que llamar por
  teléfono.
- **Almacenes y depósitos** – cada uno tiene su propio inventario y su propia persona responsable.
- **Vehículos y otros lugares móviles** – una furgoneta de servicio que lleva herramientas y piezas es a la vez una ubicación y un
  activo.
- **Etapas en lugar de sitios** – una ubicación *En reparación* o *Para vender* reúne los activos que esperan lo mismo.

**AI - Asset Insider Manager** y **AI - Master Data Manager** crean y cambian las ubicaciones. Paso a paso:
[Construir el árbol de ubicaciones](../guides/master-data/index.md#locations).

## A qué afecta {#effects}

- **Quién ve los activos, los artículos y las órdenes** – toman la [unidad de negocio](#business-unit) de la ubicación.
- **Dónde quedan los activos recibidos** – un activo recibido en la ubicación recibe su empresa, sus coordenadas y su unidad de
  negocio. Si viene de una orden de compra, recibe además la **Persona principal** de la ubicación como responsable.
- **Aprobaciones** – una [política de aprobación](ai_approvalpolicy.md#matching) para la ubicación va antes que una general.
- **Criticidad** – la calificación de un activo depende de su ubicación y su categoría. Vea
  [Matriz de criticidad](criticality-matrix.md#matching).
- **Mantenimiento** – los [planes de mantenimiento](maintenance-plan.md) se pueden hacer para ubicaciones igual que para activos.
- **Qué se puede entregar** – una persona recibe [equipos](contact.md#equipment) solo de las ubicaciones a las que está vinculada.

## En detalle: qué es una ubicación {#details}

### Ubicación y Código de ubicación {#create}

El nombre y, si quiere, su propio código. Los nombres de salas y plantas se repiten de un edificio a otro, así que un código como
*HQ-02-114* identifica una ubicación con claridad en las listas y las búsquedas. Puede buscar por ambos.

### Comportamiento de ubicación {#behavior}

- *Físico* – un lugar real.
- *Funcional* – un papel, por ejemplo *En reparación*. Úselo cuando importa para qué están allí los activos, no dónde se
  encuentran.

### Tipo de ubicación {#type}

Qué clase de lugar es: *Planta de producción*, *Obra*, *Almacén*, *Tienda*, *Oficina*, *Estacionamiento de oficina*, *Espacio
compartido de oficina*, *Sala*, *Sala de servidores*, *Instalación* u *Otros*. Sirve para encontrar y agrupar: puede buscar por él y
filtrar con él el [Explorador de jerarquías](hierarchy-explorer.md).

### Empresa {#company}

La [empresa](account.md) a la que pertenece la ubicación. Un activo que se recibe o se transfiere aquí recibe esta empresa, así que
la elección decide también en los libros de qué empresa aparece el activo.

### Persona principal {#primary-person}

La [persona](contact.md) responsable de la ubicación. Es obligatoria, porque Asset Insider necesita un nombre cuando no se conoce a
nadie más:

- los activos recibidos de una orden de compra reciben a esta persona como **Responsable**;
- una [verificación de inventario](ai_inventorycheck.md) nueva de la ubicación empieza con esta persona.

Elija a alguien que esté de verdad allí. Cuando la persona se vaya, cámbiela primero aquí y después entregue los activos de los que
es responsable.

### Dirección, teléfono y correo electrónico {#address}

Dónde está la ubicación y cómo comunicarse con ella, para entregas y visitas.

## En detalle: el árbol y el mapa {#tree-map}

### Árbol de ubicaciones {#hierarchy}

**Ubicación principal** crea un árbol, por ejemplo *Emplazamiento → Edificio → Planta → Sala*. **Ubicaciones secundarias** lista
las que hay debajo. Seleccione **Jerarquía** para ver el árbol en el [Explorador de jerarquías](hierarchy-explorer.md), con el
número de activos en cada nivel.

Llegue a la profundidad con la que de verdad se buscan las cosas. Si nadie puede decir en qué sala está un activo, quédese en la
planta.

La criticidad de un activo depende de su ubicación, así que mover una ubicación a otro padre la recalcula para los activos que hay
en ella, cuando hay una matriz de criticidad activa. Los activos y el inventario se quedan en su propia ubicación: se mueven con
ella en el árbol.

### Coordenadas {#coordinates}

Introduzca **Latitud** y **Longitud** para situar la ubicación en el [mapa](asset-insider-map.md); no se buscan a partir de la
dirección. Los activos sin coordenadas propias se muestran en la posición de su ubicación, y los activos recibidos en la ubicación
toman sus coordenadas.

## En detalle: unidad de negocio {#business-unit-details}

### Unidad de negocio {#business-unit}

La unidad de negocio de la ubicación decide quién la ve. Los activos de la ubicación toman la misma unidad de negocio, de modo que
las personas de esa unidad de negocio también los ven. Lo mismo vale para su inventario y para las órdenes de la ubicación, por
ejemplo órdenes de transferencia, órdenes de compra, verificaciones de inventario y órdenes de trabajo. Cuando un activo pasa a una
ubicación de otra unidad de negocio, pasa a esa unidad de negocio.

Elija la **Unidad de negocio** al crear la ubicación: en una ubicación guardada el campo es de solo lectura. Vea
[Unidades de negocio](systemuser.md#business-units).

## En detalle: una ubicación que también es un activo {#location-asset}

### Es un activo {#is-asset}

Marque **Es un activo** cuando el lugar se gestiona en sí mismo como un activo, por ejemplo un edificio con su propio
mantenimiento. La ubicación y el activo quedan entonces vinculados uno a uno; desmarque la casilla para quitar el vínculo.

- **Activo** es obligatorio e indica el activo. El activo se marca como ubicación automáticamente: vea
  [Es ubicación](ai_asset.md#is-location).
- Si elige un activo que estaba vinculado a otra ubicación, esa ubicación pierde su vínculo.
- Al desmarcar la casilla se pide confirmación.

Los dos registros conservan sus propias funciones: los activos y el inventario se guardan *en la ubicación*; el valor, la garantía,
los costes y las órdenes de trabajo pertenecen *al activo*. La vista *La ubicación es un activo* las lista.

## En detalle: el formulario de la ubicación {#form}

### Personas {#people}

Las personas vinculadas a la ubicación. El vínculo decide qué se les puede dar como equipo y qué activos les puede asignar una acción
rápida. Vea [Ubicaciones de una persona](contact.md#locations).

### Políticas de aprobación y Órdenes de compra {#policies-orders}

**Políticas de aprobación** lista las políticas hechas para esta ubicación. **Órdenes de compra** lista las órdenes enviadas aquí.

### Activos asociados y Artículos asociados {#associated}

Lo que hay en la ubicación. Las listas muestran solo lo que está registrado aquí, no en las ubicaciones de debajo. Para el total con
todo lo que hay debajo, use el [Explorador de jerarquías](hierarchy-explorer.md).

### Parámetros {#parameters}

Los valores de los [parámetros personalizados](ai_parameter.md) de la ubicación, por ejemplo su superficie o su número de puestos de
trabajo. Una ubicación nueva recibe los parámetros configurados para aplicarse a las ubicaciones nuevas.

### MPP {#ppm}

Los [planes de mantenimiento](enrollments.md) en los que está inscrita la ubicación, por ejemplo una inspección anual de seguridad
contra incendios.

### Garantía {#warranty}

Para un lugar que tiene su propia garantía, por ejemplo un edificio nuevo: el inicio, la duración, el fin y los días restantes, el
**Proveedor de servicios de garantía** y los acuerdos. Funciona como en un activo: vea [Garantías](ai_warranty.md#coverage).

### Mapa {#map}

La ubicación y sus activos en el [mapa](asset-insider-map.md).

## Guías {#guides}

- [Guía de datos maestros](../guides/master-data/index.md){#ai-location-master-data-guide}
