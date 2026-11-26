# test/mounted/

The package's own test: its protocol as it is mounted, without an mrepo.

The package's `protocol.js` is what a runtime loads. It is loaded here
and checked: what it provides, its config, and each action run on a
minimal execution over a work folder written for the test.

## What it checks

- **What it provides**: one protocol, `warm-boot`, with a function for
  every action configured and no other.
- **Its config, value by value**: the package that brings it; `prepare`
  and `mrepos` at the mrepo itself, `types` at any URI; no default, no
  arguments, no state, no target.
- **`prepare`**: a placed package's type file into the types folder;
  again, nothing added.
- **`types`**: every type; one by its URI, its JSON as it is.
- **`mrepos`**: the mrepos in the work folder, by their folders.
- **Nothing forgotten**: the last test fails when the config names an
  action that was not run here, or one that wrote nothing into the
  request's log as it ran.

## Not here

The protocol in a running mrepo: its how-to, `prepare`, and its
validation test, `folders-in-situ`.
