---
title: Mapa
keys: [asset-insider-map]
area: assets
order: 30
source-hash: 399c48dfc82d
---

El mapa muestra sus activos y ubicaciones sobre un mapa. Ábralo desde **Resumen → Mapa**, o desde la pestaña **Mapa** de una
ubicación, empresa, unidad de negocio, grupo, categoría o activo para ver solo los suyos. El mapa está disponible cuando su
administrador ha configurado el módulo de mapas (Azure Maps o Google Maps).

## Para qué sirve {#purpose}

Una lista le dice lo que tiene; el mapa le dice dónde está. Usted ve cómo se reparten sus activos entre centros y regiones, dónde están
los críticos o los rotos, y qué está cerca de qué. Eso ayuda cuando planifica visitas, envía a un técnico o decide dónde faltan equipos.

## Cuándo usarlo {#use-cases}

- **Planificar una ronda** – un técnico ve qué activos cercanos a su próximo trabajo tienen también una orden de trabajo abierta.
- **Encontrar los riesgos** – los marcadores se colorean según la criticidad, así que destacan los centros con muchos activos críticos.
- **Equipos rotos en una región** – coloree los marcadores por condición y acerque el mapa.
- **Llegar hasta allí** – busque el SAI por su número de serie y obtenga cómo llegar hasta él.
- **Comprobar las direcciones** – un edificio en la ciudad equivocada, o sin coordenadas, se detecta con facilidad.

Use otra cosa para ver dónde estaban antes los activos ([cronología](asset-timeline.md)), o para seguir la estructura de centros, edificios
y salas ([Explorador de jerarquías](hierarchy-explorer.md)).

Cómo hacerlo, paso a paso: [Guía de análisis](../guides/analysis/index.md#map).

## Cómo funciona {#how-it-works}

### Dónde aparecen los activos {#positions}

- Un activo con su propia latitud y longitud aparece en ese punto.
- Un activo sin ellas aparece en las coordenadas de su ubicación, marcado como posición aproximada.
- Un activo cuya ubicación no tiene coordenadas no está en el mapa. Se cuenta en **Sin posición**.

Las ubicaciones toman sus coordenadas de **Latitud** y **Longitud** de la [ubicación](ai_location.md#coordinates).

### Filtrar y colorear {#filter}

- Filtre los activos o las ubicaciones en la [lista](#list): **Filtrar por** en los encabezados de las columnas, o **Editar
  filtros** para más condiciones. El mapa sigue los filtros y muestra solo los registros que cumplen con ellos.
- Los filtros activos aparecen como botones sobre el mapa. Seleccione ✕ en un botón para quitar ese filtro, o **Restablecer
  vista** para volver al inicio.
- El primer botón de la cinta muestra activos, ubicaciones o ambos. **Colorear por** colorea los marcadores de los activos según
  **Disponibilidad**, **Condición** o **Calificación de criticidad**; **Leyenda** muestra qué significan los colores. Los
  marcadores cercanos se agrupan; acerque el mapa para separarlos.
- **Buscar** encuentra un activo por su número de serie o su número interno, o un lugar por su dirección.

### La lista de activos {#list}

**Mostrar lista** abre una lista junto al mapa. Muestra los activos (y, en su segunda pestaña, las ubicaciones) de la parte del mapa que
ve. Seleccione una fila para ir a ella en el mapa; haga doble clic en ella para abrirla. Arrastre el borde de la lista para cambiar su
tamaño.

Paso a paso: [Trabajar con la lista del mapa](../guides/analysis/index.md#map-list).

### Desde un marcador {#pin}

Seleccione un marcador para:

- **Abrir** el activo o la ubicación;
- **Crear orden de trabajo** para el activo, si puede crear órdenes de trabajo;
- obtener **Cómo llegar** hasta él.

## Qué cambia {#effects}

Nada. El mapa solo muestra datos: no puede mover un activo arrastrando su marcador. Un activo cambia de lugar en el mapa cuando cambian sus
coordenadas o su ubicación, por ejemplo con una [orden de transferencia](ai_transferorder.md).

**Crear orden de trabajo** solo abre una [orden de trabajo](ai_workorder.md#create) nueva para el activo. No se crea nada hasta que la
guarda.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| Todos los que tienen acceso al mapa | ven los activos y las ubicaciones que su rol de seguridad les permite leer |
| Personas que pueden crear órdenes de trabajo | crean una desde un marcador |
| Administrador | configura el [módulo de mapas](ai_module.md#modules) y da acceso al mapa |

## En detalle: posiciones y recuentos {#details}

### Posición propia o la de la ubicación {#own-position}

Dé a un activo sus propias coordenadas cuando está al aire libre, fuera de un edificio, o en un centro grande: una bomba, una estación de
carga, un generador. Para portátiles e impresoras basta con la ubicación. Todos aparecen en el mismo punto y se mueven en el mapa cuando
reciben otra ubicación.

Varios activos en un mismo punto comparten un marcador; selecciónelo para verlos en una lista.

### Qué activos y ubicaciones se muestran {#shown}

Los activos activos que tienen una categoría y las ubicaciones activas con coordenadas. En una pestaña **Mapa**, solo los del registro
abierto: para una ubicación, sus propios activos; para una empresa, unidad de negocio, grupo o categoría, los suyos. Las pestañas de un
grupo, una categoría y un activo no muestran ubicaciones.

### Los recuentos sobre el mapa {#counts}

**Resumen → Mapa** cuenta lo que muestra el mapa después de sus filtros:

| Recuento | Significa |
|---|---|
| **Activos**, **Ubicaciones** | se muestran en el mapa |
| **Con orden de trabajo** | activos con una orden de trabajo en *Programado* o *En progreso* |
| **En la posición de la ubicación** | activos que se muestran en las coordenadas de su ubicación |
| **Sin posición** | activos que no se pueden mostrar, porque ni ellos ni su ubicación tienen coordenadas |

Un número alto en **Sin posición** significa que a las ubicaciones les faltan coordenadas. Rellénelas en las ubicaciones: un solo cambio
lleva al mapa todos los activos de esa ubicación.

## En detalle: colores y búsqueda {#colour-details}

### Colorear por {#colour-by}

| Opción | Úsela para ver |
|---|---|
| **Calificación de criticidad** | dónde haría más daño un fallo: [criticidad](criticality-matrix.md#rating) baja, media y alta, o sin calificación |
| **Condición** | dónde hay activos defectuosos o rotos |
| **Disponibilidad** | qué está en uso, listo o en reparación |
| **Ninguno** | solo los lugares |

El mapa empieza con **Calificación de criticidad**. Alta es una calificación de 7 o más; media, a partir de 4. Si los marcadores no tienen
ese color, los activos aún no tienen calificación.

### Leyenda {#legend}

Explica los marcadores: un activo, un activo con orden de trabajo, una posición aproximada, una ubicación y un grupo de activos, con los
colores que ha elegido.

### Buscar {#search}

Escriba el número de serie o el número interno completo y pulse Intro: el mapa va al activo. Si sus filtros lo ocultaban, se borran para que
pueda verlo. Cualquier otro texto se busca como dirección y se marca en el mapa, por ejemplo para ver qué activos están cerca de un cliente.

### Qué recuerda el mapa {#remembered}

Su elección de activos y ubicaciones, los colores, la leyenda y el ancho de la lista. La lista está cerrada cada vez que abre el mapa.

## En detalle: lista y marcador {#list-details}

### Lista {#list-area}

La lista sigue al mapa: acérquelo a una ciudad y muestra solo los activos de allí. **Editar columnas** añade más columnas. En una pestaña
**Mapa**, la lista está debajo del mapa.

### Crear orden de trabajo {#work-order}

Debe tener permiso para crear órdenes de trabajo para ese activo. Si no, aparece *No tiene permiso para crear una orden de trabajo para este
activo.*

### Mensajes {#messages}

| Ve | Significa |
|---|---|
| *El mapa no está configurado.* | no hay ningún módulo de mapas activo |
| *Falta la clave del mapa en el módulo de mapas.* o *El proveedor de mapas rechazó la clave del módulo de mapas.* | un administrador tiene que corregir la clave |
| *No tiene acceso a la configuración del mapa.* | su rol de seguridad no tiene acceso al mapa |
| *Las ubicaciones están ocultas* | no puede leer ubicaciones; entonces faltan también los activos sin coordenadas propias |
| *No se muestran las órdenes de trabajo abiertas* | no puede leer órdenes de trabajo |

## Guías {#guides}

- [Guía de análisis](../guides/analysis/index.md){#asset-insider-map-analysis-guide}
