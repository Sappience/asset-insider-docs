---
title: Inscripciones
keys: [ai_enrollmentline, ai_enrollment, ai_enrollmentitem]
area: maintenance-plans
order: 45
source-hash: 4145339a7bf4
---

**Inscripciones** muestra cada acción de mantenimiento planificada de cada activo y ubicación inscritos en un plan de mantenimiento,
en todos los planes. Se abre desde **Mantenimiento → Inscripciones**. Para un solo activo o ubicación, la pestaña
[Programa de MPP](enrollments.md) de su formulario muestra las mismas acciones con línea de tiempo, calendario y cifras clave.

## De dónde vienen las acciones {#origin}

Una **inscripción** conecta un activo o una ubicación con un [plan de mantenimiento](maintenance-plan.md). El motor de planes crea
entonces las **líneas** de la inscripción – una por acción planificada, con su fecha – y, cuando una acción vence, su orden de
trabajo o pipeline. Las líneas no se crean a mano; cambie el plan o la inscripción.

## Vistas {#views}

- **Maintenance Schedule** (predeterminada) – las acciones planificadas.
- **Active Actions** – las acciones que siguen abiertas.
- **Past Actions** – acciones con fecha anterior a hoy.
- **Overlapping Schedule** – líneas que se solapan con otra línea (vea [Solapamientos](#overlaps)).
- **Inactive Enrollment Lines** – líneas de planes o inscripciones finalizados.

## Una línea de acción {#line}

El formulario de la línea es casi todo de solo lectura – lo rellena el motor de planes.

- **Objeto** – el **Activo** o la **Ubicación** de la acción.
- **Configuración** – la **Fecha** de la acción, su **Duración**, el **Inicio del período** y el **Fin del período** que cubre, y el
  **Rango de frecuencia** (1 día, 2 semana, 3 mes, 4 trimestre, 5 año, 100 personalizado).
- **Evento** – en planes activados por el valor de un parámetro o un informe de fallo: el **Campo del disparador**, el **Valor del
  disparador** y el **Informe de fallo del disparador** que iniciaron la acción.
- **Acción** – lo que hace la línea cuando vence: *Crear orden de trabajo*, *Crear pipeline*, *Transferir a otro plan de
  mantenimiento* o *Sin acción*; y **Origen de la acción** – cómo se fijó: *Según plantilla*, *Copiar acción predeterminada*,
  *Copiar última acción* o *Añadido manualmente*.
- **Resultado** – el **Estado de la acción**, el **Resultado generado** (la orden de trabajo o el pipeline creado), la **Fecha de
  finalización esperada** y sus **Notas**. La **Fecha de ejecución del resultado** se puede cambiar para mover la fecha en que se
  crea el resultado.

## Estados de la acción {#statuses}

| Estado | Significado |
|---|---|
| Borrador | planificada, aún no toca crearla |
| En espera de aprobación | el resultado espera una aprobación |
| En cola | vence; la orden de trabajo o el pipeline se va a crear |
| Creado | la orden de trabajo o el pipeline existe |
| Ejecución | su trabajo ha empezado |
| Completado | su trabajo está hecho |
| Cancelada | la acción o su orden de trabajo se canceló |
| No realizado | el trabajo no se hizo a tiempo |

*Borrador*, *En espera de aprobación* y *En cola* cuentan como **no iniciadas**; una acción no iniciada con fecha anterior a hoy está
**vencida** en las cifras del programa de MPP.

## Solapamientos {#overlaps}

Un plan puede tener acciones con intervalos distintos, por ejemplo una revisión mensual y un servicio anual. Cuando el plan usa la
regla de solapamiento, un período que ya tiene una acción de intervalo más largo no recibe una de intervalo más corto: en el mes del
servicio anual se omite la revisión mensual, porque el servicio la incluye. **Línea principal solapada** muestra la línea con la que
se solapa la acción, y **Línea de registro principal** la línea de la que vino una acción de seguimiento.

## Guías {#guides}

- [Guía de planes de mantenimiento](../guides/maintenance-plans/index.md){#ai-enrollmentline-maintenance-plans-guide}
