// The warm boot where it is deployed: the install's folders as it finds
// them, checked against what the placed packages carry. Run by runtime run
// (/packages/haiccing/base-package-warm-boot/test/folders-in-situ), which
// names the mrepo (MREPO, its folder); skipped without it. A validation
// test: what it does is idempotent (prepare), the rest it only reads.
import test from '../../modules/node_modules/brittle/index.js'
import { readFileSync } from '../../modules/node_modules/bare-fs/index.js'
import { join } from '../../modules/node_modules/bare-path/index.js'
import os from '../../modules/node_modules/bare-os/index.js'
import * as mounted from '../../protocol.js'
import { storeOf, typesOf, mreposOf, placed, carried, listed, registered } from '../../modules/pear-full-square/mrepo-base-warm-boot/index.js'

const MREPO = os.hasEnv('MREPO') ? os.getEnv('MREPO') : null
// The install's work folder: above the mrepos' folder this mrepo is in.
const MARK = '/mrepos/'
const work = MREPO && MREPO.includes(MARK) ? MREPO.slice(0, MREPO.lastIndexOf(MARK)) : null
const exec = () => ({ runtime: { work }, log () {}, step: async (event, data, fn) => fn() })
const act = (name, form = {}) => mounted.actions['warm-boot'][name](exec(), form)

test('in the install: its folders there, the type files in place as the placed packages carry them, its mrepos by their folders', { skip: !work }, async (t) => {
  const store = storeOf(work)
  const packages = placed(store)
  t.ok(packages.includes('haiccing/base-package-warm-boot'), 'the store: this package placed in it')
  const p = await act('prepare')
  t.ok(p.prepared && p.packages === packages.length, 'prepare: every placed package gone through')
  t.is((await act('prepare')).types.added, 0, 'again: nothing written')
  // every type a placed package declares: its file in the folder, its bytes the package's
  const folder = typesOf(work)
  const declared = packages.flatMap(pkg => carried({ store, pkg }))
  t.alike(listed(folder), declared.map(d => d.uri).sort(), `the types folder: a file a type the packages declare (${declared.length})`)
  t.ok(declared.every(d => readFileSync(join(folder, ...d.uri.split('/')) + '.avsc').equals(d.bytes)), 'each its package\'s bytes')
  t.alike((await act('types', { uri: ['main', '.'] })).map(e => e.uri), listed(folder), 'warm-boot/types: the same, by URI')
  // the mrepos: this one among them, by its folder
  const mine = MREPO.slice(MREPO.lastIndexOf(MARK) + MARK.length)
  t.ok(registered(mreposOf(work)).includes(mine), `the mrepos' folder: this mrepo in it (${mine})`)
  t.ok((await act('mrepos')).some(m => m.folder === mine), 'warm-boot/mrepos: it among them')
})
