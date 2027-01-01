---
title: Políticas de aprobación
keys: [ai_approvalpolicy, ai_approvaluser, ai_approver, approvals]
area: approvals
order: 10
source-hash: f11374b94edb
---

Una política de aprobación dice quién debe aprobar una transacción antes de que siga adelante. Las políticas se configuran en
**Configuración → General → Políticas de aprobación**. Usan aprobaciones las solicitudes de activos, las órdenes de compra, las órdenes
de transferencia, los arrendamientos/alquileres y las enajenaciones.

## Para qué sirve {#purpose}

Algunas transacciones cuestan dinero o quitan equipos a las personas. Una política de aprobación garantiza que la persona adecuada esté
de acuerdo antes, sin que nadie tenga que recordar a quién preguntar. Usted decide una sola vez quién aprueba qué y dónde. Después, cada
transacción nueva encuentra su política por sí misma, pregunta a los aprobadores y espera su respuesta. Quién respondió, cuándo y por qué
queda en la transacción.

## Cuándo usarla {#use-cases}

- **Compras para un centro** – el responsable del centro aprueba todo lo que se compra para él.
- **Categorías caras** – los vehículos necesitan al responsable de la flota y después al responsable financiero, uno tras otro; las
  demás compras no.
- **Traslados entre centros** – tienen que estar de acuerdo tanto el centro que envía los activos como el que los recibe.
- **Enajenaciones** – nada se vende ni se desecha sin que lo vea una segunda persona.
- **Un equipo que se cubre entre sí** – se pregunta a todos los responsables, y cuenta la primera respuesta.

No cree una política cuando no hace falta aprobación: una transacción sin política que coincida sigue adelante sin ella. Las
[transferencias rápidas](ai_quickmove.md) y las [acciones rápidas](ai_quickaction.md) nunca necesitan aprobación.

Cómo hacerlo, paso a paso: [Guía de aprobaciones](../guides/approvals/index.md).

## Cómo funciona {#how-it-works}

### La política {#create}

Una política se hace para un **Proceso** y, si hace falta, para una ubicación y una categoría. Una política *Global* cubre todas las
ubicaciones; una *Local*, una sola ubicación. Añada los aprobadores en **Usuarios de aprobación** una vez guardada la política.

Paso a paso: [Crear una política de aprobación](../guides/approvals/index.md#policy).

### Qué política se aplica {#matching}

Al rellenar la ubicación de una transacción, se elige la política más específica: una política local para la categoría, luego una
política local, luego una política global para la categoría y por último una política global. Una transacción con política
muestra **Sujeto de aprobación**.

La categoría solo se conoce cuando la transacción tiene sus líneas, así que la política todavía puede cambiar mientras las añade. Vea
[cómo encuentra cada proceso su política](#matching-details).

### Aprobadores {#approvers}

En **Usuarios de aprobación**, cada aprobador tiene:

- un **Tipo de aprobador** – un *Usuario* o un *Rol*: todas las personas con ese rol de seguridad en la unidad de negocio de la
  ubicación;
- un **Tipo de cadena** – *Paralelo* (todos a la vez) o *Secuencial* (uno tras otro, en el orden de su número de secuencia).

Primero se pregunta a los aprobadores en paralelo y después, uno a uno, a los secuenciales. A una persona que creó la transacción y
además la envía no se le pide que la apruebe. Un aprobador guardado no se puede cambiar, salvo el orden de los aprobadores secuenciales;
desactívelo y añada otro en su lugar.

Paso a paso: [Añadir los aprobadores](../guides/approvals/index.md#approvers).

### Enviar para aprobación {#send}

En la transacción, active **Enviar para aprobación**. **Estado de aprobación** muestra entonces:

| Estado de aprobación | Significa |
|---|---|
| **No enviado** | aún no se ha enviado |
| **Enviado** | se ha preguntado a los aprobadores |
| **Aprobado** | todos los necesarios han aprobado; la transacción sigue |
| **Rechazado** | un aprobador ha rechazado; la transacción se cancela |
| **Tiempo agotado** | no hubo respuesta en 28 días; normalmente la transacción se cancela |
| **No se encontraron aprobadores** | la política no encontró a nadie a quien preguntar; corrija la política y envíela de nuevo |

La pestaña **Aprobadores** de la transacción muestra a quién se preguntó y qué respondió. Si la transacción se envía de nuevo,
muestra solo los aprobadores del último envío.

### Responder a una aprobación {#respond}

Los aprobadores reciben la solicitud en Aprobaciones de Power Automate (en Teams, en Outlook o en la aplicación Aprobaciones), donde
la aprueban o la rechazan con un comentario. Para pasar una solicitud abierta a otra persona, rellene **Reasignar a** en el registro
del aprobador.

Paso a paso: [Responder a una aprobación](../guides/approvals/index.md#answer).

## Qué cambia {#effects}

Una política solo cambia lo que viene después de ella. Una política nueva la usan las transacciones nuevas, y las abiertas cuando su
ubicación o sus líneas cambian antes de enviarse. Las transacciones que ya se enviaron conservan sus aprobadores.

Qué ocurre con la transacción después de la respuesta:

| Proceso | Aprobado | Rechazado | Sin respuesta a tiempo |
|---|---|---|---|
| Solicitud de activo | se puede tramitar | cancelada | cancelada |
| Orden de compra | pasa a la etapa siguiente | cancelada | cancelada |
| Orden de transferencia | *Preparado*, lista para enviar | cancelada | cancelada |
| Arrendamiento/alquiler | se puede enviar | cancelado | con aprobadores en paralelo puede enviarlo de nuevo; con secuenciales se cancela |
| Enajenación | *En progreso* | cancelada | cancelada |

Una enajenación cancelada vuelve a dejar libre su activo.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager**, **AI - Master Data Manager** | crean y cambian las políticas y sus usuarios de aprobación |
| La persona que trabaja en la transacción | la envía para aprobación |
| Aprobadores | aprueban o rechazan, con un comentario |
| **AI - Asset Insider Manager** | pasa una solicitud abierta a otra persona con **Reasignar a** |
| Los demás roles **AI** | leen las políticas |
| Asset Insider | encuentra la política, pregunta a los aprobadores en orden y escribe sus respuestas en la transacción |

## En detalle: la política {#details}

### Proceso {#process}

El tipo de transacción para el que es la política. Cada uno necesita su propia política:

| Proceso | Lo usan |
|---|---|
| *Solicitud de activos* | las [solicitudes de activos](ai_assetrequest.md#approval) |
| *Compras* | las [órdenes de compra](ai_purchaseorder.md#approval) |
| *Transfiriendo* | las [órdenes de transferencia](ai_transferorder.md#approval) |
| *Arrendamiento/alquiler* | los [arrendamientos/alquileres](ai_leaserent.md#approval) |
| *Enajenación* | las [enajenaciones](ai_disposal.md#approval) |

Una orden creada a partir de una solicitud de activo aprobada ya está aprobada y no se vuelve a preguntar por ella. Así que una política
para las solicitudes de activos puede ser suficiente.

### Tipo de política {#policy-type}

Cuál de las ubicaciones de la transacción decide. En la mayoría de los procesos solo hay una y se rellena sola: la ubicación de recepción
en las compras, los arrendamientos/alquileres y las solicitudes de activos; la ubicación de disposición en las enajenaciones.

Una transferencia tiene dos ubicaciones y, por tanto, dos tipos de política:

- *Ubicación de envío* – tiene que estar de acuerdo el centro que cede los activos;
- *Ubicación de recepción* – tiene que estar de acuerdo el centro que los recibe.

Una orden de transferencia puede tener ambas. Cuando quiere que apruebe solo uno de los centros, cree solo esa política.

### Aplicar política y Ubicación {#apply}

*Global* es para todas las ubicaciones. *Local* es para la de **Ubicación** y va antes que una global. Un buen comienzo es una política
global por proceso, con políticas locales solo donde un centro tiene sus propios aprobadores.

Una política local es exactamente para esa ubicación, no para las ubicaciones que están por debajo en el árbol de ubicaciones.

### Categoría {#category}

Déjela vacía para cubrirlo todo. Con una categoría, la política solo es para transacciones cuyas líneas son todas de esa categoría. Vea
[la categoría](#matching-category).

### Tipo de aprobación {#approval-type}

Cómo deciden juntos los aprobadores *en paralelo*:

- *Aprobar/Rechazar – todos deben aprobar* – todos tienen que estar de acuerdo. Basta un rechazo para rechazar la transacción.
- *Aprobar/Rechazar – El primero en responder* – cuenta la primera respuesta, a favor o en contra.

Los aprobadores secuenciales siempre deciden uno a uno: cada uno tiene que aprobar antes de que se pregunte al siguiente.

### Qué no se puede cambiar {#locked}

El proceso, el tipo, la aplicación, la ubicación y la categoría quedan fijos después de guardar, para que una política nunca empiece a
cubrir otra cosa sin que nadie lo note. Cree una política nueva y desactive la otra. El nombre, la descripción y el tipo de aprobación se
pueden cambiar. Solo se usan las políticas activas; las demás están en la vista **Políticas de aprobación inactivas**.

## En detalle: cómo encuentra cada proceso su política {#matching-details}

### La ubicación que decide {#matching-location}

| Transacción | Ubicación que se usa |
|---|---|
| Solicitud de activo | la ubicación de la solicitud |
| Orden de compra | la ubicación donde se entrega la mercancía |
| Arrendamiento/alquiler | la ubicación del arrendamiento/alquiler |
| Orden de transferencia | **Ubicación Desde** para la política de envío, **Ubicación a** para la política de recepción |
| Enajenación | la ubicación del activo |

### En un formulario {#matching-form}

Cuando usted mismo trabaja en una transacción, la política se busca dos veces:

- **Cuando se rellena la ubicación.** Las líneas aún no se conocen, así que solo se encuentran políticas sin categoría: primero una
  local, después una global.
- **Cuando se conocen las líneas.** Ahora también cuenta la categoría, y una política más específica sustituye a la primera.

Esto se repite a medida que se añaden líneas, hasta que la transacción se envía para aprobación. Revise **Política de aprobación** en la
**Etapa de aprobación** cuando estén todas las líneas: esa es la política que se usará.

### La categoría de las líneas {#matching-category}

La categoría viene de las líneas: el grupo de los activos solicitados, comprados o arrendados, o la categoría de los activos que se
transfieren o se enajenan.

| Las líneas son | Orden en que se prueban las políticas |
|---|---|
| todas de una misma categoría | local para la categoría, local, global para la categoría, global |
| de varias categorías | local sin categoría, global sin categoría |

Así que una impresora entre diez vehículos significa que no se usa la política de los vehículos. Póngalos en órdenes separadas cuando los
vehículos necesitan sus propios aprobadores, y mantenga una política sin categoría para las mezcladas.

### Enajenaciones creadas por usted {#matching-automatic}

Las enajenaciones que Asset Insider [propone o crea por sí mismo](ai_disposal.md#automatic) solo miran la ubicación del activo: una
política de enajenación de esa ubicación y, si no la hay, una global. La categoría no se compara. Si tiene políticas de enajenación por
categoría, revise la política de una enajenación así antes de enviarla.

La política solo se rellena. Alguien tiene que revisar la enajenación y enviarla para aprobación.

### Cuando coinciden varias políticas {#matching-several}

Solo se usa una; en un formulario, la primera por nombre. Evite dos políticas activas con el mismo proceso, tipo, ubicación y categoría.

## En detalle: aprobadores {#approver-details}

### Usuario o Rol {#approver-type}

Elija un *Usuario* cuando decide una sola persona. Elija un *Rol* cuando el aprobador depende del lugar: una sola política global con un
rol de responsable pregunta entonces a los responsables de cada centro por su propio centro. Pregunta a todas las personas con ese rol de
seguridad en la unidad de negocio de la ubicación de la transacción.

Qué roles se pueden elegir lo define su administrador. Un usuario o un rol solo puede estar una vez en una política. Las personas se buscan
cuando se envía la transacción, así que a un compañero nuevo con el rol se le pregunta desde ese momento.

### Tipo de cadena y Secuencia de aprobación {#chain}

*Paralelo* es más rápido: se pregunta a todos a la vez. *Secuencial* es para pasos que se apoyan unos en otros, por ejemplo primero el jefe
de equipo y después finanzas. Un aprobador secuencial ve quién respondió antes y qué escribió.

**Secuencia de aprobación** da el orden: 1, 2, 3 … sin huecos. Se rellena el siguiente número libre, y los demás dejan sitio cuando cambia
uno. Una política puede tener las dos cadenas. A quien se preguntaría en ambas se le pregunta una sola vez, como aprobador secuencial.

### La persona que envía la transacción {#own-request}

A quien creó la transacción y además la envió se le deja fuera, así nadie aprueba su propia solicitud. Cuando la creó otra persona, a quien
la envía sí se le puede preguntar, si la política lo nombra. Si se deja fuera al único aprobador, el resultado es *No se encontraron
aprobadores*, así que dé a cada política al menos dos personas, o un rol que tengan varias personas.

### Transferencias con dos políticas {#two-policies}

Se pregunta a los dos grupos de aprobadores: primero a los aprobadores en paralelo de la política de envío, después a los de la política
de recepción y después a los secuenciales. *No se encontraron aprobadores* solo aparece cuando ninguna de las dos políticas encuentra a
nadie.

### Desactivar un aprobador {#deactivate-approver}

A un aprobador desactivado ya no se le pregunta; los números de secuencia de los demás se ajustan. Si se vuelve a activar, un aprobador
secuencial pasa al final. Las solicitudes que ya se enviaron no cambian.

## En detalle: una aprobación en curso {#running}

### Estado de aprobación y Fecha de aprobación {#approval-status}

**Fecha de aprobación** se rellena cuando se aprueba la transacción. Una transacción rechazada no se puede enviar de nuevo: lea el
comentario en la pestaña **Aprobadores** y cree una nueva. Después de *No se encontraron aprobadores*, **Enviar para aprobación** vuelve a
*No*, así que puede enviarla de nuevo cuando la política tenga aprobadores. Si la transacción se cancela mientras espera, la aprobación se
detiene.

Los aprobadores tienen 28 días para responder desde el envío de la transacción, en total para todos, también cuando se les pregunta
uno tras otro. Después, **Estado de aprobación** pasa a *Tiempo agotado*.

Cada vez que envía una transacción, la aprobación empieza desde el principio: se pregunta a los aprobadores actuales de la política y
se borra la **Fecha de aprobación** de una aprobación anterior.

### Reasignar a {#reassign}

Pasa una solicitud abierta a otra persona, por ejemplo durante unas vacaciones. La persona nueva no puede ser ya aprobadora de esta
transacción. No es posible después de que el aprobador haya respondido. El cambio es solo para esta transacción; para una ausencia más
larga, cambie los aprobadores de la política.

## Guías {#guides}

- [Guía de aprobaciones](../guides/approvals/index.md){#approvals-guide}
