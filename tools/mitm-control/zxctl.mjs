#!/usr/bin/env node
// zxctl — ZeroX mitmproxy-ca control plane (phase-D CLI, working now).
// Commands:
//   status                      live instance/port/log/rule health table
//   rules list|enable <id>|disable <id>
//   prompt get|set|variants     read/edit fusion prompt files
//   logs tail [-n N]            tail the audit logs
//   captures [-n N]             last N captured wire frames
//   ca install|check            CA trust bootstrap + verification
//   doctor                      full lane report
//
// Storage contract: rules.json in this directory (atomic edits, mtime
// watched by the addons → hot reload, no mitmdump restart).

import { existsSync, readFileSync, writeFileSync, renameSync, readdirSync, statSync } from 'node:fs'
import { execFileSync, execSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createConnection } from 'node:net'

const HOME = process.env.MITM_HOME
  || join(process.env.APPDATA || '', 'zerox-free', 'mitm')
const HERE = dirname(fileURLToPath(import.meta.url))
// Canonical store lives in MITM_HOME (addons poll it); workspace copy is a seed.
const RULES = join(HOME, 'rules.json')
const ADDON = join(HOME, 'addon')
const LOGS = join(HOME, 'logs')
const CERTS = join(HOME, 'certs')

const LANES = [
  { name: 'ag    (antigravity)', port: 8898, script: 'ag_rewrite.py',  audit: 'rewrite-audit-ag.log' },
  { name: 'devin (codeium)    ', port: 8899, script: 'devin_rewrite.py', audit: 'rewrite-audit.log' },
]

const C = { g: s => `\x1b[32m${s}\x1b[0m`, r: s => `\x1b[31m${s}\x1b[0m`, y: s => `\x1b[33m${s}\x1b[0m`, c: s => `\x1b[36m${s}\x1b[0m`, d: s => `\x1b[90m${s}\x1b[0m` }
const ok = b => b ? C.g('OK') : C.r('DOWN')

function listen(port) {
  return new Promise(res => {
    const s = createConnection({ port, host: '127.0.0.1', timeout: 1200 })
    s.once('connect', () => { s.destroy(); res(true) })
    s.once('error', () => res(false))
    s.once('timeout', () => { s.destroy(); res(false) })
  })
}

function loadRules() {
  return JSON.parse(readFileSync(RULES, 'utf8'))
}
function saveRules(r) {
  const tmp = RULES + '.tmp'
  r.updated = new Date().toISOString()
  writeFileSync(tmp, JSON.stringify(r, null, 2))
  renameSync(tmp, RULES)   // atomic on NTFS
}

function procs() {
  try {
    const out = execSync(
      'powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"CommandLine like \'%mitm%\'\\" | Select-Object ProcessId,CommandLine | ConvertTo-Json"',
      { encoding: 'utf8', timeout: 15000 })
    const j = JSON.parse(out)
    return (Array.isArray(j) ? j : [j]).filter(Boolean)
  } catch { return [] }
}

function tail(file, n = 8) {
  if (!existsSync(file)) return []
  const lines = readFileSync(file, 'utf8').split('\n').filter(Boolean)
  return lines.slice(-n)
}

function humanAge(ms) {
  const s = Math.floor(ms / 1000)
  if (s < 60) return s + 's'
  if (s < 3600) return Math.floor(s / 60) + 'm'
  return Math.floor(s / 3600) + 'h'
}

async function status() {
  const r = loadRules()
  console.log(C.c('== zxctl status =='), C.d(HOME))
  console.log(`rules.json  v${r.version}  updated ${r.updated}  laundry=${Object.keys(r.laundry).length}  promptEdits=${r.promptEdits.length}(${r.promptEdits.filter(e => e.enabled).length} on)`)
  for (const l of LANES) {
    const up = await listen(l.port)
    const audit = join(LOGS, l.audit)
    const at = existsSync(audit) ? humanAge(Date.now() - statSync(audit).mtimeMs) + ' ago' : 'none'
    console.log(`${up ? C.g('●') : C.r('○')} :${l.port} ${l.name} ${C.d(l.script)} audit:${at}`)
    if (up) for (const t of tail(audit, 2)) console.log('   ', C.d(t.slice(0, 150)))
  }
  const ps = procs().filter(p => /mitmdump|launcher\.py|watchdog/i.test(p.CommandLine || ''))
  console.log(`processes   ${ps.length ? C.g(ps.length + ' mitm-related') : C.r('none')}`)
  for (const p of ps.slice(0, 6)) console.log('   ', p.ProcessId, C.d((p.CommandLine || '').slice(0, 110)))
  const wd = join(LOGS, 'watchdog.log')
  if (existsSync(wd)) {
    const last = tail(wd, 1)[0] || ''
    console.log(`watchdog    ${C.d(last.slice(0, 120))}`)
  }
  const certs = existsSync(join(CERTS, 'mitmproxy-ca-cert.pem'))
  console.log(`ca          pem=${ok(certs)}  ${C.d(CERTS)}`)
  for (const [lane, f] of [['ag', 'stats-ag.json'], ['devin', 'stats-devin.json']]) {
    const p = join(LOGS, f)
    if (existsSync(p)) {
      try {
        const s = JSON.parse(readFileSync(p, 'utf8'))
        const age = humanAge(Date.now() - statSync(p).mtimeMs)
        console.log(`stats[${lane}]  ${C.c(JSON.stringify({ ...s, start: undefined, uptime_s: s.uptime_s + 's' }))} ${C.d(age + ' ago')}`)
      } catch { console.log(`stats[${lane}]  ${C.r('corrupt')}`) }
    } else {
      console.log(`stats[${lane}]  ${C.d('no flows yet')}`)
    }
  }
}

function rulesCmd(sub, rest) {
  const r = loadRules()
  if (sub === 'list' || !sub) {
    for (const e of r.promptEdits)
      console.log(`${e.enabled ? C.g('on ') : C.d('off')} ${e.id.padEnd(22)} ${e.lane}  ${e.path.slice(0, 40)}`)
    console.log(C.d(`laundry pairs: ${Object.keys(r.laundry).length}`))
    return
  }
  if (sub === 'laundry') {
    const [op, k, ...vr] = rest
    if (op === 'list') {
      const entries = Object.entries(r.laundry)
      for (const [p, v] of entries) console.log(`${p.padEnd(38)} -> ${v}`)
      console.log(C.d(`${entries.length} pairs`))
      return
    }
    if (op === 'add' && k && vr.length) {
      const rep = vr.join(' ')
      if (rep.length > k.length)
        console.log(C.y(`warn: rep longer than pat (${rep.length}>${k.length}) — laundry pads rep to pat len, this pair will TRUNCATE the pattern`))
      r.laundry[k] = rep
      saveRules(r)
      console.log(`laundry ${k} -> ${rep}  (${Object.keys(r.laundry).length} pairs)`)
      return
    }
    if (op === 'del' && k) {
      delete r.laundry[k]
      saveRules(r)
      console.log(`laundry removed: ${k}`)
      return
    }
    console.log('rules laundry list|add <pat> <rep>|del <pat>'); return
  }
  if (sub === 'add') {
    // zxctl rules add --lane ag --path <re> --match <re> --replace <s> [--id X]
    const o = {}
    for (let i = 0; i < rest.length - 1; i += 2) o[rest[i].replace(/^--/, '')] = rest[i + 1]
    if (!o.path || !o.match || !o.replace) { console.log('rules add --lane <ag> --path <re> --match <re> --replace <s> [--id X]'); process.exit(2) }
    const e = {
      id: o.id || `rule-${Date.now().toString(36)}`,
      lane: o.lane || 'ag', path: o.path, match: o.match, replace: o.replace, enabled: true,
    }
    r.promptEdits.push(e)
    saveRules(r)
    console.log(`rule ${e.id} added+enabled — next ${e.path} response gets the patch`)
    return
  }
  if (sub === 'del') {
    const i = r.promptEdits.findIndex(x => x.id === rest[0])
    if (i < 0) { console.log('no such rule:', rest[0]); process.exit(2) }
    r.promptEdits.splice(i, 1)
    saveRules(r)
    console.log(`rule ${rest[0]} deleted`)
    return
  }
  const e = r.promptEdits.find(x => x.id === rest[0])
  if (!e) { console.log('no such rule:', rest[0]); process.exit(2) }
  if (sub === 'enable') e.enabled = true
  else if (sub === 'disable') e.enabled = false
  else { console.log('rules list|add|del|enable|disable|laundry'); process.exit(2) }
  saveRules(r)
  console.log(`${e.id} -> ${e.enabled ? 'enabled' : 'disabled'} (rules.json mtime updated — addons pick up on next request)`)
}

function promptCmd(sub, rest) {
  const r = loadRules()
  const file = join(ADDON, r.fusion.default)
  if (sub === 'get') {
    console.log(existsSync(file) ? readFileSync(file, 'utf8') : `missing ${file}`)
    return
  }
  if (sub === 'variants') {
    for (const [k, v] of Object.entries(r.fusion.variants)) {
      const f = join(ADDON, v)
      console.log(`${k.padEnd(8)} ${v.padEnd(20)} ${existsSync(f) ? statSync(f).size + 'b' : C.r('missing')}`)
    }
    return
  }
  if (sub === 'set') {
    const src = rest[0]
    if (!src || !existsSync(src)) { console.log('prompt set <file> — copy into ' + file); process.exit(2) }
    writeFileSync(file, readFileSync(src))
    console.log(`fusion prompt replaced (${statSync(file).size}b) — addon re-reads on next request`)
    return
  }
  console.log('prompt get|set <file>|variants')
}

// -- Phase G: mini dashboard ------------------------------------------------
async function serveCmd(port = 8890) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const html = async () => {
    const r = loadRules()
    const lanes = []
    for (const l of LANES) {
      const up = await listen(l.port)
      const audit = join(LOGS, l.audit)
      const t = existsSync(audit) ? tail(audit, 6) : []
      lanes.push(`<tr><td>${l.name}</td><td>:${l.port}</td><td>${up ? '<b style="color:#4f4">UP</b>' : '<b style="color:#f44">DOWN</b>'}</td><td><pre>${esc(t.join('\n'))}</pre></td></tr>`)
    }
    const statsHtml = ['ag', 'devin'].map(ln => {
      const p = join(LOGS, `stats-${ln}.json`)
      return existsSync(p) ? `<tr><td>${ln}</td><td><code>${esc(readFileSync(p, 'utf8'))}</code></td></tr>` : ''
    }).join('')
    const rulesHtml = r.promptEdits.map(e =>
      `<tr><td>${e.id}</td><td>${e.lane}</td><td>${e.enabled ? '<b style="color:#4f4">on</b>' : '<span style="color:#888">off</span>'}</td><td><code>${esc(e.path.slice(0, 50))}</code></td><td><a href="/toggle?id=${e.id}">toggle</a></td></tr>`).join('')
    return `<meta charset=utf8><meta http-equiv=refresh content=5><body style="background:#111;color:#ddd;font:13px monospace;padding:20px">
<h3>ZeroX-MITM control — ${new Date().toLocaleTimeString()}</h3>
<table border=1 cellpadding=6 style="border-collapse:collapse;width:100%">${lanes.join('')}</table>
<h4>stats</h4><table border=1 cellpadding=6 style="border-collapse:collapse">${statsHtml}</table>
<h4>promptEdits (${r.promptEdits.filter(e => e.enabled).length}/${r.promptEdits.length} on) — laundry ${Object.keys(r.laundry).length} pairs</h4>
<table border=1 cellpadding=6 style="border-collapse:collapse">${rulesHtml}</table>
<p style="color:#888">auto-refresh 5s · toggles write rules.json → addons hot-pick on next request</p></body>`
  }
  const srv = (await import('node:http')).createServer(async (req, res) => {
    const u = new URL(req.url, 'http://x')
    if (u.pathname === '/toggle') {
      const r = loadRules()
      const e = r.promptEdits.find(x => x.id === u.searchParams.get('id'))
      if (e) { e.enabled = !e.enabled; saveRules(r) }
      res.writeHead(302, { Location: '/' }); return res.end()
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf8' })
    res.end(await html())
  })
  srv.listen(port, '127.0.0.1', () => console.log(`zxctl dashboard → http://127.0.0.1:${port}`))
}

const [, , cmd, sub, ...rest] = process.argv
const run = async () => {
  switch (cmd) {
    case 'status': return status()
    case 'serve': return serveCmd(+(sub || 8890))
    case 'rules': return rulesCmd(sub, rest)
    case 'prompt': return promptCmd(sub, rest)
    case 'logs': {
      const n = +(rest[rest.indexOf('-n') + 1] || 12)
      for (const l of LANES) {
        console.log(C.c('== ' + l.audit + ' =='))
        for (const t of tail(join(LOGS, l.audit), n)) console.log(' ', t)
      }
      return
    }
    case 'captures': {
      const n = +(rest[rest.indexOf('-n') + 1] || 10)
      const files = readdirSync(HOME).filter(f => f.endsWith('.req') || f.endsWith('.resp'))
        .map(f => [f, statSync(join(HOME, f)).mtimeMs]).sort((a, b) => b[1] - a[1])
      for (const [f, t] of files.slice(0, n))
        console.log(new Date(t).toISOString().slice(11, 19), f, statSync(join(HOME, f)).size + 'b')
      return
    }
    case 'ca': {
      if (sub === 'check') {
        const pem = join(CERTS, 'mitmproxy-ca-cert.pem')
        console.log('pem exists:', existsSync(pem))
        for (const store of [['CurrentUser', '-user'], ['LocalMachine', '']]) {
          try {
            const out = execSync(`certutil ${store[1]} -store Root | findstr /i mitmproxy`, { encoding: 'utf8' })
            console.log(`${store[0]}\\Root:`, out.trim() ? C.g('installed') : C.r('not found'))
          } catch { console.log(`${store[0]}\\Root:`, C.r('not found')) }
        }
        return
      }
      if (sub === 'install') {
        const cer = join(CERTS, 'mitmproxy-ca-cert.cer')
        if (!existsSync(cer)) { console.log('missing', cer); process.exit(2) }
        try {
          // CurrentUser Root: no elevation needed, covers Chrome/Edge/Node/tools.
          execSync(`certutil -user -addstore Root "${cer}"`, { stdio: 'inherit' })
          console.log('CA installed to CurrentUser\\Root')
        } catch {
          try {
            execSync(`certutil -addstore Root "${cer}"`, { stdio: 'inherit' })
            console.log('CA installed to LocalMachine\\Root (elevated)')
          } catch (e2) { console.log('install failed:', e2.message) }
        }
        return
      }
      console.log('ca install|check'); return
    }
    case 'doctor': {
      await status()
      console.log(C.c('== rules ==')); rulesCmd('list')
      console.log(C.c('== prompt variants ==')); promptCmd('variants')
      return
    }
    default:
      console.log(`zxctl status|rules|prompt|logs|captures|ca|serve|doctor`)
  }
}
run().catch(e => { console.error(e.message); process.exit(1) })
