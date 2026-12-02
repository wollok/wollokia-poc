# Wollok IA

Este experimento busca mejorar las materias que se dictan con Wollok a partir de los avances de la inteligencia artificial en la construcción de software. Vamos a explorar cómo resolver un ejercicio de programación trabajando con una IA generativa, sin escribir código a mano, pero leyendo lo que produce y tomando las decisiones importantes.

## Requisitos

Antes de empezar, create un repo para vos:

1. Usá este repositorio como template: hacé clic en **Use this template** y elegí **Create a new repository** para crear una copia en tu usuario de GitHub.
<img width="1330" height="151" alt="image" src="https://github.com/user-attachments/assets/4de0c4c3-14da-4df2-bfc1-7016f9d08b6c" />

2. Cloná el repositorio que acabás de crear en tu computadora y abrilo en Visual Studio Code.

Luego, instalá:

1. **Visual Studio Code:** descargalo e instalalo desde [code.visualstudio.com](https://code.visualstudio.com/).
2. **Wollok:** seguí las instrucciones de instalación en [wollok.org](https://wollok.org/).
3. **OpenCode:** descargalo desde el [sitio oficial](https://opencode.ai/desktop) o instalalo desde una terminal con:

   ```bash
   npm install -g opencode-ai
   ```

   Luego abrilo en una terminal de VS Code ejecutando:

   ```bash
   opencode
   ```

   Si abrís OpenCode desde la aplicación de escritorio, seleccioná como proyecto la carpeta del repositorio que clonaste. En el prompt de OpenCode debe aparecer **Estudiante**.
   <img width="1626" height="504" alt="image" src="https://github.com/user-attachments/assets/3d4721e8-eb08-4f61-8d40-11d0090b4125" />


## Actividad

Leé `enunciado.md` y resolvé el ejercicio en los archivos `solucion.wlk` y `testSolucion.wtest` usando OpenCode como asistente.

La idea es no escribir el código manualmente: pedile a la IA lo que querés. Ella va a hacerte preguntas sobre algunas decisiones conceptuales y escribir el código por vos. Podés revisar cómo cambian los archivos para orientarte y comprender mejor las decisiones.

## Registro de la sesión

Como parte de la investigación, el repositorio incluye un plugin de OpenCode (`.opencode/plugins/registro.js`) que, al terminar cada respuesta, guarda la conversación completa en la carpeta `transcripciones/` y la commitea automáticamente, junto con los cambios en los archivos Wollok (`.wlk`, `.wtest`). Se registran tus mensajes y las respuestas de la IA tal como aparecieron, junto con el modelo usado, los tiempos y los archivos modificados. Las rutas de tu computadora se reemplazan por `.` y `~`. El plugin no hace push.

Por eso:

- usá **OpenCode 2** o posterior (el plugin no funciona con versiones 1.x);
- no escribas en el chat datos personales que no quieras compartir;
- no borres ni modifiques la carpeta `transcripciones/` ni el plugin.

## Entregable

Al terminar, el repositorio de GitHub debe incluir todo el trabajo realizado, incluidos los cambios y los commits que vaya generando la herramienta, y la carpeta `transcripciones/`. **Al finalizar, es importante subir los cambios con `git push`.**

Luego, completá la **encuesta de la actividad: https://forms.gle/1RfqtBDEXWsQVk5h8**

----

Muchas gracias por ayudarnos a mejorar nuestras clases! 🫶
