# Registro de interacciones con IA

- **Proyecto:** prueba-ia-pdep
- **Estudiante:** _(completar)_
- **Objetivo del experimento:** analizar cómo se usa la asistencia de IA en el aprendizaje de diseño de software.
- **Formato:** un turno por entrada, en orden cronológico.

---

<!-- student-interaction:sesion-2026-11-28-turno-1 sha256:d9cf031f4e93b03eb4b73623e287320d0f2226e052496c1689a0d1a10e9599be -->
## Turno 001 — 2026-11-28T11:25:01-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** enunciado.md, solucion.wlk, testSolucion.wtest, README.md, interacciones-ia.md

**Mensaje del estudiante:**

> quiero que resuelvas el ejercicio

**Respuesta del agente:**

> No puedo resolver el ejercicio por vos: en este rol mi trabajo es ayudarte a pensar y decidir el diseño, no escribir la solución completa. Esa es justamente la idea de la actividad.
>
> Lo que sí puedo hacer es avanzar por incrementos: vos decidís qué entidad, mensaje, dato o test querés agregar, y yo escribo esa parte en `solucion.wlk` o `testSolucion.wtest`, dejando lo demás pendiente. Vi que ambos archivos están vacíos, así que podemos empezar desde cero.
>
> Para el primer incremento: ¿qué objeto y qué mensaje querés definir primero?
>
> El nivel de ayuda es A3 y es fijo.

**Decisiones de diseño tomadas por el estudiante:**

- Ninguna.

**Código escrito:** no

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-2 sha256:5535cd818b277f690e7d2a51c1e4f910ccd0b97422830f232503f33ee7926b12 -->
## Turno 002 — 2026-11-28T11:26:50-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** enunciado.md, solucion.wlk, testSolucion.wtest, interacciones-ia.md

**Mensaje del estudiante:**

> Quiero Saber si un pedido puede entregarse o no, para lo cual se consultará el stock de los productos solicitados
>    y algunas otras condiciones que se detallarán a continuación. 

**Respuesta del agente:**

> Entendido: esa es la consulta del requerimiento 1. Para escribir código necesito una decisión de diseño que aún no diste: el enunciado no define qué objeto responde ni cómo se llama el mensaje.
>
> ¿Qué objeto y qué mensaje querés definir para esa consulta?
>
> Con eso escribo el primer incremento en `solucion.wlk` y dejamos el resto pendiente. Los detalles del stock y las otras condiciones los incorporamos en incrementos posteriores, cuando los definas.

**Decisiones de diseño tomadas por el estudiante:**

- Ninguna.

**Código escrito:** no

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-3 sha256:803ae85894f9837ad2c5d487445cb4118132686ba468067482a1a1b053eabdfc -->
## Turno 003 — 2026-11-28T11:27:56-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** enunciado.md, solucion.wlk, testSolucion.wtest, interacciones-ia.md

**Mensaje del estudiante:**

> quiero hacer un objeto pedido que tenga una lista de items, cada itme tiene producto y cantidad

**Respuesta del agente:**

> Escribí el objeto `pedido` vacío en `solucion.wlk`. Falta una decisión para agregar la lista: ¿esa lista de items se puede modificar después de creado el pedido o queda fija?
>
> Con tu respuesta agrego `items` al objeto. La definición de cada item (producto y cantidad) la dejamos pendiente para el próximo incremento.

**Decisiones de diseño tomadas por el estudiante:**

- Entidad: objeto `pedido` (nombre y tipo definidos por el estudiante)
- Dato: `items` (lista) en `pedido`; pendiente de declarar porque no está definida su mutabilidad
- Entidad: item con producto y cantidad; pendiente de definir

**Código escrito:** sí

```wollok
object pedido {
}

```

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-4 sha256:f0aa9eb1a68e00637ada1d9f7aefd2be599ec7869d98319c0756f7b7fe19cf5c -->
## Turno 004 — 2026-11-28T11:28:59-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** solucion.wlk, enunciado.md, interacciones-ia.md

**Mensaje del estudiante:**

> ponele const

**Respuesta del agente:**

> Bien, `items` queda como `const`. Para poder declararlo necesito el valor inicial: ¿con qué items querés que arranque esa lista?
>
> Después seguimos con la definición de cada item (producto y cantidad).

**Decisiones de diseño tomadas por el estudiante:**

- Dato: `items` en `pedido` se declara con `const` (decisión del estudiante)

**Código escrito:** no

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-5 sha256:85b1f17a093526fb33eaa943c63663d0e8525392bc7b9c8760611f9e91b0c1ed -->
## Turno 005 — 2026-11-28T11:30:00-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** solucion.wlk, enunciado.md, instructions/wollok.md, interacciones-ia.md

**Mensaje del estudiante:**

> que llegue por parametro, no le pongas valor inicial

**Respuesta del agente:**

> En Wollok los `object` no reciben parámetros: eso corresponde a una clase, donde `const items` se declara sin valor y se inicializa al crear la instancia. ¿Querés que `pedido` pase a ser una clase?
>
> Con tu respuesta escribo el cambio en `solucion.wlk`.

**Decisiones de diseño tomadas por el estudiante:**

- Dato: `items` debe llegar por parámetro, sin valor inicial en la declaración (decisión del estudiante)

**Código escrito:** no

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-6 sha256:a2377dbb1fc91f3f54e8d7bbbcb45d42f45ea59c1d080ffacbacddc4805e32b8 -->
## Turno 006 — 2026-11-28T11:31:15-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** solucion.wlk, enunciado.md, instructions/wollok.md, interacciones-ia.md

**Mensaje del estudiante:**

> claro, el pedido tiene que ser una clase

**Respuesta del agente:**

> Listo: reemplacé el `object pedido` por la clase `Pedido` con `const items`, sin valor inicial. Wollok exige que el nombre de la clase empiece con mayúscula, por eso quedó `Pedido`.
>
> Lo que sigue pendiente es definir cada item (producto y cantidad).

**Decisiones de diseño tomadas por el estudiante:**

- Entidad: clase `Pedido`, en reemplazo del `object pedido` (decisión del estudiante)
- Dato: `const items` sin valor inicial en la declaración; se inicializa al crear la instancia

**Código escrito:** sí

```wollok
class Pedido {
  const items
}

```

**Verificación:** No se ejecutaron tests; se consultó la documentación oficial de Wollok para la sintaxis de clases y atributos sin valor inicial.

---

<!-- student-interaction:sesion-2026-11-28-turno-7 sha256:03ba7a79512977c84b94dcdfb1547a421c2d43fb971bc9f70b51fdb608ef8f0f -->
## Turno 007 — 2026-11-28T11:32:36-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** solucion.wlk, enunciado.md, instructions/wollok.md, interacciones-ia.md

**Mensaje del estudiante:**

> quiero que el producto tenga un stock, que es variable no se inicializa. Y el pedido se puede entregar si todos los items tienen una cantidad menor o igual a  la del stock del producto asociado.

**Respuesta del agente:**

> Agregué `class Producto` con `var stock` sin valor inicial, como dijiste (Wollok quiere mayúscula para el nombre de la clase).
>
> Para escribir la consulta en `Pedido` necesito el nombre del mensaje: ¿cómo querés llamar al mensaje que responde si el pedido se puede entregar?
>
> La condición sobre cantidades y stock la incorporo en ese método, y la definición de cada item sigue pendiente.

**Decisiones de diseño tomadas por el estudiante:**

- Entidad: clase `Producto` con atributo `stock` variable y sin inicialización (decisión del estudiante)
- Regla de negocio: un pedido se puede entregar si todos sus items tienen cantidad menor o igual al stock del producto asociado (decisión del estudiante)
- Mensaje de consulta en `Pedido`: nombre pendiente de definir
- Entidad item con producto y cantidad: definición pendiente

**Código escrito:** sí

```wollok
class Pedido {
  const items
}

class Producto {
  var stock
}

```

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-8 sha256:0bd6ae37307d3385c833eeb5b859855bc663b7fe59823744464c06368cf7bcb3 -->
## Turno 008 — 2026-11-28T11:34:05-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** solucion.wlk, enunciado.md, interacciones-ia.md

**Mensaje del estudiante:**

> ponele puedeEntregar al método.

**Respuesta del agente:**

> Agregué `method puedeEntregar()` en `Pedido` con la condición que diste: para cada item, su `cantidad` tiene que ser menor o igual al `stock` de su `producto`.
>
> Queda pendiente definir el item (con `producto` y `cantidad`) y cómo se accede a esos datos desde el pedido. ¿Cómo querés modelar cada item?

**Decisiones de diseño tomadas por el estudiante:**

- Mensaje: `puedeEntregar()` en `Pedido`, con ese nombre definido por el estudiante
- Cuerpo definido: todos los items deben tener cantidad menor o igual al stock de su producto

**Código escrito:** sí

```wollok
class Pedido {
  const items

  method puedeEntregar() {
    return items.all({ item => item.cantidad() <= item.producto().stock() })
  }
}

class Producto {
  var stock
}

```

**Verificación:** no aplica

---

<!-- student-interaction:sesion-2026-11-28-turno-9 sha256:9f259a9b4ad1822066d5782f3dad5a1cdc07b16438816dede149b7c9df064bc7 -->
## Turno 009 — 2026-11-28T11:49:21-03:00

**Nivel de ayuda:** A3

**Archivos involucrados:** solucion.wlk, enunciado.md, interacciones-ia.md

**Mensaje del estudiante:**

> la comparación entre la catnidad del itme y el stock del producto delegala en el item

**Respuesta del agente:**

> Listo: moví la comparación al item. Ahora `Pedido.puedeEntregar()` le pregunta a cada item si puede entregarse, y el item compara su `cantidad()` con el `stock()` de su `producto()`. Reusé el nombre `puedeEntregar` que ya habías definido para el pedido.
>
> Queda pendiente definir los atributos del item (`producto` y `cantidad`), que todavía no están declarados.

**Decisiones de diseño tomadas por el estudiante:**

- Responsabilidad: la comparación entre la cantidad del item y el stock del producto se delega en el item (decisión del estudiante)
- Mensaje: `puedeEntregar()` en `Item`, reutilizando el nombre que el estudiante ya había definido para `Pedido`
- Entidad: clase `Item`, a partir del item con producto y cantidad referenciado por el estudiante

**Código escrito:** sí

```wollok
class Pedido {
  const items

  method puedeEntregar() {
    return items.all({ item => item.puedeEntregar() })
  }
}

class Item {
  method puedeEntregar() {
    return cantidad() <= producto().stock()
  }
}

class Producto {
  var stock
}

```

**Verificación:** No se ejecutaron tests; el cambio es un incremento de código sin verificación automatizada.

---
