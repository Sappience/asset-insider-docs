---
title: Mapa
keys: [asset-insider-map]
area: assets
order: 30
source-hash: d731e572cb21
---

El mapa muestra sus activos y ubicaciones sobre un mapa. Ábralo desde **Resumen → Mapa**, o desde la pestaña **Mapa** de una
ubicación, empresa, unidad de negocio, grupo, categoría o activo para ver solo los suyos. El mapa está disponible cuando su
administrador ha configurado el módulo de mapas (Azure Maps o Google Maps).

## Dónde aparecen los activos {#positions}

- Un activo con su propia latitud y longitud aparece en ese punto.
- Un activo sin ellas aparece en las coordenadas de su ubicación, marcado como posición aproximada.
- Un activo cuya ubicación no tiene coordenadas aparece en la lista como fuera del mapa.

Las ubicaciones toman sus coordenadas de **Latitud** y **Longitud** de la [ubicación](ai_location.md).

## Filtrar y colorear {#filter}

- Filtre los activos o las ubicaciones en la [lista](#list): **Filtrar por** en los encabezados de las columnas, o **Editar
  filtros** para más condiciones. El mapa sigue los filtros y muestra solo los registros que cumplen con ellos.
- Los filtros activos aparecen como botones sobre el mapa. Seleccione ✕ en un botón para quitar ese filtro, o **Restablecer
  vista** para volver al inicio.
- El primer botón de la cinta muestra activos, ubicaciones o ambos. **Colorear por** colorea los marcadores de los activos según
  **Disponibilidad**, **Condición** o **Calificación de criticidad**; **Leyenda** muestra qué significan los colores. Los
  marcadores cercanos se agrupan; acerque el mapa para separarlos.
- **Buscar** encuentra un activo por su número de serie o su número interno, o un lugar por su dirección.

## La lista de activos {#list}

Seleccione **Mostrar lista**. La lista junto al mapa muestra los activos (y, en su segunda pestaña, las ubicaciones) de la parte
del mapa que ve. Seleccione una fila para ir a ella en el mapa; haga doble clic en ella para abrirla. Arrastre el borde de la
lista para cambiar su tamaño.

## Desde un marcador {#pin}

Seleccione un marcador para:

- **Abrir** el activo o la ubicación;
- **Crear orden de trabajo** para el activo, si puede crear órdenes de trabajo;
- obtener **Cómo llegar** hasta él.

## Guías {#guides}

- [Guía de análisis](../guides/analysis/index.md){#asset-insider-map-analysis-guide}
