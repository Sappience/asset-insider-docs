---
title: Órdenes de servicio
keys: [ai_serviceorder, ai_serviceorderline]
area: service-requests
order: 20
source-hash: 471dbc920de9
---

Una orden de servicio envía activos a un proveedor de servicio para su reparación, en garantía o no, y registra lo que vuelve.

## Crear una orden de servicio {#create}

1. Seleccione **Nuevo** en la lista de órdenes de servicio.
2. Rellene:
   - **Tipo de orden de servicio** – *Reparación en garantía* o *Reparación fuera de garantía*;
   - **Ubicación Desde** – dónde están ahora los activos;
   - **Proveedor de servicio** – la empresa que los repara;
   - **Ubicación de reparación** – dónde se reparan; la misma que Ubicación Desde para una reparación in situ;
   - si quiere, **Empresa de transporte** y **Fecha de devolución esperada**.
3. Seleccione **Guardar**. **Tipo de orden de servicio**, **Ubicación Desde**, **Proveedor de servicio** y **Ubicación de
   reparación** ya no se pueden cambiar después.
4. Añada los activos como líneas. Cada activo queda reservado para la orden de servicio.

## Enviar {#send}

Marque **Enviar** en una línea cuando el activo sale. Pasa a *En tránsito* hacia la ubicación de reparación, con el proveedor de
servicio como empresa.

## Devolución {#return}

Cuando el activo vuelve:

1. Elija la **Resolución del servicio**: *Reparado*, *No reparado*, *Garantía rechazada* o *Reemplazado*. Para *Reemplazado*,
   introduzca el **Número de serie (Reemplazo)**.
2. Marque **Devuelto**. La línea se completa.

El activo vuelve a Ubicación Desde, con la empresa de esa ubicación, y queda libre de nuevo:

| Resolución del servicio | El activo |
|---|---|
| **Reparado** | *Listo para usar*, condición *Operativo* |
| **No reparado** | *Listo para usar*, condición sin cambios |
| **Garantía rechazada** | *Para reparación fuera de garantía*; se le quita la garantía |
| **Reemplazado** | se crea un activo nuevo con el nuevo número de serie, que asume las garantías; el activo antiguo pasa a *Reemplazar* y se crea una enajenación para él |

Cuando se han devuelto todas las líneas, la orden de servicio se completa. Los costes de la reparación van en la pestaña
**Costes**.

## Guías {#guides}

- [Guía de garantías](../guides/warranties/index.md){#ai-serviceorder-warranties-guide}
- [Guía de solicitudes de servicio](../guides/service-requests/index.md){#ai-serviceorder-service-requests-guide}
