---
title: Módulos y ajustes
keys: [ai_module, ai_setting, ai_licenseinformation, environmentvariabledefinition, environmentvariablevalue, ai_flowrequest]
area: administration
order: 10
source-hash: 0d425674bd82
---

Los administradores activan funciones e integraciones opcionales con **módulos**, en **Configuración → Configuraciones de la aplicación →
Módulos**.

## Módulos {#modules}

Cree un módulo con **Nuevo** y elija su **Tipo de módulo**. Cada tipo tiene sus propios ajustes:

| Tipo de módulo | Qué hace |
|---|---|
| **Azure Maps** | muestra los activos y las ubicaciones en un mapa: el proveedor del mapa y su clave, y los colores de los niveles de riesgo. Al guardar se crea el equipo *Azure Maps*; sus usuarios ven las pestañas del mapa. |
| **Botones – Guías prácticas** | vincula guías prácticas a tablas |
| **Integración con Microsoft Intune** | trae los dispositivos administrados de Intune a Asset Insider, con los campos que se copian |
| **Presupuestación** | el **Primer mes del año fiscal** de los [presupuestos](ai_budget.md) |
| **Galería de imágenes** | dónde se guardan las fotos de los activos: SharePoint o Azure Blob Storage |

Solo se usa un módulo activo; desactívelo para apagar la función.

## Ajustes {#settings}

Algunos módulos tienen filas de **Configuración** debajo: para Guías prácticas, una tabla y su guía; para Intune, un campo de Intune y el
parámetro que rellena. El nombre de cada ajuste debe ser único.

## Información de licencia {#licence}

Asset Insider guarda un registro de **Información de licencia** con el estado de la licencia, el número de usuarios y de activos
permitidos y en uso, y la fecha de la última comprobación de la licencia. Se crea y se actualiza automáticamente y no se puede
eliminar. Cuando hay más usuarios o activos en uso de los que permite la licencia, todos ven un aviso.

## Variables de entorno {#environment-variables}

Parte del comportamiento se define en variables de entorno, que un administrador cambia en la solución de Power Platform: por
ejemplo, la zona horaria predeterminada, los roles de seguridad que se pueden usar en las políticas de aprobación, las etapas de los
procesos de orden de trabajo y de solicitud de servicio, las reglas del motor de planes de mantenimiento y del tablero de órdenes de
trabajo, y los cuadros de diálogo. Cámbielas solo cuando se lo pida el soporte de Asset Insider.

## Solicitudes de flujo {#flow-requests}

Las **Solicitudes de flujo** son una cola técnica: algunas páginas pasan a través de ellas los trabajos más largos a un flujo en
segundo plano. Cada solicitud muestra su **Operación**, su **Estado** (*Pendiente*, *En ejecución*, *Correcto* o *Con errores*) y,
si lo hay, el error. Las solicitudes terminadas se eliminan al cabo de un día.

## Guías {#guides}

- [Guía de administración](../guides/administration/index.md){#ai-module-administration-guide}
