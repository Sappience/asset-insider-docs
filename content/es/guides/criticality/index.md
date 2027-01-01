---
title: Guía de criticidad
area: criticality
order: 10
source-hash: 17554ca07472
---

Esta guía muestra cómo calificar lo críticos que son sus activos: configura la matriz General y sus atributos, añade excepciones
para las ubicaciones y categorías que necesitan su propia calificación, activa la configuración y lee la calificación que recibe
cada activo. También muestra cómo cambiar una configuración que ya está activa. Cada campo se explica en
[Matriz de criticidad](../../topics/criticality-matrix.md).

## Antes de empezar {#before}

- La configuración está en **Configuración → Parámetros → Matriz de criticidad**. Necesita permiso para cambiar las matrices de
  criticidad.
  <!-- CHECK: which security role(s) give create/write on Criticality Matrix and on the flow request table the page uses for Activate / Publish draft / Recalculate. -->
- Decida según qué se juzga la criticidad de un activo. La página ofrece 10 atributos estándar – *Seguridad*, *Medio ambiente*,
  *Impacto operativo*, *Impacto financiero*, *Cumplimiento normativo*, *Reputación*, *Redundancia*, *Tiempo de reparación*,
  *Probabilidad de falla* y *Repuestos* – y puede añadir los suyos.
- Decida qué ubicaciones o categorías deben calificarse de forma distinta al resto, por ejemplo el equipo del centro de datos o
  los vehículos. Cada una de ellas se convierte en una excepción.
- Para calificar los activos uno a uno en lugar de con un solo valor para todos, prepare un parámetro numérico que sea estático,
  activo y obligatorio para esos activos (**Configuración → Parámetros → Parámetros**).

## Abrir la matriz de criticidad {#open}

1. Cambie al área **Configuración** y abra **Parámetros → Matriz de criticidad**.
2. El encabezado muestra el **Estado de la configuración**, el **Peso total** y la **Calificación base** de la General, y el
   número de **Excepciones**. La página tiene dos pestañas: **General** y **Excepciones**.

   ![La página Matriz de criticidad: los atributos de la General, la configuración y la cobertura de activos](img/general.png)

La configuración – la General y cada excepción – está en *Borrador*, *Activa* o *Inactiva* en su conjunto. Solo una configuración
activa da a los activos una calificación. Más en [Estado de la configuración](../../topics/criticality-matrix.md#status).

## Configurar la General {#general}

La General es la matriz para todos los activos con los que no coincide ninguna excepción.

1. Si todavía no hay configuración, seleccione **Crear la configuración General**. Empieza con los 10 atributos estándar.
2. En **Atributos**, revise el **Código**, el **Nombre** y la **Descripción** de cada atributo y elija su **Origen**:
   - *Fija* – escriba el **Valor / parámetro**, un número entero de 1 a 10, el mismo para todos los activos;
   - *Parámetro* – elija el parámetro: cada activo recibe su propio valor de él. Más en
     [Valor fijo o parámetro](../../topics/criticality-matrix.md#source).
3. Dé a cada atributo su **Peso (%)**: cuánto cuenta. 0 % significa que no cuenta.
4. Para añadir un atributo, seleccione **Agregar atributo** y luego **Valor fijo** (una fila en blanco) o **Desde un parámetro**
   (elija el parámetro; la fila se rellena a partir de él). **Añadir de la lista** recupera un atributo estándar, con peso 0 %.
   Para quitar uno, seleccione **Quitar atributo** en su fila.
5. Vigile la barra de pesos: los pesos deben sumar 100 %. **Puntos** muestra lo que aporta cada atributo y **Calificación base**
   la calificación que la General da a un activo. Con atributos de parámetro, la calificación se muestra como un rango.
6. En **Configuración**, elija:
   - **Primero ubicación o categoría**: qué tipo de excepción gana cuando un activo coincide con una excepción de ubicación y con
     una de categoría;
   - **Usar General si ninguna excepción coincide**: *No* deja esos activos sin calificación.
7. Seleccione **Guardar**.

Cada atributo puntúa valor × peso ÷ 100, y la calificación es la suma de los puntos: Seguridad 8 con un 20 % puntúa 1,6. Más en
[Calificación de criticidad](../../topics/criticality-matrix.md#rating).

## Añadir excepciones {#overrides}

Una excepción es una matriz propia para los activos de una ubicación, de una categoría o de ambas.

1. Abra la pestaña **Excepciones**. Muestra las excepciones en orden de coincidencia, agrupadas como **Ubicación y categoría**,
   **Solo ubicación** y **Solo categoría**, con su **Peso total**, su **Calificación base** y su número de **Activos**.

   ![La pestaña Excepciones: las excepciones en orden de coincidencia, con su calificación y sus activos](img/overrides.png)

2. Seleccione **Nueva excepción**. Empieza como una copia de los atributos de la General.
3. En **Se aplica a**, elija una **Ubicación**, una **Categoría** o ambas. Active **Incluir sububicaciones** o
   **Incluir subcategorías** para cubrir todo lo que hay debajo; el chip **+ hijos** muestra lo que eso cubre.
4. **Activos en el ámbito** cuenta los activos activos que cubre ahora. Seleccione **Vista previa** para verlos.
5. Cambie los valores y los pesos de los atributos para estos activos. La columna **General** muestra el valor y el peso de la
   General para cada atributo y resalta lo que difiere. **Adoptar** copia la versión de la General de un atributo, **Adoptar todo**
   la de todos; **Solo en la General** muestra los atributos de la General que esta excepción no tiene.
6. Seleccione **Guardar**. Dos excepciones no pueden tener la misma ubicación y categoría.

   ![Una excepción: Se aplica a, los activos en el ámbito y los atributos junto a los de la General](img/override-panel.png)

   ![Vista previa: los activos que cubre una excepción](img/scope-preview.png)

Para abrir una excepción, seleccione su nombre. Para quitar una, selecciónela y elija **Quitar**; **Deshacer quitar** la
recupera. Qué excepción recibe un activo se explica en [Qué matriz recibe un activo](../../topics/criticality-matrix.md#matching).

## Activar la configuración {#activate}

1. Compruebe que la General y cada excepción suman 100 %. **Activar** sigue desactivado hasta que lo hagan; su información sobre
   herramientas nombra las que no suman.
2. Seleccione **Activar** y confirme. La configuración se publica y cada activo activo recibe su matriz y su calificación en
   segundo plano. Mientras tanto se muestra una barra: minutos para unos pocos miles de activos, horas para cientos de miles.
3. Cuando termina, **Cobertura de activos** en la pestaña **General** muestra cuántos activos son **Activos en la general**,
   **Activos en excepciones**, **Sin calificación** (falta un valor de parámetro) y **Activos sin matriz**, y cuándo se
   actualizaron los activos por última vez.

## Cambiar una configuración activa {#change}

Una configuración activa es de solo lectura. La cambia en un borrador; los activos mantienen la configuración publicada hasta que
publique.

1. Seleccione **Editar configuración activa** y confirme. Arriba se muestra una banda **Borrador**.

   ![Editar configuración activa: el borrador mantiene los activos en la configuración publicada](img/edit-active.png)

2. Cambie la General y las excepciones como se ha descrito y guarde cada cambio.
3. Seleccione **Publicar borrador**. Solo se actualizan los activos a los que afectan los cambios, en segundo plano.

**Cancelar borrador** descarta los cambios. **Desactivar** deja inactiva toda la configuración y borra la calificación de cada
activo; **Activar** la recupera. Más en
[Editar configuración activa, publicar y cancelar el borrador](../../topics/criticality-matrix.md#draft).

Para muchos cambios a la vez, use **Exportar a Excel** en la pestaña **Excepciones**, cambie el archivo y tráigalo de vuelta con
**Importar desde Excel** mientras haya un borrador abierto. Una vista previa muestra cada fila antes de escribir nada. Consulte
[Exportar a Excel e importar desde Excel](../../topics/criticality-matrix.md#import-excel).

## Leer la calificación de un activo {#asset}

1. Abra el activo y su pestaña **Parámetros**. La sección **Criticidad** muestra la **Calificación de criticidad** en una escala
   de 1 a 10 (verde, ámbar, rojo), la matriz de la que procede y cuándo se publicó la configuración.
2. **Desglose** muestra el valor, el peso y los puntos de cada atributo; un atributo de parámetro muestra el valor propio del
   activo.
3. **Por qué esta matriz** muestra la ubicación y la categoría del activo con sus padres y luego cada excepción que coincide, en
   orden de coincidencia, con hasta dónde coincidió hacia arriba y la calificación que daría. La que recibió el activo está
   marcada; la General es la última.

   ![La criticidad de un activo: la calificación, el desglose y por qué recibió esta matriz](img/asset-criticality.png)

4. Después de un cambio en el activo – una nueva ubicación, categoría o valor de parámetro – seleccione **Recalcular** para volver
   a calcular su matriz y su calificación a partir de la configuración publicada.

El [Asset Insider Map](../../topics/asset-insider-map.md) colorea y filtra los activos por su calificación de criticidad: baja por
debajo de 4, media desde 4, alta desde 7.
<!-- CHECK: the Map's criticality bands (0 / 4 / 7, CRITICALITY_BANDS) and their labels as the user sees them in the Map filter. -->

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **Activar** o **Publicar borrador** está desactivado | Los pesos de una matriz no suman 100 %. La información sobre herramientas la nombra: corrija sus pesos y guarde. Los cambios sin guardar en la General también lo bloquean: guárdelos o descártelos primero. |
| Un activo no tiene calificación y se cuenta en **Sin calificación** | No tiene valor para un parámetro que usa la matriz. Rellene el parámetro en el activo; la calificación se actualiza enseguida. |
| Hay activos contados en **Activos sin matriz** | Ninguna excepción coincide con ellos y **Usar General si ninguna excepción coincide** es *No*. Añada una excepción para ellos o póngalo en *Sí*. |
| Un activo recibió la matriz equivocada | Abra su **Por qué esta matriz**. Revise la **Ubicación**, la **Categoría** y los interruptores «Incluir … secundarias» de las excepciones, y **Primero ubicación o categoría**. |
| El activo muestra una calificación distinta de la que da la configuración | El activo aún no se ha actualizado. Seleccione **Recalcular** en el activo. |
| Un cambio en el borrador no llega a los activos | No se aplica nada hasta que seleccione **Publicar borrador**. |
| Los botones de la página están atenuados | Los activos se están actualizando en segundo plano. Espere hasta que desaparezca la barra. |
