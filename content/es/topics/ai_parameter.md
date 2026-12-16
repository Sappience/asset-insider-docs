---
title: Parámetros
keys: [ai_parameter, ai_parametervalue, ai_parametertogroup, ai_parametertocategory, ai_dropdownoption, ai_multiplevaluesparameter, ai_dynamicparameter, ai_unitofmeasure, parameters-panel]
area: custom-parameters
order: 10
source-hash: f7322df2ed1e
---

Los parámetros son sus propios campos: cualquier dato que quiera registrar sobre activos, empresas, ubicaciones o personas y para el
que la aplicación no tiene campo, como una capacidad, una matrícula o una lectura de contador. Configúrelos en
**Ajustes → Parámetros → Parámetros**.

## Crear un parámetro {#create}

Seleccione **Nuevo**; se abre la página del parámetro.

- **Nombre** – letras, dígitos y espacios; sin caracteres especiales.
- **Aplicable a** – *Activo*, *Empresa*, *Ubicación* y/o *Contacto* (personas). Una opción no se puede quitar una vez guardada.
- **Comportamiento de un parámetro**:
  - *Estático* – un solo valor que usted cambia cuando hace falta;
  - *Dinámico* – una serie de lecturas a lo largo del tiempo, por ejemplo horas de funcionamiento.
- **Tipo de parámetro personalizado** – *Fecha*, *Número*, *Texto*, *Sí/No*, *Desplegable*, *Relación* (con una empresa, una
  ubicación, una persona o un activo) o *Cálculo*.
- **Unidad de medida** para los números.
- **Obligatorio para activo**, **Obligatorio para empresa**, **Obligatorio para ubicación**, **Obligatorio para contacto**, y un
  valor predeterminado.

El comportamiento, el tipo, la relación y la unidad no se pueden cambiar después de crear el parámetro.

**Crear columna** añade además el parámetro como una columna real a las tablas a las que se aplica, para poder usarlo en vistas,
filtros e informes. La columna y el valor del parámetro se mantienen iguales.

## Desplegables y unidades {#options}

- Un parámetro *Desplegable* tiene su propia lista de opciones.
- Las unidades se guardan en **Ajustes → Parámetros → Unidades de medida** (nombre y descripción); también puede añadir una desde
  la página del parámetro.

## Cálculos {#calculation}

Un parámetro de tipo *Cálculo* obtiene su valor a partir de dos lados (cada uno, un parámetro o un número fijo) y un operador
(+, −, ×, ÷). Para un parámetro dinámico, elija qué cifra de sus lecturas se usa: último valor notificado, mínimo, máximo, suma o
promedio. Dividir entre cero deja el valor vacío.

## Vincular parámetros a grupos y categorías {#groups-categories}

Para dar un parámetro a los activos de un grupo o una categoría, vincúlelo en la lista **Parámetros** del grupo o de la categoría.
Cada vínculo tiene un valor predeterminado, **Obligatorio** y:

- **Aplicar a los activos actuales** – añade el parámetro a los activos que ya están en el grupo o la categoría;
- **Aplicar a los nuevos activos** – lo añade a los activos que se creen más adelante en el grupo o la categoría, o que se muevan al
  grupo.

Los vínculos nuevos empiezan como borradores. **Actívelos** para aplicarlos. Un vínculo de categoría puede incluir sus categorías
secundarias.

- Un vínculo de grupo prevalece sobre un vínculo de categoría para el mismo parámetro.
- Los valores que los activos ya tienen nunca se sobrescriben, y mover un activo a otro grupo no le quita los parámetros del grupo
  anterior.

Los parámetros de empresas, ubicaciones y personas se añaden al crear el registro, si el parámetro se aplica a los registros nuevos
de esa tabla.

## Introducir valores {#values}

La pestaña **Parámetros** de un activo, una empresa, una ubicación o una persona lista sus valores de parámetro:

- cambie un valor en su sitio: se guarda al instante;
- **Obligatorio** marca un parámetro obligatorio e indica si lo exige su grupo o su categoría;
- añada un parámetro que el registro aún no tiene;
- desactive un valor que ya no necesita y muestre los valores inactivos.

Un registro con parámetros obligatorios sin valor se señala con **Faltan parámetros obligatorios**.

## Lecturas {#readings}

Para un parámetro dinámico, seleccione **Agregar lectura** e introduzca la fecha y el valor. El panel muestra las lecturas como un
gráfico de tendencia, o como totales, frente a un **Valor objetivo** opcional. Cada lectura nueva actualiza el último valor
notificado y la suma, el promedio, el mínimo y el máximo.
