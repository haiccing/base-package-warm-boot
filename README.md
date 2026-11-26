# base-package-warm-boot

The warm-boot protocol: an install's folder-based data and the access to it, schema-less.

What an install holds in plain folders, needing nothing running and no
schema: the type files its placed packages carry, copied out into the
schema registry's skeleton, a file a type at its URI, and its mrepos, a
folder each. The skeleton is mounted where the registry itself is, so
the registry component takes it over when it is deployed.
`prepare` puts the type files in place; `types` and `mrepos` read. A
package for the boot mrepo: what the registries are started from.

## Links

- [prepare](modules/pear-full-square/mrepo-base-warm-boot/external/prepare/)
- [types](modules/pear-full-square/mrepo-base-warm-boot/external/types/)
- [mrepos](modules/pear-full-square/mrepo-base-warm-boot/external/mrepos/)
- [howto](howto/)
- [mrepo](mrepo/)
- [test](test/)
- [test-reports](test-reports/)
- [modules](modules/)

## Included packages

- [base-package-runtime](../base-package-runtime/)
- [base-package-protocol](../base-package-protocol/)

## Config

The `warm-boot` protocol's, in `protocol.js`; no state, no default action.

| action | offered at | arguments |
|---|---|---|
| `prepare` | the mrepo itself (`.`) | none |
| `types` | any URI (`**`): the type's URI, written where the URI is | none |
| `mrepos` | the mrepo itself (`.`) | none |

## Package

- `protocol.js`: the `warm-boot` protocol, its config and its actions,
  from `mrepo-base-warm-boot`.
- **No dependencies**: its module imports the runtime's file, path and
  bundle libraries only; nothing of the platform's other modules.
- `mrepo/`: its list and its boot hook: deployed on its own, an mrepo
  with the install's folder-based data and nothing else.
- `howto/`: `prepare`, its actions on an install.
- `main.js`: the dispatcher, the bundle's main, generated.
