---
title: Gestionar la ayuda
keys: [help-admin]
area: administration
order: 20
source-hash: 0a4213380937
---

Los administradores adaptan la ayuda de Asset Insider a su organización: añaden notas, vínculos y páginas propias, cambian u ocultan páginas estándar e informan de lo que aporta una versión nueva de una solución propia. Lo hacen en el Centro de ayuda y en el panel de Ayuda, en la propia página. La página **Gestionar la ayuda** reúne todos estos cambios y muestra cuáles requieren atención después de una actualización.

Ábrala desde el Centro de ayuda: **Ayuda y soporte → Centro de ayuda** y después **Gestionar la ayuda**. El número junto al nombre indica cuántos cambios requieren atención.

## Para qué sirve {#purpose}

La ayuda de Asset Insider explica cómo funciona la aplicación. No puede saber cómo trabaja su organización: a quién llamar, qué formulario adjuntar, cómo llaman ustedes a las cosas. Usted añade eso a la misma ayuda que las personas ya abren, así lo encuentran todo en un solo lugar. Después de una actualización, **Gestionar la ayuda** le dice cuáles de sus propios textos hay que volver a mirar.

## Cuándo usarla {#use-cases}

- **Su propio procedimiento junto a la pantalla** – un [vínculo](#add-link) a las reglas de la empresa para comprar portátiles, que se muestra donde las personas solicitan activos.
- **Una observación sobre una página** – una [nota](#notes) dice que los vehículos se solicitan a través del equipo de la flota. El texto de Asset Insider que está debajo sigue al día.
- **Una página propia** – su organización ha añadido una tabla para llaves y tarjetas de acceso. Usted [escribe su página](#new-topic), y la Ayuda funciona también allí.
- **Otras palabras** – el texto tiene que seguir su propio proceso. Usted [cambia el texto](#edit-copy) de la página.
- **Una versión nueva de su propia solución** – usted escribe una [nota de versión](#releases), y las personas ven en **Novedades** qué aporta y corrige.
- **Después de una actualización** – usted recorre [lo que requiere atención](#warnings) y adapta lo que ya no encaja.

Cuando pueda, prefiera una nota a un texto cambiado: un texto cambiado no recibe las correcciones que Asset Insider hace más tarde.

Cómo hacerlo, paso a paso: [Guía de administración](../guides/administration/index.md#help).

## Cómo funciona {#start}

Usted abre una página en el Centro de ayuda, pasa de **Leer** a **Editar** y elige qué hacer con ella. El cambio se ve en la página en cuanto guarda. Las personas sin derecho a cambiar la ayuda no ven el conmutador.

### Con qué empieza {#built-in}

Una instalación nueva no tiene ayuda propia y no hay nada que configurar. Las páginas de Asset Insider no son registros de su entorno: la aplicación las lee del sitio de la documentación, para la versión que tiene instalada.

- Las correcciones de la ayuda de Asset Insider le llegan sin importar nada.
- Solo se crea un registro en su entorno cuando añade o cambia algo.
- Si no se puede acceder al sitio de la documentación, las páginas de Asset Insider faltan hasta que vuelva a estar disponible. Su propia ayuda sigue en su entorno.

### Dónde se trabaja {#tabs}

| Lugar | Para |
|---|---|
| **Centro de ayuda**, con **Editar** activado | todo en una página: [notas, textos, vínculos, páginas propias, ocultar](#topics) |
| panel de **Ayuda**, lápiz **Editar la ayuda** | lo mismo para la página que está leyendo, sin salir de la pantalla |
| **Gestionar la ayuda → Requiere atención** | [lo que ya no encaja](#warnings) después de una actualización |
| **Gestionar la ayuda → Sus cambios** | [todos sus cambios en una lista](#changes) |
| **Gestionar la ayuda → Notas de versión** | [las versiones de sus propias soluciones](#releases) |
| **Gestionar la ayuda → Detalles técnicos** | [de dónde viene la ayuda](#docs), observaciones y [todos los registros](#links) |

### Cómo se distingue su ayuda de la estándar {#own-marks}

Lo que ha escrito su organización lleva el icono de un edificio y el nombre de la organización:

- Una nota tiene un fondo de color y dice **Añadido por su organización**. La línea **Ayuda estándar de Asset Insider** muestra dónde empieza el texto estándar.
- Un texto cambiado dice **Escrito por su organización en lugar de la ayuda estándar**. **Mostrar la ayuda estándar de Asset Insider** abre debajo el texto estándar.
- Sus propias páginas, vínculos y resultados de búsqueda llevan el icono del edificio. En el contenido, una página estándar con una nota suya tiene un pequeño edificio junto al nombre.

En lugar de «su organización», la aplicación muestra el nombre de esta.

## Qué cambia {#effects}

- Todos en la organización ven el resultado en el panel de Ayuda y en el Centro de ayuda, salvo donde **Quién la ve** o **Idioma** lo limitan.
- Solo cambia la ayuda. Los registros, los formularios y lo que las personas pueden hacer se quedan como están.
- Sus cambios se conservan cuando se actualiza Asset Insider; las páginas estándar que los rodean siguen a la versión nueva.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | cambia la ayuda en el Centro de ayuda y en el panel de Ayuda; abre **Gestionar la ayuda** |
| Todos los demás | leen la ayuda |

## En detalle: cambiar una página {#topics}

Con **Editar** activado, la tarjeta **Editar esta página** ofrece lo que se puede hacer en la página abierta. Las guías y el glosario se cambian del mismo modo.

### Agregar una nota {#notes}

**Agregar una nota** pone su texto encima de la página. La página estándar que está debajo sigue recibiendo actualizaciones. En el glosario, la opción es **Agregar sus propias palabras**.

### Cambiar el texto {#edit-copy}

**Cambiar el texto** abre el editor con el texto estándar de la página. Después de guardar, las personas ven su texto en su lugar. Las correcciones que Asset Insider hace más tarde ya no aparecen en él; **Requiere atención** le avisa cuando la página estándar ha cambiado. Con **Mostrar también el texto estándar**, en **Más opciones**, las personas ven ambos.

### Agregar un vínculo {#add-link}

**Agregar un vínculo** añade un botón para una guía, un vídeo, un formulario o un sitio propios. **Se muestra como** define qué clase de vínculo es. Para poner un vínculo propio en lugar de una guía estándar, elija el lápiz que está junto a ella en **Vínculos**; con **Mostrar también el vínculo estándar**, las personas ven ambos.

### Escribir una página propia {#new-topic}

**Nueva página**, encima del contenido del Centro de ayuda, empieza una página propia. Tiene:

- un **Título** y el **Texto**;
- un **Idioma**. Con **Todos**, la página se muestra a todos, salvo que haya una versión en su idioma. **Agregar otro idioma** empieza una traducción;
- un **Área**: dónde aparece la página en el contenido;
- **Ayuda de la tabla**, cuando su organización tiene tablas propias: el botón **Ayuda** de la tabla abre entonces esta página.

Las personas encuentran la página en el contenido del Centro de ayuda y con la búsqueda.

Las tablas estándar de Microsoft no están en la lista **Ayuda de la tabla**. Para una de ellas, agregue un registro en [Todos los registros](#links) con el nombre de la tabla como clave de ayuda.

### Áreas {#areas}

Las áreas, como *Activos* o *Solicitudes de servicio*, vienen con Asset Insider; usted elige una de ellas y no puede añadir propias.

- **Con un área**, la página aparece en esa área del Centro de ayuda. En el panel de Ayuda es un botón en todas las páginas del área: una página en *Solicitudes de servicio* se ofrece en las solicitudes y en las órdenes de servicio.
- **Sin área**, la página aparece bajo el nombre de su organización. En el panel de Ayuda, las personas la encuentran con la búsqueda.

### Ocultar una página y volver a la estándar {#hide}

- **Ocultar esta página** – las personas dejan de ver el texto estándar, en todos los idiomas. Sus notas, texto y vínculos se mantienen. **Volver a mostrar la página** lo recupera.
- **Volver a la estándar** – usted elige cuáles de sus cambios en esta página quitar.
- **Quitar esta página** – saca de la ayuda una página propia.

No se elimina nada: lo que quita se puede restaurar desde **Sus cambios**.

### Escribir y dar formato {#editor}

Se escribe en la página tal como la verán las personas. La barra de herramientas tiene **Estilo de texto**, negrita, cursiva, listas, **Vínculo**, **Imagen** y **Tabla**.

- **Vínculo** lleva a otra página de ayuda, que se busca por su título, o a una dirección web.
- **Imagen** carga un archivo PNG, JPG, GIF o SVG de hasta 10 MB. Añada una descripción para las personas que no pueden verla. Arrastre la esquina o elija un **Tamaño**: **Pequeño**, **Mediano**, **Grande** u **Original**.
- Se conservan los títulos, las listas, la negrita y las tablas pegados desde Word o desde una página web.

### Idioma, lectores y orden {#readers}

Cada nota, texto o vínculo es para un **Idioma** o para **Todos**. En **Más opciones**, **Quién la ve** lo limita a los administradores y **Orden** define cuál va primero.

## En detalle: notas de versión {#releases}

**Novedades**, en el Centro de ayuda, muestra las versiones de Asset Insider, la más reciente primero, con lo que cada una aportó y corrigió. Si su organización tiene una solución propia junto a Asset Insider, sus versiones pueden estar en la misma lista: escriba una nota de versión para cada una.

### Escribir una nota de versión {#release-note}

Elija **Nueva nota de versión** en **Novedades** con **Editar** activado, o **Nuevo** en la pestaña **Notas de versión** de **Gestionar la ayuda**. Una nota tiene:

- un **Título**, por ejemplo *Flota 1.4*;
- la **Solución** y su **Versión**. Al elegir una solución se rellena la versión instalada aquí;
- la **Fecha de la versión**;
- un idioma y unos destinatarios. **Todos** muestra la nota en todos los idiomas; para una traducción, escriba una nota por idioma: **Copiar** la empieza a partir de la seleccionada;
- un **Resumen** de una a tres frases;
- los **Cambios**. Cada uno tiene un **Tipo** (Nuevo, Mejorado, Corregido, Eliminado o sustituido), un área si lo desea y un texto con las palabras de los usuarios. El botón de imagen carga una imagen y la agrega a ese cambio.

La vista previa de la derecha muestra cómo verán la nota los usuarios.

### Cuándo la ven los usuarios {#release-shown}

Los usuarios ven la nota cuando en el entorno está instalada esa versión de la solución u otra más reciente. Puede escribirla antes de la versión y llevarla con **Exportar** e **Importar**: queda oculta hasta que llega la versión. La columna **Visible para los usuarios** indica su estado: **Sí**, **Todavía no**, **Solución no instalada** o **No (inactiva)**.

Cuando llega una versión nueva, un aviso en la parte superior de la aplicación ofrece una vez sus **Novedades**. Después, la nota sigue en la lista.

## En detalle: lo que requiere atención {#warnings}

La pestaña **Requiere atención** muestra lo que ya no encaja, sobre todo después de una actualización. Solo aparece en esta página: los usuarios no la ven y no bloquea nada. La lista no se guarda. La página la calcula cada vez que se abre, comparando la ayuda de Asset Insider con sus cambios y sus tablas.

### Sus cambios y la ayuda estándar {#warnings-yours}

- **La página estándar cambió después de que usted escribiera su texto** – **Comparar** muestra su texto junto a la página actual y lo que cambió Asset Insider. Después elija **Editar la copia**, **Marcar como revisada** si su texto sigue siendo adecuado, o **Restablecer** para volver a mostrar la página estándar.
- **El vínculo estándar que el suyo sustituye ha cambiado** – **Comparar** muestra ambos. Elija **Editar su vínculo**, o **Marcar como revisada** si sigue siendo adecuado.
- **La página o el vínculo estándar ya no está en esta versión** – con **Decidir** elige entre **Conservar** lo suyo por separado o **Quitar**.
- **Una tabla suya no tiene ayuda** – **Escribir ayuda** empieza su página. **No hace falta** saca la tabla de la lista; puede escribir ayuda para ella en cualquier momento.

### Observaciones en la ayuda estándar {#warnings-fields}

**Detalles técnicos → Observaciones** muestra las lagunas de la propia ayuda. **Lo corrige** indica quién resuelve cada una. Los formularios se comprueban al abrir la lista, así que puede tardar unos segundos.

- **Campo sin ayuda** – una columna personalizada de un formulario principal o de creación rápida no tiene descripción en alguno de los idiomas de la ayuda instalados en su entorno, así que su campo no muestra ayuda. Para una columna de su organización, escriba la **Descripción** de la columna en Power Apps y publique la tabla. Las columnas de Asset Insider se corrigen en una versión posterior; usted no tiene que hacer nada.
- **Falta la traducción** – una página o un vínculo de Asset Insider solo existe en inglés, así que los usuarios ven el texto en inglés. Esto también lo corrige Asset Insider. La observación aparece también cuando en ese momento no se puede leer la ayuda en ese idioma.
- **Tabla sin tema** – una tabla de la aplicación no tiene página de ayuda en esta versión.

## En detalle: sus cambios {#changes}

La pestaña **Sus cambios** muestra cada nota, texto, vínculo, página propia y página oculta, con quién la cambió y cuándo. Marque un cambio para:

- modificarlo con **Editar** o verlo en el Centro de ayuda con **Abrir la página**;
- quitarlo con **Quitar**: deja de mostrarse;
- recuperar lo quitado con **Restaurar**.

Desde esta página nunca se eliminan cambios.

### Llevar la ayuda a otro entorno {#export-import}

- **Exportar** descarga todos los cambios de su organización, o los marcados, como un archivo `.zip`.
- **Importar** lee ese archivo de otro entorno y primero muestra una vista previa: cada fila es **Nuevo**, **Modificado**, **Igual** o **Solo en este entorno**. Elija **Importar todo** o **Importar marcados**.

La importación añade y actualiza. Nunca elimina, así que lo que solo está en este entorno se conserva. Sus páginas, textos y notas de versión se llevan con sus imágenes. En la pestaña **Notas de versión**, **Exportar** descarga solo las notas de versión, todas o las marcadas.

Escriba y cambie la ayuda en un solo entorno, normalmente el de desarrollo, e impórtela en los demás: la importación sobrescribe los cambios hechos allí en las mismas filas.

## En detalle: documentación {#docs}

**Detalles técnicos → Documentación** muestra de dónde viene la ayuda:

- **Sitio de la documentación** – el sitio del que se leen las páginas y si se puede acceder a él en cada idioma.
- **Versión en uso** – la versión de la ayuda que ven los usuarios, normalmente la **Versión instalada** de Asset Insider.
- **Configuración (ai_setting)** – la configuración que cambia estos valores predeterminados, si la hay.

## En detalle: todos los registros {#links}

**Detalles técnicos → Todos los registros** muestra los registros que hay detrás de sus cambios con todos sus campos. Solo lo necesita para lo que el editor de la página no ofrece, por ejemplo un mismo vínculo en varias pantallas.

### Clase {#kind}

Cada registro tiene una **Clase**:

- **Enlace** – un vínculo adicional en la Ayuda. **Tipo de vínculo** (Guía, Vídeo, Documento, Procedimiento, Enlace) define su icono.
- **Nota de tema** – su texto encima de la página de Asset Insider.
- **Sustitución de tema** – su texto en lugar de la página de Asset Insider, o una página propia.
- **Ocultar tema** – la página de Asset Insider no se muestra.

### Claves de ayuda y destinatarios {#help-keys}

Las **Claves de ayuda** indican dónde aparece un registro: nombres lógicos de tablas o claves de páginas, separados por comas (por ejemplo `ai_workorder, maintenance-plan`). **Destinatarios**, **Idioma** y **Orden** lo limitan aún más.

### Botones {#link-buttons}

- **Nuevo** – un registro nuevo.
- **Editar** – cambia el registro seleccionado.
- **Desactivar** / **Activar** – oculta un registro a los usuarios o lo vuelve a mostrar. Desde esta página nunca se eliminan registros.

## Guías {#guides}

- [Guía de administración](../guides/administration/index.md){#help-admin-administration-guide}
