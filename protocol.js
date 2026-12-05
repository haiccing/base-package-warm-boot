// base-package-warm-boot's protocol: warm-boot, an install's folder-based
// data read, needing no registry. Linked into the boot mrepo, its config is loaded
// by the runtime and its action run. The config is the package's; the work
// is mrepo-base-warm-boot's.
import { mrepos } from './modules/pear-full-square/mrepo-base-warm-boot/index.js'

export const protocols = {
  'warm-boot': {
    package: 'haiccing/base-package-warm-boot',
    description: 'An install\'s folder-based data read, needing nothing running and no schema: its mrepos, by their folders; what the mrepo registry is started from.',
    actions: {
      mrepos: { uris: ['.'], description: 'The install\'s mrepos as its folder (the work folder\'s mrepos/) holds them, read only, by unique URI: each with its folder.' }
    }
  }
}

export const actions = {
  'warm-boot': { mrepos }
}
