---
title: Empresas
keys: [account]
area: master-data
order: 20
source-hash: fb7b8f450817
shape: setup
---

Las empresas son sus propias entidades jurídicas y las organizaciones con las que trabaja: proveedores, proveedores de servicios,
clientes, socios. Ábralas desde **Partes interesadas → Empresas**.

## Para qué sirve {#purpose}

El registro de una empresa se usa en los dos lados de su trabajo con los activos. Sus propias empresas dicen de quién son los
activos, las ubicaciones y las personas. Las demás dicen quién le vende un activo, quién lo repara, quién lo transporta y quién se
lo compra o alquila a usted.

Usos típicos:

- **Un grupo de empresas** – cada entidad jurídica es una empresa con sus propias ubicaciones, así que puede distinguir de quién es
  cada activo.
- **Proveedores** – la empresa a la que compra portátiles o vehículos, en cada orden de compra y en los activos que vinieron de
  ella.
- **Proveedores de servicios** – la empresa que repara su SAI en garantía.
- **Clientes** – la empresa que compra equipos usados o le alquila un activo.

Cree una empresa una vez y úsela en todas partes. **AI - Asset Insider Manager** y **AI - Master Data Manager** crean y cambian las
empresas. Paso a paso: [Añadir sus empresas](../guides/master-data/index.md#companies).

## A qué afecta {#effects}

- **Activos** – cada [activo](ai_asset.md#company) tiene una empresa. Sigue a la ubicación o al responsable del activo, así que la
  deciden las empresas que fija en las [ubicaciones](ai_location.md#company) y las [personas](contact.md#company).
- **Compras** – el proveedor de una [orden de compra](ai_purchaseorder.md) es una empresa y se copia a los activos recibidos.
- **Reparaciones** – mientras un activo está fuera con una [orden de servicio](ai_serviceorder.md), su empresa es el proveedor de
  servicios.
- **Garantías** – una [garantía](ai_warranty.md#provider) indica la empresa que presta el servicio.
- **Personas** – el tipo de la empresa decide si sus personas son internas o externas.

## En detalle: la empresa {#details}

### Empresa y Tipo de empresa {#create}

**Empresa** es el nombre. **Tipo de empresa** dice qué es la empresa para usted:

| Tipo de empresa | Úselo para |
|---|---|
| *Interno* | sus propias entidades jurídicas. Sus personas se listan como internas; todas las demás, como externas |
| *Proveedor* | a quién compra |
| *Proveedor de servicio* | quién repara y mantiene. La empresa se lista además entre los proveedores de servicios |
| *Empresa logística* | quién transporta. La empresa se lista además entre los proveedores de logística |
| *OEM* | quién fabrica los equipos |
| *Cliente* | quién le compra o alquila |
| *Socio*, *Otros* | todos los demás |

Una empresa tiene un solo tipo. Cuando un proveedor también repara, elija el papel por el que necesita encontrarlo.

### ID fiscal/IVA {#vat}

El **ID fiscal/IVA** debe ser único: dos empresas no pueden tener el mismo. Si se rechaza, la empresa ya existe; use ese registro en
lugar de un segundo.

### Calificación de cuenta {#rating}

Su propia opinión sobre la empresa, de *Valor predeterminado* (1, la más baja) a *5 – Excelente*. Acuerden qué significan los
valores, por ejemplo entrega a tiempo y calidad, para que la calificación ayude al próximo comprador.

### Empresa Matriz {#parent}

**Empresa Matriz** crea un árbol de empresas, por ejemplo un holding con sus filiales; seleccione **Jerarquía** para verlo en el
[Explorador de jerarquías](hierarchy-explorer.md). Allí ve los activos de una empresa y el total con las empresas que tiene debajo.

El árbol sirve para tener una visión general. No da acceso a nadie: quién ve un activo depende de la unidad de negocio de su
[ubicación](ai_location.md#business-unit).

### Contacto principal {#primary-person}

La persona a la que llama primero en esta empresa. Sus datos se muestran en el formulario.

### Dirección y Sitio web {#address}

Dónde está la empresa y dónde encontrarla en línea. Cada una de sus [ubicaciones](ai_location.md#address) tiene su propia dirección.

## En detalle: el formulario de la empresa {#form}

### Ubicaciones y Personas {#locations-people}

Las [ubicaciones](ai_location.md) y las [personas](contact.md) de la empresa. Una persona pertenece a una empresa por el campo
**Empresa** de la persona.

### Activos asociados y Artículos asociados {#associated}

Lo que tiene la empresa. En un proveedor de servicios, esto incluye los activos que están allí ahora en reparación.

### Parámetros {#parameters}

Los valores de los [parámetros personalizados](ai_parameter.md) de la empresa, por ejemplo un número de contrato o un nivel de
servicio. Una empresa nueva recibe los parámetros configurados para aplicarse a las empresas nuevas.

### Mapa {#map}

Las ubicaciones y los activos de la empresa en el [mapa](asset-insider-map.md).

### Vistas {#views}

La lista muestra todas las empresas. Otras vistas muestran solo proveedores, proveedores de servicios, proveedores de logística o
empresas internas, según su **Tipo de empresa**. Una empresa que falta en una de ellas tiene otro tipo.

## Guías {#guides}

- [Guía de datos maestros](../guides/master-data/index.md){#account-master-data-guide}
