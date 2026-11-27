// The package's protocol as it is mounted: its protocol.js, what a runtime
// loads through the dispatcher's /protocol entry (imported here directly:
// this test is itself run by the dispatcher), its config value by value,
// and its action run on a minimal execution: a work folder written for
// the test, mrepos' folders in it. No mrepo is built. Every action
// the config names must be run here: the last test fails when one was
// left out.
import test from '../../modules/node_modules/brittle/index.js'
import { mkdtempSync, mkdirSync, rmSync } from '../../modules/node_modules/bare-fs/index.js'
import { join } from '../../modules/node_modules/bare-path/index.js'
import { tmpdir } from '../../modules/node_modules/bare-os/index.js'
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
  t.alike(Object.keys(cfg.actions), ['mrepos'])
  t.alike(cfg.actions.mrepos.uris, ['.'], 'mrepos: the mrepo itself')
  t.ok(cfg.actions.mrepos.description, 'mrepos: its description')
  t.alike(Object.keys(cfg.actions.mrepos).sort(), ['description', 'uris'], 'mrepos: no arguments, no states, no target')
})

test('mrepos: the mrepos\' folders read, by unique URI', async (t) => {
  const work = mkdtempSync(join(tmpdir(), 'warm-mounted-'))
  try {
    mkdirSync(join(work, 'mrepos', 'boot', '.git'), { recursive: true })
    mkdirSync(join(work, 'mrepos', 'local', 'docs', '.git'), { recursive: true })
    const exec = execution(work)
    t.alike((await act('mrepos', exec, { protocol: P, action: 'mrepos', uri: ['.'] })).split('\n'), [`2 mrepos in ${join(work, 'mrepos')}.`, 'local/boot, in boot.', 'local/docs, in local/docs.'], 'the mrepos by their folders')
  } finally { rmSync(work, { recursive: true, force: true }) }
})

test('nothing forgotten: every action configured run here, each writing into the request\'s log', (t) => {
  t.alike([...ran].sort(), Object.keys(mounted.protocols[P].actions).sort(), 'every action run')
  t.alike([...logged].sort(), Object.keys(mounted.protocols[P].actions).sort(), 'each one logged as it ran')
})
