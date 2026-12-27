---
title: Guía de personas y acceso
area: people-access
order: 10
source-hash: 337e48b92ea7
---

Esta guía es para el administrador que da acceso a Asset Insider: añade un usuario, lo vincula con el registro de su persona, lo
coloca en la unidad de negocio y los equipos correctos y le da roles de seguridad con el Access Manager. Después comprueba lo que
una persona puede ver y hacer. La referencia está en [Usuarios y acceso](../../topics/systemuser.md).

## Antes de empezar {#before}

- Para abrir el Access Manager necesita el rol **System Administrator** o **AI - Asset Insider Manager**. Para cambiar roles
  también necesita el derecho a asignar roles, que ningún rol de Asset Insider incluye: solo con **AI - Asset Insider Manager** ve el
  acceso, pero no puede cambiarlo. No puede dar un rol con más acceso que el suyo.
- Los usuarios, las unidades de negocio y los equipos están en el área **Configuración**, grupo **Sistema**.
- Decida para cada persona: en qué unidad de negocio trabaja, qué roles necesita allí (vea
  [Roles de seguridad](../../topics/systemuser.md#roles)) y si aprueba transacciones.

## Añadir un usuario {#add-user}

Un usuario es una persona que inicia sesión en Asset Insider. Los usuarios vienen de las cuentas de Microsoft 365 de su
organización.

1. Su administrador de Microsoft 365 crea la cuenta (o usa una existente) y le da una licencia de Power Apps o Dynamics 365.
2. Un administrador de Power Platform añade la cuenta al entorno de Asset Insider.
   <!-- CHECK: exact path (Power Platform admin center → Environments → <env> → Settings → Users → Add user) and whether the environment uses a security group. -->
3. Cambie al área **Configuración** y abra **Sistema → Usuarios**. El nuevo usuario aparece en la lista.

   ![La lista Usuarios en Configuración](img/users.png)

4. Dé al usuario al menos un rol de Asset Insider (vea [Dar acceso](#give-access)). Sin un rol, el usuario no puede abrir la
   aplicación.

Cuando el usuario abre Asset Insider por primera vez, **Licencia de Asset Insider** se pone en *Sí* y el usuario ocupa una de sus licencias
de Asset Insider. Más en [Usuarios](../../topics/systemuser.md#users).

## Vincular el usuario con su persona {#link-person}

Los responsables, los técnicos y los solicitantes son personas. Un usuario que trabaja con activos necesita su propio registro de
persona.

1. Abra el usuario desde **Usuarios**.
2. En **Configuración de Asset Insider**, rellene el campo **Persona** con la persona del usuario. Los datos de la persona se
   muestran al lado.
3. Seleccione **Guardar**.

![Un usuario: configuración de Asset Insider, equipos y roles de seguridad](img/user.png)

También puede vincular muchas personas a la vez desde la lista **Personas**: vea
[Vincular una persona a un usuario](../../topics/contact.md#user).

## Colocar el usuario en una unidad de negocio y en equipos {#business-unit}

Las unidades de negocio dividen su organización, por ejemplo en regiones. Cada ubicación pertenece a una unidad de negocio, y los
registros de una ubicación pertenecen a esa unidad de negocio. Más en
[Unidades de negocio](../../topics/systemuser.md#business-units).

![Una unidad de negocio con su centro de costes, sus ubicaciones y el número de activos](img/business-unit.png)

- La unidad de negocio propia del usuario es su **unidad de negocio principal**. Cámbiela en el usuario con
  **Cambiar unidad de negocio**.
  <!-- CHECK: the Change Business Unit command shows on the Users list / user form in the Asset Insider app (standard command, not in the ribbon customisations). -->
- Un equipo da sus roles a cada uno de sus miembros. Cada unidad de negocio tiene un equipo con su propio nombre. Abra
  **Sistema → Equipos**, abra el equipo y añada el usuario a sus miembros.
  <!-- CHECK: the standard team form's member command label ("Add Existing User" / "Manage members"). -->

## Dar acceso {#give-access}

El Access Manager muestra y cambia quién tiene qué rol en qué unidad de negocio.

1. Abra el **Access Manager**.
   <!-- CHECK: how users open it. There is no site map entry any more, and the user form tab "Access (new)" is hidden (visible = false). -->
2. Seleccione **Por usuario** y elija el **Usuario**. La cuadrícula muestra sus unidades de negocio frente a los roles de Asset
   Insider. Una marca es un rol que el usuario tiene en esa unidad de negocio; **Equipo** es un rol que tiene a través de un
   equipo.

   ![El Access Manager, Por usuario: los roles de un usuario en cada unidad de negocio](img/access-by-user.png)

3. Haga clic en una celda para dar o quitar ese rol en esa unidad de negocio. O seleccione **Asignar rol** (o **Quitar rol**) en
   la cinta, elija los **Usuarios** y los **Roles**, la **Unidad de negocio** y, cuando haga falta,
   **Asignar también en las unidades de negocio secundarias**. Después seleccione **Añadir a los cambios**.

   ![El panel Asignar rol](img/assign-role.png)

4. Para dar a un usuario nuevo el mismo acceso que a un compañero, seleccione **Copiar acceso**, elija **Copiar de** y
   **Copiar a**, y seleccione **Añadir a los cambios**.
5. Seleccione **Revisar cambios**. Lea la lista y las advertencias, por ejemplo cuando nadie tendría ya un rol de aprobación en
   una unidad de negocio, o cuando perdería su propio acceso a la página. Quite un cambio que no quiera, o seleccione
   **Descartar todo**.
6. Seleccione **Aplicar**. Cada cambio muestra si se ha **Hecho** o si ha dado **Error**.

Un rol da acceso a los registros de la unidad de negocio en la que se tiene. Para ver los registros de una región y de las
unidades de negocio que dependen de ella, dé el rol allí con **Asignar también en las unidades de negocio secundarias**. Los roles
que se tienen a través de equipos se cambian en el equipo, no aquí.

## Comprobar lo que puede hacer una persona {#check}

- **Por usuario** – cada rol que tiene el usuario, directamente o a través de un equipo, en cada unidad de negocio. **Parcial**
  significa que el usuario tiene el rol en una unidad de negocio, pero no en todas sus unidades de negocio secundarias; haga clic
  para añadir las que faltan.
- **Por unidad de negocio** – los usuarios de una unidad de negocio y sus roles. Active
  **Incluir unidades de negocio secundarias** para ver toda la región.

  ![El Access Manager, Por unidad de negocio](img/access-by-bu.png)

- **Por rol** – para un rol, cuántos usuarios lo tienen en cada unidad de negocio. **Sin titular** en un rol de aprobación
  significa que las aprobaciones de los registros de esa unidad de negocio no encuentran aprobador: vea
  [Aprobaciones](../approvals/index.md#approvers).

  ![El Access Manager, Por rol: titulares de un rol de aprobación por unidad de negocio](img/access-by-role.png)

- **Matriz** – usuarios frente a unidades de negocio para los roles que elija, solo lectura.
- **Mostrar todos los roles** añade los roles que no son de Asset Insider, solo lectura. **Exportar a CSV** guarda la vista
  actual.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **Licencia requerida** cuando el usuario abre Asset Insider, y el mensaje vuelve a aparecer una y otra vez | Todas sus licencias de Asset Insider están en uso. Libere una (de un usuario que ya no necesita la aplicación) o compre más, y pida al usuario que vuelva a abrir la aplicación. |
| El usuario no encuentra Asset Insider entre sus aplicaciones | El usuario no tiene ningún rol de Asset Insider. Dele uno con el Access Manager. |
| El usuario no ve los registros de una ubicación | Los roles del usuario no cubren la unidad de negocio de la ubicación. Revise **Por usuario** y dé el rol allí, o en una unidad de negocio superior con **Asignar también en las unidades de negocio secundarias**. |
| *Necesita el rol System Administrator o AI - Asset Insider Manager para usar el Access Manager.* | Pida a un administrador que le dé uno de estos roles. |
| *Dataverse rechazó el cambio* | Intentó dar un rol con más acceso que el suyo, o no puede asignar roles. Pida ayuda a un administrador del sistema. |
| No se puede quitar un rol en el Access Manager | El usuario lo tiene a través de un equipo (**Equipo**). Quite al usuario del equipo, o el rol del equipo. |
| **No se encontraron aprobadores** en una transacción | Abra **Por rol** para el rol de aprobación y busque **Sin titular** en la unidad de negocio de la ubicación. |
