# test/folders-in-situ/

The package's own validation test: the install's mrepos' folders as it finds them, where the package is deployed.

Run in a running mrepo with `runtime run`: it finds the install's work
folder from the mrepo's own. Skipped without the mrepo.

## What it checks

- **The mrepos**: this mrepo in the install's `mrepos/` folder, every
  folder counted by `warm-boot/mrepos`, this one among them.

## Safe to run

It reads only.
