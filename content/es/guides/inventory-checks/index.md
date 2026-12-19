---
title: Guía de verificaciones de inventario
area: inventory-checks
order: 10
source-hash: c499326a9e08
---

Esta guía muestra cómo contar lo que hay en una ubicación con una verificación de inventario: planifica la verificación, la inicia
para obtener la lista de activos y artículos, los cuenta, registra valores de parámetros por el camino y completa la verificación
para que los resultados lleguen a los [activos](../../topics/ai_asset.md) y a los [artículos](../../topics/ai_item.md). Los
detalles están en [Verificaciones de inventario](../../topics/ai_inventorycheck.md).

## Antes de empezar {#before}

- Decida dónde y qué cuenta: una [ubicación](../../topics/ai_location.md), sus activos, sus artículos o ambos.
- Decida si cuenta solo algunas categorías y qué parámetros registra por el camino, por ejemplo una versión de firmware o la lectura
  de un contador.
- Si puede, termine o cancele las órdenes de transferencia, órdenes de trabajo y transferencias rápidas abiertas en la ubicación. Un
  activo que tiene otra transacción no entra en la lista.
- Todos los que cuentan necesitan acceso a **Verificaciones de inventario**; el recuento en sí se puede hacer con una tableta o un
  teléfono.

## Planificar la verificación {#plan}

1. En **Menú principal**, abra **Tareas → Verificaciones de inventario** y seleccione **Nuevo**.

   ![La lista Verificaciones de inventario](img/inventory-checks.png)

2. Elija la **Ubicación de inventario**. **Contacto principal de ubicación** (la persona responsable de la ubicación) se rellena a
   partir de la ubicación.
3. Indique la **Fecha de inicio de inventario** y la **Fecha de vencimiento del inventario**.
4. En la etapa **Iniciar Inventario** de la barra del proceso de negocio, elija qué se verifica: ponga
   **Verificación física de activos**, **Conteo de elementos** o ambos en *Sí*.

   ![Una verificación de inventario nueva con la etapa Iniciar Inventario abierta](img/new-check.png)

5. Seleccione **Guardar**. La verificación recibe su número, por ejemplo *AINV-00001010*.
6. Si quiere, acote la verificación:
   - en **Categorías de inventario**, añada categorías a **Mando SG nuevo** (el filtro de categorías): solo se cuentan los activos
     de esas categorías y de sus subcategorías;
   - en **Parámetros de inventario**, añada parámetros a **Categorías** (el filtro de parámetros): sus valores se registran en cada
     activo.

   ![Una verificación planificada: ubicación, fechas, filtro de categorías y filtro de parámetros](img/check-general.png)

**Iniciar inventario** sigue bloqueado hasta que la verificación se guarda con **Verificación física de activos** o
**Conteo de elementos** en *Sí*.

## Iniciar la verificación {#start}

1. En la etapa **Iniciar Inventario**, ponga **Iniciar inventario** en *Sí*.
2. Confirme **Crear lista de verificación de inventario**. Mientras se crea la lista se muestra
   *Generando la lista de inventario...*.

El **Estado de inventario** pasa a *En progreso* y la verificación recibe su lista:

- cada activo libre de la ubicación (de las categorías elegidas) se convierte en una **línea de inventario**. El activo queda
  reservado para la verificación (**Estado de la reserva** *Para inventario*), así que ninguna otra transacción puede tomarlo;
- cada artículo de la ubicación recibe una línea de artículo, y su stock disponible queda bloqueado hasta que termine la
  verificación. Más en [Recuentos de inventario](../../topics/ai_itemmovement.md#counts);
- cada activo recibe una fila de valor por cada parámetro del filtro de parámetros, con su valor actual.

A partir de ahora no se pueden cambiar la ubicación ni lo que se verifica. Seleccione **Fase siguiente** para pasar a
**Verificar Inventario**.

## Contar los activos {#count}

1. Abra la pestaña **Lista de inventario**. **Activos de lista de inventario** muestra los activos que hay que encontrar, con su
   categoría, números y estado.

   ![La pestaña Lista de inventario de una verificación en progreso](img/inventory-list.png)

2. Busque cada activo y seleccione su línea. La línea de inventario se abre junto a la lista.
3. Ponga **Estado de la línea de inventario** en *Encontrado* o *Faltante*.
4. Para un activo encontrado, si quiere, indique la **Condición actual del activo** (por ejemplo *Defectuoso*), añada **Notas** y
   haga una **Foto del activo**.
5. Seleccione **Guardar**.

![Una línea de inventario: estado, condición, notas y valores de parámetros](img/inventory-line.png)

### Un activo que no está en la lista {#additional}

Cuando encuentre un activo que no está en la lista (por ejemplo, uno que pertenece a otra ubicación):

1. En **Activos de lista de inventario**, seleccione **Nuevo Línea de inventario**.
2. Elija el **Activo**. Sus datos se copian y la línea se marca como adicional y *Encontrado*.
3. Seleccione **Guardar**. El activo también queda reservado para la verificación.

<!-- CHECK: the subgrid button label – "New Inventory Line" is the platform default for the Inventory Line table. -->

## Registrar valores de parámetros {#parameters}

Cuando la verificación tiene un filtro de parámetros, cada línea de inventario muestra
**Valor de parámetro de lista de inventario**: el parámetro, su **Valor anterior** y su **Nuevo valor**.

1. En la línea de inventario, seleccione el parámetro.
2. Introduzca el valor que lee en el activo. El formulario muestra el campo que corresponde al parámetro: un número, un texto, una
   fecha, Sí/No, una opción desplegable o un registro relacionado.
3. Seleccione **Guardar**. **Nuevo valor** se rellena con lo que introdujo.

Deje un parámetro vacío para conservar el valor actual del activo. Más sobre los parámetros en
[Activos](../../topics/ai_asset.md#parameters).

## Contar los artículos {#items}

Cuando **Conteo de elementos** está activado, **Artículos de la lista de inventario**, en la pestaña **Lista de inventario**,
muestra los artículos de la ubicación. Su **Cantidad solicitada** es el stock que estaba disponible cuando empezó la verificación.

1. Cuente cada artículo en la estantería.
2. Escriba la cantidad contada en **Cantidad**, en la fila del artículo en la lista. **Artículo** y **Cantidad solicitada** no se
   pueden cambiar.

![Artículos de la lista de inventario: cantidad solicitada y contada](img/item-counts.png)

Rellene **Cantidad** para cada artículo, también cuando el recuento coincide.
<!-- CHECK: an item row left without Quantity – the flow Item-ItemMovement-GeneralAdjustment can't work out the difference
(sub of an empty value), so the stock is released but not adjusted. -->

## Revisar y completar {#complete}

1. Cuando termine el recuento, seleccione **Fase siguiente** si hace falta y, en **Verificar Inventario**, ponga
   **Verificación de inventario completada** en *Sí*. El **Estado de inventario** pasa a *Para revisión*.
2. El revisor repasa las listas, pasa a **Revisar Inventario** y pone **Revisión de inventario completada** en *Sí* (*Revisado*).
3. Pase a **Completar Inventario** y ponga **Completar inventario** en *Sí*. Si algunas líneas aún no tienen estado, se le pide que
   confirme: cuentan como *Faltante*. Seleccione **Aceptar**, o **Cancelar** para volver y contarlas.
4. Seleccione **Finalizar** en la barra del proceso de negocio.

No se puede volver a una etapa anterior. Cada casilla solo se puede marcar en su propia etapa.

![Una verificación de inventario completada](img/completed-check.png)

## Qué cambia al completar {#results}

Cuando se marca **Completar inventario**, la verificación actualiza los activos y los artículos, y luego pasa a *Completado* y
queda de solo lectura:

| En la verificación | Qué pasa |
|---|---|
| Activo *Encontrado* | recupera su **Disponibilidad** anterior y vuelve a estar libre |
| Activo *Faltante* | la **Disponibilidad** pasa a *Faltante*; vuelve a estar libre, así que una verificación posterior puede encontrarlo |
| Activo adicional de otra ubicación | la **Disponibilidad** pasa a *Mal ubicado*; se mueve a la ubicación verificada y se asigna al contacto principal de la ubicación |
| Un activo con disponibilidad *Faltante* que vuelve a estar *Encontrado* | la **Disponibilidad** pasa a *Listo para usar* |
| **Condición actual del activo** | se escribe en la **Condición** del activo; vacía conserva la condición anterior |
| **Nuevo valor** del parámetro | pasa a ser el valor del parámetro del activo |
| **Foto del activo** | pasa a ser la foto del activo |
| Artículo contado de menos | el stock se desbloquea y la diferencia se registra como **Cancelación / Castigo contable** |
| Artículo contado de más | el stock se desbloquea y la diferencia se registra como **Poner en inventario** |

<!-- CHECK: a line whose asset was already Missing before the check becomes Ready for Use also when it is marked Missing again
(flow INV-FinalComplete, branch "If Asset Previous Condition eq Missing" doesn't look at the line status). -->

Cada cambio queda registrado en el historial del activo. Más en
[Disponibilidad, condición y reserva](../../topics/ai_asset.md#status) y [Cantidades](../../topics/ai_item.md#quantities).

## Seguir los resultados {#follow}

- **Verificaciones de inventario** muestra las verificaciones abiertas con su **Estado de inventario**; cambie la vista para ver las
  completadas.
- En una verificación completada, la pestaña **Lista de inventario** conserva cada línea con su estado, condición y notas.
- Para seguir los activos que faltan, abra **Activos** y filtre **Disponibilidad** por *Faltante*; los mal ubicados, por
  *Mal ubicado*.
- Los ajustes de artículos aparecen en la lista **Actas** del artículo, como movimientos **Cancelación / Castigo contable** y
  **Poner en inventario**.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **Iniciar inventario** está bloqueado | Guarde primero la verificación, con **Verificación física de activos** o **Conteo de elementos** en *Sí*. |
| La lista está vacía, o un activo no aparece | Solo se listan los activos libres de la ubicación (de las categorías elegidas). Un activo reservado por otra transacción o enajenado se deja fuera. Termine la otra transacción o añada el activo como [línea adicional](#additional). |
| No se puede cambiar la ubicación | La verificación ya ha empezado. Cree una nueva verificación para la otra ubicación. |
| No se puede marcar **Verificación de inventario completada** o **Completar inventario** | Mueva primero la barra del proceso de negocio a esa etapa, con **Fase siguiente**. |
| Un artículo no tiene stock disponible durante la verificación | La verificación tiene su stock bloqueado. Se libera cuando se completa la verificación. |
| El stock de un artículo no cambió después de completar | Compruebe que se rellenó **Cantidad** en su fila de **Artículos de la lista de inventario**. |
| Un activo está *Faltante* después de la verificación | No se encontró, o su línea no tenía estado. Búsquelo en una verificación posterior, o inicie una [enajenación](../../topics/ai_disposal.md) si se ha perdido. |
