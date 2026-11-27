# mrepos

The install's mrepos read from their folders.

The warm-boot package's action, asked of the boot mrepo, where the
package is linked: the install's mrepos by their folders under the work
folder's `mrepos/`, each by its unique URI. No schema is used and no
repository opened: folders listed.

## Steps

The script, [steps.haicc](steps.haicc): each line as typed after `haicc`, what it answers under it; run with `howto/run`, shown here at info extraction.

## Notes

- **A folder holding `.git`** is an mrepo's; the search ends there.
- **The boot mrepo's folder is `mrepos/boot`**, its unique URI
  `local/boot`.
- **Its validation test**, in the boot mrepo: `runtime/run .
  packages/haiccing/base-package-warm-boot/test/validate-in-situ`.
