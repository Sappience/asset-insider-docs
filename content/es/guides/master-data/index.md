---
title: Guía de datos maestros
area: master-data
order: 10
source-hash: 62985825c6af
---

Esta guía es para el administrador que configura los datos maestros que usa todo lo demás en Asset Insider: las
[empresas](../../topics/account.md), las [personas](../../topics/contact.md), las [ubicaciones](../../topics/ai_location.md) y
su árbol, y las [categorías y grupos](../../topics/ai_group.md) que ordenan los activos y los elementos. Los activos, los
elementos, las transferencias y las órdenes de trabajo apuntan a estos registros, así que configúrelos primero y en este orden.

## Antes de empezar {#before}

- Necesita permiso para crear empresas, personas, ubicaciones, categorías y grupos. Para vincular personas con usuarios hace falta
  el rol *System Administrator* o *AI - Asset Insider Manager*.
- Configure primero los **Roles** en el área **Configuración**: cada persona necesita un **Rol principal**. Consulte
  [Encontrar los ajustes](../administration/index.md#settings-area).
- Haga un esbozo en papel de su árbol de ubicaciones, por ejemplo *Sucursal → Planta de oficinas → Sala de servidores*, y de sus
  categorías, por ejemplo *Flota y equipos → Vehículos → Camiones y remolques*.
- Pregunte a TI a qué unidad de negocio pertenece cada emplazamiento: la unidad de negocio de una ubicación decide quién la ve a
  ella y a sus activos. Consulte [Unidades de negocio](../../topics/systemuser.md#business-units).

## El orden de la configuración {#order}

| Paso | Por qué primero |
|---|---|
| 1. [Empresas](#companies) | las ubicaciones y las personas pertenecen a una empresa |
| 2. [Personas](#people) | cada ubicación necesita una persona en **Contacto principal** |
| 3. [Ubicaciones](#locations) | los activos y los elementos se guardan en una ubicación |
| 4. [Categorías y grupos](#categories) | cada activo y cada elemento pertenecen a un grupo |

También puede añadir sobre la marcha una empresa o una persona que falte: en una búsqueda, seleccione **+ Nuevo**.

## Añadir sus empresas {#companies}

Empiece por su propia organización y siga con los proveedores, los proveedores de servicios y las empresas de logística con las
que trabaja.

1. En el **Menú principal**, abra **Partes interesadas → Empresas** y seleccione **Nuevo**.

   ![La lista de empresas](img/companies.png)

2. Rellene **Empresa** (el nombre) y **Tipo de empresa**, por ejemplo *Interno* para su propia organización o *Proveedor*.
3. Si quiere, añada el **ID fiscal/IVA**, la **Empresa Matriz**, el **Contacto principal**, la dirección y el **Sitio web**. El
   **ID fiscal/IVA** debe ser único.
4. Seleccione **Guardar**.

La empresa guardada muestra sus **Ubicaciones** y sus personas (en la lista con el título **Casos**); las pestañas muestran sus
**Activos asociados**, sus **Artículos asociados** y el **Mapa**.

![Una empresa con sus ubicaciones y sus personas](img/company.png)

Un grupo de empresas es un árbol: rellene **Empresa Matriz** en cada filial. Más en [Empresas](../../topics/account.md).

## Añadir las personas {#people}

Las personas son todos los que trabajan con sus activos: técnicos, responsables, solicitantes y las personas de contacto en sus
proveedores. Una persona no necesita ser usuario de la aplicación.

1. Abra **Partes interesadas → Personas** y seleccione **Nuevo**.
2. Rellene **Nombre de pila**, **Apellidos** y **Rol principal**, por ejemplo *Branch Manager*.
3. Rellene **Empresa** y **Correo electrónico**; si quiere, **Teléfono**, la dirección y **Gerente**.
4. Seleccione **Guardar**. El **Rol principal** se añade a los **Roles** de la persona; añada allí más roles cuando la persona
   tenga más de un trabajo.

![Una persona con rol principal, empresa, gerente, usuario del sistema y roles](img/person.png)

Cuando la persona usa la aplicación, vincúlela con su usuario en **Usuario preferido**: los activos de los que es responsable
pasan entonces a ser propiedad de ese usuario. Para vincular muchas personas a la vez, selecciónelas en la lista **Personas** y
elija **Usuario asociado**. Cada persona se vincula con el usuario cuyo nombre de inicio de sesión es el **Correo electrónico**
de la persona; el resultado indica a quién no se pudo vincular.
<!-- CHECK: Associate User matches the email to the user's domainname (sign-in name), not to the user's primary email. -->

Más en [Personas](../../topics/contact.md).

## Construir el árbol de ubicaciones {#locations}

Cree las ubicaciones de arriba abajo, para que cada una pueda indicar su ubicación superior.

1. Abra **Partes interesadas → Ubicaciones** y seleccione **Nuevo**.
2. Rellene:
   - **Ubicación** (el nombre) y, si quiere, un **Código de ubicación**, por ejemplo *KTA-011-WH*;
   - **Empresa**: normalmente su propia organización;
   - **Comportamiento de ubicación**: *Físico* para un lugar real, *Funcional* para una función como *En reparación*;
   - **Tipo de ubicación**: por ejemplo *Oficina*, *Almacén* o *Sala de servidores*;
   - **Contacto principal**: la persona responsable.
3. Para cada ubicación por debajo del nivel superior, elija la **Ubicación principal** (la ubicación de la que depende).
4. Añada la dirección, y la **Latitud** y la **Longitud** para situar la ubicación en el
   [mapa](../../topics/asset-insider-map.md). No se obtienen a partir de la dirección.
5. Seleccione **Guardar**.

![Un almacén con su ubicación principal y sus ubicaciones dependientes](img/location.png)

La lista con el título **Ubicaciones secundarias** del formulario muestra las ubicaciones que dependen de esta. Para ver el árbol completo,
seleccione **Jerarquía**: el [Explorador de jerarquías](../../topics/hierarchy-explorer.md) muestra la ubicación con todo lo que
tiene por encima y por debajo. Allí también puede mover una ubicación a otra ubicación superior con **Cambiar padre…**.

![El árbol de ubicaciones en el Explorador de jerarquías](img/location-hierarchy.png)

**Unidad de negocio** muestra a qué unidad de negocio pertenece la ubicación; los activos de la ubicación toman la misma unidad de
negocio.
<!-- CHECK: how an admin changes a location's business unit (field is read-only on the form – by assigning the location?). -->

Cuando el lugar se gestiona a su vez como un activo, por ejemplo un edificio con su propio mantenimiento, marque **Es un activo**
y elija el **Activo**. Más en [Ubicaciones](../../topics/ai_location.md).

## Configurar categorías y grupos {#categories}

Las categorías son las clases amplias; los grupos, los tipos de cosas dentro de ellas. Cada activo y cada elemento pertenecen a un
grupo, y cada grupo a una categoría.

1. Abra **Activos → Categorías** y seleccione **Nuevo**.
2. Rellene **Categoría** y, si quiere, **Código de categoría** y **Descripción**.
3. Para una subcategoría, elija la **Categoría principal** (la categoría de la que depende).
4. Seleccione **Guardar**. Repita hasta completar su árbol de categorías.

![Una categoría con su categoría principal y sus grupos](img/category.png)

El formulario de la categoría también reúne lo que configura por categoría, por ejemplo sus **Parámetros**, sus **Tipos de
fallo** y sus **Políticas de aprobación**.

### Añadir los grupos {#groups}

1. Abra **Activos → Grupos** y seleccione **Nuevo**.
2. Rellene **Grupo** y **Categoría**.
3. Elija el **Tipo de grupo**:
   - *Activos*: para cosas que sigue una a una, por ejemplo un modelo de camión;
   - *Elementos*: para repuestos, consumibles y herramientas en existencias; luego elija el **Tipo de artículo** (*Repuestos*,
     *Consumibles* o *Herramientas*) y la **Unidad de medida**.
4. Si quiere, añada **Código de grupo**, **Foto de grupo**, los datos del fabricante (**Nombre OEM**, **Descripción OEM**),
   **Precio unitario**, el **Proveedor de servicios de garantía** y la **Duración de la garantía predeterminada (en meses)**.
5. Seleccione **Guardar**. **Tipo de grupo** y **Tipo de artículo** ya no se pueden cambiar después.

![Un grupo de elementos: tipo de grupo, tipo de elemento, unidad de medida y categoría](img/group.png)

En un grupo de activos, añada los **Parámetros** que reciben sus activos y los productos compatibles; otra lista muestra las
empresas que suministran el grupo. Las dos listas llevan el título **Cuentas**. Lo que los activos toman de su grupo y de su
categoría está en [Categorías y grupos](../../topics/ai_group.md#inheritance).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Una ubicación no se puede guardar: **Contacto principal** es obligatorio | Añada primero la persona (consulte [Añadir las personas](#people)) o seleccione **+ Nuevo** en la búsqueda. |
| Una persona no se puede guardar: **Rol principal** es obligatorio | Falta el rol. Añádalo en **Roles**, en el área **Configuración**. |
| Se rechaza el **ID fiscal/IVA** | Otra empresa ya lo tiene. Busque esa empresa: puede ser un duplicado. |
| Falta una ubicación en el árbol | Su **Ubicación principal** está vacía o es incorrecta. Corríjala en el formulario o con **Cambiar padre…** en el Explorador de jerarquías. |
| Un registro aparece marcado con **Bucle** en el Explorador de jerarquías | Es antecesor de sí mismo. Asígnele otra ubicación superior. |
| **Tipo de grupo** o **Tipo de artículo** incorrecto | No se pueden cambiar. Cree un grupo nuevo, mueva a él los activos o los elementos y desactive el grupo antiguo. |
| **Usuario asociado** informa de personas que no pudo vincular | Compruebe que el **Correo electrónico** de la persona es el nombre de inicio de sesión del usuario, o rellene **Usuario preferido** a mano. |
| Los usuarios no ven una ubicación o sus activos | La ubicación está en otra unidad de negocio. Consulte [Unidades de negocio](../../topics/systemuser.md#business-units). |
