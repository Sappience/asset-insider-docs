---
title: Categorías y grupos
keys: [ai_group, ai_category]
area: master-data
order: 10
source-hash: 9d4921b65f5b
---

Las categorías y los grupos clasifican lo que usted gestiona. Una **categoría** es una clase amplia (por ejemplo, *Vehículos*); un
**grupo** es un tipo de cosa dentro de ella (por ejemplo, *Furgoneta de reparto X200*). Cada activo y cada artículo pertenece a un
grupo, y cada grupo pertenece a una categoría. Ábralos desde **Activos → Categorías** y **Activos → Grupos**.

## Categorías {#categories}

- **Categoría**, **Código de categoría** y **Descripción**.
- **Categoría principal** crea un árbol de categorías; **Categorías secundarias** lista las que hay debajo.

El formulario de la categoría reúne además lo que se configura por categoría: sus **Grupos**, **Parámetros**,
**Tipos de fallo**, **Centros de P&L**, **Tipos de transacción**, **Políticas de aprobación** y **Configuración de costes**, y
lista sus activos y artículos.

La criticidad de un activo se calcula a partir de su categoría y su ubicación; mover una categoría a otro padre la recalcula para
los activos que hay debajo.

## Grupos {#groups}

1. Abra **Grupos** y seleccione **Nuevo**.
2. Rellene **Grupo**, **Categoría** y **Tipo de grupo**:
   - *Activos* – el grupo describe activos;
   - *Elementos* – el grupo describe piezas de repuesto, consumibles o herramientas que se guardan en inventario; elija el
     **Tipo de artículo** y la **Unidad de medida**.
3. Si quiere, añada **Código de grupo**, **Foto de grupo**, el fabricante (**OEM**, **Nombre OEM**, **Descripción OEM**),
   **Precio unitario**, el **Proveedor de servicios de garantía** y **Duración de la garantía predeterminada (en meses)**.
4. Seleccione **Guardar**.

**Tipo de grupo** y **Tipo de artículo** no se pueden cambiar después de crear el grupo.

En el formulario del grupo:

- **Proveedores** – las empresas que lo suministran.
- **Productos compatibles** – otros grupos que funcionan con él.
- **Parámetros** – los [parámetros personalizados](ai_parameter.md) que reciben sus activos.
- **Activos asociados** o **Artículos asociados** – lo que pertenece al grupo.

La foto de un grupo se copia a los activos del grupo que no tienen foto propia.

## Qué reciben los activos de su grupo y su categoría {#inheritance}

- **Parámetros** – un activo nuevo, o un activo movido a otro grupo, recibe los parámetros configurados para su grupo y su
  categoría, con sus valores predeterminados. Vea [Parámetros](ai_parameter.md#groups-categories).
- **Criticidad** – de la categoría (y de la ubicación).
- **Planes de mantenimiento** – los planes configurados para un grupo o una categoría pueden aplicarse a sus activos nuevos.

## Guías {#guides}

- [Guía de datos maestros](../guides/master-data/index.md){#ai-group-master-data-guide}
