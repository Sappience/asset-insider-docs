---
title: Categorías y grupos
keys: [ai_group, ai_category]
area: master-data
order: 10
source-hash: b0bdf3d6f06c
shape: setup
---

Las categorías y los grupos clasifican lo que usted gestiona. Ábralos desde **Activos → Categorías** y **Activos → Grupos**.

## Para qué sirve {#purpose}

Una **categoría** es una clase amplia (por ejemplo, *Vehículos*); un **grupo** es un tipo de cosa dentro de ella (por ejemplo,
*Furgoneta de reparto X200*). Cada activo y cada artículo pertenece a un grupo, y cada grupo pertenece a una categoría.

Son más que etiquetas. Lo que configura una vez en una categoría o en un grupo se aplica a todo lo que contiene: qué parámetros
tiene un activo, qué criticidad tiene, qué fallos se pueden notificar, quién aprueba su compra, cómo se mantiene. Con buenas
categorías y grupos, un activo nuevo queda bien configurado en el momento en que se elige su grupo.

Usos típicos:

- **Equipos estándar** – el grupo *Portátil 14"* contiene la foto, el precio, el proveedor y la garantía del modelo. Cada compra
  empieza con los valores correctos.
- **Reglas distintas para clases distintas** – los vehículos necesitan un kilometraje y una fecha de inspección; los edificios, una
  superficie. Cada categoría aporta sus propios parámetros.
- **Informes** – los costes, los fallos y el inventario se comparan por categoría y después por grupo.
- **Inventario** – los filtros, los cables y los taladros son grupos de artículos, con su unidad de medida.

**AI - Asset Insider Manager** y **AI - Master Data Manager** crean y cambian las categorías y los grupos. Paso a paso:
[Configurar categorías y grupos](../guides/master-data/index.md#categories).

## A qué afecta {#effects}

### Qué reciben los activos de su grupo y su categoría {#inheritance}

- **Parámetros** – un activo nuevo, o un activo movido a otro grupo, recibe los parámetros configurados para su grupo y su
  categoría, con sus valores predeterminados. La configuración del grupo prevalece sobre la de la categoría. Vea
  [Parámetros](ai_parameter.md#groups-categories).
- **Criticidad** – de la categoría (y de la ubicación). Vea [Matriz de criticidad](criticality-matrix.md#matching).
- **Planes de mantenimiento** – los planes configurados para un grupo o una categoría pueden aplicarse a sus activos nuevos. Vea
  [Planes de mantenimiento](maintenance-plan.md#enrollment-setup-section).
- **Foto y descripción** – un activo recibido de una orden de compra recibe la foto del grupo y su **Descripción OEM**.

### Qué reciben las órdenes y los artículos del grupo {#order-defaults}

| Del grupo | Pasa a |
|---|---|
| **Nombre OEM** | el nombre de los artículos nuevos y de las líneas de orden de compra y de arrendamiento/alquiler |
| **Precio unitario** | los artículos nuevos y las líneas de órdenes de compra, solicitudes de activos y presupuestos, como sugerencia |
| **Proveedor de servicios de garantía**, **Duración de la garantía predeterminada (en meses)** | las líneas de orden de compra y de arrendamiento/alquiler, como sugerencia |
| **Tipo de artículo**, **Unidad de medida**, **Número interno** | los [artículos](ai_item.md) nuevos |

Una sugerencia se puede cambiar en la orden. Cambiar el grupo más tarde no cambia las órdenes ni los artículos que ya existen.

## En detalle: categorías {#categories}

### Categoría, Código de categoría y Descripción {#category-name}

El nombre, su propio código corto y una explicación de lo que entra aquí. La descripción ayuda a quienes eligen una categoría para
un grupo nuevo.

### Categoría principal {#parent-category}

**Categoría principal** crea un árbol de categorías, por ejemplo *Equipos informáticos → Ordenadores → Portátiles*; **Categorías
secundarias** lista las que hay debajo. Seleccione **Jerarquía** para ver el árbol en el
[Explorador de jerarquías](hierarchy-explorer.md).

Haga el árbol tan profundo como difieran sus reglas. Un nivel sin reglas, informes ni responsabilidades propias solo añade clics.

La criticidad de un activo se calcula a partir de su categoría y su ubicación; mover una categoría a otro padre la recalcula para
los activos que hay debajo, cuando hay una [matriz de criticidad](criticality-matrix.md) activa.

### Qué se configura por categoría {#category-setup}

El formulario de la categoría reúne además lo que se configura por categoría, y lista sus activos y artículos:

| En el formulario | Qué hace |
|---|---|
| **Grupos** | los grupos de la categoría |
| **Parámetros** | los [parámetros personalizados](ai_parameter.md) que reciben sus activos |
| **Tipos de fallo** | qué puede fallar en sus activos; se usa en los informes de fallos y en las [órdenes de trabajo](ai_workorder.md#failure-type) |
| **Centros de P&L**, **Tipos de transacción** | cómo se clasifican sus costes e ingresos. Vea [Costes e ingresos](ai_cost.md#setup) |
| **Configuración de costes** | la clasificación que se usa para los costes registrados automáticamente. Vea [Configuración de costes](ai_cost.md#cost-setup) |
| **Políticas de aprobación** | quién aprueba las transacciones con sus activos. Vea [Políticas de aprobación](ai_approvalpolicy.md#matching) |

### Vistas de categorías {#category-views}

La lista muestra todas las categorías activas. Cambie a las categorías principales para ver solo la parte superior del árbol: las
que no tienen padre.

## En detalle: grupos {#groups}

### Tipo de grupo {#group-type}

La primera decisión para un grupo:

- *Activos* – el grupo describe activos: cosas que controla una a una, cada una con su propia ubicación, su responsable y su
  historial.
- *Artículos* – el grupo describe piezas de repuesto, consumibles o herramientas que se guardan en inventario y se cuentan.

Pregúntese si importa *cuál* es. En un portátil, sí; en una caja de tornillos solo cuenta el número.

**Tipo de grupo** y **Tipo de artículo** no se pueden cambiar después de crear el grupo. El tipo decide además qué campos y pestañas
muestra el formulario.

### Tipo de artículo y Unidad de medida {#item-type}

En los grupos de artículos, ambos son obligatorios.

| Tipo de artículo | Para |
|---|---|
| *Repuestos* | piezas que se montan en un activo durante una reparación |
| *Consumibles* | cosas que se gastan, por ejemplo aceite o papel |
| *Herramientas* | cosas que se entregan y vuelven. Solo las herramientas se pueden acoplar a un [activo](ai_asset.md#attached-tools) o dar a una [persona](contact.md#equipment) |

**Unidad de medida** es cómo se cuenta el inventario, por ejemplo en piezas o litros.

### Categoría de un grupo {#group-category}

Cada grupo pertenece a una **Categoría**. En un activo solo se ofrecen los grupos de la categoría elegida, así que un grupo en la
categoría equivocada no se encuentra donde se le busca.

### Código de grupo y Foto de grupo {#group-photo}

**Código de grupo** es su propio código corto.

La foto de un grupo se copia a los activos del grupo que no tienen foto propia. Esto ocurre cuando añade o cambia la foto del grupo,
y cuando se reciben activos de una orden de compra. Los activos con foto propia la conservan.

### Fabricante {#oem}

**OEM**, **Nombre OEM** y **Descripción OEM** dicen quién lo fabrica y cómo lo llama el fabricante. En los grupos de artículos se
llaman **Fabricante**, **Nombre del fabricante** y **Descripción del fabricante**.

Escriba el nombre tal como quiere leerlo en las órdenes: los artículos nuevos, las líneas de orden de compra y las líneas de
arrendamiento/alquiler toman ese nombre.

### Precio unitario {#unit-price}

Lo que suele costar una pieza. Se sugiere allí donde hace falta un precio (vea
[Qué reciben las órdenes y los artículos del grupo](#order-defaults)), de modo que los presupuestos y las solicitudes parten de un
importe realista. No es el precio de los activos que ya tiene: cada activo conserva su propio **Precio de compra**.

### Garantía predeterminada {#default-warranty}

Para grupos de activos. **Proveedor de servicios de garantía** es la empresa que repara en garantía; **Duración de la garantía
predeterminada (en meses)**, cuánto suele durar la garantía. Ambos se sugieren en las líneas nuevas de orden de compra y de
arrendamiento/alquiler, y desde allí llegan al activo. Vea [Garantías](ai_warranty.md#from-purchase-orders).

### Proveedores {#vendors}

Las empresas que lo suministran. Mantenga la lista completa, para que los compradores vean dónde se puede comprar el grupo.

### Productos compatibles {#compatible-products}

Otros grupos que funcionan con él, por ejemplo la base de conexión de un portátil. Para grupos de activos.

### Parámetros de un grupo {#group-parameters}

Los [parámetros personalizados](ai_parameter.md) que reciben sus activos. Configure en el grupo lo que es propio de este tipo de
cosa, y en la categoría lo que comparten todos sus grupos. Para grupos de activos.

### Activos asociados y Artículos asociados {#associated}

Lo que pertenece al grupo: sus activos o sus artículos en inventario, según el tipo de grupo. Las vistas *Grupos de activos* y
*Grupos de artículos* dividen la lista de grupos de la misma manera.

## Guías {#guides}

- [Guía de datos maestros](../guides/master-data/index.md){#ai-group-master-data-guide}
