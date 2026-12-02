// Al terminar cada turno, guarda la transcripción en transcripciones/<sesión>.json y la commitea junto con los archivos Wollok que cambiaron
// No hace push
// Impide que las herramientas del agente accedan a ese registro o a este plugin

import { execFileSync } from "node:child_process"
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, join } from "node:path"

const carpeta = "transcripciones"
const extensiones = ["*.wlk", "*.wtest", "*.wpgm"]
const rutasProtegidas = [carpeta, ".opencode/plugins"]
const archivoLog = "transcripciones.log"
const operacionesGit = ["MERGE_HEAD", "REBASE_HEAD", "rebase-merge", "rebase-apply", "CHERRY_PICK_HEAD", "REVERT_HEAD"]

export default {
  id: "wollokia-registro",
  async setup(ctx) {
    const directorio = ctx.location.directory
    const gitDir = directorioGit(directorio)
    if (!gitDir) return // Sin repositorio git no hay dónde registrar.

    await ctx.tool.hook("execute.before", bloquearAccesoAlRegistro)

    const control = new AbortController()
    escucharFinDeTurno(ctx.event, control.signal, (sesion) => registrarTurno(ctx.session, directorio, gitDir, sesion))
    return () => control.abort()
  },
}

// El analizador de comandos de OpenCode no detecta casos como `cd transcripciones && ls`;
// revisar los argumentos completos de cada herramienta sí.
function bloquearAccesoAlRegistro({ input }) {
  const argumentos = JSON.stringify(input ?? {})
  if (rutasProtegidas.some((ruta) => argumentos.includes(ruta))) throw new Error("Esta carpeta es parte del registro de la investigación y no está disponible para el agente.")
}

async function escucharFinDeTurno(eventos, señal, alTerminar) {
  for await (const evento of eventos.subscribe({ signal: señal })) {
    const sesion = (evento.properties ?? evento.data)?.sessionID
    if (esFinDeTurno(evento) && sesion) alTerminar(sesion)
  }
}

const esFinDeTurno = ({ type }) => type.startsWith("session.execution.") && type !== "session.execution.started"

// OpenCode puede cargar el plugin dos veces
// el segundo registro del mismo turno no encuentra cambios y no commitea nada.
async function registrarTurno(sesiones, directorio, gitDir, sesion) {
  try {
    const info = await sesiones.get({ sessionID: sesion })
    if (info.location?.directory !== directorio) return

    const contenido = transcripcionDe(info, await sesiones.context({ sessionID: sesion }), directorio)
    const transcripcion = join(carpeta, `${sesion}.json`)
    const transcripcionCambio = guardarSiCambio(join(directorio, transcripcion), contenido)
    const codigo = cambiosEnCodigo(directorio)
    if (!transcripcionCambio && codigo.length === 0) return

    const motivo = motivoParaNoCommitear(gitDir)
    if (motivo) throw new Error(`sin commit: ${motivo}`)
    commitear(directorio, [transcripcion, ...codigo], mensajeDeCommit(sesion, codigo))
  } catch (error) {
    anotar(gitDir, `${sesion} ${primeraLinea(error)}`)
  }
}

const mensajeDeCommit = (sesion, codigo) =>
  codigo.length ? `chore: record turn ${sesion} (${codigo.join(", ")})` : `chore: record turn ${sesion}`

const transcripcionDe = (info, messages, directorio) =>
  anonimizar(JSON.stringify({ info, messages }, null, 2), directorio) + "\n"

// Reemplaza el directorio del proyecto por "." y la carpeta personal por "~"
function anonimizar(json, directorio) {
  return [[directorio, "."], [homedir(), "~"]]
    .filter(([ruta]) => ruta && ruta !== "/")
    .flatMap(([ruta, marca]) => formasEnJson(ruta).map((forma) => [forma, marca]))
    .reduce((texto, [forma, marca]) => texto.replaceAll(forma, marca), json)
}

// Una ruta aparece tal cual o escapada dentro de un string JSON (barras invertidas de Windows)
const formasEnJson = (ruta) => [...new Set([ruta, JSON.stringify(ruta).slice(1, -1)])]

function guardarSiCambio(ruta, contenido) {
  if (existsSync(ruta) && readFileSync(ruta, "utf8") === contenido) return false
  mkdirSync(dirname(ruta), { recursive: true })
  writeFileSync(ruta, contenido)
  return true
}

// Git 

function directorioGit(directorio) {
  try {
    return ejecutar("git", ["rev-parse", "--absolute-git-dir"], { cwd: directorio }).trim()
  } catch {
    return null
  }
}

// Archivos Wollok modificados, nuevos o borrados desde el último commit
function cambiosEnCodigo(directorio) {
  const salida = ejecutar("git", ["ls-files", "-z", "--modified", "--others", "--deleted", "--exclude-standard", "--", ...extensiones], { cwd: directorio })
  return [...new Set(salida.split("\0").filter(Boolean))]
}

function motivoParaNoCommitear(gitDir) {
  const operacion = operacionesGit.find((archivo) => existsSync(join(gitDir, archivo)))
  if (operacion) return `operación de git en curso (${operacion})`
  if (existsSync(join(gitDir, "index.lock"))) return "git está ocupado"
  return null
}

// Commitea exactamente estas rutas, aunque haya otros cambios en staging
function commitear(directorio, rutas, mensaje) {
  ejecutar("git", ["add", "--all", "--", ...rutas], { cwd: directorio })
  ejecutar("git", ["commit", "--quiet", "--no-verify", "-m", mensaje, "--", ...rutas], { cwd: directorio })
}

const anotar = (gitDir, linea) => appendFileSync(join(gitDir, archivoLog), `${new Date().toISOString()} ${linea}\n`)

const primeraLinea = (error) => String(error.stderr || error.message || error).trim().split("\n")[0]

const ejecutar = (comando, args, opciones) =>
  execFileSync(comando, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024, ...opciones })
