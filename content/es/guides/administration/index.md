---
title: Guía de administración
area: administration
order: 10
source-hash: c707feafe919
---

Esta guía es para el administrador que configura Asset Insider para la organización: dónde están los ajustes, cómo activar y
desactivar funciones opcionales con [módulos](../../topics/ai_module.md) y cómo adaptar [la ayuda](../../topics/help-admin.md) a su
organización.

## Antes de empezar {#before}

- Necesita acceso al área **Configuración**. La ayuda la cambian los gestores de Asset Insider.
- Algunos módulos necesitan antes datos de su equipo de TI: una clave de mapa para **Azure Maps**, el sitio de SharePoint o el
  almacenamiento de Azure Blob y la aplicación de imágenes para **Galería de imágenes**, y acceso a Intune para **Integración con Microsoft Intune**.
- Los usuarios, las unidades de negocio, los equipos y los roles de seguridad se explican en
  [Usuarios y acceso](../../topics/systemuser.md).

## Encontrar los ajustes {#settings-area}

1. Seleccione el selector de áreas en la parte inferior del menú izquierdo y elija **Configuración**.
2. El menú izquierdo muestra ahora las tablas de configuración de Asset Insider.

| En el área Configuración | Qué configura allí |
|---|---|
| **Políticas de aprobación**, **Días no laborables** | quién aprueba qué (vea la [Guía de aprobaciones](../approvals/index.md)) y los días en que nadie trabaja |
| **Parámetros**, **Unidades de medida**, **Matriz de criticidad** | los [parámetros](../../topics/ai_parameter.md) de los activos y la [matriz de criticidad](../../topics/criticality-matrix.md) |
| **Presupuestos**, **Líneas presupuestarias** | los [presupuestos](../../topics/ai_budget.md) |
| **Tipos de mantenimiento**, **Roles**, **Tipos de órdenes de trabajo**, **Categorías de servicio**, **Subcategorías de servicios**, **Tipos de fallo**, **Resoluciones**, **Causas raíz** | las listas que usan las órdenes de trabajo y las solicitudes de servicio |
| **Plantillas de pipeline**, **Plantillas de órdenes de trabajo**, **Plantillas de tareas** | las [plantillas](../../topics/ai_workordertemplate.md) de órdenes de trabajo |
| **Transacciones**, **Centros de P&L**, **Tipos de transacción** | los [costes e ingresos](../../topics/ai_cost.md) |
| **Usuarios**, **Unidades de negocio**, **Equipos** | los [usuarios y el acceso](../../topics/systemuser.md) |
| **Módulos** | las funciones opcionales de Asset Insider, más abajo |

## Activar un módulo {#modules}

Un módulo activa una función o una integración opcional. Hay un módulo por cada **Tipo de módulo**.

1. En el área **Configuración**, abra **Módulos** en **Configuraciones de la aplicación**. La lista muestra los módulos activos.

   ![La lista Módulos en el área Configuración](img/modules.png)

2. Seleccione **Nuevo**.
3. Elija el **Tipo de módulo**:
   - *Azure Maps* – los activos y las ubicaciones en un mapa;
   - *Botones – Guías prácticas* – guías prácticas vinculadas a tablas;
   - *Integración con Microsoft Intune* – los dispositivos administrados desde Intune;
   - *Presupuestación* – el año fiscal de los presupuestos;
   - *Galería de imágenes* – dónde se guardan las fotos de los activos, vea [más abajo](#image-storage).

   ![Un módulo nuevo: las opciones de Tipo de módulo](img/new-module.png)

4. El nombre se rellena a partir del tipo, y el formulario muestra los campos de ese tipo. Rellénelos; lo que necesita cada tipo
   está en [Módulos y ajustes](../../topics/ai_module.md#modules).
5. Seleccione **Guardar**. El tipo ya no se puede cambiar después.

Al guardar un módulo *Azure Maps* se crea el equipo *Azure Maps*: añada a él a los usuarios que deben ver las pestañas de mapa.

## Cambiar los ajustes de un módulo {#module-settings}

Abra el módulo desde **Módulos**, cambie sus campos y guárdelo. Por ejemplo, el módulo *Presupuestación* contiene el
**Primer mes del año fiscal**: un presupuesto nuevo añade sus 12 meses a partir de ese mes.

![El módulo Presupuestación con el Primer mes del año fiscal](img/budgeting-module.png)

Dos módulos tienen filas de **Configuración del módulo** debajo de sus campos:

- *Botones – Guías prácticas* – una tabla y la guía que se muestra para ella;
- *Integración con Microsoft Intune* – un campo de Intune y el parámetro de Asset Insider que rellena.

Seleccione **+** (Nuevo) en **Configuración del módulo** para añadir una fila. El nombre de cada ajuste debe ser único. Más en
[Módulos y ajustes](../../topics/ai_module.md#settings).

## Configurar el almacenamiento de imágenes {#image-storage}

Las imágenes de la [Galería de imágenes](../../topics/images-gallery.md) se guardan en Dataverse, y no tiene que hacer nada para ello. Siga
este capítulo para guardar las imágenes nuevas en SharePoint o Azure Blob Storage. Necesita el rol **System Administrator**, y un
administrador de Microsoft Entra y del almacenamiento. Qué significa cada campo está en
[Módulos y ajustes](../../topics/ai_module.md#image-gallery).

### Crear la aplicación de imágenes {#picture-app}

Una vez para su organización. Una sola aplicación sirve para todos sus entornos.

1. En el centro de administración de Microsoft Entra, abra **App registrations** y seleccione **New registration**. Póngale un nombre, por
   ejemplo *Asset Insider Image Storage*, solo para esta organización y sin dirección de redirección.
2. Anote el **Application (client) ID** y el **Directory (tenant) ID**.
3. Para SharePoint, agregue el permiso de aplicación **Sites.Selected** de Microsoft Graph y conceda el consentimiento de administrador. No
   necesita ningún otro permiso.

### Preparar el almacenamiento {#prepare-storage}

Una vez para cada entorno. Un entorno de pruebas nunca debe usar el almacenamiento de producción.

**SharePoint**

1. Cree un sitio para las imágenes con una biblioteca de documentos. Anote la dirección del sitio y el id. de lista de la biblioteca.
2. Dé a la aplicación de imágenes el rol *write* solo en ese sitio, con Microsoft Graph.

**Azure Blob Storage**

1. Cree una cuenta de almacenamiento con un contenedor privado.
2. Dé a la aplicación de imágenes el rol *Storage Blob Data Contributor* en el contenedor y *Storage Blob Delegator* en la cuenta. Los roles
   nuevos pueden tardar unos minutos.
3. Agregue una regla CORS al servicio Blob: la dirección de su entorno como origen, los métodos GET, HEAD, PUT y OPTIONS, y los encabezados
   `content-type` y `x-ms-*`.

### Conectar y cambiar {#connect-storage}

1. En **Configuración → Módulos**, abra el módulo **Galería de imágenes**. Si no hay ninguno, [créelo](#modules) con **Almacenamiento de
   destino** *Dataverse*.
2. Rellene los campos del nuevo almacenamiento y seleccione **Guardar**. De momento, deje **Almacenamiento de destino** como está.
3. En la aplicación de imágenes, cree un secreto de cliente para este entorno y copie su valor (**Value**).
4. En el módulo, seleccione **Establecer secreto de la aplicación**. Introduzca el id. de la aplicación, el id. de inquilino, el secreto y
   la fecha en que caduca, y guarde.
5. Seleccione **Probar conexión**. Los cuatro pasos deben salir bien. Si alguno falla, el mensaje dice qué comprobar.
6. Cambie **Almacenamiento de destino** al nuevo almacenamiento y seleccione **Guardar**. A partir de ahora, las imágenes nuevas van allí.
7. Agregue, abra, reemplace y elimine una imagen en un activo para ver que funciona.

### Preparar las imágenes existentes {#prepare-pictures}

Solo cuando su organización ya tenía imágenes en SharePoint o Azure Blob Storage antes de que existiera la pestaña **Galería**.

1. Siga los pasos anteriores con el mismo sitio o contenedor que antes.
2. Abra el módulo en el entorno donde se agregaron las imágenes, nunca en una copia, y seleccione **Preparar imágenes existentes**.
3. Confirme que este es el entorno original y empiece. Mantenga la ventana abierta. Puede detenerse y continuar más tarde.
4. Compruebe las imágenes que se nombran como no preparadas. Su archivo se eliminó, o el módulo indica otro sitio o contenedor que antes.

### Renovar el secreto {#renew-secret}

El módulo le avisa 30 días antes de que caduque el secreto. Cree uno nuevo en la aplicación de imágenes, introdúzcalo con **Establecer
secreto de la aplicación** y seleccione **Probar conexión**. Después elimine el anterior en Microsoft Entra.

### Después de copiar un entorno {#copied-environment}

La copia también contiene el secreto del original, así que quienes tienen acceso a la copia pueden abrir las imágenes del original.

1. Dé a la copia su propio sitio o contenedor. Para Azure Blob Storage, agregue también la regla CORS con la dirección de la copia.
2. En el módulo de la copia, introdúzcalo para cada almacenamiento que esté rellenado.
3. Seleccione **Establecer secreto de la aplicación** con un secreto propio y después **Probar conexión**.

## Desactivar un módulo {#deactivate}

Solo se usa un módulo activo. Para desactivar una función, abra su módulo y seleccione **Desactivar**. Para volver a activarla,
abra la vista **Módulos inactivos**, seleccione el módulo y elija **Activar**. Al desactivarlo se conservan los ajustes del
módulo.

<!-- CHECK: confirm that the feature stops at once for open sessions (maps tab, how-to buttons) or only after users reload. -->

## Licencia y variables de entorno {#licence}

- El registro **Información de licencia** lo mantiene el propio Asset Insider: cuenta los usuarios y los activos frente a la
  licencia. Cuando se usan más de los permitidos, todos ven una advertencia. Vea
  [Información de licencia](../../topics/ai_module.md#licence).
- Parte del comportamiento (la zona horaria predeterminada, los roles permitidos en las políticas de aprobación, las etapas de
  las órdenes de trabajo y de las solicitudes de servicio) se define en variables de entorno de la solución de Power Platform.
  Cámbielas solo cuando el soporte de Asset Insider se lo pida. Vea
  [Variables de entorno](../../topics/ai_module.md#environment-variables).

## Adaptar la ayuda {#help}

Usted añade la ayuda propia de su organización y cambia las páginas de ayuda de Asset Insider en el Centro de ayuda, en la propia
página. Todos ven el resultado allí y en el panel de Ayuda, con el icono de un edificio y el nombre de su organización.

1. Cambie al área **Ayuda y soporte** y abra **Centro de ayuda**.
2. Abra la página que quiere cambiar, por ejemplo **Órdenes de trabajo**.
3. Arriba a la derecha, pase de **Leer** a **Editar**. La tarjeta **Editar esta página** muestra lo que puede hacer.

   ![Una página del Centro de ayuda con la edición activada](img/help-edit.png)

Para cambiar la ayuda de la pantalla en la que está, elija allí **Ayuda** y después el lápiz **Editar la ayuda** del panel.

### Agregar una nota {#help-note}

Una nota está encima de la página, y la página sigue recibiendo actualizaciones. Úsela para una regla breve de su organización.

1. En **Editar esta página**, elija **Agregar una nota**.
2. Escriba el **Título** y el **Texto**. La barra de herramientas tiene estilos, listas, vínculos, imágenes y tablas.

   ![El editor de una nota](img/help-note.png)

3. Seleccione **Guardar**.

### Añadir un vínculo de ayuda {#help-link}

1. En **Editar esta página**, elija **Agregar un vínculo**.
2. Rellene el **Título** y la **Dirección web**, y elija en **Se muestra como** qué es, por ejemplo un vídeo o un documento.
3. Para limitarlo, elija un **Idioma**, o abra **Más opciones** y elija **Quién la ve**.
4. Seleccione **Guardar**. El vínculo es un botón en el panel de Ayuda.

Para poner un vínculo propio en lugar de una guía estándar, elija el lápiz que está junto a ella en **Vínculos**. Marque
**Mostrar también el vínculo estándar** para mostrar ambos. Más en
[Agregar un vínculo](../../topics/help-admin.md#add-link).

### Cambiar un tema de ayuda {#help-topic}

1. En **Editar esta página**, elija **Cambiar el texto**. El editor se abre con el texto actual de la página.
2. Cambie el texto.
3. Seleccione **Guardar**. Las personas ven su texto en lugar de la página de Asset Insider, y todavía pueden abrir la estándar.

Los cambios que Asset Insider hace más tarde no aparecen en su texto. Para un añadido breve, agregue mejor una nota.

**Volver a la estándar** quita sus cambios de la página. **Ocultar esta página** saca de la ayuda una página estándar.
Más en [Cambiar una página](../../topics/help-admin.md#topics).

### Escribir una página propia {#help-page}

1. Con **Editar** activado, elija **Nueva página** encima del contenido.
2. Escriba el **Título** y el **Texto**.
3. Elija el **Área**. La página aparece entonces en ella, y el panel de Ayuda la ofrece en todas las páginas de esa área. Sin área
   aparece bajo el nombre de su organización.
4. Si la página es la ayuda de una tabla propia, elija la tabla en **Ayuda de la tabla**.
5. Seleccione **Guardar**.

Las áreas vienen con Asset Insider; no puede añadir propias. Más en [Áreas](../../topics/help-admin.md#areas).

### Informar de una versión de su propia solución {#help-release}

1. En el Centro de ayuda abra **Novedades**, pase a **Editar** y elija **Nueva nota de versión**.
2. Elija la **Solución**, compruebe la **Versión** e indique la **Fecha de la versión**.
3. Escriba un **Resumen** breve y agregue cada cambio con su **Tipo** y un texto con las palabras de los usuarios.
4. Seleccione **Guardar**. Los usuarios ven la nota en **Centro de ayuda → Novedades** cuando la versión está instalada.

Más en [Notas de versión](../../topics/help-admin.md#releases).

### Revisar la ayuda después de una actualización {#help-warnings}

1. En el Centro de ayuda, elija **Gestionar la ayuda**. El número junto al nombre indica cuántos cambios requieren atención.
2. Recorra la pestaña **Requiere atención**. **Comparar** muestra su texto junto a la página estándar que ha cambiado; **Decidir**
   pregunta si conservar un cambio cuya página estándar ya no existe.

   ![La pestaña Requiere atención de Gestionar la ayuda](img/help-manage-attention.png)

3. La pestaña **Sus cambios** muestra todo lo que su organización ha añadido o cambiado. **Quitar** saca un cambio de la ayuda y
   **Restaurar** lo vuelve a mostrar.

   ![La pestaña Sus cambios de Gestionar la ayuda](img/help-manage-changes.png)

Para llevar su ayuda a otro entorno, use **Exportar** e **Importar** en **Gestionar la ayuda**; vea
[Llevar la ayuda a otro entorno](../../topics/help-admin.md#export-import).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Un módulo no se puede guardar porque ya existe uno | Ya hay un módulo de ese tipo. Ábralo desde **Módulos**, o desde **Módulos inactivos** si se desactivó, y actívelo. |
| Los usuarios no ven el mapa | Compruebe que el módulo *Azure Maps* está activo y que los usuarios están en el equipo *Azure Maps*. |
| Faltan los campos de un módulo en su formulario | El formulario muestra solo los campos de su **Tipo de módulo**. Compruebe que está elegido el tipo correcto. |
| Todos ven una advertencia de licencia | Se usan más usuarios o activos de los que permite la licencia. Póngase en contacto con Asset Insider para ampliar la licencia. |
| **Gestionar la ayuda** muestra **Sin acceso** | Su rol de seguridad no puede leer los vínculos de ayuda. Pida el rol *AI - Asset Insider Manager*. |
| Un vínculo de ayuda no aparece | Revise su **Idioma** y **Quién la ve**, y que en **Gestionar la ayuda → Sus cambios** esté *Visible*. |
