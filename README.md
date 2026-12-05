# base-package-warm-boot

The warm-boot protocol: an install's folder-based data read, needing no registry.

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

## Design

- **Folders, no registry**: a protocol of the boot mrepo's runtime,
  reading the mrepo registry's folder form, which its component is
  expected to start from (`base-docs-haicc`, `boot/`, Build time, 1; the
  human, 2026-11-26: "a warm boot process/component that does not use
  schema and puts the folder based stuff in place and provides
  sufficient 'folder based' access functionality to boot-start
  the proper schema registry"): first the type files and a skeleton
  registry as folders too; those went with the skeleton (2026-11-27:
  nothing in place is needed to start a runtime); what is left is the
  install's mrepos read from their folders, for the mrepo registry.

## Package

- `protocol.js`: the `warm-boot` protocol, its config and its action,
  from `mrepo-base-warm-boot`.
- **No dependencies**: its module imports the runtime's file and path
  libraries only; nothing of the platform's other modules.
- `mrepo/`: its list and its boot hook: deployed on its own, an mrepo
  with the install's folder-based data and nothing else.
- `howto/`: `mrepos`, its action on an install.
- `main.js`: the dispatcher, the bundle's main, generated.
