---
title: Guía de parámetros personalizados
area: custom-parameters
order: 10
source-hash: f3e14a1aa0bf
---

Esta guía muestra cómo registrar su propia información en activos, empresas, ubicaciones y personas: crea un parámetro, se lo da
a los registros adecuados (mediante grupos y categorías, o uno a uno) y rellena sus valores. Los ejemplos usan un parámetro
dinámico, *Battery Health*, que un equipo de flota lee cada mes en sus cortacéspedes con asiento. La referencia está en
[Parámetros](../../topics/ai_parameter.md).

## Antes de empezar {#before}

- Para configurar parámetros necesita acceso al área **Configuración**. Para crearlos y asociarlos necesita el derecho de crear y
  cambiar parámetros; los botones que no puede usar aparecen atenuados y su información sobre herramientas explica por qué.
- Decida qué quiere registrar:
  - qué tablas lo necesitan: activos, empresas, ubicaciones o personas;
  - *Estático* (un solo valor que cambia cuando hace falta) o *Dinámico* (una serie de lecturas a lo largo del tiempo, como
    las horas de funcionamiento);
  - su tipo y su unidad, y si es obligatorio;
  - para activos: qué grupos o categorías lo reciben.
- **Crear columna** añade una columna real a las tablas, y las tablas tienen un límite de columnas. Pregunte a su equipo de
  soporte antes de activarla.

## Crear un parámetro {#create}

1. Cambie al área **Configuración** y abra **Parámetros → Parámetros**. La lista muestra todos los parámetros con su tipo,
   comportamiento, tablas y asociaciones.

   ![La lista Parámetros en Configuración](img/parameters-list.png)

2. Seleccione **Nuevo**. La página **Nuevo parámetro** se abre en su pestaña **Detalles**.
3. En **General**, rellene:
   - **Nombre**: único;
     <!-- CHECK: the topic says "letters, digits and spaces; no special characters", but neither the page nor the plug-ins refuse other characters (CreateAttribute only strips them from the column schema name). -->
   - **Comportamiento**: *Estático* o *Dinámico*. Un parámetro dinámico siempre es *Número*;
   - **Tipo**: *Fecha*, *Número*, *Texto*, *Sí/No*, *Desplegable*, *Relación* o *Cálculo*. Para una *Relación*, elija también el
     **Tipo de relación**: *Empresa*, *Ubicación*, *Persona* o *Activo*;
   - **Aplicable a**: las tablas *Activo*, *Empresa*, *Ubicación* y/o *Contacto* (personas);
   - si quiere, **Orden de visualización** (el orden en la pestaña **Parámetros** de un registro) y **Descripción** (se
     muestra como información sobre herramientas);
   - un valor predeterminado, para el tipo elegido;
   - para un número, la **Unidad de medida**; seleccione **+** para añadir una unidad que no está en la lista;
   - para un parámetro dinámico, el **Valor objetivo** con el que se comparan sus lecturas.
4. En **Configuración**, una fila por cada tabla marcada:
   - **Obligatorio**: todos los registros de esa tabla deben tener un valor;
   - **Aplicar a nuevos**: los registros nuevos de esa tabla reciben el parámetro solos.
5. Seleccione **Guardar**. La página muestra **Parámetro creado.**

![La pestaña Detalles de un parámetro: General y Configuración](img/parameter-details.png)

El nombre, el comportamiento, el tipo, el tipo de relación y **Crear columna** no se pueden cambiar después de crear el
parámetro. Se puede añadir una tabla a **Aplicable a** más adelante, pero no quitarla.

- Un parámetro *Desplegable* recibe su lista en **Opciones de la lista** una vez guardado: seleccione **Nueva opción** para cada
  valor y luego elija el predeterminado. Vea [Desplegables y unidades](../../topics/ai_parameter.md#options).
- Un *Cálculo* obtiene su valor de un **Lado izquierdo** y un **Lado derecho** (cada uno, otro parámetro o un valor) y un
  **Operador**. Vea [Cálculos](../../topics/ai_parameter.md#calculation).

## Dar el parámetro a los activos mediante grupos y categorías {#groups}

Los parámetros de los activos suelen venir del grupo o la categoría del activo. Un vínculo de un parámetro con un grupo o una
categoría es una asociación: empieza como borrador, y nada llega a los activos hasta que la activa.

1. En el parámetro, abra la pestaña **Activos**. Muestra **Categorías asociadas**, **Grupos asociados** y
   **Activos asociados**.
2. Seleccione **Asociar** en **Grupos asociados** (o en **Categorías asociadas**).
3. En el panel, establezca:
   - **Aplicar a los activos actuales**: da el parámetro a los activos que ya están en el grupo;
   - **Aplicar a los nuevos activos**: lo da a los activos que se añadan al grupo más adelante o que se muevan a él;
   - **Obligatorio**: los activos de este grupo deben tener un valor;
   - para categorías, **Asociar subcategorías**: incluye las categorías secundarias;
   - el valor predeterminado para estos activos.
4. Elija los grupos y seleccione **Guardar borrador**. Las filas nuevas tienen el estado *Borrador*.

   ![El panel Asociar grupos: la configuración de la asociación y los grupos que se pueden elegir](img/associate-groups.png)

5. Seleccione **Activar asociaciones** en la cinta del parámetro y confirme con **Activar**. La activación se ejecuta en segundo
   plano; la pestaña muestra lo que se está ejecutando y se actualiza cuando termina. Las filas pasan a *Activo* y los activos del
   grupo aparecen en **Activos asociados**.

![La pestaña Activos: las categorías, los grupos y los activos asociados](img/associations.png)

Una fila en borrador se puede cambiar con **Editar** o quitar con **Eliminar**. Una fila activa solo se puede cambiar:
**Aplicar a los activos actuales** y **Asociar subcategorías** se quedan como estaban. Seleccione varias filas para editarlas
juntas.

Para dar el parámetro a activos sueltos, seleccione **Asociar** en **Activos asociados** y elíjalos, hasta 300 a la vez.

Un grupo prevalece sobre una categoría para el mismo parámetro. Los valores que los activos ya tienen nunca se sobrescriben.
Más en [Vincular parámetros a grupos y categorías](../../topics/ai_parameter.md#groups-categories).

## Empezar desde un grupo o una categoría {#from-group}

Puede hacer lo mismo desde el otro lado: abra el grupo o la categoría y su pestaña **Parámetros**.

1. Seleccione **Añadir parámetros**, elija el parámetro, establezca la configuración de la asociación y guarde. Repítalo para cada
   parámetro.
2. Abra el parámetro y seleccione **Activar asociaciones** en su cinta.

![La pestaña Parámetros de un grupo](img/group-parameters.png)

Activar un parámetro activa todas sus asociaciones en borrador, también las de otros grupos y categorías.

**Editar** con varias filas seleccionadas guarda en todas ellas todos los ajustes del panel, así que compruebe cada uno antes de
guardar.

## Dar el parámetro a empresas, ubicaciones y personas {#records}

Las pestañas **Empresas**, **Ubicaciones** y **Personas** del parámetro listan los registros que tienen el parámetro, con su
**Valor actual**.

- **Asociar**: elija los registros y seleccione **Asociar**. Las selecciones grandes se ejecutan en segundo plano.
- **Asociar todo**: da el parámetro a todos los registros activos de esa tabla, en segundo plano.
- Con **Aplicar a nuevos** marcado en **Configuración**, los registros creados más adelante reciben el parámetro solos.

## Rellenar valores {#values}

1. Abra el activo, la empresa, la ubicación o la persona y su pestaña **Parámetros** (en empresas y ubicaciones la pestaña
   todavía se llama **Parameters**). Cada parámetro es un campo, según el **Orden de visualización**.
2. Escriba o elija el valor. Se guarda al instante; junto a los comandos aparece **Guardado**.
3. Para añadir un parámetro que el registro aún no tiene, seleccione **Nuevo parámetro**, elija el **Parámetro** y guarde.

![La pestaña Parámetros de un activo](img/asset-parameters.png)

- Un parámetro obligatorio se marca como obligatorio, con **Obligatorio para este grupo** u **Obligatorio para esta categoría**
  cuando lo pide su grupo o su categoría.
- Use **⋯** para desactivar un valor que ya no necesita. El menú de vistas muestra los valores **Activos** o **Inactivos**; el
  cuadro de búsqueda los filtra por nombre.
- Mientras un parámetro obligatorio no tenga valor, el formulario del registro muestra una advertencia con el nombre del
  parámetro, y los cambios del registro no se pueden guardar.

## Registrar lecturas {#readings}

Un parámetro dinámico no se escribe: recibe lecturas.

1. En la pestaña **Parámetros**, seleccione **+** (**Agregar lectura**) junto al parámetro.
2. En el panel que se abre, introduzca el **Valor** y, cuando no se acaba de tomar, la **Fecha**.
3. Seleccione **Guardar y cerrar**.

![El panel para agregar una lectura: fecha y valor](img/add-reading.png)

El campo muestra la última lectura. Seleccione **Mostrar detalles** para ver el gráfico de tendencia frente al **Objetivo**, la
**Suma**, el **Promedio**, el **Mínimo** y el **Máximo**, y las **Lecturas recientes**.

![Los detalles de un parámetro dinámico: la tendencia frente al objetivo, los totales y las lecturas recientes](img/readings.png)

Los totales se recalculan según una programación, así que una lectura nueva puede tardar un rato en llegar a ellos. Más en
[Lecturas](../../topics/ai_parameter.md#readings).

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Los activos de un grupo no tienen el parámetro | La asociación sigue en *Borrador*. Abra el parámetro y seleccione **Activar asociaciones**. |
| Un activo nuevo no recibe el parámetro | Compruebe que la asociación del grupo o la categoría tiene **Aplicar a los nuevos activos** en *Sí* y está *Activo*. |
| **Hay un proceso de asociación en segundo plano para este parámetro** | Espere a que termine (la pestaña se actualiza sola) e inténtelo de nuevo. |
| **Ya existe un parámetro con este nombre** | Elija otro nombre o use el parámetro existente. |
| **No se puede quitar un valor guardado de Aplicable a** | Una tabla, una vez guardada, se queda. Desactive en los registros los valores que ya no necesita. |
| Un formulario avisa de que un parámetro obligatorio no tiene valor | Rellene el valor en la pestaña **Parámetros** o añada una lectura para un parámetro dinámico. |
| Un campo o un botón aparece atenuado | No tiene el derecho para usarlo; la información sobre herramientas dice cuál. Pida ayuda a su administrador. |
