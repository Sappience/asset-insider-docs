---
title: Ajustes de mantenimiento
keys: [ai_workordertype, ai_maintenancetype, ai_role, ai_failuretype, ai_failurecause, ai_failureaction, ai_resolution, ai_rootcause, ai_nonworkingday]
area: maintenance
order: 50
source-hash: 7bebd14693fa
shape: setup
---

Las listas entre las que eligen las órdenes de trabajo y los planes de mantenimiento. Se configuran una vez, en **Configuración**, y
se mantienen al día.

## Para qué sirve {#purpose}

Estas listas dan al mantenimiento un lenguaje común. Cuando todos eligen *Calibración* o *Pieza desgastada* de la misma lista, puede
contar con qué frecuencia ocurre, comparar emplazamientos y ver cuánto cuesta. Con texto libre, la misma avería tiene diez nombres.

Mantenga cada lista corta: una docena de entradas claras se usa bien, un centenar no. Cada lista tiene una vista **Activos** y una
**Inactivos**: desactive una entrada que ya no use en lugar de eliminarla, para que las órdenes de trabajo anteriores conserven sus
valores.

## A qué afecta {#effects}

| Lista | Se usa en | Decide |
|---|---|---|
| Tipos de órdenes de trabajo | órdenes de trabajo, plantillas de órdenes de trabajo | qué clase de trabajo es, y si cuenta como inactividad |
| Tipos de mantenimiento | planes de mantenimiento | si el trabajo es preventivo o correctivo, en todas las cifras |
| Roles | asignados de órdenes de trabajo y plantillas | a quién se puede asignar, y el coste por hora |
| Tipos, causas y acciones de fallo | solicitudes de servicio, órdenes de trabajo, informes de fallo, planes de mantenimiento | cómo se registran los fallos, y qué fallo pone en marcha un plan |
| Resoluciones y causas raíz | órdenes de trabajo | cómo terminó el trabajo, y por qué hizo falta |
| Días no laborables | órdenes de trabajo, tareas, pipelines | qué días omite una duración |

**AI - Asset Insider Manager** y **AI - Master Data Manager** pueden crear y cambiar todas ellas. Para los demás roles, vea cada
lista.

## En detalle: tipos de órdenes de trabajo {#work-order-types}

**Configuración → Mantenimiento → Tipos de órdenes de trabajo.** La clase de trabajo de una orden, por ejemplo *Inspección*,
*Reparación* o *Calibración*. Toda orden de trabajo y toda [plantilla de orden de trabajo](ai_workordertemplate.md) necesita uno.
**AI - Maintenance Manager** también puede crearlos y cambiarlos.

### Tipo de orden de trabajo {#type-name}

El nombre que eligen los usuarios. Nombre la clase de trabajo, no el activo ni el motivo: *Reparación*, no *Reparación de impresora*.

### Informar como inactividad {#type-downtime}

Marca las órdenes de trabajo de este tipo como inactividad; una orden de trabajo toma el valor de su tipo cuando un usuario elige el
tipo o un plan de mantenimiento crea la orden, y allí se puede cambiar. Elíjalo para trabajos durante los que no se puede usar el activo, como una reparación. Déjelo
desactivado para una inspección visual. Vea [Informar como inactividad](ai_workorder.md#downtime).

### Descripción {#type-description}

Para qué sirve el tipo. Cuando un usuario elige el tipo en una orden de trabajo, Asset Insider también puede tomarla como descripción
de la orden de trabajo.

## En detalle: tipos de mantenimiento {#maintenance-types}

**Configuración → Mantenimiento → Tipos de mantenimiento.** La clase de mantenimiento que hace un [plan de
mantenimiento](maintenance-plan.md#maintenance-type), por ejemplo *Inspección reglamentaria*, *Servicio anual* o *Reparación tras un
fallo*. Todo plan necesita uno. **AI - Maintenance Manager** también puede crearlos y cambiarlos.

### Tipo de trabajo {#work-kind}

*Preventivo* (trabajo planificado) o *Correctivo* (trabajo que responde a una avería). Es obligatorio, porque lo usan las cifras del
[Programa de MPP](enrollments.md): la proporción preventiva, el cumplimiento, el trabajo planificado y los costes. Solo el trabajo
preventivo cuenta para el [cumplimiento](enrollments.md#compliance).

Elíjalo por el motivo del trabajo, no por lo que se hace: cambiar una batería cada tres años es preventivo; cambiarla porque falló es
correctivo. Un cambio se aplica a las cifras de todos los planes con este tipo.

**Tipo de mantenimiento** es el nombre, y **Descripción** explica cuándo usarlo.

## En detalle: roles {#roles}

**Configuración → Mantenimiento → Roles.** Las habilidades u oficios que hacen el trabajo, por ejemplo *Electricista* o *Técnico*. Una
orden de trabajo pide personas por rol (en su pestaña **Recursos**), y una plantilla de orden de trabajo enumera los roles que
necesita. **AI - Maintenance Manager** también puede crearlos y cambiarlos.

Estos roles tratan del trabajo. No dan acceso a Asset Insider; de eso se encargan los roles de seguridad.

### Coste por hora {#role-cost}

El coste de una hora de este rol, usado para el coste de tiempo de las órdenes de trabajo. Se rellena cuando se elige el rol en un
asignado o en una plantilla de asignado, y allí se puede cambiar. Un coste por hora nuevo se aplica a las personas que se añadan
después; las órdenes de trabajo y las plantillas existentes conservan el suyo. Vea [Coste por hora](ai_workorder.md#hourly-cost).

### Personas {#role-people}

Las personas que tienen este rol. En una orden de trabajo, solo ellas se ofrecen para el rol. Una persona puede tener varios roles.

**Rol** es el nombre, y **Descripción** dice qué abarca el rol.

## En detalle: fallos {#failures}

**Configuración → Mantenimiento → Tipos de fallo.** Una lista de tres niveles para registrar qué ha fallado:

- **Tipo de fallo** – qué falló, con un nombre, un código opcional y una descripción. En la pestaña **Asociaciones**, vincúlelo a
  las categorías de activos a las que se aplica.
- **Causas de fallo** – en el formulario del tipo de fallo: por qué falló, cada una con un código opcional.
- **Acciones de fallo** – en el formulario de la causa de fallo: qué hacer ante esa causa.

Por ejemplo: *No imprime* – *Rodillo desgastado* – *Cambiar el rodillo*.

También pueden crearlos y cambiarlos: **AI - Asset Manager**, **AI - Inventory Manager**, **AI - Maintenance Agent**,
**AI - Maintenance Manager**, **AI - Warehouse Agent** y **AI - Warehouse Manager**.

### Dónde se usan los fallos {#failures-use}

Una orden de trabajo y una [solicitud de servicio](ai_servicerequest.md#failure-type) llevan un **Tipo de fallo**. Un
[informe de fallo](ai_workorder.md#failure-reports) registra el tipo, la causa y la acción encontrados para un activo.

Solo se ofrece lo que corresponde: en un informe de fallo, los tipos de la categoría del activo, luego las causas del tipo y luego las
acciones de la causa. Al cambiar el tipo se borran la causa y la acción. En una solicitud de servicio, los tipos de fallo dependen de
la [subcategoría](ai_servicerequest.md#categories) elegida.

### Fallos que ponen trabajo en marcha {#failures-plan}

Un fallo notificado puede poner en marcha un plan de mantenimiento. Un plan por evento que indica el tipo de fallo crea la orden de
trabajo cuando se informa del fallo para un activo al que se aplica el plan. Úselo para fallos en los que la respuesta es siempre la
misma. Vea [Tipo de plan](maintenance-plan.md#plan-type).

## En detalle: resoluciones {#resolutions}

**Configuración → Mantenimiento → Resoluciones** y **Causas raíz.** Listas cortas (nombre y descripción) que cierran una orden de
trabajo: en la sección **Resolución** de la orden, el usuario elige cómo se resolvió el problema y qué lo causó.

- Las **resoluciones** dicen cómo terminó el trabajo, por ejemplo *Reparado*, *Pieza cambiada* o *No se encontró avería*.
- Las **causas raíz** dicen por qué hizo falta el trabajo, por ejemplo *Desgaste*, *Uso incorrecto* o *Corte de corriente*.

Muchas órdenes de trabajo con la causa raíz *Uso incorrecto* piden formación, no más reparaciones. A diferencia de las causas de
fallo, las causas raíz no dependen de un tipo de fallo. Vea [Resolución](ai_workorder.md#resolution).

**AI - Maintenance Manager** también puede crearlas y cambiarlas, y **AI - Asset Manager** las de su propia unidad de negocio y las de
las unidades que dependen de ella.

## En detalle: días no laborables {#non-working-days}

**Configuración → General → Días no laborables.** Festivos oficiales y días libres de la empresa: **Nombre del día**, **Tipo de día**
(*Día festivo* o *Específico de la empresa*) y **Fecha**.

Cuando Asset Insider calcula una duración en días – de una orden de trabajo, una tarea o un pipeline – omite los fines de semana y
los días de esta lista. Un trabajo de tres días que empieza el jueves por la mañana termina el martes por la mañana; cuando el lunes
es festivo, termina el miércoles por la mañana.

Solo cuentan las entradas activas: un día desactivado vuelve a ser laborable.

Las órdenes de trabajo que crea un plan de mantenimiento son la excepción: su fecha de vencimiento se cuenta en días naturales.

### Fecha {#day-date}

Un día de un año. Un festivo que vuelve cada año necesita una entrada para cada año. Añada los festivos del año siguiente antes de que
empiece; las duraciones calculadas antes no cambian.

### Tipo de día {#day-type}

*Día festivo* para un festivo oficial, *Específico de la empresa* para un día libre de su propia empresa. Los dos se omiten de la
misma manera. Los días se aplican a todas las ubicaciones, estén en el país que estén.

## Guías {#guides}

- [Guía de órdenes de trabajo](../guides/work-orders/index.md){#ai-workordertype-work-orders-guide}
