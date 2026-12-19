---
title: Administración de la ayuda
keys: [help-admin]
area: administration
order: 20
source-hash: c5461c701f32
---

En la página **Administración de la ayuda**, los administradores adaptan la ayuda de Asset Insider a su organización: añaden sus propios vínculos y textos, cambian u ocultan temas de Asset Insider y comprueban que la ayuda sigue siendo correcta después de una actualización. Todos en la organización ven el resultado en el panel de Ayuda y en el Centro de ayuda.

Ábrala en **Ayuda y soporte → Administración de la ayuda**. La página es para los gestores de Asset Insider.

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

La importación añade y actualiza filas. Nunca elimina, así que las filas que solo están en este entorno se conservan.

## Temas {#topics}

La pestaña **Temas** muestra cada clave de ayuda con su tema de Asset Insider y lo que su organización le ha añadido: notas, sustituciones, temas ocultos, vínculos.

Para cambiar el texto de un tema de Asset Insider para su organización, selecciónelo y elija **Editar una copia**. El editor se abre con el texto actual del tema; **Vista previa** muestra cómo lo verán los usuarios e **Insertar imagen** sube una imagen (PNG, JPG, GIF o SVG, hasta 10 MB). Su copia se muestra en lugar de la página de Asset Insider.

**Restablecer** vuelve a mostrar la página estándar: su copia se desactiva.

## Documentación {#docs}

La pestaña **Documentación** muestra de dónde viene la ayuda:

- **Sitio de la documentación** – el sitio del que se leen los temas y si se puede acceder a él en cada idioma.
- **Versión en uso** – la versión de la ayuda que ven los usuarios, normalmente la **Versión instalada** de Asset Insider.
- **Configuración (ai_setting)** – la configuración que cambia estos valores predeterminados, si la hay.

## Advertencias {#warnings}

La pestaña **Advertencias** muestra lo que hay que revisar, sobre todo después de una actualización:

- **Copia desactualizada** – la página de Asset Insider cambió después de hacer su copia. Ábrala para comparar y después elija **Editar la copia**, **Marcar como revisada** o **Restablecer**.
- **Vínculo estándar eliminado** / **Vínculo estándar modificado** – un vínculo de Asset Insider que usted reemplazó ya no existe o ha cambiado. Compruebe que su fila sigue siendo adecuada.
- **Tema ausente en esta versión** – una fila apunta a un tema que esta versión no tiene.
- **Tabla sin tema** – una tabla del mapa del sitio no tiene tema de ayuda.
- **Falta la traducción** – un tema o vínculo solo existe en inglés.
- **Campo sin ayuda** – una columna de un formulario no tiene descripción, así que su campo no muestra ayuda.

## Guías {#guides}

- [Guía de administración](../guides/administration/index.md){#help-admin-administration-guide}
