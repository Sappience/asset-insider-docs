---
title: Parámetros
keys: [ai_parameter, ai_parametervalue, ai_parametertogroup, ai_parametertocategory, ai_dropdownoption, ai_multiplevaluesparameter, ai_dynamicparameter, ai_unitofmeasure, parameters-panel]
area: custom-parameters
order: 10
source-hash: 4281eb50b01b
---

Los parámetros son sus propios campos: cualquier dato que quiera registrar sobre activos, empresas, ubicaciones o personas y para el
que la aplicación no tiene campo, como una capacidad, una matrícula o una lectura de contador. Configúrelos en
**Configuración → Parámetros → Parámetros**.

## Crear un parámetro {#create}

Seleccione **Nuevo**; la página del parámetro se abre en su pestaña **Detalles**. En **General**:

- **Nombre** – único.
- **Comportamiento**:
  - *Estático* – un solo valor que usted cambia cuando hace falta;
  - *Dinámico* – una serie de lecturas a lo largo del tiempo, por ejemplo horas de funcionamiento. Un parámetro dinámico siempre
    es *Número*.
- **Tipo** – *Fecha*, *Número*, *Texto*, *Sí/No*, *Desplegable*, *Relación* o *Cálculo*. Para una *Relación*, el
  **Tipo de relación** indica a qué apunta: *Empresa*, *Ubicación*, *Persona* o *Activo*.
- **Aplicable a** – *Activo*, *Empresa*, *Ubicación* y/o *Contacto* (personas). Se puede añadir una tabla más adelante, pero no
  quitarla.
- **Unidad de medida** para los números, un valor predeterminado y, para un parámetro dinámico, el **Valor objetivo** con el que se
  comparan sus lecturas.

En **Configuración**, cada tabla marcada tiene una fila:

- **Obligatorio** – todos los registros de esa tabla deben tener un valor;
- **Aplicar a nuevos** – los registros nuevos de esa tabla reciben el parámetro solos.

El nombre, el comportamiento, el tipo, el tipo de relación, la unidad y **Crear columna** no se pueden cambiar después de crear el
parámetro.

**Crear columna** añade además el parámetro como una columna real a las tablas a las que se aplica, para poder usarlo en vistas,
filtros e informes. La columna y el valor del parámetro se mantienen iguales.

## Desplegables y unidades {#options}

- Un parámetro *Desplegable* tiene su propia lista de opciones, en **Opciones de la lista** una vez guardado el parámetro.
- Las unidades se guardan en **Configuración → Parámetros → Unidades de medida** (nombre y descripción); también puede añadir una con
  **+** en la página del parámetro.

## Cálculos {#calculation}

Un parámetro de tipo *Cálculo* obtiene su valor a partir de dos lados (cada uno, un parámetro o un número fijo) y un operador
(+, −, ×, ÷). Para un parámetro dinámico, elija qué cifra de sus lecturas se usa: último valor notificado, mínimo, máximo, suma o
promedio. Dividir entre cero deja el valor vacío.

## Vincular parámetros a grupos y categorías {#groups-categories}

Para dar un parámetro a los activos de un grupo o una categoría, asócielos: en la pestaña **Asociaciones** del parámetro con
**Asociar grupos** o **Asociar categorías**, o en la pestaña **Parámetros** del grupo o de la categoría con
**Añadir parámetros**. Cada asociación tiene un valor predeterminado, **Obligatorio** y:

- **Aplicar a los activos actuales** – añade el parámetro a los activos que ya están en el grupo o la categoría;
- **Aplicar a los nuevos activos** – lo añade a los activos que se creen más adelante en el grupo o la categoría, o que se muevan al
  grupo;
- para una categoría, **Asociar subcategorías** – incluye sus categorías secundarias.

Las asociaciones nuevas se guardan como borradores con **Guardar borrador**; nada llega a los activos hasta que selecciona
**Activar borradores**. La activación se ejecuta en segundo plano y abarca todas las asociaciones en borrador del parámetro, también
las de otros grupos y categorías. Un borrador se puede editar o eliminar. Una asociación activa solo se puede cambiar, y su
**Aplicar a los activos actuales** y su **Asociar subcategorías** se quedan como estaban.

- Una asociación de grupo prevalece sobre una asociación de categoría para el mismo parámetro.
- Los valores que los activos ya tienen nunca se sobrescriben, y mover un activo a otro grupo no le quita los parámetros del grupo
  anterior.

Las empresas, las ubicaciones y las personas reciben al crear el registro un parámetro cuya **Configuración** tiene
**Aplicar a nuevos** para su tabla. Para darlo a registros existentes, use **Asociar** o **Asociar todo** en la pestaña
**Asociaciones** del parámetro.

## Introducir valores {#values}

La pestaña **Parámetros** de un activo, una empresa, una ubicación o una persona lista sus valores de parámetro:

- cambie un valor en su sitio: se guarda al instante;
- un parámetro obligatorio se marca como obligatorio, con **Obligatorio para este grupo** u **Obligatorio para esta categoría**
  cuando lo pide su grupo o su categoría;
- **Nuevo parámetro** añade un parámetro que el registro aún no tiene;
- desactive un valor que ya no necesita y muestre los valores inactivos.

Mientras un parámetro obligatorio no tenga valor, el formulario del registro muestra una advertencia con el nombre del parámetro.

## Lecturas {#readings}

Para un parámetro dinámico, seleccione **Agregar lectura** e introduzca el valor y la fecha. El campo muestra la última lectura;
**Mostrar detalles** muestra las lecturas como un gráfico de tendencia frente al **Objetivo**, con la suma, el promedio, el mínimo y
el máximo. Estos totales se recalculan según una programación, así que una lectura nueva puede tardar un rato en llegar a ellos.

## Guías {#guides}

- [Guía de parámetros personalizados](../guides/custom-parameters/index.md){#ai-parameter-custom-parameters-guide}
