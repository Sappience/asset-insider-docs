---
title: Asset Insider 27.1 – versión 20271.0.0.3
source-hash: 0f1858fffbda
version: 20271.0.0.3
release: 27.1
date: 2026-11-23
---

Los planes de mantenimiento funcionan con un nuevo motor de programación integrado y se configuran en la nueva página Planes de mantenimiento. Cada activo y cada ubicación tiene una pestaña Programa de MPP, los activos reciben una calificación de criticidad ponderada, y nuevas páginas para las jerarquías, el mapa, la cronología de activos y los valores de parámetros sustituyen a pantallas anteriores. La aplicación tiene un nuevo aspecto en el azul de Asset Insider.

## Nuevo {#new}

- (maintenance-plans) **Página Planes de mantenimiento.** Cree un plan paso a paso (disparador, bifurcación, acciones, configuración de inscripción) y actívelo desde la página. Los cambios de un plan activado van a un borrador que usted publica; los diálogos indican a cuántas inscripciones afecta el cambio.
- (maintenance-plans) **Exportar a Excel e importar desde Excel** planes, disparadores, filtros, eventos, acciones, elementos y ramas, con una vista previa de cada cambio antes de guardarlo.
- (maintenance-plans) **Objetos excluidos** en la configuración de inscripción: objetos que nunca deben inscribirse en el plan.
- (maintenance-plans) **Pestaña Programa de MPP en activos y ubicaciones.** Tarjetas de resumen, una cronología y un calendario del trabajo planificado, las inscripciones con sus líneas y, en los activos, los planes por evento a los que el activo podría unirse.
- (maintenance-plans) **Programa de MPP en el menú.** Un solo lugar de trabajo sobre todo lo que su rol puede leer: trabajo inscrito, próximo y vencido, trabajo pendiente, cumplimiento, cobertura y coste, con pestañas para planes, acciones, cronología, calendario, costes y excepciones.
- (assets) **Cronología de activos** muestra el historial de eventos de un activo en su formulario y, desde el menú, los eventos de todos los activos.
- (assets) **El mapa de Asset Insider** muestra los activos y las ubicaciones con coordenadas en Azure Maps o Google Maps. Sustituye al mapa anterior del menú y de los formularios.
- (master-data) **Explorador de jerarquías** muestra las jerarquías de categorías, empresas, ubicaciones y unidades de negocio como árbol o como diagrama. Los activos tienen su propia página con las mismas posibilidades.
- (criticality) **Matriz de criticidad.** Defina atributos de criticidad con una puntuación y un peso; cada activo recibe una calificación de criticidad cuando se crea o se mueve.
- (custom-parameters) **Parámetros para ubicaciones, personas y empresas**, no solo para activos. Un parámetro puede ser obligatorio y añadirse automáticamente, y tiene un icono, una unidad de medida y valores calculados.

## Mejorado {#improved}

- (maintenance-plans) **Motor de planes integrado.** La activación, la comprobación diaria, la publicación y la creación de órdenes de trabajo se ejecutan en segundo plano con el progreso en porcentaje, también con decenas de miles de activos.
- (maintenance-plans) **El tipo de mantenimiento es obligatorio.** Su clase de trabajo decide si un plan cuenta como preventivo o correctivo.
- (maintenance-plans) La bifurcación puede usar solo los valores de los activos filtrados, y los filtros pueden indicar un activo o una ubicación concretos.
- (maintenance-plans) Restringir la superposición del calendario se puede cambiar en un borrador, y las líneas de programación canceladas se pueden reactivar.
- (maintenance-plans) Hay una sola inscripción abierta por plan y objeto. Una inscripción fallida se vuelve a inscribir en la misma fila cuando se rellena su fecha.
- (maintenance-plans) Las líneas de programación guardan su fecha de fin real, y las inscripciones dadas de baja muestran el motivo.
- (maintenance) Las plantillas de órdenes de trabajo muestran su coste estimado, y las plantillas de artículos su precio unitario.
- (maintenance) Las órdenes de trabajo y los pipelines de los planes de mantenimiento se crean mucho más rápido que antes.
- (custom-parameters) **Los valores de los parámetros** se ven y se editan en una pestaña del registro. Los valores obligatorios que faltan se señalan.
- (assets) Los activos tienen una foto, fechas de instalación y de enajenación y una calificación de criticidad.
- (master-data) Las ubicaciones tienen datos de garantía. Las empresas, las ubicaciones y las unidades de negocio muestran su número de activos.
- (service-requests) Las solicitudes de servicio admiten una foto.
- (inventory-checks) Las líneas de la verificación de inventario muestran la foto del activo.
- (items) Los grupos, los parámetros y los artículos usan una única lista de unidades de medida.
- (administration) **Nuevo aspecto:** el tema de la aplicación en el azul de Asset Insider, el logotipo en el encabezado y los iconos en el color del tema.
- (administration) Las cuadrículas de las nuevas páginas funcionan como las demás vistas de la aplicación: editar filtros y columnas, menús de columna y cambio de ancho. Recuerdan sus ajustes.
- (administration) Las fechas siguen su formato personal. Las nuevas páginas están disponibles en inglés, búlgaro y español.

## Corregido {#fixed}

- (maintenance-plans) En búlgaro y español, el número de coincidencias y la vista previa de un plan fallaban con condiciones del disparador combinadas con Y / O.
- (maintenance-plans) La publicación de un borrador fallaba si en él se había eliminado un grupo de filtros.
- (maintenance-plans) Los objetos sin valor en la fecha de un calendario dinámico se inscribían y se daban de baja de nuevo cada día.
- (maintenance-plans) Una inscripción fallida no se podía volver a inscribir, ni siquiera después de rellenar su fecha.
- (maintenance-plans) Los campos de desplazamiento en días de los planes de mantenimiento no aceptaban el signo menos.
- (maintenance) Cambiar la plantilla de una orden de trabajo eliminaba todas sus tareas, asignatarios y movimientos de artículos, también los completados.
- (maintenance) Cambiar el activo de una orden de trabajo borraba el grupo de sus tareas.
- (maintenance) Cancelar o eliminar una tarea no liberaba el activo reservado, y un pipeline seguía abierto cuando se cancelaba su última orden de trabajo abierta.
- (maintenance) Borrar la fecha de inicio o de fin de una orden de trabajo hacía fallar el cálculo de la duración.
- (assets) La comprobación de números de serie duplicados señalaba el propio activo al volver a guardarlo.
- (assets) Guardar de nuevo la misma ubicación como socio de un activo borraba el vínculo.
- (custom-parameters) Borrar un valor numérico o Sí / No de un parámetro guardaba 0 o No, y borrar un valor de elección no lo borraba.
- (people-access) La creación de una persona vinculada a un usuario fallaba.

## Eliminado o sustituido {#removed}

- (maintenance-plans) Las inscripciones ya no cambian al instante. El motor de planes integrado las cambia en la comprobación diaria y cuando usted publica.
- (maintenance-plans) Las páginas anteriores de planes de mantenimiento y de cronología se sustituyen por Planes de mantenimiento y Cronología de activos.
- (purchase-orders) La página anterior de órdenes de compra se ha eliminado. Use el formulario de la orden de compra.
- (administration) El color de encabezado propio se sustituye por el tema de Asset Insider.
- (people-access) Varios formularios estándar de Microsoft para personas, usuarios y equipos vuelven a su versión estándar. No se elimina nada.
