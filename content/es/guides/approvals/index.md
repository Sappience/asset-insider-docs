---
title: Guía de aprobaciones
area: approvals
order: 10
source-hash: 4f2b2b3d6d9a
---

Esta guía muestra cómo configurar las aprobaciones y cómo pasa por ellas una transacción: crea una política de aprobación, añade
los aprobadores, envía una transacción para aprobación y sigue su respuesta. Usan aprobaciones las
[solicitudes de activos](../../topics/ai_assetrequest.md), las [órdenes de compra](../../topics/ai_purchaseorder.md),
las [órdenes de transferencia](../../topics/ai_transferorder.md), los [arrendamientos/alquileres](../../topics/ai_leaserent.md) y
las [enajenaciones](../../topics/ai_disposal.md). Los ejemplos usan una orden de compra.

## Véalo en dos minutos {#video}

![Las aprobaciones en dos minutos: políticas, aprobadores, enviar una orden de compra para aprobación y seguir la respuesta](video/approvals.webm)

## Antes de empezar {#before}

- Para configurar políticas necesita acceso al área **Configuración**.
- Decida quién aprueba qué: para qué proceso (por ejemplo *Compras*), para qué ubicaciones y si todos deben aprobar o basta con la
  primera respuesta.
- Los aprobadores responden en Aprobaciones de Power Automate (en Teams, en Outlook o en la aplicación Aprobaciones), así que
  necesitan acceso a una de ellas.

## Crear una política de aprobación {#policy}

1. Cambie al área **Configuración** y abra **General → Políticas de aprobación**.

   ![La lista Políticas de aprobación en Configuración](img/approval-policies.png)

2. Seleccione **Nuevo** y rellene **Detalles de la póliza**:
   - **Política de aprobación** (el nombre) y **Descripción**;
   - **Proceso** – *Compras*, *Transfiriendo*, *Enajenación*, *Arrendamiento/alquiler* o *Solicitud de activos*;
   - **Tipo de política** – para qué ubicación es la política, por ejemplo *Ubicación de recepción*; las transferencias tienen una
     política de envío y una de recepción;
   - **Aplicar política** – *Global* (todas las ubicaciones) o *Local* (una sola **Ubicación**);
   - si quiere, una **Categoría**: entonces la política solo se aplica a esa categoría.
3. En **Detalles de aprobación**, elija el **Tipo de aprobación**: *Aprobar/Rechazar – todos deben aprobar* o
   *Aprobar/Rechazar – El primero en responder*. Decide cómo responden los aprobadores en paralelo.
4. Seleccione **Guardar**. El proceso, el tipo, la aplicación, la ubicación y la categoría ya no se pueden cambiar después.

Se usa la política más específica: una política local para la categoría, luego una política local, luego una política global para la
categoría y por último una política global. La categoría cuenta cuando se conocen las líneas, y solo si todas las líneas son de una
misma categoría. Más en
[Políticas de aprobación](../../topics/ai_approvalpolicy.md#matching).

## Añadir los aprobadores {#approvers}

La política guardada muestra **Usuarios de aprobación**: los aprobadores, con un botón **Estado** para ver los activos o los
inactivos.

![Una política de aprobación con sus detalles, el tipo de aprobación y los usuarios de aprobación](img/approval-policy.png)

1. En **Usuarios de aprobación**, seleccione **+** (Nuevo).
2. En **Nuevo usuario de aprobación**, elija el **Tipo de aprobador**:
   - *Usuario* – y luego elija el **Usuario**;
   - *Rol* – y luego elija el **Rol**: todas las personas con ese rol de seguridad en la unidad de negocio de la ubicación de la
     transacción.
3. Elija el **Tipo de cadena**:
   - *Paralelo* – se le pregunta a la vez que a los demás aprobadores en paralelo;
   - *Secuencial* – se pregunta uno tras otro, en el orden de la **Secuencia de aprobación**.
4. Para un aprobador secuencial, revise la **Secuencia de aprobación**. Se rellena el siguiente número libre; los aprobadores
   secuenciales se numeran 1, 2, 3 … sin huecos, y los demás suben o bajan para dejar sitio.
5. Seleccione **Guardar**.

![El panel Nuevo usuario de aprobación: un rol como aprobador secuencial](img/new-approval-user.png)

Primero se pregunta a los aprobadores en paralelo y después, uno a uno, a los secuenciales. Una persona que creó la
transacción y la envía para aprobación no la aprueba ella misma.

Un aprobador guardado no se puede cambiar, salvo su **Secuencia de aprobación**. Para sustituirlo, selecciónelo, desactívelo y
añada uno nuevo. Seleccione una fila para editarla, desactivarla, activarla o eliminarla.

## Enviar una transacción para aprobación {#send}

1. Abra la transacción, por ejemplo una orden de compra, y rellene su ubicación (y la categoría, cuando la política la usa).
   La política que corresponde aparece en **Política de aprobación**, en la **Etapa De Aprobación** de la barra del proceso de
   negocio.
2. Ponga **Enviar para aprobación** en *Sí* y guarde.

![La etapa de aprobación de una orden de compra: política, Enviar para aprobación, estado y fecha de aprobación](img/approval-stage.png)

Se pregunta a los aprobadores enseguida.

## Seguir la aprobación {#follow}

**Estado de aprobación** en la transacción muestra en qué punto está la aprobación:

| Estado de aprobación | Significa |
|---|---|
| **No enviado** | todavía no se ha enviado para aprobación |
| **Enviado** | se ha preguntado a los aprobadores |
| **Aprobado** | todos los necesarios han aprobado; **Fecha de aprobación** muestra cuándo, y la transacción sigue |
| **Rechazado** | un aprobador ha rechazado; la transacción se cancela |
| **Tiempo agotado** | no hubo respuesta en 28 días; normalmente la transacción se cancela |
| **No se encontraron aprobadores** | la política no encontró a nadie a quien preguntar |

La pestaña **Aprobadores** muestra a quién se preguntó, en qué orden y qué respondió. Si envía la transacción de nuevo, muestra solo
los aprobadores del último envío.

![La pestaña Aprobadores de una orden de compra](img/approvers-tab.png)

## Responder a una aprobación {#answer}

Los aprobadores reciben la solicitud en Aprobaciones de Power Automate (en Teams, en Outlook o en la aplicación Aprobaciones). Allí
la abren, leen los detalles y seleccionan **Aprobar** o **Rechazar**, con un comentario cuando haga falta. La respuesta llega sola a
la transacción.

Para pasar una solicitud abierta a otra persona (por ejemplo, durante unas vacaciones), abra el aprobador desde la pestaña
**Aprobadores** y rellene **Reasignar a**. Solo puede hacerlo un **AI - Asset Insider Manager**.

![Un aprobador con Reasignar a](img/approver.png)

## Cuando algo sale mal {#troubleshooting}

| Ve | Qué hacer |
|---|---|
| **No se encontraron aprobadores** | La política no tiene aprobadores activos, o el rol no tiene a nadie en la unidad de negocio de la ubicación. Añada o corrija los aprobadores en **Usuarios de aprobación** y envíe la transacción de nuevo. |
| La transacción no tiene **Política de aprobación** | Ninguna política coincide con el proceso, la ubicación y la categoría. Revise **Proceso**, **Tipo de política**, **Aplicar política** y **Categoría** de la política, y que esté activa. |
| **Tiempo agotado** | Nadie respondió en 28 días. Compruebe que los aprobadores ven Aprobaciones de Power Automate y luego cree la transacción de nuevo. Un arrendamiento/alquiler que sigue abierto se puede enviar de nuevo. |
| **Rechazado** | Lea el comentario del aprobador en la pestaña **Aprobadores**. Corrija lo que se pidió y cree una nueva transacción. |
