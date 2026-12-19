---
title: Ubicaciones
keys: [ai_location]
area: master-data
order: 30
source-hash: 355e80deaeba
---

Una ubicación es un lugar donde se guardan activos y artículos: un emplazamiento, un edificio, un almacén, una sala. Abra las
ubicaciones desde **Partes interesadas → Ubicaciones**.

## Crear una ubicación {#create}

1. Abra **Ubicaciones** y seleccione **Nuevo**.
2. Rellene:
   - **Ubicación** (el nombre) y, si quiere, **Código de ubicación**;
   - **Empresa** – la empresa a la que pertenece la ubicación;
   - **Comportamiento de ubicación** – *Físico* (un lugar real) o *Funcional* (un papel, por ejemplo *En reparación*);
   - **Tipo de ubicación** – por ejemplo *Almacén*, *Oficina*, *Sala* o *Planta de producción*;
   - **Contacto principal** – la persona responsable.
3. Si quiere, elija una **Ubicación principal** y añada la dirección, el teléfono y el correo electrónico.
4. Seleccione **Guardar**.

## Árbol de ubicaciones {#hierarchy}

**Ubicación principal** crea un árbol, por ejemplo *Emplazamiento → Edificio → Planta → Sala*. **Ubicaciones secundarias** lista
las que hay debajo. Seleccione **Jerarquía** para ver el árbol en el [Explorador de jerarquías](hierarchy-explorer.md). La
criticidad de un activo depende de su ubicación, así que mover una ubicación a otro padre la recalcula para los activos que hay en
ella.

## Coordenadas {#coordinates}

Introduzca **Latitud** y **Longitud** para situar la ubicación en el [mapa](asset-insider-map.md); no se buscan a partir de la
dirección. Los activos sin coordenadas propias se muestran en la posición de su ubicación, y los activos recibidos en la ubicación
toman sus coordenadas.

## Unidad de negocio {#business-unit}

La unidad de negocio de la ubicación decide quién la ve. Los activos de la ubicación toman la misma unidad de negocio, de modo que
las personas de esa unidad de negocio también los ven.

## Una ubicación que también es un activo {#is-asset}

Marque **Es un activo** cuando el lugar se gestiona en sí mismo como un activo, por ejemplo un edificio con su propio
mantenimiento. La ubicación y el activo quedan entonces vinculados uno a uno; desmarque la casilla para quitar el vínculo.

## En el formulario de la ubicación {#form}

- **Personas**, **Políticas de aprobación** y **Órdenes de compra** enviadas aquí.
- **Activos asociados** y **Elementos asociados** – lo que hay en la ubicación.
- Pestañas **Parámetros**, **MPP**, **Garantía** y **Mapa**.

## Guías {#guides}

- [Guía de datos maestros](../guides/master-data/index.md){#ai-location-master-data-guide}
