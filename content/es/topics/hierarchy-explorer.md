---
title: Explorador de jerarquías
keys: [hierarchy-explorer, asset-hierarchy-explorer]
area: assets
order: 40
source-hash: 5d3eaf2c7b62
---

El Explorador de jerarquías muestra un registro con todo lo que tiene por encima y por debajo, como árbol o como diagrama.
Seleccione **Jerarquía** en un activo, una empresa, una ubicación, una categoría, un grupo o una unidad de negocio: en el
formulario, o en una lista con una fila seleccionada (o ninguna).

## Para qué sirve {#purpose}

Un formulario muestra un registro y una lista muestra muchos, pero ninguno muestra cómo se relacionan entre sí. El Explorador de
jerarquías sí: qué máquinas forman una línea de producción, qué salas tiene un edificio, cuántos activos tiene una empresa con todas
sus filiales. También muestra dónde la estructura está mal y le permite corregirla.

## Cuándo usarlo {#use-cases}

- **¿A qué afecta un fallo?** – un SAI está *Roto*. Lo abre y ve los servidores que tiene debajo.
- **¿Cuánto hay en total?** – compara emplazamientos por los activos que tienen, con todos los edificios y salas que hay debajo.
- **¿Qué tiene este lugar o esta empresa?** – abre un edificio y exporta a Excel todos sus activos, con los de sus salas.
- **Poner orden** – activos que deberían tener un padre, una sala en la planta equivocada, una máquina cuyas partes están registradas
  en otra ubicación.
- **Reorganización** – un departamento pasa a otra empresa o unidad de negocio, y usted mueve la rama entera.

Para ver los activos según dónde están en un mapa, use el [Mapa](asset-insider-map.md). Para *mover* un activo a otro lugar, use una
[orden de transferencia](ai_transferorder.md) o una [transferencia rápida](ai_quickmove.md): cambiar el padre cambia solo la
estructura.

Cómo hacerlo, paso a paso: [Ver el lugar del activo en la jerarquía](../guides/assets/index.md#hierarchy).

## Cómo funciona {#how-it-works}

### Las jerarquías {#hierarchies}

| Abierto desde | Muestra |
|---|---|
| Activo | el árbol de activos según **Activo principal** |
| Categoría o grupo | las categorías, con sus grupos |
| Empresa | las empresas según la empresa matriz |
| Ubicación | las ubicaciones según la ubicación principal |
| Unidad de negocio | las unidades de negocio |

Abierta desde un registro, la página lo selecciona y abre la ruta hasta él. Abierta sin registro, muestra toda la jerarquía. Con más
de una fila seleccionada en una lista, le pide que seleccione una o ninguna. Los activos tienen su propia página; en la página de las
demás jerarquías se cambia de una a otra con el primer botón.

### Orientarse {#navigate}

- Cambie entre la vista de **Árbol** y la de **Diagrama**.
- Seleccione un registro para ver sus detalles y recuentos en el panel lateral.
- Las pestañas listan lo que pertenece al registro seleccionado: **Activos**, **Herramientas**, **Transacciones**, **Artículos**,
  **Personas**, **Usuarios** o **Ubicaciones**, según la jerarquía. Exporte una pestaña a Excel.

### Números propios y totales {#counts}

La mayoría de los registros muestran dos números de activos: los del propio registro y el **Total** con todo lo que hay debajo. Un
edificio con 3 activos propios y 250 en sus salas muestra ambos. Los números del árbol se actualizan con regularidad, más o menos
cada hora. Las tarjetas del panel lateral se cuentan al abrir el registro, así que los dos pueden diferir durante un rato.

Solo ve aquello a lo que tiene acceso. Cuando un número está oculto para usted, se muestra como –, y una nota lo indica.

## Qué cambia {#effects}

Mirar no cambia nada. Aquí no se pueden crear ni eliminar registros. Lo único que puede cambiar es el padre.

### Cambiar el padre {#change-parent}

Seleccione **Cambiar padre…**, o arrastre un registro sobre otro en el diagrama. Necesita permiso para cambiar ambos registros.

- Para los activos, **Solo la misma empresa** y **Solo la misma ubicación** acotan la búsqueda del nuevo padre. El activo conserva
  su propia ubicación y empresa.
- Mover una unidad de negocio pide confirmación.

Todo lo que hay debajo del registro se mueve con él. Lo demás depende de la jerarquía:

| Mueve | Qué ocurre |
|---|---|
| un activo | solo cambia su **Activo principal** |
| una categoría | se recalcula la [criticidad](criticality-matrix.md) de los activos que hay debajo, cuando hay una matriz activa |
| un grupo | recibe otra **Categoría** |
| una ubicación | se recalcula la criticidad de los activos que hay en ella, cuando hay una matriz activa |
| una empresa | solo cambia su **Empresa Matriz** |
| una unidad de negocio | quién puede ver sus registros y qué roles se aplican |

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| Todos los que pueden ver los registros | abren las jerarquías y exportan listas |
| **AI - Asset Manager**, **AI - Asset Insider Manager** | cambian el padre de los activos |
| **AI - Master Data Manager**, **AI - Asset Insider Manager** | cambian el padre de categorías, grupos, empresas y ubicaciones |
| Administradores con permiso para cambiar unidades de negocio | mueven unidades de negocio |

## En detalle: el árbol y el diagrama {#tree-chart}

### Árbol {#tree}

Una fila por registro, con sus números o estados en columnas. Úselo para comparar y para recorrer una estructura larga.
**Expandir todo** abre hasta 200 ramas a la vez; cuando hay algo abierto, el botón pasa a ser **Contraer todo**.

Las jerarquías grandes se cargan por pasos: 50 registros superiores cada vez, luego **Cargar más**, y hasta 500 registros debajo de
un padre.

### Diagrama {#chart}

Los mismos registros como tarjetas conectadas. Úselo para explicar una estructura a otros y para reorganizarla arrastrando. Puede
acercar y alejar, ajustar el diagrama a la ventana, centrar el registro seleccionado y orientarse con el pequeño mapa general. La
página recuerda, para cada jerarquía, cuál de las dos vistas usó la última vez.

### Qué muestra un activo {#asset-marks}

Un activo muestra su **Condición** y su **Disponibilidad**, y marcas para lo que conviene revisar:

| Marca | Significa |
|---|---|
| **Otra ubicación**, **Otra empresa** | el activo está en un lugar distinto al de su padre. Puede ser correcto, o puede ser una parte que se movió sin su máquina |
| no operativos debajo | en algún punto por debajo hay activos que están *Defectuoso*, *Roto* o *No reparable*, también cuando la rama está cerrada |
| herramientas acopladas | cuántas [herramientas](ai_asset.md#attached-tools) hay acopladas |

### Bucle {#loop}

Un registro que es su propio antecesor se marca como **Bucle**; corrija su padre. Ocurre, por ejemplo, cuando A es el padre de B y B
es el padre de A. La marca se muestra en el árbol; el diagrama omite el registro repetido. **Cambiar padre…** no permite crear un
bucle.

### Unidades de negocio deshabilitadas {#disabled}

Las unidades de negocio deshabilitadas se muestran marcadas como **Deshabilitada**, porque todavía pueden tener registros. Ocúltelas
con el filtro.

## En detalle: encontrar y filtrar {#find}

### Mostrar: en una jerarquía o no {#show}

Para activos, empresas y ubicaciones. **En una jerarquía** es el punto de partida: los registros superiores que tienen algo debajo.
**Fuera de una jerarquía** lista los registros que están solos: úselo para encontrar lo que todavía necesita un padre. **Todos**
muestra ambos.

### Filtros {#filters}

| Jerarquía | Filtrar por |
|---|---|
| Activo | empresa, ubicación, categoría, unidad de negocio |
| Categoría | grupos de activos o de artículos; categorías con o sin activos |
| Ubicación | comportamiento, tipo |
| Unidad de negocio | con o sin unidades deshabilitadas |

Un filtro encuentra coincidencias en todos los niveles y las muestra debajo de sus padres, así que sigue viendo dónde van. **Editar
filtros** añade otras condiciones, y **Restablecer** vuelve al inicio.

### Búsqueda {#search}

La búsqueda encuentra registros en todos los niveles y abre la ruta hasta ellos. Muestra las primeras 25 coincidencias; escriba más
del nombre cuando el suyo no esté entre ellas.

## En detalle: el panel lateral {#panel}

El panel muestra el registro seleccionado, con su ruta arriba. Seleccione un nombre de la ruta para ir a él. Puede ensanchar el panel
o plegarlo.

### Resumen {#overview}

Tarjetas con recuentos, los detalles principales del registro y su lugar en la jerarquía. Seleccione un número para abrir la lista
que hay detrás. En un activo, las tarjetas indican además cuántos activos de debajo están en otra ubicación u otra empresa.

### Incluir los registros inferiores {#include-below}

Las listas incluyen lo que pertenece a los registros de debajo; desactive **Incluir los registros inferiores** para ver solo lo del
propio registro. En un registro con más de 250 registros debajo, las listas muestran solo lo suyo.

### Listas del registro seleccionado {#lists}

| Pestaña | Para | Muestra |
|---|---|---|
| **Activos** | todos | los activos, con barras de disponibilidad y condición que también filtran la lista |
| **Artículos** | ubicaciones, categorías y grupos | los artículos con una cantidad disponible |
| **Personas** | empresas, ubicaciones | las personas que pertenecen allí |
| **Usuarios** | unidades de negocio | los usuarios habilitados |
| **Ubicaciones** | empresas, unidades de negocio | sus ubicaciones |
| **Herramientas** | activos | las herramientas acopladas al activo |
| **Transacciones** | todos | órdenes y otras transacciones |

**Exportar a Excel** guarda la lista con sus columnas mostradas, hasta 5.000 filas.

### Transacciones {#transactions}

Todo lo que está pasando con los activos de una rama en una sola lista: órdenes de trabajo, órdenes de transferencia, transferencias
rápidas, órdenes de compra, enajenaciones, acciones rápidas, solicitudes de servicio, solicitudes de activos, movimientos de
artículos, herramientas acopladas y equipos. Empieza con las abiertas; cambie el filtro de estado para ver también las terminadas.
De cada tipo se muestran las 500 más recientes.

Mire aquí antes de cerrar un emplazamiento o retirar una máquina del uso: muestra lo que sigue abierto.

## En detalle: cambiar el padre {#change-details}

### Nuevo padre {#new-parent}

La búsqueda no ofrece el propio registro ni nada de lo que tiene debajo, así que no puede aparecer un bucle. **Convertirlo en un
registro de nivel superior** quita el padre. Soltar un registro en el diagrama abre la misma ventana con el nuevo padre rellenado;
nada cambia hasta que confirma. Suelte un registro sobre la tarjeta superior para convertirlo en un registro de nivel superior.
Un grupo siempre pertenece a una categoría, así que solo puede moverse a otra categoría.

Si no tiene permiso para cambiar el registro o vincularlo al nuevo padre, un mensaje lo indica.

### Solo la misma empresa, Solo la misma ubicación {#same-only}

Ambos están activados al principio, porque un activo y sus partes suelen estar en un mismo lugar. Desactívelos para elegir un padre en
otro sitio. Una nota le recuerda entonces que el activo conserva su propia ubicación y empresa.

### Grupos {#group-parent}

El padre de un grupo es su categoría. Cambiarla es la manera de mover un grupo que tiene una categoría equivocada: cambia su
**Categoría**, no la categoría de los activos que ya tiene.

### Unidades de negocio {#business-unit-parent}

Mover una unidad de negocio cambia quién puede ver sus registros y qué roles se aplican. Por eso lo confirma una segunda vez con
**Mover unidad de negocio**. La unidad de negocio superior no se puede mover, ninguna otra puede pasar a ser superior, y las unidades
deshabilitadas no se ofrecen como padre. Vea [Unidades de negocio](systemuser.md#business-units).

## Guías {#guides}

- [Guía de activos](../guides/assets/index.md){#hierarchy-explorer-assets-guide}
- [Guía de datos maestros](../guides/master-data/index.md){#hierarchy-explorer-master-data-guide}
