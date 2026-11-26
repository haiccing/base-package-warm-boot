# test/folders-in-situ/

The package's own validation test: the install's folders as it finds them, where the package is deployed.

Run in a running mrepo with `runtime run`: it finds the install's work
folder from the mrepo's own and checks what the warm boot is for.
Skipped without the mrepo.

## What it checks

- **The store**: this package placed in it.
- **`prepare`**: every placed package gone through; again, nothing
  written.
- **The types folder**: a file for every type the placed packages
  declare, each its package's bytes; `warm-boot/types` the same.
- **The mrepos**: this mrepo in the install's folder, and in
  `warm-boot/mrepos`.

## Safe to run

`prepare` is idempotent, and it is what the package is for; the rest
reads. Nothing else is written.
