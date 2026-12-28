---
title: Asset Insider 27.1 – versión 20271.0.1.0
source-hash: 2370db63b405
version: 20271.0.1.0
release: 27.1
hotfix: 1
date: 2026-12-04
---

Esta versión añade el estado No realizado, los activos elegibles en los planes por evento y una exportación e importación de Excel de planes de mantenimiento mucho más amplia, además de cinco correcciones.

## Nuevo {#new}

- (maintenance) **Estado No realizado.** Las órdenes de trabajo, los pipelines y las líneas de planes de mantenimiento que vencieron y no se hicieron se pueden cerrar como No realizado en lugar de Cancelado. El trabajo no realizado cuenta como cerrado, no tiene coste y aparece en rojo en las páginas del programa. El **motivo** es obligatorio en las órdenes de trabajo no realizadas y canceladas.
- (maintenance-plans) **Activos elegibles.** En un plan por evento activado, la pestaña de inscripciones muestra los activos que el plan inscribirá cuando ocurra su evento. Desde ahí puede excluir un activo.

## Mejorado {#improved}

- (maintenance) **Los pipelines** toman sus fechas reales de inicio y fin de sus órdenes de trabajo. Un ajuste permite que su organización cierre los pipelines a mano.
- (maintenance-plans) **Exportación e importación de Excel de planes de mantenimiento:** un archivo por clase de plan, ayuda en cada columna, botones de filtro en cada hoja y un resultado que muestra el siguiente paso de cada plan. La importación rechaza las filas que ya existen y nunca sobrescribe un plan que alguien cambió mientras tanto. Un archivo admite hasta 50 planes y 20.000 filas.

## Corregido {#fixed}

- (maintenance-plans) Un plan de mantenimiento aún en configuración puede cambiar sus condiciones y eventos sin volver al paso del disparador, lo que eliminaba sus acciones.
- (maintenance-plans) Los responsables de mantenimiento pueden activar, publicar e inscribir sin permisos adicionales.
- (maintenance-plans) La ejecución diaria de la programación ya no se detiene en planes con líneas de activos bifurcadas.
- (maintenance-plans) Restringir la superposición del calendario se aplica también a las líneas añadidas al inscribir un activo.
- (criticality) Cuando una actualización de criticidad no puede guardar un activo, ahora se detiene e informa de un error, en lugar de ejecutarse durante días e informar de que todo fue bien.
