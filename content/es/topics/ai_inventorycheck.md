---
title: Verificaciones de inventario
keys: [ai_inventorycheck, ai_inventoryline, ai_inventorycheckparametervalue, new_inventorycheck]
area: inventory-checks
order: 10
source-hash: 57d947a2c5f6
---

Una verificación de inventario cuenta los activos y artículos de una ubicación, encuentra lo que falta o está mal ubicado y, de
paso, puede registrar valores de parámetros. Abra las verificaciones de inventario desde **Tareas → Verificaciones de inventario**.

## Preparar una verificación {#create}

1. Abra **Verificaciones de inventario** y seleccione **Nuevo**.
2. Elija la **Ubicación de inventario**. **Persona principal de la ubicación** se rellena desde la ubicación.
3. Si quiere, indique **Fecha de inicio de inventario** y **Fecha de vencimiento del inventario**.
4. Elija qué se verifica: **Verificación física de activos**, **Conteo de artículos** o ambos.
5. Seleccione **Guardar**.
6. Si quiere, acote la verificación en **Categorías de inventario** (se incluyen las subcategorías) y elija en
   **Parámetros de inventario** los parámetros que se registran.

## Las etapas {#stages}

| Etapa | Estado de inventario |
|---|---|
| **Iniciar inventario** | No iniciado → En progreso |
| **Verificar inventario** | En progreso → Para revisión |
| **Revisar inventario** | Para revisión → Revisado |
| **Completar inventario** | Completado |

## Iniciar {#start}

Active **Iniciar inventario** y confirme. La verificación lista entonces:

- cada activo libre de la ubicación (en las categorías elegidas) como una **línea de inventario**; cada uno queda reservado para la
  verificación;
- cada artículo con inventario en la ubicación; el inventario queda bloqueado hasta que termina la verificación.

La ubicación, y lo que se verifica, ya no se pueden cambiar después del inicio.

## Contar {#count}

En cada línea de inventario, ponga **Estado de la línea de inventario** en *Encontrado* o *Faltante*, y rellene los valores de los
parámetros y la condición. Un activo encontrado que no está en la lista se puede añadir: queda marcado como adicional y encontrado.

Al terminar el recuento, marque **Verificación de inventario completada** (estado *Para revisión*); el revisor marca
**Revisión de inventario completada** (*Revisado*).

## Completar {#complete}

Complete la última etapa. Se le avisa si hay líneas sin estado; cuentan como *Faltante*. Después:

- los activos encontrados recuperan su disponibilidad anterior; los que faltan pasan a *Faltante*;
- un activo adicional de otra ubicación pasa a *Mal ubicado*, se mueve a la ubicación verificada, toma su **Empresa** y se asigna a su contacto
  principal;
- los valores de los parámetros y las condiciones se escriben en los activos;
- los activos vuelven a estar libres y el inventario de los artículos se desbloquea.

## Guías {#guides}

- [Guía de verificaciones de inventario](../guides/inventory-checks/index.md){#ai-inventorycheck-inventory-checks-guide}
