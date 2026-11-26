// The package's protocol as it is mounted: its protocol.js, what a runtime
// loads through the dispatcher's /protocol entry (imported here directly:
// this test is itself run by the dispatcher), its config value by value,
// and each action run on a minimal execution: a work folder written for
// the test, a package placed in its store, an mrepo's folder. No mrepo is built. Every action
// the config names must be run here: the last test fails when one was
// left out.
import test from '../../modules/node_modules/brittle/index.js'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from '../../modules/node_modules/bare-fs/index.js'
import { join } from '../../modules/node_modules/bare-path/index.js'
import { tmpdir } from '../../modules/node_modules/bare-os/index.js'
import Bundle from '../../modules/node_modules/bare-bundle/index.js'
import * as mounted from '../../protocol.js'

const P = 'warm-boot'
// An execution as an action sees it: its work folder, its log, its steps.
const execution = work => ({ runtime: { work }, log: function (level, event, line) { if (typeof line !== 'string') throw new Error('not a log entry: a line'); (this.entries ??= []).push({ level, event, line }) }, step: async function (event, line, fn) { const r = await fn(); (this.entries ??= []).push({ level: 'verbose', event, line: typeof line === 'function' ? line(r) : line }); return r } })
const ran = new Set()
// an action that wrote into the execution's log as it ran: every one must
const logged = new Set()
const act = async (name, exec, form) => {
  ran.add(name)
  const before = exec.entries?.length ?? 0
  try { return await mounted.actions[P][name](exec, form) } finally { if ((exec.entries?.length ?? 0) > before) logged.add(name) }
}

test('loaded as a runtime loads it: one protocol, warm-boot, its config and its actions', (t) => {
  t.alike(Object.keys(mounted.protocols), [P], 'the package provides the warm-boot protocol, and no other')
  t.alike(Object.keys(mounted.actions), [P])
  t.alike(Object.keys(mounted.actions[P]).sort(), Object.keys(mounted.protocols[P].actions).sort(), 'a function for every action configured, and no other')
})

test('its config, value by value', (t) => {
  const cfg = mounted.protocols[P]
  t.is(cfg.package, 'haiccing/base-package-warm-boot', 'the package that brings it')
  t.ok(cfg.description, 'its description')
  t.alike(Object.keys(cfg).sort(), ['actions', 'description', 'package'], 'nothing else: no default action, not behind a state')
  t.alike(Object.keys(cfg.actions), ['prepare', 'types', 'mrepos'])
  t.alike(cfg.actions.prepare.uris, ['.'], 'prepare: the mrepo itself')
  t.alike(cfg.actions.types.uris, ['**'], 'types: any URI, the type\'s name written there')
  t.alike(cfg.actions.mrepos.uris, ['.'], 'mrepos: the mrepo itself')
  for (const [name, a] of Object.entries(cfg.actions)) {
    t.ok(a.description, `${name}: its description`)
    t.alike(Object.keys(a).sort(), ['description', 'uris'], `${name}: no arguments, no states, no target`)
  }
})

test('prepare, types, mrepos: a placed package\'s type file into the types folder, read back; the mrepos\' folders read', async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'warm-mounted-'))
  try {
    const answer = { type: 'record', name: 'answer', fields: [{ name: 'a', type: 'string' }] }
    const b = new Bundle()
    b.write('/types/answer.avsc', Buffer.from(JSON.stringify(answer)))
    mkdirSync(join(work, 'packages', 'haiccing'), { recursive: true })
    writeFileSync(join(work, 'packages', 'haiccing', 'base.bundle'), b.toBuffer())
    mkdirSync(join(work, 'mrepos', 'boot', '.git'), { recursive: true })
    const exec = execution(work)
    const first = await act('prepare', exec, { protocol: P, action: 'prepare', uri: ['.'] })
    t.ok(/: 1 type files of 1 packages in the store, 1 added, 0 changed\.$/.test(first.split('\n')[1]), `prepare: the type file written where the registry is, said: ${first.split('\n')[1]}`)
    t.ok((await act('prepare', exec, { protocol: P, action: 'prepare', uri: ['.'] })).includes(', 0 added, 0 changed.'), 'again: nothing added')
    t.is((await act('types', exec, { protocol: P, action: 'types', uri: ['main', '.'] })).split('\n')[1], 'haiccing/base/answer', 'every type, by URI')
    t.alike(JSON.parse((await act('types', exec, { protocol: P, action: 'types', uri: ['main', 'haiccing/base/answer'] })).message.split('\n').slice(2).join('\n')), answer, 'one by its URI: its schema as it is stored')
    t.is((await act('mrepos', exec, { protocol: P, action: 'mrepos', uri: ['.'] })).split('\n')[1], 'local/boot, in boot.', 'the mrepos by their folders')
  } finally { rmSync(work, { recursive: true, force: true }) }
})

test('nothing forgotten: every action configured run here, each writing into the request\'s log', (t) => {
  t.alike([...ran].sort(), Object.keys(mounted.protocols[P].actions).sort(), 'every action run')
  t.alike([...logged].sort(), Object.keys(mounted.protocols[P].actions).sort(), 'each one logged as it ran')
})
