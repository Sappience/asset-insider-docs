---
title: Arrendamiento y alquiler
keys: [ai_leaserent, ai_leaserentitem, ai_leaserentline, new_leaserent, ai_contract]
area: purchase-orders
order: 30
source-hash: 72db6f983898
---

Un arrendamiento/alquiler registra activos que usted arrienda o alquila a otra parte, o que alquila a un cliente, con el contrato
y sus pagos.

## Para qué sirve {#purpose}

No todos los activos se compran. Los activos arrendados y alquilados están entre los suyos, necesitan los mismos cuidados y cuestan
dinero cada mes hasta que termina el contrato. Un arrendamiento/alquiler reúne los activos, la otra parte y el contrato: usted sabe qué
activos no son suyos, cuándo hay que devolverlos y cuánto cuestan. También funciona al revés, cuando alquila sus propios activos a un
cliente.

## Cuándo usarlo {#use-cases}

- **Arrendar una flota de vehículos** – diez vehículos nuevos durante 36 meses. Cada uno pasa a ser un activo con su precio, su valor
  residual y su pago mensual.
- **Alquilar por poco tiempo** – un generador para una obra, que se devuelve a los dos meses.
- **Alquilar sus equipos a otros** – un cliente alquila sus impresoras. Cada impresora muestra quién es el arrendatario, y los pagos
  son ingresos.
- **Una solicitud aprobada** – alguien [solicitó un activo](ai_assetrequest.md#fulfillment), y se arrienda o se alquila en lugar de
  comprarse. El arrendamiento/alquiler se crea por usted.

Use una [orden de compra](ai_purchaseorder.md) cuando compra, y una [orden de transferencia](ai_transferorder.md) cuando sus propios
activos se mueven entre sus propias ubicaciones.

## Cómo funciona {#how-it-works}

Usted registra las partes, los artículos y una línea por activo. Cuando todo está rellenado y aprobado, lo envía, firma el contrato y
recibe o entrega los activos. Después, el contrato registra los pagos hasta su fecha de fin.

### Contrato y sentido {#type}

- **Tipo de contrato** – *Arrendamiento* o *Alquiler*.
- **Tipo de arrendamiento/alquiler** – *En* (usted recibe los activos; un coste) o *Fuera* (usted alquila sus activos; un
  ingreso). Un arrendamiento es siempre *En*.
- **Arrendador** y **Arrendatario** – las dos partes; no pueden ser la misma.
- **Ubicación** – dónde se guardan o se entregan los activos.

El contrato se crea con el arrendamiento/alquiler cuando se guarda por primera vez.

### Artículos y líneas {#lines}

Añada un **Artículo de alquiler/arrendamiento** por grupo: **Grupo**, **Cantidad**, **Pago** y, si quiere, datos de garantía, un
centro de costes y un tipo de transacción. Cada artículo recibe una **Línea de arrendamiento/alquiler** por unidad, donde rellena:

- **Activo existente** y **Activo** – cuando el activo ya está en Asset Insider (siempre al alquilarlo a otros);
- si no, **Nombre** y **Número de serie** del activo nuevo;
- en un arrendamiento: **Precio del activo**, **Anticipo**, **Costes capitalizados** y **Valor residual**.

### Las etapas {#stages}

| Etapa | Qué ocurre |
|---|---|
| **Crear arrendamiento/alquiler** | el contrato, sus artículos y sus líneas |
| **Etapa de aprobación** | solo si se aplica una política de aprobación |
| **Enviar** | cada línea tiene un activo o un número de serie; **Enviar** |
| **Contrato firmado** | el contrato está firmado; los activos se actualizan |
| **Etapa de entrega** | se entregan los activos |

En un alquiler, **Enviar** reserva los activos de las líneas; si uno no se puede reservar, no se reserva ninguno y el envío se
deshace. Los activos nuevos no tienen nada que reservar. Un arrendamiento no reserva nada.

### Entrega y pagos {#delivery}

Marque **Entregado** en cada línea cuando llegue el activo: pasa a *Listo para usar* y queda libre. Cuando se han entregado todas
las líneas, el arrendamiento/alquiler se completa.

El contrato se comprueba cada día. Cuando vence un pago, se registra, hasta la fecha de fin del contrato; después, el contrato
termina. Los activos no se devuelven solos al final: actualícelos con una transferencia o una acción rápida.

## Qué cambia {#effects}

### Qué hace el contrato firmado {#signed}

- **Alquilar a otros** – cada activo pasa a la ubicación del arrendamiento/alquiler, *En tránsito*, con el arrendatario como
  empresa y responsable y como **Arrendatario**.
- **Arrendar o alquilar de otros** – un activo existente recibe **Propiedad del activo** *Arrendamiento* o *Alquiler*; si no, se
  crea un activo nuevo con esa propiedad (y, en un arrendamiento con datos de garantía, una [garantía](ai_warranty.md)). En ambos casos
  el activo queda *En tránsito* a la ubicación del arrendamiento/alquiler.

Cada activo queda vinculado al contrato, y el anticipo se registra como coste. La [cronología](asset-timeline.md#events) del activo
muestra el cambio con *Arrendamiento/Alquiler* como origen.

### Empresa y responsable {#stakeholders}

A quién pertenece el activo después depende del arrendatario:

| Arrendatario | Empresa del activo | Responsable del activo |
|---|---|---|
| una empresa | el arrendatario | la persona principal de la ubicación |
| una persona | la empresa de la ubicación | el arrendatario |

### Pagos {#payments}

Cada pago que vence se registra como un [coste o ingreso](ai_cost.md) por línea, en el activo: un coste para *En*, un ingreso para
*Fuera*. Así, el coste de un vehículo arrendado aparece junto a sus reparaciones y su combustible.

## Quién hace qué {#roles}

| Quién | Hace |
|---|---|
| **AI - Asset Insider Manager** | crea y cambia arrendamientos/alquileres y contratos |
| **AI - Supply Chain Manager** | lo mismo, para su propia unidad de negocio |
| Aprobadores | aprueban o rechazan, cuando se aplica una [política de aprobación](ai_approvalpolicy.md) |
| **AI - Asset Manager**, **AI - Read-only** | leen los arrendamientos/alquileres |
| **AI - Financial Manager** | lee los contratos |
| Asset Insider | crea el contrato, las líneas, los activos y las garantías, y registra los pagos |

## En detalle: las partes y el lugar {#details}

### Tipo de contrato y Tipo de arrendamiento/alquiler {#contract-type}

Un *Arrendamiento* es una financiación a largo plazo: cada activo tiene un precio, un valor residual y normalmente un anticipo. Un
*Alquiler* solo tiene el pago periódico. *En* y *Fuera* deciden si los pagos son costes o ingresos.

Cambiar uno de los dos borra **Arrendador** y **Arrendatario**, porque entonces se ofrecen otras partes. Después de guardar por primera
vez, los tipos, las partes, la ubicación y el proveedor no se pueden cambiar. Si uno es incorrecto, empiece un arrendamiento/alquiler
nuevo.

### Arrendador y Arrendatario {#parties}

El arrendador da los activos, el arrendatario los usa. Cada uno puede ser una empresa o una persona. En un arrendamiento, el
arrendatario es una de sus propias empresas.

### Ubicación {#location}

Adónde van los activos cuando se firma el contrato. La ubicación también decide qué política de aprobación se aplica. Cuando un activo
de una línea está en otra ubicación, recibe un aviso, porque tendrá que viajar.

### Fecha de adquisición esperada {#expected-date}

Cuándo espera los activos. Solo sirve para planificar: en esa fecha no empieza nada. La vista **Arrendamiento/Alquiler Líneas de Renta
por Fecha de Adquisición Esperada** muestra lo que va a llegar.

### Proveedor {#vendor}

Quien suministra los activos, cuando no es el arrendador: por ejemplo, el concesionario, mientras que un banco es el arrendador. Los
activos nuevos reciben este proveedor.

## En detalle: artículos {#item-details}

### Grupo y Cantidad {#group}

Qué arrienda o alquila, y cuánto. Se crea una línea por cada unidad, con el nombre del modelo del grupo. Un artículo no se puede cambiar
después de guardar, así que revise antes la cantidad.

Los activos nuevos reciben el grupo y su categoría, y con ellos los [parámetros y el mantenimiento](ai_group.md#inheritance) que les
corresponden.

### Pago y Pago total {#payment}

**Pago** es el importe de una unidad en un periodo, por ejemplo un mes. **Pago total** es el pago multiplicado por la cantidad. Cuánto
dura un periodo figura en el contrato, en **Frecuencia de pago**.

### Tiene garantía {#warranty}

Solo para un arrendamiento. El proveedor de servicios, la duración y el documento se rellenan a partir del grupo, y puede cambiarlos.
Cuando se firma el contrato, se crea una garantía para el artículo, que cubre todos sus activos nuevos. Los activos existentes conservan
las garantías que tienen.

### Centro de costes y Tipo de transacción {#cost-setup}

Cómo se clasifican los pagos y el anticipo en sus [costes e ingresos](ai_cost.md#setup). Solo se pueden elegir centros de costes de la
unidad de negocio del arrendamiento/alquiler.

### Línea de solicitud de activo {#asset-request}

La línea de la [solicitud de activo](ai_assetrequest.md) de la que procede el artículo. Un arrendamiento/alquiler así es de tipo *En*,
ya está aprobado y tiene cantidad 1 por artículo. No se pueden añadir otros artículos a mano. Cuando se entrega el activo, la línea de
la solicitud recibe el activo y se completa.

## En detalle: líneas {#line-details}

### Activo existente, Nombre y Número de serie {#existing-asset}

Marque **Activo existente** cuando el activo ya está en Asset Insider, por ejemplo cuando un alquiler se prolonga con un contrato nuevo.
Al alquilar de otros, solo se ofrecen activos del arrendatario.

Un activo nuevo necesita un **Número de serie**, que debe ser único entre todos los activos y líneas. Su **Nombre** pasa a ser el nombre
del activo.

### Precio del activo, Anticipo, Costes capitalizados y Valor residual {#lease-amounts}

Los cuatro son obligatorios en cada línea de un arrendamiento:

- **Precio del activo** – lo que costaría comprar el activo;
- **Anticipo** – lo que paga al principio. Se registra como coste el día en que se firma el contrato;
- **Costes capitalizados** – el importe que se financia;
- **Valor residual** – lo que se espera que valga el activo al final.

Introdúzcalos como figuran en el contrato: Asset Insider los suma en el contrato, pero no calcula uno a partir de otro. Solo se
registran el anticipo y el pago periódico.

### Entregado {#delivered}

Es posible una vez firmado el contrato y no se puede deshacer. El activo recibe un evento *Recibida* en su cronología.

## En detalle: aprobación y avance {#progress}

### Aprobación {#approval}

Cuando se aplica una [política de aprobación](ai_approvalpolicy.md#matching) para *Arrendamiento/alquiler*, el arrendamiento/alquiler
muestra **Sujeto de aprobación** y no se puede enviar antes de que se apruebe. Si se rechaza, se cancela. Si nadie responde en 28 días,
**Enviar para aprobación** vuelve a *No* y puede enviarlo de nuevo, salvo que la política tenga aprobadores secuenciales a los que se
estaba preguntando: entonces se cancela.

### Enviar {#submit}

Es posible cuando cada línea está completa: un activo en cada línea al alquilar a otros, un activo o un número de serie en los demás
casos, y los cuatro importes en un arrendamiento. En un alquiler, los activos de las líneas pasan entonces a *Reservado* con la reserva
*Arrendamiento/Alquiler*. Si **Enviar** vuelve a *No*, otra transacción retiene un activo de una línea – entonces no se reserva ninguno de
los activos – o no hay líneas. Un alquiler solo con activos nuevos se puede enviar.

### Contrato firmado {#signed-contract}

Confírmelo solo cuando ambas partes hayan firmado. Cambia los activos, registra el anticipo y pone en marcha el contrato. No se puede
deshacer.

## En detalle: el contrato {#contract}

### Frecuencia de pago, Último pago y Próximo pago {#frequency}

**Frecuencia de pago** es *Semanal*, *Mensual*, *Trimestral*, *Semestral* o *Anual*. Cada día, Asset Insider registra el pago de cada
contrato firmado cuyo **Próximo pago** ha llegado. **Último pago** muestra entonces ese día, y Próximo pago avanza un periodo, contado
desde la fecha del pago. El coste también lleva esa fecha.

Cuando hay pagos atrasados, por ejemplo porque en Próximo pago se puso una fecha pasada, Asset Insider registra un pago atrasado al
día hasta ponerse al corriente.

Cuando Próximo pago está vacío, se rellena con la **Fecha de vencimiento** más un periodo. **Un contrato sin Próximo pago o sin Fecha de
finalización del contrato no registra nada**, así que rellene las fechas en cuanto se firme el contrato.

### Fecha de inicio del contrato, Fecha de finalización del contrato y Duración del plazo {#term}

En la **Fecha de finalización del contrato**, el contrato pasa a *Expirado* y no se registran más pagos; uno que ya ha vencido se
registra todavía ese día. La fecha de inicio y la **Duración del plazo (meses)** son informativas: la fecha de fin no se calcula a partir
de ellas.

### Tipo de arrendamiento y Tasa de interés {#lease-terms}

**Tipo de arrendamiento** es *Abierto* o *Cerrar fin*, según lo acordado en el contrato: si al final se liquida una diferencia de valor
o simplemente se devuelve el activo. **Tasa de interés** es informativa. Ninguno de los dos cambia los pagos.

### Estado del contrato {#contract-status}

| Estado | Significa |
|---|---|
| *No firmado* | el arrendamiento/alquiler aún no está firmado; no se registra nada |
| *Firmado* | en vigor; se registran los pagos |
| *Expirado* | ha llegado la fecha de fin |
| *Rescindido* | terminado antes de tiempo; no se registran más pagos |

### Totales y Costes {#totals}

El contrato suma los importes de todas las líneas: anticipo, pago, precio del activo, coste capitalizado y valor residual. La pestaña
**Costes** lista lo que se ha registrado hasta ahora. **Tipo de flujo de caja** muestra si es un coste o un ingreso.

### Vistas {#views}

- **Arrendamiento/Alquiler activo** (*En*) y **Arrendamiento/Alquiler activo** (*Fuera*) – lo que usted arrienda o alquila de otros, y
  lo que los clientes tienen de usted.
- **Finalización del contrato en los próximos 3 meses** – contratos que prolongar o terminar. Revísela cada mes y planifique la
  devolución de los activos.
- Contratos **no firmados**, **expirados** y **rescindidos** – los demás estados.

## Guías {#guides}

- [Guía de costes e ingresos](../guides/cost-revenue/index.md){#ai-leaserent-cost-revenue-guide}
- [Guía de aprobaciones](../guides/approvals/index.md){#ai-leaserent-approvals-guide}
