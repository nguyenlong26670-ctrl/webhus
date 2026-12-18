import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { programs } from '../src/java.js'

const jdk = process.env.STUDY_JDK || '/usr/lib/jvm/default-java'
const flags = [
  '-XX:ActiveProcessorCount=1',
  '-XX:+UseSerialGC',
  '-Xmx64m',
  '-Xss384k',
  '-XX:MaxMetaspaceSize=64m',
  '-XX:ReservedCodeCacheSize=16m',
  '-XX:-UsePerfData',
  '-Dfile.encoding=UTF-8',
]

// Both the compiler and the submitted program run in new namespaces.
// Only compilation has a writable (per-request) output directory.
async function isolated(dir, compile) {
  const bind = (path) => (existsSync(path) ? ['--ro-bind', path, path] : [])
  const args = [
    '--as=1610612736',
    '--cpu=5',
    '--nproc=1024',
    '--nofile=80',
    '--fsize=1048576',
    '--core=0',
    '--',
    'bwrap',
    '--die-with-parent',
    '--unshare-all',
    '--as-pid-1',
    '--new-session',
    '--cap-drop',
    'ALL',
    '--clearenv',
    '--setenv',
    'MALLOC_ARENA_MAX',
    '2',
    '--setenv',
    'LANG',
    'C.UTF-8',
    '--ro-bind',
    jdk,
    '/jdk',
    ...bind('/etc/java-21-openjdk'),
    ...bind('/usr/lib/x86_64-linux-gnu'),
    ...bind('/usr/lib64'),
    '--symlink',
    'usr/lib',
    '/lib',
    '--symlink',
    'usr/lib64',
    '/lib64',
    '--proc',
    '/proc',
    '--dev',
    '/dev',
    '--dir',
    '/tmp',
    compile ? '--bind' : '--ro-bind',
    dir,
    '/work',
    '--chdir',
    '/work',
  ]
  args.push('/jdk/bin/java', ...flags)
  if (compile)
    args.push(
      '-m',
      'jdk.compiler/com.sun.tools.javac.Main',
      '-proc:none',
      '-encoding',
      'UTF-8',
      'Main.java',
    )
  else
    args.push(
      '-Djava.security.manager',
      '-Djava.security.policy==/work/deny.policy',
      '-cp',
      '/work',
      'Main',
    )
  return new Promise((resolve, reject) => {
    const child = spawn('prlimit', args, { stdio: ['ignore', 'pipe', 'pipe'], detached: true })
    let output = '',
      error = '',
      stopped = false
    function stop() {
      stopped = true
      try {
        process.kill(-child.pid, 'SIGKILL')
      } catch {
        /* already exited */
      }
    }
    const timer = setTimeout(stop, 6500)
    child.stdout.on('data', (chunk) => {
      output += chunk
      if (output.length > 12000) stop()
    })
    child.stderr.on('data', (chunk) => {
      error += chunk
      if (error.length > 12000) stop()
    })
    child.on('error', reject)
    child.on('close', (code) => {
      clearTimeout(timer)
      if (stopped) return reject(new Error('Resource limit'))
      if (code === null || code === 137 || code === 152) return reject(new Error('Resource limit'))
      if (code !== 0) return reject(new Error((error || output || 'Execution failed').slice(0, 3000)))
      resolve(output)
    })
  })
}

export async function runProgram(lesson, code) {
  const spec = programs[lesson]
  const cases = spec.cases
    .map(
      ([expr], i) => `
    try { System.out.println("@${i}=" + (${expr})); }
    catch (Throwable ex) { System.out.println("@${i}=" + ex.getClass().getSimpleName() + " :: " + ex.getMessage()); }`,
    )
    .join('')
  const source = `import java.util.*;
public class Main {
${spec.given || ''}
${code}
  public static void main(String[] args) {
    ${cases}
  }
}`
  const dir = await mkdtemp(join(tmpdir(), 'study-java-'))
  try {
    await writeFile(join(dir, 'Main.java'), source)
    await writeFile(join(dir, 'deny.policy'), 'grant {};')
    await isolated(dir, true)
    const stdout = await isolated(dir, false)
    const lines = stdout.trim().split('\n')
    const results = spec.cases.map(([input, expected], i) => {
      const actual = lines.find((line) => line.startsWith('@' + i + '='))?.slice(3) ?? '—'
      return { input, expected, actual, ok: actual.split(' :: ')[0] === expected }
    })
    return { results, output: lines.filter((line) => !/^@\d+=/.test(line)).join('\n') }
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}
let active = 0
export function javaApi(server) {
  server.middlewares.use('/api/java', async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    if (
      req.method !== 'POST' ||
      req.headers['content-type'] !== 'application/json' ||
      req.headers['x-study'] !== 'practice'
    ) {
      res.writeHead(400).end('{}')
      return
    }
    if (active >= 2) return res.writeHead(429).end('{"error":"Busy"}')
    active++
    try {
      let body = ''
      for await (const chunk of req) {
        body += chunk
        if (body.length > 16000) throw new Error('Input limit')
      }
      const { lesson, code } = JSON.parse(body)
      if (!Object.hasOwn(programs, lesson) || typeof code !== 'string' || code.length > 5000)
        throw new Error('Invalid input')
      res.end(JSON.stringify(await runProgram(lesson, code)))
    } catch (err) {
      res.end(JSON.stringify({ error: err.message }))
    } finally {
      active--
    }
  })
}
