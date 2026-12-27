---
title: Cronología de activos
keys: [asset-timeline]
area: assets
order: 20
source-hash: 29dfc771dd20
---

La cronología muestra el historial de los activos como una lista de eventos, del más reciente al más antiguo. Ábrala desde
**Resumen → Cronología de activos** para todos los activos, o desde la pestaña **Cronología** de un activo solo para ese activo.
Solo muestra el historial; no se puede cambiar.

## Para qué sirve {#purpose}

El registro de un activo le dice cómo están las cosas ahora. La cronología le dice cómo se llegó hasta ahí: quién tenía antes el portátil,
cuándo se rompió el generador, qué orden trajo aquí el vehículo. Los eventos los escribe el propio Asset Insider, como parte de cada cambio,
así que el historial no depende de que nadie tome notas.

## Cuándo usarla {#use-cases}

- **¿Adónde ha ido?** – un activo no está donde debería. Sus últimos eventos muestran la última ubicación, el último responsable y la última
  orden.
- **¿Quién lo tenía?** – se descubre un daño cuando vuelve un portátil. La cronología muestra cada responsable con fechas.
- **Un activo problemático** – una impresora se rompe una y otra vez. Sus eventos muestran cuántas veces estuvo defectuosa y se reparó.
- **Qué pasó el mes pasado** – todos los activos de un centro, agrupados por semana: qué llegó, qué se movió, qué se enajenó.
- **Comprobar un cambio** – después de una transferencia o una acción rápida, vea que cada activo recibió los valores nuevos.

Use otra cosa para los costes ([costes e ingresos](ai_cost.md)), para el trabajo hecho en un activo ([órdenes de
trabajo](ai_workorder.md)) o para ver dónde están ahora los activos ([mapa](asset-insider-map.md)).

Cómo hacerlo, paso a paso: [Guía de análisis](../guides/analysis/index.md#timeline) para todos los activos,
[Guía de activos](../guides/assets/index.md#timeline) para un solo activo.

## Cómo funciona {#how-it-works}

### Qué se registra {#events}

Se escribe un evento cada vez que cambia **Responsable**, **Ubicación**, **Empresa**, **Disponibilidad**, **Condición** o
**Enajenado** de un activo, y cuando se crea un activo. Cada evento muestra:

- el tipo de evento y la orden que hizo el cambio (por ejemplo, una orden de transferencia), o *Manualmente*;
- los valores anteriores y posteriores;
- al expandirlo: la descripción, una foto, la fecha de fin y quién lo hizo.

Los cambios hechos mientras una orden tiene reservado el activo no se registran como eventos aparte. Cuando la orden termina, se registra su
resultado.

### Todos los activos o uno solo {#scope}

Las dos cronologías funcionan igual. Se diferencian en lo que ve primero:

| | **Resumen → Cronología de activos** | Pestaña **Cronología** de un activo |
|---|---|---|
| Eventos | de todos los activos que puede ver | de este activo |
| **Periodo** al principio | *Últimos 90 días* | *Todos* |
| Cada evento nombra el activo | sí | no |
| Filtrar por los datos propios de los activos | sí | no |

En un activo nuevo, la pestaña está vacía hasta que lo guarda.

### Filtrar y buscar {#filter}

- **Periodo** – un periodo predefinido o su propio intervalo de fechas.
- **Tipo de evento** – uno o varios tipos, cada uno con su número de eventos.
- **Editar filtros** – cualquier otro dato del evento, como **Disponibilidad**, **Condición** o **Creado por**. Para todos los activos,
  también cualquier dato del activo, como **Grupo**, **Categoría**, **Ubicación** o **Empresa**.
- **Filtrar por palabra clave** encuentra eventos por texto.

La lista carga 50 eventos cada vez; seleccione **Cargar eventos anteriores** para ver más.

### Agrupar eventos {#grouping}

Agrupe la lista por día, semana, mes o año. **Agrupación inteligente** junta los eventos del mismo tipo y de la misma orden hechos con menos
de 10 minutos de diferencia.

## Qué cambia {#effects}

Nada. La cronología solo muestra datos: en ella no puede añadir, cambiar ni eliminar un evento. Para corregir un valor incorrecto, cambie el
activo con la transacción adecuada, por ejemplo una [acción rápida](ai_quickaction.md). El valor incorrecto se queda en el historial y la
corrección lo sigue.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| Todos los que pueden ver los activos y sus eventos | leen la cronología; solo se muestran los eventos a los que tienen acceso |
| Asset Insider | escribe los eventos |

## En detalle: un evento {#details}

### Tipos de evento {#event-types}

| Tipo de evento | Se escribe cuando |
|---|---|
| *Adquirir* | entra un activo nuevo |
| *Enviado*, *Recibida* | una orden envía el activo, y este llega |
| *Cambio rápido de propiedad* | se completa una [transferencia rápida](ai_quickmove.md) |
| *Cambio rápido* | se completa una [acción rápida](ai_quickaction.md) |
| *Defectuoso*, *Roto*, *No reparable* | se encuentra el activo en esa condición |
| *Trabajo completado* | se termina una orden de trabajo |
| *Enviado a reparación*, *Reparado*, *No reparado*, *Garantía rechazada* | el activo sale a reparar, y el resultado |
| *Reemplazado*, *Reemplazo* | el activo se reemplazó, o es el nuevo |
| *Inventariando* | una [verificación de inventario](ai_inventorycheck.md) lo corrigió |
| *Orden cancelada* | se canceló una orden del activo |
| *Enajenado* | el activo se enajena |
| *Actualización de activo* | alguien cambió el propio activo |

### Qué hizo el cambio {#source}

Cada evento nombra su origen: el tipo de transacción, como *Orden de transferencia*, *Orden de trabajo* o *Verificación de inventario*, con
un vínculo a la orden. Un arrendamiento/alquiler se nombra sin vínculo. *Manualmente* significa que alguien cambió el activo directamente.
Muchos eventos *Manualmente* en un mismo activo son señal de que las personas se saltan el proceso normal.

### Valores anteriores y posteriores {#changes}

Solo se lista lo que cambió de verdad, por ejemplo **Ubicación** de un centro a otro. Un valor que antes estaba vacío, o que ahora lo está,
se muestra como tal.

### Colores {#colours}

El color le dice si un evento es una buena o una mala noticia:

- verde – el activo vuelve a funcionar, por ejemplo *Reparado* o *Trabajo completado*;
- rojo – algo terminó mal, por ejemplo *Roto*, *No reparado*, *Garantía rechazada* o *Enajenado*;
- otros colores – el activo está en servicio o en reparación, o el evento es neutro.

### Detalles {#event-details}

**Mostrar detalles** abre el evento: su descripción, una foto si la hay, la fecha de fin y quién hizo el cambio. La hora se muestra como el
tiempo transcurrido; mantenga el puntero sobre ella para ver la fecha exacta. Los vínculos se abren en una pestaña nueva, así que sus
filtros se conservan.

### Cambios que no están en la cronología {#not-recorded}

- Los cambios en cualquier otra cosa del activo, por ejemplo su nombre o sus parámetros.
- La propia reserva: que el activo pasó a *Reservado* no es un evento.
- Los cambios hechos mientras el activo está reservado, por ejemplo una condición nueva de un activo que está en una orden de transferencia
  abierta.

## En detalle: filtros y grupos {#filter-details}

### Periodo {#period}

Elija un periodo predefinido, desde *Hoy* hasta *Últimos 12 meses* o una semana, un mes, un trimestre o un año natural, o *Personalizado…*
para sus propias fechas: en una fecha, antes, después o entre fechas, o los últimos días. Si echa en falta un evento más antiguo en
**Resumen → Cronología de activos**, recuerde que empieza con *Últimos 90 días*.

### Editar filtros {#edit-filters}

Combina condiciones, por ejemplo todos los eventos con la condición *Roto* de los activos de la categoría *Printers*. Una condición sobre el
activo mira el activo como es ahora, no como era entonces: un filtro por una ubicación encuentra el historial completo de los activos que
están allí hoy, también de antes de que llegaran. **Restablecer filtros** vuelve al principio.

### Agrupación inteligente {#smart-grouping}

Una compra de veinte portátiles escribe veinte eventos. La agrupación inteligente los muestra como una sola tarjeta, por ejemplo *Adquirir ×
20*, que puede abrir. Junta los eventos que se siguen unos a otros, son del mismo tipo y proceden de la misma orden. Está activada de forma
predeterminada; desactívela para ver cada evento por separado.

### Agrupar por {#group-by}

*Día*, *Semana*, *Mes* o *Año*. Cada grupo muestra su número de eventos y de activos antes de abrirlo, así ve enseguida en qué periodo
ocurrió más. Los grupos se cargan cuando los abre, así que no hay **Cargar eventos anteriores**.

## Guías {#guides}

- [Guía de activos](../guides/assets/index.md){#asset-timeline-assets-guide}
- [Guía de análisis](../guides/analysis/index.md){#asset-timeline-analysis-guide}
