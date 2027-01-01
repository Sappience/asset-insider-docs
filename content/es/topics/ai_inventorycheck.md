---
title: Verificaciones de inventario
keys: [ai_inventorycheck, ai_inventoryline, ai_inventorycheckparametervalue, new_inventorycheck]
area: inventory-checks
order: 10
source-hash: e3c02f09a45e
---

Una verificación de inventario cuenta los activos y artículos de una ubicación, encuentra lo que falta o está mal ubicado y, de
paso, puede registrar valores de parámetros. Abra las verificaciones de inventario desde **Tareas → Verificaciones de inventario**.

## Para qué sirve {#purpose}

Los registros se van alejando de la realidad: un portátil se va a otra oficina, una caja de filtros se gasta y no se registra, una
etiqueta se cae. Una verificación de inventario compara la lista con lo que hay de verdad y corrige los registros en un solo paso:
ubicación, disponibilidad, condición e inventario. También deja una prueba para el auditor: quién comprobó qué, cuándo y con qué
resultado.

## Cuándo usarla {#use-cases}

- **El recuento anual** – finanzas necesita saber que existe cada activo que figura en los libros. Se verifica cada ubicación, y lo que
  no se encuentra pasa a *Faltante*.
- **Un recuento de existencias** – el almacén cuenta sus repuestos. Las diferencias se registran, así que el próximo trabajo no cuenta
  con piezas que no están.
- **Lecturas de contadores por el camino** – mientras comprueba los vehículos, el equipo anota también cada cuentakilómetros. Los
  valores pasan al historial de cada vehículo.
- **Un nuevo responsable del edificio** – antes del traspaso, una verificación muestra qué hay de verdad en la ubicación, y en qué
  condición.
- **Solo una clase de activo** – tras un robo, se comprueban solo los portátiles de una oficina, con un filtro de categoría.

Use otra cosa cuando solo corrige un activo ([acción rápida](ai_quickaction.md)) o necesita una inspección técnica con tareas y un
resultado ([orden de trabajo](ai_workorder.md)).

Cómo se hace, paso a paso: [Guía de verificaciones de inventario](../guides/inventory-checks/index.md).

## Cómo funciona {#how-it-works}

Una verificación es para una sola ubicación. Usted elige qué se cuenta, la inicia y recibe una lista de lo que debería haber. El equipo
marca cada activo y cuenta cada artículo, alguien revisa el resultado, y al completar la verificación se corrigen los registros. Hasta
entonces no cambia nada en los activos, salvo que quedan reservados para la verificación.

### Preparar una verificación {#create}

Elija la **Ubicación de inventario** y qué se verifica: **Verificación física de activos**, **Conteo de artículos** o ambos. **Persona
principal de la ubicación** se rellena desde la ubicación. Si quiere, planifíquela con **Fecha de inicio de inventario** y **Fecha de
vencimiento del inventario**, acótela con **Filtro de categoría** (se incluyen las subcategorías) y elija en **Filtro de parámetro**
los parámetros que se registran.

Paso a paso: [Planificar la verificación](../guides/inventory-checks/index.md#plan).

### Las etapas {#stages}

| Etapa | Estado de inventario |
|---|---|
| **Iniciar Inventario** | No iniciado → En progreso |
| **Verificar Inventario** | En progreso → Para revisión |
| **Revisar Inventario** | Para revisión → Revisado |
| **Completar Inventario** | Completado |

Cada etapa tiene su propia casilla, disponible solo en esa etapa. Una verificación no vuelve atrás.

### Iniciar {#start}

Active **Iniciar inventario** y confirme. La verificación lista entonces:

- cada activo libre de la ubicación (en las categorías elegidas) como una **línea de inventario**; cada uno queda reservado para la
  verificación;
- cada artículo con inventario disponible en la ubicación (en las categorías elegidas); el inventario queda bloqueado hasta que termina
  la verificación.

Lo que se verifica ya no se puede cambiar después del inicio.

### Contar {#count}

En cada línea de inventario, ponga **Estado de la línea de inventario** en *Encontrado* o *Faltante*, y rellene los valores de los
parámetros y la condición. Un activo encontrado que no está en la lista se puede añadir: queda marcado como adicional y encontrado.

Al terminar el recuento, marque **Verificación de inventario completada** (estado *Para revisión*); el revisor marca
**Revisión de inventario completada** (*Revisado*).

## Qué cambia {#effects}

### Mientras la verificación está en marcha {#while-running}

Los activos de la lista están *Reservado*, con el estado de la reserva *Para inventario*, así que no se pueden mover, reparar ni
enajenar. El inventario bloqueado no se puede usar. Planifique la verificación para un momento tranquilo y no la deje abierta más tiempo
del necesario.

### Completar {#complete}

Complete la última etapa. Se le avisa si hay líneas sin estado; cuentan como *Faltante*. Después:

- los activos encontrados recuperan su disponibilidad anterior; los que faltan pasan a *Faltante*;
- un activo adicional de otra ubicación pasa a *Mal ubicado*, se mueve a la ubicación verificada, toma su **Empresa** y se asigna a su
  persona principal;
- los valores de los parámetros, las condiciones y las fotos nuevas se escriben en los activos;
- los activos vuelven a estar libres y el inventario de los artículos se desbloquea;
- las diferencias en el recuento de artículos se registran como [movimientos de artículos](ai_itemmovement.md#counts).

La verificación queda *Completado* y de solo lectura, y la cronología de cada activo la muestra.

| El activo estaba | Usted lo marcó | Pasa a |
|---|---|---|
| en la lista de esta ubicación | *Encontrado* | lo que era antes de la verificación, por ejemplo *En uso* |
| *Faltante* antes | *Encontrado* | *Listo para usar* |
| en la lista de esta ubicación | *Faltante*, o nada | *Faltante* |
| en otra ubicación | *Encontrado* (añadido por usted) | *Mal ubicado*, ahora en esta ubicación |

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Inventory Manager**, **AI - Asset Insider Manager** | crean, inician, revisan y completan verificaciones |
| **AI - Warehouse Agent** | cuenta: cambia verificaciones y líneas existentes; no puede crear una verificación |
| Persona principal de la ubicación | la persona a cargo de la ubicación; recibe los activos mal ubicados que se encuentran allí |
| **AI - Asset Manager**, **AI - Read-only** | ven las verificaciones y sus resultados |

## En detalle: planificación {#planning}

### Ubicación de inventario {#location}

El lugar que se verifica (obligatorio). No se puede cambiar después de guardar. Antes del inicio, el formulario muestra los activos y
los artículos de la ubicación, para que vea cuánto hay que contar.

### Persona principal de la ubicación {#primary-person}

Se rellena desde la ubicación (obligatorio). Los activos de otros sitios que se encuentran aquí se asignan a esta persona cuando la
verificación se completa.

### Fecha de inicio de inventario y Fecha de vencimiento del inventario {#dates}

Solo para planificar; no inician ni detienen nada. Una verificación que no se ha iniciado en su fecha de inicio está en la vista de
inicio retrasado, y una que no se ha completado en su fecha de vencimiento, en la vista de vencidas.

### Verificación física de activos y Conteo de artículos {#what-to-check}

Al menos uno debe estar en *Sí* antes de poder iniciar. Verifique activos y artículos juntos cuando el mismo equipo recorre la
ubicación; sepárelos cuando el almacén cuenta en otro momento.

### Filtro de categoría {#category-filter}

Limita la lista a algunas categorías, tanto para activos como para artículos. Las subcategorías de una elegida, de todos los
niveles, se añaden al iniciar. Déjelo vacío para verificarlo todo.

### Filtro de parámetro {#parameter-filter}

Los [parámetros](ai_parameter.md) que se registran por el camino, por ejemplo el cuentakilómetros o la versión de firmware. Cada activo
que tiene el parámetro recibe una fila para él, con su valor actual junto al nuevo.

### Iniciar inventario {#start-details}

Disponible una vez guardada la verificación y con al menos uno de los dos en *Sí*. La aplicación le dice que todos los activos incluidos
se marcarán como reservados y luego prepara la lista. En una ubicación grande esto tarda un poco; abra la verificación de nuevo algo más
tarde. Los activos retenidos por otra transacción, como una orden de trabajo o una transferencia abierta, no se listan.

## En detalle: verificar activos {#asset-lines}

### Estado de la línea de inventario {#line-status}

*Encontrado* cuando ha visto el activo, *Faltante* cuando lo ha buscado y no está. Una línea que se deja vacía cuenta al final como
*Faltante*, así que marque cada activo que vea.

### Condición actual del activo {#condition}

*Operativo*, *Defectuoso*, *Roto* o *No reparable*, según lo vea. Déjela vacía para conservar la condición que tiene el activo. Un
activo *No reparable* recibe una [enajenación](ai_disposal.md#origin).

### Notas y Foto del activo {#notes-photo}

Las notas se quedan en la línea. Una foto nueva sustituye a la foto del activo cuando la verificación se completa. La foto
anterior se conserva en la galería del activo.

### Galería {#gallery}

Más imágenes de lo que encontró. Agréguelas en la pestaña **Galería** de la línea mientras la verificación está *En progreso*. La pestaña
**Galería** de la verificación muestra las imágenes de todas sus líneas, que también se ven en la galería de cada activo. Más en
[Galería de imágenes](images-gallery.md).

### Un activo que no está en la lista {#additional}

Añádalo a la verificación. Queda marcado como adicional y *Encontrado*, sus datos se copian y se reserva para la verificación. Puede
añadir activos libres que no estén enajenados. Así vuelven a los registros los activos que llegaron de otra ubicación.

### Valores de parámetros {#parameters}

Introduzca el **Nuevo valor** en la forma que corresponde al parámetro: una fecha, un número con su unidad, un texto, sí o no, una
opción o un registro. Déjelo vacío para conservar el valor. Cuando la verificación se completa:

- un parámetro *estático*, como el color, recibe el valor nuevo en lugar del antiguo;
- un parámetro *dinámico*, como el cuentakilómetros, recibe un valor nuevo con su fecha, y los valores anteriores se quedan en su
  historial.

Vea [Parámetros en un activo](ai_asset.md#parameters).

## En detalle: contar artículos {#item-lines}

### Cantidad contada {#counted}

Introduzca lo que hay en la estantería. La diferencia con la cantidad bloqueada se registra cuando la verificación se completa: si hay
más, como *Ingreso en inventario*; si hay menos, como *Baja contable*. Déjela vacía cuando no haya contado el artículo; su inventario se
queda entonces como estaba. Para decir que no queda nada, introduzca 0.

El inventario que ya está apartado para un trabajo programado no está en la cantidad bloqueada. Póngalo aparte antes de contar.

### Existencias que no están en la lista {#new-items}

Los artículos sin inventario disponible no se listan. Si aun así encuentra alguno, añada el grupo y la cantidad: el artículo se crea si
la ubicación no lo tiene, y la cantidad se pone en inventario.

## En detalle: revisión y vistas {#review}

### Para revisión {#for-review}

La revisión es el momento de mirar otra vez: las líneas marcadas como *Faltante*, los activos adicionales y las diferencias grandes. No
se escribe nada en los activos ni en el inventario antes de completar la verificación.

### Vistas {#views}

Hay una vista para cada momento: todas las verificaciones abiertas, las planificadas, con inicio retrasado, en progreso, para revisión,
vencidas y cerradas.

## Guías {#guides}

- [Guía de verificaciones de inventario](../guides/inventory-checks/index.md){#ai-inventorycheck-inventory-checks-guide}
