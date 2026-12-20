---
title: Usuarios y acceso
keys: [systemuser, businessunit, team, role, access-manager]
area: people-access
order: 10
source-hash: d11997a43331
---

Lo que cada usuario puede ver y hacer en Asset Insider depende de su **unidad de negocio** y de sus **roles de seguridad**. Gestione
los usuarios, las unidades de negocio y los equipos en el área **Configuración**, grupo **Sistema**, y los roles con el **Access Manager**.

## Usuarios {#users}

Un usuario es una persona que inicia sesión en Asset Insider. Además de los datos estándar del usuario, el formulario de usuario
muestra:

- **Licencia de Asset Insider**: se marca cuando el usuario abre Asset Insider; los usuarios con licencia cuentan para el límite de la licencia;
- **Persona**: el registro de persona de este usuario, que se usa donde el usuario aparece como responsable;
- los **Equipos** y los **Roles de seguridad** del usuario.

## Unidades de negocio {#business-units}

Las unidades de negocio dividen la organización, por ejemplo en regiones o empresas. Cada ubicación pertenece a una unidad de
negocio, y la ubicación es la que decide: los activos, las órdenes de trabajo y otros registros de una ubicación pertenecen a la
unidad de negocio de la ubicación. Si cambia la unidad de negocio de una ubicación, sus registros la siguen al cabo de un minuto,
aproximadamente.

El formulario de la unidad de negocio muestra su **Centro de costes** y sus **Ubicaciones**, el **Número de activos** y sus activos
en un **Mapa**.

## Equipos {#teams}

Los equipos agrupan usuarios. Un rol asignado a un equipo se aplica a todos sus miembros.

## Roles de seguridad {#roles}

Asset Insider incluye estos roles:

| Rol | Para |
|---|---|
| **AI - Asset Insider Manager** | el administrador funcional de Asset Insider; puede usar el Access Manager |
| **AI - Master Data Manager** | datos maestros: categorías, grupos, ubicaciones, parámetros y ajustes |
| **AI - Asset Manager** | el ciclo de vida de los activos; puede aprobar |
| **AI - Supply Chain Manager** | órdenes de compra y de transferencia; puede aprobar |
| **AI - Warehouse Manager** | trabajo de almacén; puede aprobar |
| **AI - Inventory Manager** | inventarios y artículos; puede aprobar |
| **AI - Maintenance Manager** | órdenes de trabajo y planes de mantenimiento; puede aprobar |
| **AI - Financial Manager** | costes y presupuestos; puede aprobar |
| **AI - Purchasing Agent** | crea órdenes de compra |
| **AI - Warehouse Agent** | traslados, recepciones y transferencias |
| **AI - Maintenance Agent** | realiza órdenes de trabajo y tareas |
| **AI - Asset Insider Baseline User** | los activos y las solicitudes de servicio propios del usuario |
| **AI - Read-only** | solo lectura |
| **AI - Azure Maps** | el mapa; se asigna al equipo Azure Maps |

Los roles funcionan por unidad de negocio: un usuario tiene un rol en una unidad de negocio, y ve y cambia los registros de esa
unidad de negocio. Los roles que pueden aprobar se usan en las [políticas de aprobación](ai_approvalpolicy.md#approvers): un aprobador
debe tener el rol en la unidad de negocio de la ubicación de la transacción.

## Access Manager {#access-manager}

El Access Manager muestra y cambia quién tiene qué rol en qué unidad de negocio. Pueden abrirlo los administradores del sistema y los
Asset Insider Managers; para cambiar roles también hace falta el permiso para asignar roles.

| Vista | Muestra |
|---|---|
| **Por usuario** | los roles de un usuario en cada unidad de negocio, incluidos los que recibe a través de un equipo |
| **Por unidad de negocio** | quién tiene qué rol en una unidad de negocio, opcionalmente con sus unidades de negocio hijas |
| **Por rol** | cuántos usuarios tienen un rol en cada unidad de negocio; un aviso donde nadie puede aprobar |
| **Matriz** | todo de un vistazo, solo lectura |

Para cambiar el acceso:

1. Haga clic en una celda de la cuadrícula para dar o quitar ese rol en esa unidad de negocio, o use **Asignar rol** / **Quitar rol**,
   si quiere también para las unidades de negocio hijas, o **Copiar acceso** para dar a un usuario el mismo acceso que a otro.
   Los cambios se reúnen en una lista de cambios pendientes.
2. Seleccione **Revisar cambios**, compruebe la lista y los avisos (por ejemplo, quitar el último aprobador de una unidad de negocio
   o su propio acceso a la página).
3. Seleccione **Aplicar** (o **Descartar todo**). Cada cambio muestra si se ha aplicado correctamente.

**Parcial** marca un rol que el usuario tiene en una unidad de negocio, pero no en todas sus unidades de negocio hijas: haga clic en
él para completar lo que falta. **Exportar a CSV** guarda la vista actual como archivo CSV. Los roles que no son de Asset Insider se muestran en solo lectura con **Mostrar
todos los roles**.

## Guías {#guides}

- [Guía de personas y acceso](../guides/people-access/index.md){#systemuser-people-access-guide}
- [Guía de administración](../guides/administration/index.md){#systemuser-administration-guide}
