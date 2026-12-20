---
title: Guía de análisis
area: analysis
order: 10
source-hash: 9a16a878e6a3
---

Esta guía muestra cómo ver sus activos en conjunto: paneles con gráficos y listas, la cronología de lo que les ha pasado a sus
activos, el mapa de dónde están, y gráficos y exportaciones a Excel de cualquier lista. Los tres primeros están en **Resumen**, en
el mapa del sitio: **Paneles**, **Cronología de activos** y **Mapa**. Nada de esto cambia sus datos.

## Antes de empezar {#before}

- Solo ve los registros que su rol de seguridad le permite leer. Los paneles, la cronología y el mapa omiten el resto.
- El **Mapa** necesita el módulo de mapas (Azure Maps o Google Maps), configurado por su administrador, y un rol de seguridad con
  acceso al mapa. Sin ese acceso, **Mapa** no aparece en el mapa del sitio.
- Los activos aparecen en el mapa solo cuando ellos, o su ubicación, tienen coordenadas. Vea
  [Mapa](../../topics/asset-insider-map.md#positions).

## Abrir un panel {#dashboards}

1. En el mapa del sitio, en **Resumen**, seleccione **Paneles**. Se abre el panel *General*: gráficos de sus activos, mosaicos
   que cuentan los activos por estado y la lista de todos los activos.

   ![El panel General: gráficos, mosaicos y la lista de activos](img/dashboard-general.png)

2. Seleccione una parte de un gráfico, por ejemplo una disponibilidad en **Activos por disponibilidad**. La lista y los mosaicos
   muestran solo esos activos. Selecciónela de nuevo para quitar el filtro.
   <!-- CHECK: on the General dashboard, does selecting a chart segment filter the stream and the tiles, and how is the filter cleared (select again / Clear all filters)? -->
3. Seleccione un mosaico, por ejemplo **Activos rotos**, para ver los activos que cuenta.
4. Seleccione un registro de la lista para abrirlo.

## Elegir otro panel {#choose-dashboard}

1. Seleccione el nombre del panel en la parte superior, por ejemplo **General**.
2. Elija otro panel de la lista.

![La lista de paneles](img/dashboard-list.png)

La aplicación tiene un panel para cada proceso principal, por ejemplo:

| Panel | Muestra |
|---|---|
| **General** | los activos por disponibilidad; las principales empresas, ubicaciones, categorías y grupos; los activos por estado |
| **Órdenes de trabajo – General** y **Mantenimiento - KPI** | las órdenes de trabajo y las cifras clave del mantenimiento |
| **Mantenimiento - Planes programados a punto de caducar** | los planes de mantenimiento que vencen pronto |
| **Solicitudes de activos – en espera de cumplimiento** | las solicitudes de activos que aún hay que atender |
| **Órdenes de compra - esperando número de serie** | las órdenes de compra cuyos activos aún no tienen número de serie |
| **Enajenaciones**, **Garantías**, **Movimiento de artículos** | las enajenaciones, las garantías y los movimientos de artículos |

Para que un panel se abra cada vez que seleccione **Paneles**, ábralo y seleccione **Establecer como predeterminado**.
<!-- CHECK: label of the model-driven "Set As Default" command on the dashboard command bar in this app version. -->

## Seguir el historial en la cronología {#timeline}

1. En el mapa del sitio, en **Resumen**, seleccione **Cronología de activos**. **Cronología de activos** muestra los eventos de
   todos los activos, del más reciente al más antiguo. De forma predeterminada muestra el **Periodo** *Últimos 90 días*.

   ![La Cronología de activos: eventos de todos los activos con sus cambios](img/timeline.png)

2. Cada evento muestra qué cambió (por ejemplo **Ubicación** o **Disponibilidad**), con el valor anterior y el posterior, y la
   orden que hizo el cambio. Seleccione **Mostrar detalles** para ver la descripción, una foto y quién lo hizo.
3. Seleccione **Cargar eventos anteriores** al final de la lista para ver más.

Qué se registra y cuándo: [Cronología de activos](../../topics/asset-timeline.md#events). Para ver un solo activo, abra el activo
y su pestaña **Cronología**.

## Filtrar y agrupar la cronología {#timeline-filter}

1. Seleccione el botón **Periodo** y elija un periodo, o *Personalizado…* para sus propias fechas.
2. Seleccione el botón **Tipo de evento** para mostrar solo algunos tipos de eventos.
3. Seleccione **Editar filtros** para cualquier otra condición, sobre los eventos o sobre los activos (por ejemplo su
   **Categoría** o su **Ubicación**).
4. Escriba en **Filtrar por palabra clave** para buscar eventos por texto.
5. Seleccione **Agrupar por** y elija *Día*, *Semana*, *Mes* o *Año*. Cada grupo muestra su número de eventos.

![La cronología agrupada por mes](img/timeline-grouped.png)

La **Agrupación inteligente** está activada de forma predeterminada: los eventos del mismo tipo de la misma orden, con menos de 10
minutos de diferencia, se muestran como una sola tarjeta. Seleccione **Agrupación inteligente: activada** para desactivarla.
**Expandir todo** abre todas las tarjetas. Los filtros activos aparecen como botones en el encabezado; seleccione ✕ en un botón
para quitarlo, o **Restablecer filtros** para volver al principio. Más en
[Cronología de activos](../../topics/asset-timeline.md#filter).

## Ver sus activos en el mapa {#map}

1. En el mapa del sitio, en **Resumen**, seleccione **Mapa**. **Mapa de Asset Insider** muestra sus activos y ubicaciones. El
   encabezado cuenta lo que muestra el mapa: activos, ubicaciones, activos **Con orden de trabajo**, activos
   **En la posición de la ubicación** (no tienen coordenadas propias) y activos **Sin posición**.

   ![El Mapa de Asset Insider con la leyenda](img/map.png)

2. Acerque, aleje y mueva el mapa como de costumbre. Los marcadores cercanos se agrupan; acérquese para separarlos.
3. Use la cinta:
   - el primer botón (**Activos y ubicaciones** cuando se muestran ambos): muestra activos, ubicaciones o ambos;
   - **Colorear por**: colorea los marcadores de los activos por **Disponibilidad**, **Condición** o
     **Calificación de criticidad**;
   - **Leyenda**: muestra u oculta lo que significan los colores.
4. Escriba un número de serie, un número interno o una dirección en el cuadro de búsqueda y pulse Intro. El mapa va a ese activo
   o lugar.

La pestaña **Mapa** de una ubicación, empresa, unidad de negocio, grupo, categoría o activo muestra solo sus activos.
Vea [Mapa](../../topics/asset-insider-map.md).

## Trabajar con la lista del mapa {#map-list}

1. Seleccione **Mostrar lista**. La lista junto al mapa muestra los activos (y, en su segunda pestaña, las ubicaciones) de la
   parte del mapa que ve.

   ![El mapa con su lista de activos](img/map-list.png)

2. Filtre la lista como cualquier lista: **Filtrar por** en los encabezados de las columnas, o **Editar filtros** para más
   condiciones. El mapa sigue los filtros y muestra solo esos activos. Los filtros activos aparecen como botones en el
   encabezado.
3. Seleccione una fila para ir a ese activo en el mapa. Haga doble clic en ella para abrir el activo.
4. Arrastre el borde de la lista para ensancharla o estrecharla.

Seleccione un marcador del mapa para **Abrir** el activo o la ubicación, para **Crear orden de trabajo** para el activo (si puede
crear órdenes de trabajo) o para obtener **Cómo llegar**. Vea [Órdenes de trabajo](../../topics/ai_workorder.md#create).

## Gráficos y Excel desde cualquier lista {#views}

Todas las listas de la aplicación (activos, órdenes de trabajo, órdenes de compra y más) pueden mostrar gráficos y pasar a Excel.

1. Abra una lista, por ejemplo **Activos**, y elija una vista.
2. Seleccione **Mostrar gráfico**. El panel de gráficos se abre junto a la lista; elija un gráfico, por ejemplo
   **Activos por disponibilidad** o **Tiempo medio entre fallos por categoría [horas]**. Seleccione una barra o un sector para
   filtrar la lista a esos registros.

   ![La lista de activos con un gráfico de los activos](img/asset-chart.png)

3. Seleccione **Exportar a Excel** para descargar las filas y columnas de la vista como archivo de Excel, o ábralas en Excel
   Online.

La exportación toma las columnas y los filtros de la vista. Cámbielos antes con **Editar columnas** y **Editar filtros** para
obtener los datos que necesita.
<!-- CHECK: "Show chart" / "Export to Excel" labels and the Excel Online option in this app version. -->

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Un panel, un gráfico o un mosaico está vacío | Solo muestra los registros que puede leer, y solo los que coinciden con él. Revise los filtros o pida acceso a su administrador. |
| **Mapa** no aparece en el mapa del sitio | Su rol de seguridad no tiene acceso al mapa. Consulte a su administrador. |
| *El mapa no está configurado.* | El módulo de mapas no está activo, o falta su clave o es incorrecta. Un administrador lo corrige en el módulo de mapas. |
| Un activo no está en el mapa | No tiene coordenadas, y su ubicación tampoco. Se cuenta en **Sin posición**. Añada **Latitud** y **Longitud** a la [ubicación](../../topics/ai_location.md#coordinates). |
| *Ningún evento coincide con los filtros.* en la cronología | Elija un **Periodo** más largo, o seleccione **Restablecer filtros**. |
| Un cambio no está en la cronología | Solo se registran algunos cambios, y no mientras una orden tiene reservado el activo. Vea [Cronología de activos](../../topics/asset-timeline.md#events). |
