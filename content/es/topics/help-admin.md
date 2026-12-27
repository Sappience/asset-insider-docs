---
title: Administración de la ayuda
keys: [help-admin]
area: administration
order: 20
source-hash: eb73cf87cd60
---

En la página **Administración de la ayuda**, los administradores adaptan la ayuda de Asset Insider a su organización: añaden sus propios vínculos y textos, cambian u ocultan temas de Asset Insider, informan a los usuarios de lo que aporta una versión nueva de una solución propia y comprueban que la ayuda sigue siendo correcta después de una actualización. Todos en la organización ven el resultado en el panel de Ayuda y en el Centro de ayuda.

Ábrala en **Ayuda y soporte → Administración de la ayuda**.

## Para qué sirve {#purpose}

La ayuda de Asset Insider explica cómo funciona la aplicación. No puede saber cómo trabaja su organización: a quién llamar, qué formulario adjuntar, cómo llaman ustedes a las cosas. En esta página usted añade eso a la misma ayuda que las personas ya abren, así lo encuentran todo en un solo lugar. Después de una actualización, la página también le dice cuáles de sus propios textos hay que volver a mirar.

## Cuándo usarla {#use-cases}

- **Su propio procedimiento junto a la pantalla** – un [vínculo](#links) a las reglas de la empresa para comprar portátiles, que se muestra donde las personas solicitan activos.
- **Una observación sobre un tema** – una nota de tema dice que los vehículos se solicitan a través del equipo de la flota. El texto de Asset Insider que está debajo sigue al día.
- **Una página propia** – su organización ha añadido una tabla para llaves y tarjetas de acceso. Usted [escribe su tema](#new-topic), y la Ayuda funciona también allí.
- **Otras palabras** – el texto tiene que seguir su propio proceso. Usted [edita una copia](#edit-copy) del tema.
- **Una versión nueva de su propia solución** – usted escribe una [nota de versión](#releases), y los usuarios ven en **Novedades** qué aporta y corrige.
- **Después de una actualización** – usted recorre las [advertencias](#warnings) y adapta lo que ya no encaja.

Cuando pueda, prefiera una nota a una copia: una copia no recibe las correcciones que Asset Insider hace más tarde.

Cómo hacerlo, paso a paso: [Guía de administración](../guides/administration/index.md#help).

## Cómo funciona {#start}

### Con qué empieza {#built-in}

Una instalación nueva no tiene filas de ayuda propias y no hay nada que configurar. Los temas y vínculos de Asset Insider que ve en las pestañas **Vínculos** y **Temas** no son registros de su entorno: la página los lee del sitio de la documentación cada vez que se abre, para la versión que tiene instalada.

- Las correcciones de la ayuda de Asset Insider le llegan sin importar nada.
- Solo se crea una fila en su entorno cuando añade o cambia algo: un vínculo, una nota, un tema propio, una copia o un tema oculto. La página muestra las dos listas juntas.
- Si no se puede acceder al sitio de la documentación, los temas y vínculos de Asset Insider faltan hasta que vuelva a estar disponible. Sus propias filas siguen en su entorno.

### Las cinco pestañas {#tabs}

| Pestaña | Para |
|---|---|
| [**Vínculos**](#links) | vínculos adicionales, notas, sustituciones y temas ocultos, y llevarlos a otro entorno |
| [**Temas**](#topics) | sus propios temas y las copias modificadas |
| [**Notas de versión**](#releases) | qué aportan y corrigen las versiones de sus propias soluciones |
| [**Documentación**](#docs) | de dónde viene la ayuda |
| [**Advertencias**](#warnings) | lo que hay que revisar |

## Qué cambia {#effects}

- Todos en la organización ven el resultado en el panel de Ayuda y en el Centro de ayuda, salvo donde **Destinatarios** o **Idioma** lo limitan.
- Solo cambia la ayuda. Los registros, los formularios y lo que las personas pueden hacer se quedan como están.
- Sus filas se conservan cuando se actualiza Asset Insider; los temas de Asset Insider que las rodean siguen a la versión nueva.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | abre esta página; añade y cambia vínculos, notas y temas |
| Todos los demás | leen la ayuda |

La página es para los gestores de Asset Insider.

## En detalle: vínculos {#links}

La pestaña **Vínculos** muestra las filas de ayuda de su organización junto a los vínculos de Asset Insider (**Origen**: *Su organización* o *Asset Insider*).

### Clase {#kind}

Cada fila tiene una **Clase**:

- **Enlace** – un vínculo adicional en la Ayuda, por ejemplo un procedimiento propio o un vídeo de formación. **Tipo de enlace** (Guía, Vídeo, Documento, Procedimiento, Enlace) define su icono.
- **Nota de tema** – su texto encima del tema de Asset Insider.
- **Sustitución de tema** – su texto en lugar del tema de Asset Insider.
- **Ocultar tema** – el tema de Asset Insider no se muestra.

### Claves de ayuda y destinatarios {#help-keys}

Las **Claves de ayuda** indican dónde aparece una fila: nombres lógicos de tablas o claves de páginas, separados por comas (por ejemplo `ai_workorder, maintenance-plan`). **Destinatarios**, **Idioma** y **Orden** la limitan aún más. Las notas se escriben en Markdown.

### Botones {#link-buttons}

- **Nuevo** – un nuevo vínculo de ayuda.
- **Editar** – cambia la fila seleccionada.
- **Reemplazar** – sustituye el vínculo de Asset Insider seleccionado por una fila propia. Con **Mostrar también la estándar**, los usuarios ven ambos.
- **Desactivar** / **Activar** – oculta una fila a los usuarios o la vuelve a mostrar. Desde esta página nunca se eliminan filas.

### Llevar la ayuda a otro entorno {#export-import}

- **Exportar** descarga todas las filas de su organización, o las marcadas, como un archivo `.zip`.
- **Importar** lee ese archivo de otro entorno y primero muestra una vista previa: cada fila es **Nuevo**, **Modificado**, **Igual** o **Solo en este entorno**. Elija **Importar todo** o **Importar marcados**.

La importación añade y actualiza filas. Nunca elimina, así que las filas que solo están en este entorno se conservan. Sus temas, copias y notas de versión se llevan con sus imágenes. En la pestaña **Notas de versión**, **Exportar** descarga solo las notas de versión, todas o las marcadas.

Escriba y cambie la ayuda en un solo entorno, normalmente el de desarrollo, e impórtela en los demás: la importación sobrescribe los cambios hechos allí en las mismas filas.

## En detalle: temas {#topics}

La pestaña **Temas** muestra cada clave de ayuda con su tema de Asset Insider y lo que su organización le ha añadido: temas propios, notas, sustituciones, temas ocultos, vínculos.

### Escribir un tema propio {#new-topic}

Para una tabla o página sin tema de Asset Insider, por ejemplo una creada para su organización, escriba uno con **Nuevo tema**. Tiene:

- un **Título** y las **Claves de ayuda**: el nombre lógico de la tabla o la clave de la página;
- un **Idioma**. Con **Todos**, el tema se muestra a todos; para una traducción, escriba un tema por idioma;
- un **Área**, si quiere: el tema aparece entonces en esa área del Centro de ayuda. Sin área aparece en **Su organización**;
- el texto en **Nota**, en Markdown. **Insertar imagen** añade una imagen y **Vista previa** muestra el resultado.

Los usuarios ven el tema cuando eligen **Ayuda** en esa tabla o página, en el Centro de ayuda y en su búsqueda. Para cambiarlo más tarde, selecciónelo y elija **Editar tema**; **Desactivar** deja de mostrarlo en todos los idiomas.

### Cambiar un tema de Asset Insider {#edit-copy}

Para cambiar el texto de un tema de Asset Insider para su organización, selecciónelo y elija **Editar una copia**. El editor se abre con el texto actual del tema; **Vista previa** muestra cómo lo verán los usuarios e **Insertar imagen** sube una imagen (PNG, JPG, GIF o SVG, hasta 10 MB). Su copia se muestra en lugar de la página de Asset Insider.

**Restablecer** vuelve a mostrar la página estándar: su copia se desactiva.

Pasos: [Cambiar un tema de ayuda](../guides/administration/index.md#help-topic).

## En detalle: notas de versión {#releases}

**Novedades**, en el Centro de ayuda, muestra las versiones de Asset Insider, la más reciente primero, con lo que cada una aportó y corrigió. Si su organización tiene una solución propia junto a Asset Insider, sus versiones pueden estar en la misma lista: escriba una nota de versión para cada una.

### Escribir una nota de versión {#release-note}

Elija **Nuevo** en la pestaña **Notas de versión**. Una nota tiene:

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

## En detalle: documentación {#docs}

La pestaña **Documentación** muestra de dónde viene la ayuda:

- **Sitio de la documentación** – el sitio del que se leen los temas y si se puede acceder a él en cada idioma.
- **Versión en uso** – la versión de la ayuda que ven los usuarios, normalmente la **Versión instalada** de Asset Insider.
- **Configuración (ai_setting)** – la configuración que cambia estos valores predeterminados, si la hay.

## En detalle: advertencias {#warnings}

La pestaña **Advertencias** muestra lo que hay que revisar, sobre todo después de una actualización. Las advertencias solo aparecen en esta página: los usuarios no las ven y no bloquean nada.

Las advertencias no se guardan. La página las calcula cada vez comparando la ayuda de Asset Insider, las filas de su organización y las tablas y los formularios de la aplicación. Corrija la causa y elija **Actualizar**: la advertencia desaparece. Los formularios se comprueban al abrir la pestaña, así que el número puede tardar unos segundos en aparecer.

### Advertencias sobre su ayuda {#warnings-yours}

Solo aparecen después de añadir filas o tablas propias.

- **Copia desactualizada** – la página de Asset Insider cambió después de hacer su copia. Ábrala para comparar y después elija **Editar la copia**, **Marcar como revisada** o **Restablecer**.
- **Vínculo estándar modificado** – un vínculo de Asset Insider que usted reemplazó es distinto en esta versión. Compruebe que su vínculo sigue siendo adecuado. Si lo es, abra su fila, borre **Sustituye enlace básico**, elija de nuevo el mismo vínculo y guarde.
- **Vínculo estándar eliminado** – un vínculo de Asset Insider que usted reemplazó ya no existe. Los usuarios ven su fila como un vínculo normal. Borre **Sustituye enlace básico** para conservarla como vínculo propio, o desactive la fila.
- **Tema ausente en esta versión** – una fila apunta a un tema que esta versión no tiene. Cambie sus **Claves de ayuda** o desactívela.
- **Tabla sin tema** – una tabla del mapa del sitio, o una tabla de su organización en la aplicación, no tiene ayuda. Abra la advertencia para escribir un tema. Si la tabla no necesita ayuda, añada para ella una fila **Ocultar tema**.

### Advertencias sobre campos y traducciones {#warnings-fields}

- **Campo sin ayuda** – una columna personalizada de un formulario principal o de creación rápida no tiene descripción en alguno de los idiomas de la ayuda instalados en su entorno, así que su campo no muestra ayuda. Para una columna de su organización, escriba la **Descripción** de la columna en Power Apps y publique la tabla. Las columnas de Asset Insider se corrigen en una versión posterior; usted no tiene que hacer nada.
- **Falta la traducción** – un tema o vínculo de Asset Insider solo existe en inglés, así que los usuarios ven el texto en inglés. Esto también lo corrige Asset Insider. La advertencia aparece también cuando en ese momento no se puede leer la ayuda en ese idioma.

## Guías {#guides}

- [Guía de administración](../guides/administration/index.md){#help-admin-administration-guide}
