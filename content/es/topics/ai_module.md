---
title: Módulos y ajustes
keys: [ai_module, ai_setting, ai_licenseinformation, environmentvariabledefinition, environmentvariablevalue, ai_flowrequest]
area: administration
order: 10
source-hash: 2ff2599947f4
---

Los administradores activan funciones e integraciones opcionales con **módulos**, en **Configuración → Configuraciones de la aplicación →
Módulos**.

## Para qué sirve {#purpose}

No todas las empresas necesitan un mapa, dispositivos de Microsoft Intune o presupuestos que empiezan en julio. Los módulos le permiten
añadir solo lo que usa y guardar en un solo lugar lo que necesita una función: la clave de un mapa, la dirección de un almacenamiento, el
primer mes del año. Este tema trata también de lo que pertenece a la aplicación en su conjunto: la licencia, las variables de entorno y la
cola de trabajos en segundo plano.

## Cuándo usarlo {#use-cases}

- **Sus edificios en un mapa** – tiene una clave de Azure Maps o Google Maps. El módulo *Azure Maps* muestra los activos y las ubicaciones
  en el mapa.
- **Portátiles administrados en Intune** – TI ya administra allí los dispositivos. La *Integración con Microsoft Intune* los vincula con
  sus activos por el número de serie y mantiene al día datos como el sistema operativo.
- **Un año que empieza en julio** – el módulo *Presupuestación* define el primer mes, así un presupuesto nuevo va de julio a junio.
- **Una guía junto al trabajo** – el módulo *Botones – Guías prácticas* vincula su guía con la tabla de la que trata.

Para saber quién puede hacer qué, vea [Usuarios y acceso](systemuser.md). Para sus propios textos de ayuda, vea
[Gestionar la ayuda](help-admin.md).

Cómo hacerlo, paso a paso: [Guía de administración](../guides/administration/index.md#modules).

## Cómo funciona {#how-it-works}

### Un módulo por función {#one-per-type}

Hay un módulo por cada **Tipo de módulo**. El tipo da nombre al módulo y decide qué campos tiene, y no se puede cambiar después de guardar.

### Activo o no {#active}

Solo se usa un módulo activo; desactívelo para apagar la función. Sus campos y ajustes se conservan, así que puede volver a activarlo más
tarde sin rellenarlos de nuevo. Pasos: [Desactivar un módulo](../guides/administration/index.md#deactivate).

### Ajustes debajo de un módulo {#settings}

Algunos módulos tienen filas de **Configuración** debajo: para Guías prácticas, una tabla y su guía; para Intune, un campo de Intune y el
parámetro que rellena. El nombre de cada ajuste debe ser único, y se rellena a partir de la tabla o del campo de Intune. Así, una tabla
tiene una sola guía, y un campo de Intune rellena un solo parámetro. Pasos:
[Cambiar los ajustes de un módulo](../guides/administration/index.md#module-settings).

## Qué cambia {#effects}

| Módulo | Qué cambia en la aplicación |
|---|---|
| *Azure Maps* | las pestañas del mapa aparecen para las personas que pueden verlas, y funciona el [Mapa de Asset Insider](asset-insider-map.md) |
| *Integración con Microsoft Intune* | los activos muestran su pestaña **Dispositivo administrado por Intune**, y sus [parámetros](ai_parameter.md#other-sources) se rellenan a partir del dispositivo |
| *Presupuestación* | los [presupuestos](ai_budget.md#create) nuevos empiezan en el mes que defina; los existentes conservan sus meses |
| *Botones – Guías prácticas* | una guía queda vinculada a una tabla |
| *Galería de imágenes* | las imágenes nuevas de la [galería](images-gallery.md) se guardan en el lugar que elija; sin el módulo, en Dataverse |

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea y cambia los módulos y sus ajustes |
| Administrador del sistema | además, ve, introduce y cambia las claves del mapa; configura, prueba y prepara el [almacenamiento de imágenes](#image-gallery) |
| Miembros del equipo *Azure Maps* | ven las pestañas del mapa |
| Administrador de Power Platform | cambia las variables de entorno |
| Todos los demás con un rol de Asset Insider | leen los módulos y la información de licencia |

## En detalle: los módulos {#modules}

### Azure Maps {#maps}

Muestra los activos y las ubicaciones en un mapa. Necesita el proveedor del mapa y su clave:

| Proveedor de mapas | También obligatorio |
|---|---|
| *Azure Maps* (se usa también cuando no elige ninguno) | **Clave de suscripción** |
| *Google Maps* | **Clave de API de Google Maps** e **Id. de Google Map** |

**Solo los administradores del sistema pueden ver, introducir y cambiar las dos claves.** Para los demás que abren el módulo, también con
el rol **AI - Asset Insider Manager**, la clave está oculta; aun así pueden cambiar y guardar los demás campos. El mapa funciona para sus
usuarios sin que vean la clave en el módulo.

Al guardar se crea el equipo *Azure Maps*, si aún no existe; sus usuarios ven las pestañas del mapa. El equipo lleva ese nombre también
cuando usa Google Maps. Los administradores del sistema y las personas con el rol **AI - Asset Insider Manager** ven las pestañas del mapa
sin estar en él.

Los colores de los marcadores no se definen aquí: vienen de la [calificación de criticidad](criticality-matrix.md#rating) o de las demás
opciones del propio [mapa](asset-insider-map.md#filter).

### Botones – Guías prácticas {#how-to}

Vincula guías prácticas a tablas. Cada ajuste nombra una **Tabla** y la guía en **Valor**; ambos son obligatorios. Úselo para guías propias
que pertenecen a un tipo de registro. Para añadir vínculos y textos al panel de Ayuda, use en su lugar
[Gestionar la ayuda](help-admin.md#topics).

### Integración con Microsoft Intune {#intune}

Trae los dispositivos administrados de Intune a Asset Insider, con los campos que se copian. Los dispositivos aparecen en la pestaña
**Dispositivos gestionados** del módulo. Dos opciones deciden cuánto ocurre por sí solo:

- **Coincidir activos automáticamente** (activada, salvo que la cambie) – un dispositivo se vincula al activo con el mismo número de
  serie. Si está desactivada, usted mismo elige el activo en el dispositivo; no se ofrecen los activos que ya tienen un dispositivo.
- **Asociación automática de parámetros** (desactivada, salvo que la cambie) – cuando el activo aún no tiene un parámetro de los ajustes,
  se añade al activo. Si está desactivada, solo se rellenan los parámetros que el activo ya tiene.

Cada ajuste copia un **Parámetro de Intune**, como el sistema operativo o el espacio de almacenamiento libre, en un **Parámetro de Asset
Insider**. Solo se ofrecen parámetros estáticos activos del mismo tipo: texto, número, sí/no o fecha.

Cuando cambian los datos de un dispositivo, los valores del activo cambian con ellos. Cuando un dispositivo deja de estar vinculado a un
activo, el activo pierde el vínculo y los valores que venían del dispositivo se vacían; los propios parámetros se quedan.

### Presupuestación {#budgeting}

Contiene el **Primer mes del año fiscal** de los [presupuestos](ai_budget.md). Defínalo antes de crear el primer presupuesto: se lee cuando
se crea un presupuesto, y uno que ya existe no cambia.

### Galería de imágenes {#image-gallery}

Dónde se guardan las imágenes de la [Galería de imágenes](images-gallery.md). **Almacenamiento de destino** indica adónde van las nuevas:

| Almacenamiento de destino | Elíjalo cuando | También se requiere |
|---|---|---|
| *Dataverse* | no quiere configurar nada; también se usa cuando no hay módulo | – |
| *SharePoint* | tiene muchas imágenes y las quiere en su propio sitio de SharePoint | **Host del sitio de SharePoint**, **Id. de lista de SharePoint** |
| *Azure Blob Storage* | tiene muchas imágenes y usa Azure | **Cuenta de Azure Blob Storage**, **Contenedor de Azure Blob** |
| *Amazon S3* | su empresa guarda sus archivos en AWS; hable antes con el soporte de Asset Insider | **Bucket de Amazon S3**, **Región de Amazon S3**, **ARN del rol de AWS** |

Las personas no notan la diferencia: agregan y abren las imágenes de la misma manera. Los pasos:
[Configurar el almacenamiento de imágenes](../guides/administration/index.md#image-storage).

#### La aplicación de imágenes {#storage-app}

Fuera de Dataverse, Asset Insider abre el almacenamiento con un registro de aplicación de su propia organización, la aplicación de imágenes.
**Id. de la aplicación de almacenamiento** e **Id. de inquilino del almacenamiento** la identifican. Su secreto de cliente se introduce con
**Establecer secreto de la aplicación**, que lo comprueba en Microsoft Entra. Se guarda protegido y no se vuelve a mostrar. **Caducidad del
secreto de la aplicación** es la fecha que introduce con él; el módulo le avisa 30 días antes. Después de esa fecha, las imágenes del
almacenamiento no se pueden abrir hasta que haya un secreto nuevo.

**Probar conexión** carga un archivo pequeño en cada almacenamiento rellenado, lo lee y lo elimina. Funciona antes de cambiar, para que pueda
estar seguro de antemano.

#### Cambiar a otro almacenamiento {#storage-switch}

Puede cambiar **Almacenamiento de destino** en cualquier momento. Las imágenes nuevas van al nuevo almacenamiento. Las existentes se quedan
donde están y se pueden seguir abriendo, reemplazando y eliminando; una imagen reemplazada pasa al nuevo almacenamiento. Por eso, conserve
los campos del almacenamiento anterior mientras haya imágenes en él: el módulo avisa cuando los cambia.

#### Imágenes de la galería anterior {#storage-existing}

Las imágenes agregadas en SharePoint o Azure Blob Storage antes de que existiera la pestaña **Galería** se muestran sin miniatura y al
principio no se pueden reemplazar ni eliminar. **Preparar imágenes existentes** crea las miniaturas y marca las imágenes como pertenecientes
a este entorno. Los archivos no cambian. Se puede detener y continuar más tarde.

#### Copias de un entorno {#storage-copy}

Cada entorno necesita su propio sitio, contenedor o bucket y su propio secreto. Una copia muestra las imágenes del original, pero no puede
agregar, reemplazar ni eliminar ninguna fuera de Dataverse hasta que el almacenamiento se configure en ella. **Entorno del almacenamiento** contiene el
entorno en el que se configuró el almacenamiento.

## En detalle: información de licencia {#licence}

Asset Insider guarda un registro de **Información de licencia** con el estado de la licencia, el número de usuarios y de activos
permitidos y en uso, y la fecha de la última comprobación de la licencia. Se crea y se actualiza automáticamente y no se puede
eliminar.

### Qué se cuenta {#licence-counts}

| Recuento | Se compara con |
|---|---|
| **Cuenta de usuarios activos** – usuarios con **Licencia de Asset Insider** en *Sí* | **Máximo de usuarios permitidos** |
| **Recuento de activos activos** – activos activos | **Máximo de activos permitidos** |

Un usuario recibe la **Licencia de Asset Insider** la primera vez que abre la aplicación. Para liberar un puesto, vea
[Licencia de Asset Insider](systemuser.md#ai-license).

### Cuándo se comprueba la licencia {#licence-check}

Una vez al día, cuando alguien abre la aplicación. **Fecha de última verificación** muestra cuándo se hizo por última vez.

### Qué ocurre en el límite {#licence-limit}

- Cuando hay más usuarios o activos en uso de los que permite la licencia, todos ven un aviso. Puede seguir trabajando.
- Cuando no queda ninguna licencia de usuario libre, un usuario nuevo ve **Licencia requerida** y no puede usar la aplicación. A quienes ya
  tienen una licencia no les afecta.
- Cuando la propia licencia no es válida, todos ven el mismo mensaje.

## En detalle: variables de entorno {#environment-variables}

Parte del comportamiento se define en variables de entorno, que un administrador cambia en la solución de Power Platform. Cámbielas solo
cuando se lo pida el soporte de Asset Insider: afectan a todos.

| Ajuste | Qué decide |
|---|---|
| **Default Time Zone** | la zona horaria de los [planes de mantenimiento](maintenance-plan.md) cuyo propietario no tiene una propia |
| **Configuraciones** | los roles de Asset Insider, y cuáles de ellos se pueden usar en las [políticas de aprobación](ai_approvalpolicy.md#approvers) |
| **Etapas de la orden de trabajo**, **Etapas de solicitud de servicio** | las etapas de los procesos de [orden de trabajo](ai_workorder.md#stages) y de [solicitud de servicio](ai_servicerequest.md) |
| **Pipeline status from work orders** | si el estado de sus órdenes de trabajo hace avanzar un [pipeline](ai_workorderpipeline.md), o si lo hacen las personas a mano |
| **Plan Engine – Work Order Rules**, **Plan Engine – Pipeline Rules** | sus propias reglas para las órdenes de trabajo y los pipelines que crean los planes de mantenimiento |
| **Work Order Board Rules** | qué cambios permite el tablero de órdenes de trabajo en cada estado |
| **Dialog definitions** | sus propios cuadros de diálogo, junto a los que vienen con la aplicación |

## En detalle: solicitudes de flujo {#flow-requests}

Las **Solicitudes de flujo** son una cola técnica: algunas páginas pasan a través de ellas los trabajos más largos a un flujo en
segundo plano, por ejemplo una nueva calificación de criticidad para miles de activos. No las crea usted. Mire aquí cuando un trabajo así
parece no terminar.

Cada solicitud muestra su **Operación**, cuándo empezó y se completó, el error, si lo hay, y su **Estado**:

| Estado | Significado |
|---|---|
| *Pendiente* | espera para empezar |
| *En ejecución* | se está trabajando en ella; después de más de una hora se detiene como *Con errores*, con el error de que se agotó el tiempo |
| *Correcto* | terminada |
| *Con errores* | no terminada; el error dice por qué |

Las solicitudes terminadas se eliminan al cabo de un día.

## Guías {#guides}

- [Guía de administración](../guides/administration/index.md){#ai-module-administration-guide}
