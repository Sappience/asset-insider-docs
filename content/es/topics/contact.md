---
title: Personas
keys: [contact]
area: master-data
order: 40
source-hash: 6377d6f24e9f
shape: setup
---

Las personas son quienes trabajan con sus activos: responsables, técnicos, solicitantes y las personas con las que trata en los
proveedores. Ábralas desde **Partes interesadas → Personas**.

## Para qué sirve {#purpose}

El registro de una persona pone nombre a una responsabilidad: quién responde de un activo, quién realiza una orden de trabajo, quién
está a cargo de un almacén, quién tiene el taladro. Una persona no necesita ser usuario de la aplicación. Así puede asignar un
portátil a cada empleado, también a los que nunca abren Asset Insider.

Usos típicos:

- **Empleados con equipos** – cada persona tiene un portátil y un teléfono, y usted ve de inmediato qué debe devolver cuando se va.
- **Técnicos** – tienen un rol con un coste por hora, reciben órdenes de trabajo y llevan herramientas.
- **Personas responsables de un lugar** – cada ubicación tiene una.
- **Personas en los proveedores y proveedores de servicios** – quien le atiende cuando una reparación se retrasa.

Una **persona** y un **usuario** son dos registros. La persona lleva la responsabilidad; el [usuario](systemuser.md#users) inicia
sesión y tiene los roles que dan acceso. [Vincularlos](#user) une a los dos.

**AI - Asset Insider Manager** y **AI - Master Data Manager** crean y cambian las personas. Paso a paso:
[Añadir las personas](../guides/master-data/index.md#people).

## A qué afecta {#effects}

- **Activos** – la persona puede ser **Responsable** (responde del activo) y **En uso por** (lo tiene en la mano). Vea
  [Activos](ai_asset.md#assignee).
- **La empresa del activo** – cuando una persona pasa a ser responsable mediante una [transferencia rápida](ai_quickmove.md) o una
  [acción rápida](ai_quickaction.md), el activo recibe la **Empresa** de la persona.
- **Quién ve un activo** – el usuario del responsable es el propietario del activo, y un activo en uso se comparte con el usuario de
  la persona que lo tiene.
- **Órdenes de trabajo** – las personas se encuentran por sus [roles](#roles), y el rol aporta el coste por hora.
- **Ubicaciones** – la **Persona principal** de una [ubicación](ai_location.md#primary-person) pasa a ser responsable de los activos
  que se reciben allí.

## En detalle: la persona {#details}

### Nombre, dirección, correo electrónico y teléfono {#create}

**Nombre de pila** y **Apellidos** identifican a la persona. Rellene **Correo electrónico** para todos los que vayan a usar la
aplicación: con él **Asociar usuario** encuentra su usuario.

### Empresa {#company}

La [empresa](account.md) para la que trabaja la persona. Importa por dos motivos:

- una persona de una empresa de tipo *Interno* se lista entre las personas internas; todas las demás, entre las externas;
- un activo entregado a la persona recibe esta empresa. Sin una empresa en la persona, eso no puede ser correcto, así que rellénela
  para todos los que reciben activos.

### Gerente {#manager}

El gerente de la persona, como información sobre a quién dirigirse.

### Rol principal y Roles {#roles}

**Rol principal** es el trabajo principal de la persona, por ejemplo *Técnico*. Es obligatorio. Se añade a los **Roles** de la
persona; añada allí más roles. Cuando cambia el rol principal, el anterior se queda en la lista; quítelo si ya no corresponde.

Las plantillas de órdenes de trabajo piden personas por rol, y los responsables de una orden de trabajo se eligen por rol. El rol
tiene además un coste por hora, que entra en el [coste del trabajo](ai_workorder.md#hourly-cost).

Estos roles describen trabajos. No dan acceso a la aplicación: eso viene de los [roles de seguridad](systemuser.md#roles) del
usuario.

## En detalle: el usuario {#user-details}

### Vincular una persona a un usuario {#user}

Cuando la persona usa la aplicación, vincúlela a su usuario en **Usuario del sistema**. Un usuario solo puede vincularse a una
persona.

- Los activos de los que la persona es responsable pasan entonces a ser propiedad de su usuario.
- Los activos que la persona tiene en uso se comparten con su usuario.

El vínculo funciona desde los dos lados: también se puede hacer en el usuario, y el otro registro lo sigue. Cuando la persona o el
usuario ya están vinculados a otro, la aplicación rechaza el vínculo e indica el otro registro; quite primero ese vínculo.

Cuando elige otro usuario, los activos pasan al nuevo y termina el acceso compartido del anterior. Cuando vacía
**Usuario del sistema**, también termina el acceso compartido, pero el propietario de los activos no cambia.

### Asociar usuario para muchas personas {#associate-user}

Un administrador o **AI - Asset Insider Manager** puede vincular muchas personas a la vez: selecciónelas en la lista y elija
**Asociar usuario**. Cada persona se empareja con el usuario cuyo nombre de inicio de sesión es el **Correo electrónico** de la
persona. El resultado le dice a quién se vinculó y a quién no, y por qué: la persona no tiene correo electrónico, ningún usuario
tiene ese nombre de inicio de sesión, o uno de los dos ya está vinculado.

## En detalle: qué tiene la persona {#form}

### Lista de equipos {#equipment}

Los activos y artículos entregados a la persona, con la fecha y si están *Equipado* o *Devuelto*. Úsela para lo que una persona lleva
consigo: un aparato de medición, un taladro, un teléfono.

- Solo se ofrecen los activos y artículos que están en las [ubicaciones](#locations) de la persona. De los artículos, solo se pueden
  entregar las *Herramientas* que hay allí en inventario, hasta la cantidad disponible.
- Un activo entregado pasa a *En uso*, con la persona en **En uso por**. Las herramientas salen del inventario.
- Un activo que otra persona todavía tiene se quita automáticamente de la lista de esa persona.
- **Volver** cierra la línea: el activo vuelve a estar *Listo para usar* y las herramientas vuelven al inventario.

**AI - Asset Insider Manager**, **AI - Asset Manager**, **AI - Maintenance Manager** y **AI - Maintenance Agent** entregan equipos.
**Volver** se ofrece a los dos roles de mantenimiento y a los administradores del sistema.

Para hacer a la persona *responsable* de un activo, cambie en su lugar el responsable con una
[transferencia rápida](ai_quickmove.md) o una [acción rápida](ai_quickaction.md).

### Ubicaciones {#locations}

Las ubicaciones a las que está vinculada la persona, normalmente donde trabaja. Vincule a la persona a cada ubicación de la que toma
equipos: sin una ubicación, no se le puede entregar nada. Una acción rápida que cambia el responsable también ofrece solo activos
de las ubicaciones del nuevo responsable.

### Parámetros {#parameters}

Los valores de los [parámetros personalizados](ai_parameter.md) de la persona, por ejemplo una clase de permiso de conducir o un
número de certificado. Una persona nueva recibe los parámetros configurados para aplicarse a las personas nuevas.

### Vistas {#views}

La lista muestra todas las personas. Otras vistas muestran las personas internas, las externas o las que son usuarios de Asset
Insider. Cuando alguien se va, recoja sus equipos y cambie el responsable de sus activos antes de desactivar a la persona.

## Guías {#guides}

- [Guía de datos maestros](../guides/master-data/index.md){#contact-master-data-guide}
- [Guía de personas y acceso](../guides/people-access/index.md){#contact-people-access-guide}
