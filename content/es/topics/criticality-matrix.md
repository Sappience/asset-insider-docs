---
title: Matriz de criticidad
keys: [criticality-matrix]
area: criticality
order: 30
source-hash: 41458d336eb2
---

La matriz de criticidad califica lo crítico que es cada activo. Se abre desde **Configuración → Parámetros → Matriz de criticidad**.

## Para qué sirve {#purpose}

No todos los activos importan igual: un generador averiado en un centro de datos puede parar el negocio; una impresora de oficina
averiada, no. La matriz de criticidad convierte ese juicio en un número por activo, calculado con las mismas reglas para todos, para que
pueda ver de qué activos ocuparse primero y explicar por qué.

## Cuándo usarla {#use-cases}

- **Decidir qué va primero** – colorea o filtra el [Asset Insider Map](asset-insider-map.md) por calificación de criticidad y ve dónde
  están sus activos más críticos.
- **El mismo equipo, un riesgo distinto** – una unidad de refrigeración es mucho más crítica en un centro de datos que en una oficina.
  Una [excepción](#overrides) para el centro de datos le da una calificación más alta.
- **Un valor que difiere por activo** – se conoce el tiempo de reparación de cada máquina. Un [atributo de parámetro](#source) usa el
  valor propio de cada activo en lugar de uno para todos.
- **Las reglas cambian** – tras una revisión de seguridad, Seguridad tiene que contar más. Cambia los pesos en un [borrador](#draft)
  mientras los activos conservan su calificación, y publica cuando todos están de acuerdo.

Para guardar un valor en un activo sin calificarlo, basta con un [parámetro personalizado](ai_parameter.md).

Cómo hacerlo, paso a paso: [Guía de criticidad](../guides/criticality/index.md).

## Cómo funciona {#setup}

### Qué hace la matriz de criticidad {#overview}

La matriz de criticidad da a cada activo activo una [calificación de criticidad](#rating) de 1 a 10.

La configuración tiene una matriz General y cualquier número de [excepciones](#overrides) para una ubicación y/o una categoría. Cada matriz es una lista de [atributos](#attributes) (por ejemplo Seguridad, Medio ambiente, Operaciones) con un valor y un peso.

Un activo recibe la calificación de [la única matriz que coincide con él](#matching).

### Calificación de criticidad {#rating}

Calificación de criticidad = la suma de valor × peso ÷ 100 de los atributos de la matriz.

Ejemplo: 10 × 25 % + 8 × 25 % + 6 × 25 % + 6 × 20 % + 4 × 5 % = 7,4.

La calificación está en el activo (Calificación de criticidad) y se audita. La pestaña Parámetros del activo muestra el desglose y por qué recibió esa matriz.

### Qué matriz recibe un activo {#matching}

Para cada activo las excepciones se comprueban en [orden de coincidencia](#match-order); la primera que coincide le da su matriz:

- las excepciones con ubicación y categoría, primero las más específicas;
- luego las excepciones solo de ubicación o solo de categoría – [Primero ubicación o categoría](#first) decide qué tipo gana cuando coinciden ambas;
- después [General, si se usa](#use-general).

Una excepción coincide cuando la ubicación (y la categoría) del activo es la de la excepción, o está debajo si la excepción [incluye los registros secundarios](#applies-to).

Sin coincidencia y sin General: el activo no tiene matriz ni calificación.

### Estado de la configuración {#status}

Toda la configuración – General y todas las excepciones – está en Borrador, Activa o Inactiva.

- Borrador: nunca publicada; los activos no tienen calificación. Edite libremente y luego [Active](#activate).
- Activa: publicada y de solo lectura. [Editar configuración activa](#draft) abre un borrador.
- Inactiva: [desactivada](#deactivate); los activos no tienen calificación. Edite libremente y luego Active de nuevo.

El estado y la fecha de publicación están en el encabezado.

## Qué cambia {#publish}

### Activar {#activate}

Activar publica la configuración y da a cada activo activo su matriz y calificación, [en segundo plano](#updating).

Antes comprueba toda la configuración: [cada matriz suma 100 %](#weight), los ámbitos son válidos y no hay dos excepciones con la misma ubicación y categoría.

### Editar configuración activa, Publicar borrador, Cancelar borrador {#draft}

Una configuración activa es de solo lectura.

- Editar configuración activa abre un borrador: cambie General y las excepciones. Mientras tanto los activos conservan la configuración publicada.
- Publicar borrador publica los cambios y [actualiza solo los activos afectados](#updating).
- Cancelar borrador descarta los cambios: las excepciones y atributos agregados en el borrador se eliminan, el resto vuelve a la versión publicada.

### Desactivar {#deactivate}

Desactivar deja la configuración inactiva y borra la matriz y la calificación de cada activo, [en segundo plano](#updating).

La configuración publicada se conserva: [Activar](#activate) la recupera. No es posible mientras haya un borrador abierto.

### Actualización de los activos {#updating}

Activar, Publicar borrador y Desactivar actualizan los activos en segundo plano. Mientras tanto se muestra una barra y solo funciona Actualizar.

Tarda minutos para unos miles de activos y horas para cientos de miles.

Mover una ubicación o categoría a otro padre también actualiza los activos que hay debajo. La pestaña Parámetros de un activo tiene Recalcular para un solo activo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Master Data Manager**, **AI - Asset Manager**, **AI - Asset Insider Manager** | configuran, cambian y publican la matriz de criticidad |
| Asset Insider | da a cada activo activo su matriz y su calificación, y las actualiza cuando cambia el activo |

## En detalle: General {#general}

### Atributos {#attributes}

Los atributos son aquello por lo que se juzga la criticidad de un activo. Cada uno tiene un código, un nombre, una descripción, un [origen (Fija o Parámetro)](#source), un valor de 1 a 10 y un [peso](#weight).

Una configuración General nueva empieza con 10 atributos estándar; Agregar atributo agrega uno fijo, uno de un parámetro o de nuevo uno estándar (con peso 0 %).

Una excepción empieza como copia de los atributos de General. Los cambios posteriores en General no se copian a las excepciones.

### Valor fijo o parámetro {#source}

- Fija: el valor (1 – 10) es el mismo para todos los activos de la matriz.
- Parámetro: el valor propio de cada activo de un parámetro numérico, redondeado y dentro de 1 – 10. Solo se pueden usar parámetros numéricos estáticos, activos y obligatorios para los activos.

Un cambio del valor del parámetro de un activo actualiza su calificación al instante. Mientras el valor esté vacío, el activo no tiene calificación.

### Peso y peso total {#weight}

El peso (0 – 100 %) es cuánto cuenta un atributo. 0 % significa que no cuenta.

Los pesos de una matriz deben sumar 100 %. [Activar](#activate) y [Publicar borrador](#draft) siguen desactivados hasta que General y cada excepción sumen 100 %; la información sobre herramientas indica cuáles no.

### Calificación base y puntos {#base-rating}

Puntos = valor × peso ÷ 100. Calificación base = la suma de los puntos: la calificación que un activo recibe de esta matriz.

Con [atributos de parámetro](#source) la calificación depende de cada activo, por lo que se muestra como un rango: de todos en 1 a todos en 10.

### Primero ubicación o categoría {#first}

Cuando un activo coincide con una excepción solo de ubicación y con una solo de categoría, esta opción decide cuál gana. Ubicación es el valor predeterminado.

Las excepciones con ubicación y categoría [siempre van antes de ambos tipos](#match-order).

### Usar General si ninguna excepción coincide {#use-general}

- Sí: un activo con el que no coincide ninguna excepción recibe General.
- No: ese activo no tiene matriz ni calificación.

[Los pesos de General](#weight) deben sumar 100 % de todos modos.

## En detalle: excepciones {#overrides-section}

### Excepciones {#overrides}

Una excepción es una matriz para los activos de una ubicación, una categoría o ambas. Úsela cuando esos activos deban calificarse de forma distinta a General.

Nueva excepción empieza como copia de los atributos de General. La pestaña Excepciones las muestra en [orden de coincidencia](#match-order), con su calificación y el número de activos de cada una.

### Se aplica a y registros secundarios {#applies-to}

Se aplica a fija la ubicación y/o la categoría de la excepción.

- Incluir sububicaciones / Incluir subcategorías: la excepción también cubre todo lo que está debajo de ese registro. La etiqueta "+ hijos" muestra los registros que cubre.
- Activos en el ámbito cuenta los activos activos que cubre ahora; Vista previa los muestra. [Una excepción más específica](#match-order) puede quedarse con algunos.

Dos excepciones no pueden tener la misma ubicación y categoría.

### Orden de coincidencia {#match-order}

Las excepciones se comprueban en este orden:

- 1 – ubicación y categoría;
- 2 – el tipo que indica [Primero ubicación o categoría](#first);
- 3 – el otro tipo.

Dentro de un grupo gana la ubicación más profunda, luego la categoría más profunda y luego la excepción más antigua. La cuadrícula Excepciones se ordena así de forma predeterminada; Restablecer vuelve a ese orden.

### Diferencias con General {#compare-general}

En el panel de la excepción la columna General muestra el valor y el peso de General para cada atributo; las diferencias se resaltan.

- Adoptar copia la versión de General de un atributo; Adoptar todo las copia todas.
- Solo en la General lista los atributos de General que la excepción no tiene, cada uno con Agregar.

Las excepciones nunca siguen a General por sí solas: es una comprobación manual.

### Quitar y Deshacer quitar {#remove}

Quitar saca una excepción de la configuración; el registro se conserva (inactivo), nunca se elimina.

[En un borrador](#draft) de una configuración activa la excepción sigue en la lista, tachada, hasta publicar – sus activos la conservan hasta entonces. Deshacer quitar la recupera.

### Exportar a Excel e importar desde Excel {#import-excel}

Exportar a Excel (pestaña Excepciones) da toda la configuración en dos hojas:

- Matrices: primero General, luego cada excepción en [orden de coincidencia](#match-order), una fila cada una – ubicación, categoría, las columnas para incluir los registros secundarios y Quitar;
- Atributos: una fila por matriz y atributo – Matriz, Código, Nombre, Descripción, Valor, Peso (%) y Quitar. Un número en Valor es un valor fijo, el nombre de un parámetro lo convierte en atributo de parámetro.

Las listas desplegables ofrecen Sí / No, Quitar y las matrices; Valor admite un número entero del 1 al 10 o el nombre de un parámetro, Peso de 0 a 100.

Importar desde Excel funciona mientras hay un borrador abierto (con una configuración activa: primero [Editar configuración activa](#draft)). Lee de vuelta las dos hojas:

- una fila con el Id oculto actualiza esa matriz o atributo; una fila de Matrices sin él es General cuando se llama General sin ubicación ni categoría, si no la excepción con su ubicación y categoría – sin coincidencia se crea una excepción nueva, como copia de General;
- una fila de Atributos pertenece a la matriz de su columna Matriz; un código nuevo agrega ese atributo (su nombre de la columna Nombre);
- Quitar quita la excepción (como Quitar en la página) o el atributo; una celda vacía conserva el valor actual; no se quita nada más;
- las ubicaciones, categorías y parámetros se encuentran por su nombre exacto; cuando un nombre coincide con más de un registro (dos categorías llamadas Primeros auxilios), la fila muestra Elegir con una búsqueda de solo esos registros (sus padres aparecen debajo): elija el correcto y la fila se comprueba de nuevo. Cada fila tiene su propia elección, y la búsqueda se queda para poder cambiarla. Importar con filas aún en Elegir pregunta primero – esas filas no se importan.

Los cambios hechos en la página después de la exportación se conservan: el archivo lleva la configuración tal como se exportó y solo se escribe lo que cambió en el archivo. Cuando el archivo y la página cambiaron el mismo valor, la fila muestra un error – exporte de nuevo, o cámbielo en la página. La copia de la exportación está en una hoja oculta: consérvela. Sin ella (un .csv, o un archivo guardado sin ella) los valores del archivo ganan sobre los de la página. Los archivos exportados antes de las dos hojas (una hoja con columnas Valor / Peso por código) no se pueden importar – exporte de nuevo.

Una vista previa muestra cada fila como Nueva, Cambiada, Quitar, Sin cambios o Error antes de escribir nada. Las filas con errores se omiten. Los pesos son porcentajes (20 para 20 %). La importación solo cambia el borrador: Publicar borrador (o Activar) la aplica.

## Guías {#guides}

- [Guía de criticidad](../guides/criticality/index.md){#criticality-matrix-criticality-guide}
