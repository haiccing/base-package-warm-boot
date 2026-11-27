// The warm boot where it is deployed: the install's mrepos' folders as it
// finds them. Run by runtime run
// (/packages/haiccing/base-package-warm-boot/test/folders-in-situ), which
// names the mrepo (MREPO, its folder); skipped without it. A validation
// test: it only reads.
import test from '../../modules/node_modules/brittle/index.js'
import os from '../../modules/node_modules/bare-os/index.js'
import * as mounted from '../../protocol.js'
import { mreposOf, registered } from '../../modules/pear-full-square/mrepo-base-warm-boot/index.js'

const MREPO = os.hasEnv('MREPO') ? os.getEnv('MREPO') : null
// The install's work folder: above the mrepos' folder this mrepo is in.
const MARK = '/mrepos/'
const work = MREPO && MREPO.includes(MARK) ? MREPO.slice(0, MREPO.lastIndexOf(MARK)) : null
const exec = () => ({ runtime: { work }, log () {}, step: async (event, line, fn) => fn() })
const act = (name, form = {}) => mounted.actions['warm-boot'][name](exec(), form)

test('in the install: its mrepos by their folders, this one among them', { skip: !work }, async (t) => {
  const mine = MREPO.slice(MREPO.lastIndexOf(MARK) + MARK.length)
  const folders = registered(mreposOf(work))
  t.ok(folders.includes(mine), `the mrepos' folder: this mrepo in it (${mine}, of ${folders.length})`)
  const said = (await act('mrepos')).split('\n')
  t.is(said[0], `${folders.length} ${folders.length === 1 ? 'mrepo' : 'mrepos'} in ${mreposOf(work)}.`, 'warm-boot/mrepos: every folder counted')
  t.ok(said.some(l => l.endsWith(`, in ${mine}.`)), 'this one among them')
})
