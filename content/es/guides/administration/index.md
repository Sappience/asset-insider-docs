---
title: Guía de administración
area: administration
order: 10
source-hash: 156d767599d0
---

Esta guía es para el administrador que configura Asset Insider para la organización: dónde están los ajustes, cómo activar y
desactivar funciones opcionales con [módulos](../../topics/ai_module.md) y cómo adaptar la ayuda a su organización en la página
[Administración de la ayuda](../../topics/help-admin.md).

## Antes de empezar {#before}

- Necesita acceso al área **Configuración**. La página **Administración de la ayuda** es para los gestores de Asset Insider.
- Algunos módulos necesitan antes datos de su equipo de TI: una clave de mapa para **Azure Maps**, el sitio de SharePoint o el
  almacenamiento de Azure Blob para **Galería de imágenes**, y acceso a Intune para **Integración con Microsoft Intune**.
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
   - *Galería de imágenes* – dónde se guardan las fotos de los activos.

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

En **Administración de la ayuda** añade la ayuda propia de su organización y cambia los temas de ayuda de Asset Insider. Todos
ven el resultado en el panel de Ayuda y en el **Centro de ayuda**.

1. Cambie al área **Ayuda y soporte** y abra **Administración de la ayuda**.
2. La pestaña **Vínculos** muestra las filas de ayuda de su organización junto a los vínculos de Asset Insider. **Origen** indica
   de quién es una fila: *Su organización* o *Asset Insider*.

   ![La pestaña Vínculos de Administración de la ayuda](img/help-admin-links.png)

### Añadir un vínculo de ayuda {#help-link}

1. En la pestaña **Vínculos**, seleccione **Nuevo**.
2. En **Nuevo vínculo de ayuda**, elija la **Clase**:
   - *Enlace* – un vínculo adicional, por ejemplo un procedimiento propio o un vídeo de formación; **Tipo de enlace** define su
     icono;
   - *Nota de tema* – su texto encima del tema de Asset Insider;
   - *Sustitución de tema* – su texto en lugar del tema de Asset Insider;
   - *Ocultar tema* – el tema de Asset Insider no se muestra.
3. Rellene el **Título**, la **URL** de un enlace y las **Claves de ayuda**: las tablas o páginas en las que aparece la fila,
   separadas por comas, por ejemplo `ai_workorder, maintenance-plan`.
4. Si quiere, limítela con **Idioma**, **Destinatarios** y **Orden**.
5. Seleccione **Guardar**.

![El panel Nuevo vínculo de ayuda](img/help-admin-new-link.png)

Para sustituir un vínculo de Asset Insider por uno propio, selecciónelo y elija **Reemplazar**; marque
**Mostrar también la estándar** para mostrar ambos. **Desactivar** oculta una fila a los usuarios; desde esta página nunca se
eliminan filas. Más en [Administración de la ayuda](../../topics/help-admin.md#links).

### Cambiar un tema de ayuda {#help-topic}

1. Abra la pestaña **Temas**. Muestra cada clave de ayuda con su tema de Asset Insider y lo que su organización le ha añadido.

   ![La pestaña Temas de Administración de la ayuda](img/help-admin-topics.png)

2. Seleccione un tema y elija **Editar una copia**. El editor se abre con el texto actual del tema.
3. Cambie el texto. **Vista previa** muestra cómo lo verán los usuarios; **Insertar imagen** añade una imagen.
4. Seleccione **Guardar**. Su copia se muestra en lugar de la página de Asset Insider.

**Restablecer** vuelve a mostrar la página estándar. Para una tabla sin tema de Asset Insider, elija **Nuevo tema** y escriba el suyo:
consulte [Escribir un tema propio](../../topics/help-admin.md#new-topic). Más en [Administración de la ayuda](../../topics/help-admin.md#topics).

### Informar de una versión de su propia solución {#help-release}

1. Abra la pestaña **Notas de versión** y elija **Nuevo**.
2. Elija la **Solución**, compruebe la **Versión** e indique la **Fecha de la versión**.
3. Escriba un **Resumen** breve y agregue cada cambio con su **Tipo** y un texto con las palabras de los usuarios.
4. Seleccione **Guardar**. Los usuarios ven la nota en **Centro de ayuda → Novedades** cuando la versión está instalada.

Más en [Notas de versión](../../topics/help-admin.md#releases).

### Revisar la ayuda después de una actualización {#help-warnings}

La pestaña **Advertencias** muestra lo que hay que revisar, por ejemplo **Copia desactualizada** cuando la página de Asset
Insider cambió después de hacer su copia, o **Campo sin ayuda** cuando una columna de un formulario no tiene descripción. Abra la
advertencia y siga su consejo. La pestaña **Documentación** muestra de qué sitio de documentación y de qué versión viene la
ayuda.

![La pestaña Advertencias de Administración de la ayuda](img/help-admin-warnings.png)

Para llevar su ayuda a otro entorno, use **Exportar** e **Importar** en la pestaña **Vínculos**; vea
[Llevar la ayuda a otro entorno](../../topics/help-admin.md#export-import).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Un módulo no se puede guardar porque ya existe uno | Ya hay un módulo de ese tipo. Ábralo desde **Módulos**, o desde **Módulos inactivos** si se desactivó, y actívelo. |
| Los usuarios no ven el mapa | Compruebe que el módulo *Azure Maps* está activo y que los usuarios están en el equipo *Azure Maps*. |
| Faltan los campos de un módulo en su formulario | El formulario muestra solo los campos de su **Tipo de módulo**. Compruebe que está elegido el tipo correcto. |
| Todos ven una advertencia de licencia | Se usan más usuarios o activos de los que permite la licencia. Póngase en contacto con Asset Insider para ampliar la licencia. |
| **Administración de la ayuda** muestra **Sin acceso** | Su rol de seguridad no puede leer los vínculos de ayuda. Pida el rol *AI - Asset Insider Manager*. |
| Un vínculo de ayuda no aparece | Revise sus **Claves de ayuda**, **Idioma** y **Destinatarios**, y que esté activo. |
