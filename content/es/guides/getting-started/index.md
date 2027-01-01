---
title: Guía de primeros pasos
area: getting-started
order: 1
source-hash: ad4428e2f92f
---

Esta guía es un recorrido de primer día por Asset Insider: abre la aplicación, se orienta en el mapa del sitio, trabaja con listas
y vistas, busca, abre un registro, avanza por sus etapas y pestañas, obtiene ayuda y configura su idioma y su formato de fecha.
Los ejemplos usan activos y una orden de compra. Cuando ya se oriente, las demás guías recorren cada proceso de negocio.

## Antes de empezar {#before}

- Necesita una cuenta profesional de Microsoft con acceso a Asset Insider. Su administrador le asigna un rol de seguridad; este
  decide qué áreas, tablas y botones ve. Más en [Personas](../../topics/contact.md#user).
- Use un navegador actual: Microsoft Edge o Google Chrome.
- Asset Insider está disponible en inglés, búlgaro y español. Elija su idioma en [Configuración personal](#settings).

## Abrir la aplicación {#open}

1. Abra el enlace que le dio su administrador, o la lista de aplicaciones de Dynamics 365 de su organización, y seleccione
   **Asset Insider**.
2. Inicie sesión con su cuenta profesional si se le pide.

La aplicación se abre con el mapa del sitio a la izquierda y la página actual a la derecha.

![Asset Insider con el mapa del sitio a la izquierda y la lista de activos](img/app-overview.png)

## Orientarse: el mapa del sitio {#site-map}

El mapa del sitio de la izquierda muestra las páginas del área actual. Arriba, **Inicio**, **Reciente** y **Anclado** le llevan
de vuelta a su panel y a los registros que abrió o ancló. Debajo, las páginas están en grupos:

| Grupo | Páginas |
|---|---|
| **Resumen** | **Paneles**, **Cronología de activos** ([cronología de activos](../../topics/asset-timeline.md)), **Mapa** ([activos en un mapa](../../topics/asset-insider-map.md)) |
| **Suministro** | **Solicitudes de activos**, **Órdenes de compra**, **Órdenes de transferencia** |
| **Mantenimiento** | **Tablero Kanban**, **Pipelines**, **Órdenes de trabajo**, **Planes de mantenimiento**, **Programa de MPP**, **Inscripciones**, **Garantías** |
| **Tareas** | **Acciones rápidas**, **Solicitudes de servicio**, **Verificaciones de inventario**, **Enajenaciones** |
| **Activos** | **Activos**, **Grupos**, **Categorías** |
| **Partes interesadas** | **Empresas**, **Ubicaciones**, **Personas** |
| **Piezas de repuesto y consumibles** | **Todos los artículos**, **Movimientos de artículos** |

Solo ve las páginas que permite su rol de seguridad.

El selector de áreas, en la parte inferior del mapa del sitio, cambia el área:

- **Menú principal**: el trabajo diario de arriba;
- **Configuración**: políticas de aprobación, parámetros, presupuestos, configuración del mantenimiento, plantillas, usuarios y
  equipos; sobre todo para administradores. Consulte la [Guía de administración](../administration/index.md);
- **Ayuda y soporte**: el **Centro de ayuda**, **Acerca de** y el **Portal del Cliente**. Consulte [Obtener ayuda](#help).

![El selector de áreas: Menú principal, Configuración, Ayuda y soporte](img/area-switcher.png)

Seleccione **≡** en la parte superior del mapa del sitio para contraerlo y dar más espacio a la página.

## Listas y vistas {#lists}

Una página del mapa del sitio, por ejemplo **Activos**, abre una lista de registros. Lo que muestra la lista es una **vista**: un
conjunto guardado de columnas, filtros y orden.

1. Seleccione el nombre de la vista encima de la lista, por ejemplo **Todos los activos activos**, para abrir el selector de
   vistas.
2. Elija otra vista, por ejemplo **Mis activos activos** o **Activos defectuosos**. La lista muestra los registros y las columnas
   de esa vista.

![El selector de vistas de la lista de activos](img/views.png)

En la lista:

- seleccione el encabezado de una columna para ordenarla (*De la A a la Z*, *De la Z a la A*) o filtrar por ella;
- marque la casilla de una o varias filas para actuar sobre ellas con los botones de encima de la lista;
- seleccione el nombre de un registro para abrirlo;
- seleccione **Nuevo** para crear un registro;
- el pie muestra el número de filas y las páginas.

Las vistas que elige se conservan para la próxima vez que abra la lista.
<!-- CHECK: whether the last chosen view is remembered per user in this environment, or only within the session -->

## Buscar {#search}

- **En una lista:** escriba en el cuadro de búsqueda de la parte superior derecha de la lista (**Filtrar por palabra clave**) y
  pulse Intro. Busca en las columnas principales de la lista: para los activos, el nombre, **Número de serie**, **Número
  interno**, **Categoría**, **Grupo**, **Ubicación** y **Responsable** (el responsable). Empiece con parte de un nombre o de un
  número.
- **En toda la aplicación:** el cuadro de búsqueda de la parte superior de la aplicación busca en varias tablas a la vez y muestra
  los registros mientras escribe.
  <!-- CHECK: that Dataverse search is on in customer environments, so the header search box shows -->

Para encontrar un registro que abrió hace poco, use **Reciente** en la parte superior del mapa del sitio.

## Abrir un registro {#record}

Seleccione un registro de una lista para abrir su formulario. El formulario tiene:

- el **encabezado**, con el nombre del registro y algunos campos clave;
- la **barra de comandos**, con los botones de este registro: **Guardar**, **Nuevo**, **Desactivar**, **Ayuda** y los botones del
  proceso;
- **pestañas** que agrupan los campos: en un activo, **General**, **Información de compra**, **Garantía**, **Ciclo de vida**,
  **Parámetros**, **Informes de fallos**, **MPP**, **Mantenimiento**, **Presupuesto**, **Costes**, **Cronología** y
  **Notas y documentos**. Más en [Activos](../../topics/ai_asset.md#tabs).

![Un formulario de activo con su encabezado, su barra de comandos y sus pestañas](img/record-form.png)

1. Cambie un campo.
2. Seleccione **Guardar** (o pulse Ctrl+S). Los campos obligatorios llevan un asterisco rojo; el formulario no se guarda mientras
   uno esté vacío.
3. Seleccione **←** (atrás), arriba a la izquierda, para volver a la lista.

Un campo de búsqueda (por ejemplo **Ubicación**) enlaza con otro registro: seleccione el nombre para abrirlo, o escriba para
buscar otro.

## Etapas y pestañas de un proceso {#stages}

Las transacciones (solicitudes de activos, órdenes de compra, órdenes de transferencia, órdenes de trabajo, solicitudes de
servicio, verificaciones de inventario y arrendamientos/alquileres) muestran una **barra del proceso de negocio** bajo el
encabezado. Muestra las etapas del proceso y cuál está activa.

![La barra del proceso de negocio de una orden de compra](img/process-bar.png)

1. Seleccione una etapa para ver sus campos en un panel desplegable. Rellénelos allí.
2. Seleccione **Fase siguiente** para avanzar cuando la etapa esté terminada. Algunas etapas avanzan solas cuando termina una
   aprobación o una entrega.
   <!-- CHECK: which stages move by themselves (approval, receiving) and which need Next Stage -->

Una orden de compra, por ejemplo, pasa por **Crear Ordenes De Compras**, **Etapa De Aprobación** (solo cuando se aplica una
política de aprobación), **Confirmación Del Proveedor** y **Etapa De Recepción**. Más en
[Órdenes de compra](../../topics/ai_purchaseorder.md#stages).

Las pestañas de una transacción muestran sus líneas y lo que le ha pasado; por ejemplo, la pestaña **Aprobadores** de una orden
de compra.

## Obtener ayuda {#help}

**El botón Ayuda.** Un signo de interrogación en un círculo. Está en dos sitios:

- en la **barra azul superior**, a la derecha, en todas las pantallas;
- en la **barra de comandos** de las listas, los formularios y las tablas de un formulario, con el texto **Ayuda**. En páginas como
  **Planes de mantenimiento** y **Matriz de criticidad** está en el extremo derecho de la barra de comandos; donde hay poco
  espacio, solo se ve el icono.

Los dos abren el panel **Ayuda** a la derecha, en el tema de la pantalla en la que está; por ejemplo, *Activos* en un activo. El
tema explica para qué sirve la pantalla, cuándo usarla y cómo funciona; para los pasos, abra la guía.

- Los **botones bajo el cuadro de búsqueda** abren las guías y los vídeos sobre esta pantalla. Los botones azules son de Asset
  Insider; los blancos, de su organización.
- **Buscar en la ayuda** busca en todos los temas y guías.
- **←** vuelve al tema del que viene, y el icono de la casa abre el **Centro de ayuda**.
- El icono de los auriculares, **Abrir un ticket en el Portal de clientes**, es para una pregunta que la ayuda no responde.

El panel sigue abierto mientras trabaja; ciérrelo con **✕**.

![El panel Ayuda junto a un formulario de activo](img/help-pane.png)

**El Centro de ayuda.** Cambie al área **Ayuda y soporte** y abra **Centro de ayuda**. Busque en la ayuda, empiece por
**Primeros pasos** o elija un tema o una guía en las áreas. **Novedades** muestra qué aportó y corrigió cada versión, y
**Acerca de**, su versión y dónde obtener soporte. Más en [Centro de ayuda](../../topics/ai-help.md).

![La página de inicio del Centro de ayuda](img/help-center.png)

**Acerca de** tiene además **Copiar datos para soporte**: copia su versión, entorno, roles y navegador, listos para pegarlos en una
solicitud.

![La página Acerca de](img/about.png)

Después de una actualización, un aviso en la parte superior de la aplicación ofrece una vez las **Novedades de** la nueva versión;
seleccione **Abrir** para leerlas.

## Configuración personal {#settings}

Su idioma, su formato de fecha y su zona horaria son personales: solo se aplican a usted.

1. Seleccione **Configuración** (el engranaje), arriba a la derecha, y luego **Configuración de personalización**.
2. En **Establecer opciones personales**:
   - **General**: su zona horaria y el número de registros por página en las listas;
   - **Formatos**: el **Formato actual** (su región) define cómo se muestran las fechas, las horas y los números; seleccione
     **Personalizar** para cambiar solo el formato de fecha;
   - **Idiomas**: el **Idioma de la interfaz de usuario**: inglés, búlgaro o español.
3. Seleccione **Aceptar**. Vuelva a cargar la página para ver el nuevo idioma en todas partes.

![Establecer opciones personales: el idioma de la aplicación](img/personal-settings.png)

Cada página de Asset Insider (listas, formularios y páginas como **Planes de mantenimiento**) muestra las fechas en su formato: el
corto en las listas y el largo en los paneles y los mensajes.

## Siguientes pasos {#next}

Cada guía recorre un proceso de principio a fin:

- [Guía de datos maestros](../master-data/index.md): ubicaciones, empresas, grupos y categorías;
- [Guía de personas y acceso](../people-access/index.md): personas, usuarios y lo que pueden hacer;
- [Guía de solicitudes de activos](../asset-requests/index.md): pedir activos nuevos;
- [Guía de órdenes de compra](../purchase-orders/index.md): comprar y recibir activos y elementos;
- [Guía de órdenes de transferencia](../transfer-orders/index.md): mover activos entre ubicaciones;
- [Guía de aprobaciones](../approvals/index.md): políticas de aprobación y respuestas;
- [Guía de acciones rápidas](../quick-actions/index.md): cambiar activos rápidamente y entregarlos;
- [Guía de solicitudes de servicio](../service-requests/index.md): informar de un problema;
- [Guía de órdenes de trabajo](../work-orders/index.md): planificar y hacer el mantenimiento;
- [Guía de planes de mantenimiento](../maintenance-plans/index.md): mantenimiento preventivo planificado;
- [Guía de verificaciones de inventario](../inventory-checks/index.md): contar lo que tiene;
- [Guía de enajenaciones](../disposals/index.md): retirar activos de uso;
- [Guía de criticidad](../criticality/index.md): valorar lo críticos que son los activos;
- [Guía de presupuestos](../budgets/index.md) y [Guía de costes e ingresos](../cost-revenue/index.md): planificar y seguir el
  dinero;
- [Guía de análisis](../analysis/index.md): paneles, cronología y mapa;
- [Guía de administración](../administration/index.md): ajustes para administradores.

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| Asset Insider no está en su lista de aplicaciones | Todavía no tiene un rol de seguridad para ella. Pregunte a su administrador. |
| Falta una página o un botón que espera | Su rol de seguridad no lo incluye. Pregunte a su administrador. |
| Falta el botón **Ayuda** en una lista o un formulario | Puede estar en **⋮** (Más comandos), al final de la barra de comandos, cuando la ventana es estrecha. El botón **Ayuda** de la barra azul superior siempre está ahí. |
| El panel **Ayuda** dice **Todavía no hay ayuda para esta pantalla** | Use **Buscar en la ayuda** o abra el **Centro de ayuda**, o pregunte en el Portal del Cliente. |
| La aplicación sigue en el idioma anterior después de un cambio | Vuelva a cargar la página (F5). Si algunas partes siguen en inglés, ese texto aún no está traducido. |
| El formulario no se guarda | Rellene los campos marcados con un asterisco rojo; el mensaje de la parte superior del formulario los nombra. |
| Un registro que acaba de crear no está en la lista | Revise la vista: puede mostrar solo los registros activos o solo los suyos. Elija una vista más amplia, por ejemplo **Todos los activos**, o seleccione **Actualizar**. |
