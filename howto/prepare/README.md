# prepare

The install's folder-based data put in place and read: the type files its packages carry, its mrepos.

The warm-boot package deployed on its own, then its three actions: the
type files every placed package declares, copied into the install's
types folder, a file a type at its URI; read back, every one or one by
its URI; the install's mrepos by their folders. No schema is used:
bytes copied, folders listed.

## Steps

The script, [steps.haicc](steps.haicc): each line as typed after `haicc`, what it answers under it; run with `howto/run`, shown here at info extraction.

## Notes

- **Where they go**: the schema registry's own position,
  `mrepos/local/avro-registry/avro/` in the work folder: its skeleton.
- **Idempotent**: `prepare` again writes nothing.
- **A package's own `types/` only**: types are a package's.
- **Its validation test**, in the running mrepo: `runtime/run .
  packages/haiccing/base-package-warm-boot/test/validate-in-situ`.
- **Not in the boot's list yet**: deployed here on its own; with the
  boot's own sequence, the boot runs it.
