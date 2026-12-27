---
title: Usuarios y acceso
keys: [systemuser, businessunit, team, role, access-manager]
area: people-access
order: 10
source-hash: 85aaace9aa45
---

Lo que cada usuario puede ver y hacer en Asset Insider depende de su **unidad de negocio** y de sus **roles de seguridad**. Gestione
los usuarios, las unidades de negocio y los equipos en el área **Configuración**, grupo **Sistema**, y los roles con el **Access Manager**.

## Para qué sirve {#purpose}

Las personas deben ver los activos y las órdenes con los que trabajan, y no los de otra región o empresa. Deben poder hacer su propio
trabajo, y no aprobar su propia compra ni cambiar un presupuesto por error. Asset Insider lo resuelve con dos preguntas: *qué* puede hacer
esta persona (el rol) y *dónde* (la unidad de negocio). Cambie cualquiera de las dos y no hay que volver a configurar nada más.

## Cuándo usarlo {#use-cases}

- **Un nuevo compañero** – un técnico empieza en el taller de Plovdiv. Usted le da el mismo acceso que a un compañero con **Copiar
  acceso**.
- **Dos regiones, un responsable** – el responsable de mantenimiento se ocupa del Norte y del Sur. Recibe el rol en ambas unidades de
  negocio.
- **Alguien se va** – sus roles pasan a su sucesor, y su licencia queda libre.
- **Una aprobación no encuentra a nadie** – usted comprueba en el Access Manager quién puede aprobar en esa unidad de negocio.
- **Una revisión de accesos** – el auditor pregunta quién puede ver qué. Usted exporta la matriz.

Un técnico o un solicitante que nunca inicia sesión no necesita un usuario: basta con una [persona](contact.md).

Cómo hacerlo, paso a paso: [Guía de personas y acceso](../guides/people-access/index.md).

## Cómo funciona {#how-it-works}

### Un rol en una unidad de negocio {#role-in-unit}

Los roles funcionan por unidad de negocio: un usuario tiene un rol en una unidad de negocio, y ve y cambia los registros de esa unidad de
negocio. La misma persona puede ser responsable de mantenimiento en una unidad de negocio y tener acceso de solo lectura en otra. Un rol en
una unidad de negocio no cubre las unidades de negocio que dependen de ella; también en ellas hace falta el rol. Unos pocos roles llegan
más lejos:

- **AI - Asset Insider Manager** trabaja con los registros de todas las unidades de negocio;
- **AI - Master Data Manager** mantiene los datos maestros de toda la empresa;
- **AI - Asset Manager** cubre también los activos de las unidades de negocio inferiores;
- **AI - Asset Insider Baseline User** cubre los activos propios del usuario, no los de todos.

### A dónde pertenece un registro {#record-unit}

Usted no elige la unidad de negocio de un activo o de una orden. [La decide la ubicación](#business-units). Cuando un activo pasa a una
ubicación de otra unidad de negocio, las personas de allí lo ven desde ese momento.

### Usuario y persona {#user-person}

Un usuario inicia sesión; una [persona](contact.md) aparece en el trabajo: como responsable, como técnico, como quien tiene un activo. Están
vinculados, para que quien inicia sesión encuentre su propio trabajo.

## Qué cambia {#effects}

- **Lo que ven las personas** – las listas, el mapa y los paneles muestran solo los registros a los que llegan sus roles.
- **Lo que pueden hacer las personas** – los botones y los campos siguen al rol.
- **Las aprobaciones** – un aprobador se busca por rol en la unidad de negocio de la ubicación de la transacción. Quite el último rol de
  allí, y la aprobación no encuentra a nadie.
- **La licencia** – cada persona que abre la aplicación ocupa una licencia de usuario.

Un rol que da o quita en el Access Manager cuenta desde el momento en que lo aplica; puede que el usuario tenga que volver a abrir la
aplicación para notarlo.

## Quién hace qué {#roles}

Asset Insider incluye estos roles:

| Rol | Para |
|---|---|
| **AI - Asset Insider Manager** | el administrador funcional de Asset Insider; puede abrir el Access Manager |
| **AI - Master Data Manager** | datos maestros: categorías, grupos, ubicaciones y parámetros |
| **AI - Asset Manager** | el ciclo de vida de los activos; puede aprobar |
| **AI - Supply Chain Manager** | órdenes de compra y de transferencia; puede aprobar |
| **AI - Warehouse Manager** | trabajo de almacén; puede aprobar |
| **AI - Inventory Manager** | verificaciones de inventario y artículos; puede aprobar |
| **AI - Maintenance Manager** | órdenes de trabajo y planes de mantenimiento; puede aprobar |
| **AI - Financial Manager** | costes y presupuestos; puede aprobar |
| **AI - Purchasing Agent** | trabaja con órdenes de compra existentes; por ejemplo, las confirma y las recibe |
| **AI - Warehouse Agent** | traslados, recepciones y transferencias |
| **AI - Maintenance Agent** | realiza órdenes de trabajo y tareas |
| **AI - Asset Insider Baseline User** | los activos y las solicitudes de servicio propios del usuario |
| **AI - Read-only** | solo lectura |
| **AI - Azure Maps** | el mapa; se asigna al equipo Azure Maps |

Un usuario puede tener varios roles; se suman. Empiece con el rol más pequeño que cubra el trabajo.

Los roles que pueden aprobar se usan en las [políticas de aprobación](ai_approvalpolicy.md#approvers): un aprobador debe tener el rol en la
unidad de negocio de la ubicación de la transacción.

### Quién gestiona el acceso {#access-rights}

| Quién | Hace |
|---|---|
| Administrador del sistema | da y quita roles |
| **AI - Asset Insider Manager** | añade y cambia usuarios, equipos y unidades de negocio; abre el Access Manager para comprobar quién tiene qué rol |
| **AI - Master Data Manager** | añade y cambia usuarios, equipos y unidades de negocio |

Para cambiar roles también hace falta el derecho a asignar roles. Los roles de Asset Insider no lo incluyen, así que, sin otro rol, un
Asset Insider Manager ve el Access Manager en solo lectura.

## En detalle: usuarios {#users}

Un usuario es una persona que inicia sesión en Asset Insider. Su equipo de TI añade la cuenta al entorno; después, el usuario aparece en la
lista. Pasos: [Añadir un usuario](../guides/people-access/index.md#add-user). Además de los datos estándar del usuario, el formulario de
usuario muestra los campos siguientes.

### Licencia de Asset Insider {#ai-license}

*Sí* significa que el usuario tiene una licencia de Asset Insider. Se marca cuando el usuario abre Asset Insider por primera vez, si hay una
licencia libre; los usuarios con licencia cuentan para el [límite de la licencia](ai_module.md#licence). Cuando no queda ninguna libre, el
usuario ve **Licencia requerida** y no puede usar la aplicación.

Póngalo en *No* para alguien que ya no usa Asset Insider, así libera la licencia. Si vuelve a abrir la aplicación, ocupa una de nuevo.

### Persona {#contact}

El registro de persona de este usuario, que se usa donde el usuario aparece como responsable. Una persona solo puede pertenecer a un usuario,
y un usuario solo a una persona: cuando uno de los dos ya está vinculado, usted ve con quién, y primero quita ese vínculo. Puede establecer
el vínculo en el usuario o en la [persona](contact.md#user); el otro lado lo sigue.

### Equipos y Roles de seguridad {#user-teams-roles}

Los **Equipos** y los **Roles de seguridad** del usuario. La lista de roles no le dice de un vistazo en qué unidad de negocio cuenta cada
rol. El [Access Manager](#access-manager) sí, y muestra también los roles que vienen de los equipos.

### Unidad de negocio principal {#home-unit}

La unidad de negocio a la que pertenece el usuario. No lo limita: un usuario puede tener roles también en otras unidades de negocio, salvo
que su administrador lo haya desactivado en el entorno. Entonces solo son posibles los roles en la unidad de negocio principal.

## En detalle: unidades de negocio y equipos {#units-teams}

### Unidades de negocio {#business-units}

Las unidades de negocio dividen la organización, por ejemplo en regiones o empresas. Cada ubicación pertenece a una unidad de
negocio, y la ubicación es la que decide: los activos, las órdenes de trabajo y otros registros de una ubicación pertenecen a la
unidad de negocio de la ubicación. Si cambia la unidad de negocio de una ubicación, sus registros la siguen al cabo de un minuto,
aproximadamente.

El formulario de la unidad de negocio muestra su **Centro de costes** y sus **Ubicaciones**, el **Número de activos** y sus activos
en un **Mapa**. El número de activos se actualiza más o menos cada hora.

### Cómo dividir {#split}

Cree una unidad de negocio donde las personas no deben ver los activos de las demás, o donde aprueba otra persona. No cree una por cada
centro: un árbol de [ubicaciones](ai_location.md#hierarchy) muestra los centros sin dividir el acceso. Cada unidad de negocio que añade
necesita sus roles, sus aprobadores y sus [centros de costes](ai_cost.md#setup).

### Equipos {#teams}

Los equipos agrupan usuarios. Un rol asignado a un equipo se aplica a todos sus miembros. Eso ahorra trabajo cuando muchas personas
necesitan el mismo acceso: usted añade o quita al miembro, no los roles. El equipo *Azure Maps* es un ejemplo: da a sus miembros el mapa.

Pasos: [Colocar el usuario en una unidad de negocio y en equipos](../guides/people-access/index.md#business-unit).

## En detalle: Access Manager {#access-manager}

El Access Manager muestra y cambia quién tiene qué rol en qué unidad de negocio. Pueden abrirlo los administradores del sistema y los
Asset Insider Managers; para cambiar roles también hace falta el derecho a asignar roles.

### Las cuatro vistas {#access-views}

| Vista | Muestra |
|---|---|
| **Por usuario** | los roles de un usuario en cada unidad de negocio, incluidos los que recibe a través de un equipo |
| **Por unidad de negocio** | quién tiene qué rol en una unidad de negocio, opcionalmente con sus unidades de negocio secundarias |
| **Por rol** | cuántos usuarios tienen un rol en cada unidad de negocio; un aviso donde nadie puede aprobar |
| **Matriz** | todo de un vistazo, solo lectura |

Empiece con **Por usuario** cuando alguien no ve algo, con **Por unidad de negocio** cuando un centro recibe personal nuevo, con **Por rol**
cuando una aprobación no encuentra a nadie, y con **Matriz** para una revisión. Puede filtrar por estado, licencia y unidad de negocio
principal; al principio solo se muestran los usuarios habilitados.

### Cambiar el acceso {#access-change}

Un cambio es un clic en una celda, que da o quita ese rol en esa unidad de negocio. Para varios a la vez hay:

- **Asignar rol** y **Quitar rol** – varios usuarios y roles, si quiere también para las unidades de negocio secundarias;
- **Copiar acceso** – da a un usuario el mismo acceso que a otro. Usted elige si se quitan los roles que el primer usuario no tiene.

Nada ocurre en el acto. Los cambios se reúnen en una lista de cambios pendientes, y **Revisar cambios** los muestra junto con las
advertencias. **Aplicar** los lleva a cabo, **Descartar todo** los elimina. Cada cambio muestra si se ha aplicado correctamente; los que han
fallado se quedan en la lista. Pasos: [Dar acceso](../guides/people-access/index.md#give-access).

### Advertencias antes de aplicar {#access-warnings}

| Advertencia | Qué significa |
|---|---|
| alguien pasa a ser aprobador | el rol puede aprobar, así que las solicitudes de aprobación de esas unidades de negocio van a este usuario |
| nadie tiene ya un rol de aprobación | las aprobaciones de los registros de esa unidad de negocio no encuentran aprobador; dé antes el rol a otra persona |
| perdería el acceso a la página | quita su propio último rol que la abre; no puede aplicar hasta que retire ese cambio |
| nadie podría gestionar ya el acceso | se iría el último **AI - Asset Insider Manager**; no puede aplicar |

### Parcial {#partial}

**Parcial** marca un rol que se tiene en una unidad de negocio, pero no en todas sus unidades de negocio secundarias: haga clic en él para
completar lo que falta. No es un error: a veces la falta es intencionada. Aparece a menudo cuando se añadió una unidad de negocio nueva
después de dar los roles.

### Sin titular {#no-holder}

En **Por rol**, marca una unidad de negocio activa donde nadie tiene un rol que pueda aprobar. Cuando una
[política de aprobación](ai_approvalpolicy.md#matching) pide ese rol, la aprobación no encuentra allí ningún aprobador.

### Qué no se puede cambiar aquí {#access-limits}

- Los roles que se tienen a través de un equipo están marcados con **Equipo**. Cámbielos en el equipo.
- Los roles que no son de Asset Insider se muestran en solo lectura con **Mostrar todos los roles**.
- No puede dar un rol con más acceso que el suyo.

### Exportar {#access-export}

**Exportar a CSV** guarda la vista actual como archivo CSV, por ejemplo para una revisión de accesos.

## Guías {#guides}

- [Guía de personas y acceso](../guides/people-access/index.md){#systemuser-people-access-guide}
- [Guía de administración](../guides/administration/index.md){#systemuser-administration-guide}
