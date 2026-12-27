---
title: Administración de la ayuda
keys: [help-admin]
area: administration
order: 20
source-hash: 362c33d09fbd
---

En la página **Administración de la ayuda**, los administradores adaptan la ayuda de Asset Insider a su organización: añaden sus propios vínculos y textos, cambian u ocultan temas de Asset Insider y comprueban que la ayuda sigue siendo correcta después de una actualización. Todos en la organización ven el resultado en el panel de Ayuda y en el Centro de ayuda.

Ábrala en **Ayuda y soporte → Administración de la ayuda**. La página es para los gestores de Asset Insider.

## Con qué empieza {#start}

Una instalación nueva no tiene filas de ayuda propias y no hay nada que configurar. Los temas y vínculos de Asset Insider que ve en las pestañas **Vínculos** y **Temas** no son registros de su entorno: la página los lee del sitio de la documentación cada vez que se abre, para la versión que tiene instalada.

- Las correcciones de la ayuda de Asset Insider le llegan sin importar nada.
- Solo se crea una fila en su entorno cuando añade o cambia algo: un vínculo, una nota, un tema propio, una copia o un tema oculto. La página muestra las dos listas juntas.
- Si no se puede acceder al sitio de la documentación, los temas y vínculos de Asset Insider faltan hasta que vuelva a estar disponible. Sus propias filas siguen en su entorno.

## Vínculos {#links}

La pestaña **Vínculos** muestra las filas de ayuda de su organización junto a los vínculos de Asset Insider (**Origen**: *Su organización* o *Asset Insider*).

Cada fila tiene una **Clase**:

- **Enlace** – un vínculo adicional en la Ayuda, por ejemplo un procedimiento propio o un vídeo de formación. **Tipo de vínculo** (Guía, Vídeo, Documento, Procedimiento, Enlace) define su icono.
- **Nota de tema** – su texto encima del tema de Asset Insider.
- **Sustitución de tema** – su texto en lugar del tema de Asset Insider.
- **Ocultar tema** – el tema de Asset Insider no se muestra.

Las **Claves de ayuda** indican dónde aparece una fila: nombres lógicos de tablas o claves de páginas, separados por comas (por ejemplo `ai_workorder, maintenance-plan`). **Destinatarios**, **Idioma** y **Orden** la limitan aún más. Las notas se escriben en Markdown.

Botones:

- **Nuevo** – un nuevo vínculo de ayuda.
- **Editar** – cambia la fila seleccionada.
- **Reemplazar** – sustituye el vínculo de Asset Insider seleccionado por una fila propia. Con **Mostrar también la estándar**, los usuarios ven ambos.
- **Desactivar** / **Activar** – oculta una fila a los usuarios o la vuelve a mostrar. Desde esta página nunca se eliminan filas.

### Llevar la ayuda a otro entorno {#export-import}

- **Exportar** descarga todas las filas de su organización, o las marcadas, como un archivo `.zip`.
- **Importar** lee ese archivo de otro entorno y primero muestra una vista previa: cada fila es **Nuevo**, **Modificado**, **Igual** o **Solo en este entorno**. Elija **Importar todo** o **Importar marcados**.

La importación añade y actualiza filas. Nunca elimina, así que las filas que solo están en este entorno se conservan. Sus temas y copias se llevan con sus imágenes.

Escriba y cambie la ayuda en un solo entorno, normalmente el de desarrollo, e impórtela en los demás: la importación sobrescribe los cambios hechos allí en las mismas filas.

## Temas {#topics}

La pestaña **Temas** muestra cada clave de ayuda con su tema de Asset Insider y lo que su organización le ha añadido: temas propios, notas, sustituciones, temas ocultos, vínculos.

### Escribir un tema propio {#new-topic}

Para una tabla o página sin tema de Asset Insider, por ejemplo una creada para su organización:

1. Elija **Nuevo tema**.
2. Escriba el **Título** y las **Claves de ayuda**: el nombre lógico de la tabla o la clave de la página.
3. Elija el **Idioma**. Con **Todos**, el tema se muestra a todos; para una traducción, escriba un tema por idioma.
4. Si quiere, elija un **Área**: el tema aparece entonces en esa área del Centro de ayuda. Sin área aparece en **Su organización**.
5. Escriba el texto en **Nota**, en Markdown. **Insertar imagen** añade una imagen y **Vista previa** muestra el resultado.
6. Guarde el tema.

Los usuarios ven el tema cuando eligen **Ayuda** en esa tabla o página, en el Centro de ayuda y en su búsqueda. Para cambiarlo más tarde, selecciónelo y elija **Editar tema**; **Desactivar** deja de mostrarlo en todos los idiomas.

### Cambiar un tema de Asset Insider {#edit-copy}

Para cambiar el texto de un tema de Asset Insider para su organización, selecciónelo y elija **Editar una copia**. El editor se abre con el texto actual del tema; **Vista previa** muestra cómo lo verán los usuarios e **Insertar imagen** sube una imagen (PNG, JPG, GIF o SVG, hasta 10 MB). Su copia se muestra en lugar de la página de Asset Insider.

**Restablecer** vuelve a mostrar la página estándar: su copia se desactiva.

## Documentación {#docs}

La pestaña **Documentación** muestra de dónde viene la ayuda:

- **Sitio de la documentación** – el sitio del que se leen los temas y si se puede acceder a él en cada idioma.
- **Versión en uso** – la versión de la ayuda que ven los usuarios, normalmente la **Versión instalada** de Asset Insider.
- **Configuración (ai_setting)** – la configuración que cambia estos valores predeterminados, si la hay.

## Advertencias {#warnings}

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

- **Campo sin ayuda** – una columna personalizada de un formulario principal o de creación rápida no tiene descripción en alguno de los idiomas de la ayuda instalados en su entorno, así que su campo no muestra ayuda. Para una columna de su organización, escriba su descripción en Power Apps y publique la tabla. Las columnas de Asset Insider se corrigen en una versión posterior; usted no tiene que hacer nada.
- **Falta la traducción** – un tema o vínculo de Asset Insider solo existe en inglés, así que los usuarios ven el texto en inglés. Esto también lo corrige Asset Insider. La advertencia aparece también cuando en ese momento no se puede leer la ayuda en ese idioma.

## Guías {#guides}

- [Guía de administración](../guides/administration/index.md){#help-admin-administration-guide}
