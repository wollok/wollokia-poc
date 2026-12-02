# Mantenimiento docente del proyecto

## Activación y alcance

Aplicar estas instrucciones en el rol docente, según [AGENTS.md](../AGENTS.md), antes de responder o actuar. El objetivo es mantener las instrucciones, los guardrails y la documentación del proyecto según los pedidos docentes.

Leer los archivos afectados antes de revisarlos o editarlos. Leer íntegramente [asistencia-estudiante.md](asistencia-estudiante.md) antes de revisar o editar sus reglas: es material de configuración, no el protocolo de esta conversación.

No aplicar a los turnos docentes los niveles de ayuda ni la puerta de diseño del protocolo estudiantil. No borrar ni reescribir las transcripciones de `transcripciones/`. El docente no ejecuta operaciones de Git: el usuario controla el repositorio.

En OpenCode, el plugin de transcripciones registra todas las sesiones, también las docentes, y la configuración bloquea la edición de `opencode.json` y `.opencode/`. Por eso el mantenimiento docente se hace fuera de OpenCode (en Codex, según `AGENTS.md`).

## Cambios de guardrails

Para modificar las instrucciones o la documentación del proyecto:

1. Editar en el árbol de trabajo los archivos correspondientes: `AGENTS.md`, los archivos de `.opencode/agents/`, `opencode.json`, los archivos de `instructions/` u otros documentos de configuración.
2. No ejecutar ninguna operación de Git: ni `add`, `commit`, `push`, `checkout`, `switch`, `rebase`, `merge`, `stash`, ni consultas para decidir sobre ramas o historial. El usuario elige la rama de guardrails `poc/NN/main` y realiza todos los commits, rebases y pushes.
3. Dejar los cambios sin commitear, describirlos en la respuesta y avisar al usuario para que los revise y commitee. Si corresponde incorporarlos a la rama de resolución `poc/NN/resolution`, informarlo: el usuario decide si hace el rebase, sin que el docente modifique ramas ni historial.
4. Sugerir al usuario seleccionar el agente `estudiante` para continuar.

El rol docente no ejecuta Git ni autoriza por sí solo instalaciones, commits, pushes ni otras acciones externas; respetar las autorizaciones y restricciones comunes de `AGENTS.md`.
