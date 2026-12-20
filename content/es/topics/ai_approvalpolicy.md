---
title: Políticas de aprobación
keys: [ai_approvalpolicy, ai_approvaluser, ai_approver, approvals]
area: approvals
order: 10
source-hash: d767d2ec3d78
---

Una política de aprobación dice quién debe aprobar una transacción antes de que siga adelante. Las políticas se configuran en
**Configuración → General → Políticas de aprobación**. Usan aprobaciones las solicitudes de activos, las órdenes de compra, las órdenes de
transferencia, los arrendamientos/alquileres, las enajenaciones y las órdenes de trabajo.

## Crear una política {#create}

1. Abra **Políticas de aprobación** y seleccione **Nuevo**.
2. Rellene:
   - **Política de aprobación** (el nombre) y **Descripción**;
   - **Proceso** – *Compras*, *Transfiriendo*, *Enajenación*, *Arrendamiento/alquiler* o *Solicitud de activos*;
   - **Tipo de política** – para qué ubicación es la política, por ejemplo la ubicación de recepción; las transferencias tienen
     una política de envío y una de recepción;
   - **Aplicar política** – *Global* (en todas partes) o *Local* (una sola **Ubicación**);
   - si quiere, una **Categoría**: entonces la política solo se aplica a esa categoría;
   - **Tipo de aprobación** – *Aprobar/Rechazar – todos deben aprobar* o *Aprobar/Rechazar – El primero en responder*.
3. Seleccione **Guardar**. El proceso, el tipo, la aplicación, la ubicación y la categoría ya no se pueden cambiar después.
4. Añada los aprobadores en **Usuarios de aprobación**.

## Qué política se aplica {#matching}

Al rellenar la ubicación de una transacción, se elige la política más específica: una política local para la categoría, luego una
política local, luego una política global para la categoría y por último una política global. Una transacción con política
muestra **Sujeto de aprobación**.

## Aprobadores {#approvers}

En **Usuarios de aprobación**, añada cada aprobador:

- **Tipo de aprobador** – un *Usuario* o un *Rol*: todas las personas con ese rol de seguridad en la unidad de negocio de la
  ubicación;
- **Tipo de cadena** – *Paralelo* (todos a la vez) o *Secuencial* (uno tras otro, en el orden de su número de secuencia).

Primero se pregunta a los aprobadores en paralelo y después, uno a uno, a los secuenciales. Quien pide la aprobación no aprueba su
propia solicitud. Un aprobador guardado no se puede cambiar, salvo el orden de los aprobadores secuenciales; desactívelo y añada
otro en su lugar.

## Enviar para aprobación {#send}

En la transacción, active **Enviar para aprobación**. **Estado de aprobación** muestra entonces:

| Estado de aprobación | Significa |
|---|---|
| **Enviado** | se ha preguntado a los aprobadores |
| **Aprobado** | todos los necesarios han aprobado; la transacción sigue |
| **Rechazado** | un aprobador ha rechazado; la transacción se cancela |
| **Tiempo agotado** | no hubo respuesta a tiempo; normalmente la transacción se cancela |
| **No se encontraron aprobadores** | la política no encontró a nadie a quien preguntar; corrija la política y envíela de nuevo |

La pestaña **Aprobadores** de la transacción muestra a quién se preguntó y qué respondió.

## Responder a una aprobación {#respond}

Los aprobadores reciben la solicitud en Aprobaciones de Power Automate (en Teams, en Outlook o en la aplicación Aprobaciones), donde
la aprueban o la rechazan con un comentario. Para pasar una solicitud abierta a otra persona, rellene **Reasignar a** en el registro
del aprobador.

## Guías {#guides}

- [Guía de aprobaciones](../guides/approvals/index.md){#approvals-guide}
