# base-package-warm-boot

The warm-boot protocol: an install's folder-based data read, schema-less.

What an install holds in plain folders, needing nothing running and no
schema: its mrepos, a folder each. `mrepos` reads them. A package for
the boot mrepo: what the mrepo registry is started from.

## Links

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
| `mrepos` | the mrepo itself (`.`) | none |

## Package

- `protocol.js`: the `warm-boot` protocol, its config and its action,
  from `mrepo-base-warm-boot`.
- **No dependencies**: its module imports the runtime's file and path
  libraries only; nothing of the platform's other modules.
- `mrepo/`: its list and its boot hook: deployed on its own, an mrepo
  with the install's folder-based data and nothing else.
- `howto/`: `mrepos`, its action on an install.
- `main.js`: the dispatcher, the bundle's main, generated.
