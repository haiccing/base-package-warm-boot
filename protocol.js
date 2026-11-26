// base-package-warm-boot's protocol: warm-boot, an install's folder-based
// data and the access to it, schema-less. Linked into the boot mrepo, its
// config is loaded by the runtime and its actions run. The config is the
// package's; the work is mrepo-base-warm-boot's.
import { prepare, types, mrepos } from './modules/pear-full-square/mrepo-base-warm-boot/index.js'

export const protocols = {
  'warm-boot': {
    package: 'haiccing/base-package-warm-boot',
    description: 'An install\'s folder-based data and the access to it, needing nothing running and no schema: the types its placed packages carry, its mrepos; what the registries are started from.',
    actions: {
      prepare: { uris: ['.'], description: 'The install\'s folder-based data put in place: the type files every placed package carries in its types/, copied as bytes into the schema registry\'s skeleton (the registry\'s own position, its avro layer\'s folder), a file a type at its URI; the mrepos\' folder counted. Again: nothing added.' },
      types: { uris: ['**'], description: 'The type files in the install\'s types folder, read only: every one, each { uri }; or one named by its URI where the URI is, { uri, schema }, its JSON as it is.' },
      mrepos: { uris: ['.'], description: 'The install\'s mrepos as its folder (the work folder\'s mrepos/) holds them, read only, by unique URI: each { uri, folder }.' }
    }
  }
}

export const actions = {
  'warm-boot': { prepare, types, mrepos }
}
