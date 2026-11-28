# mrepo/

The warm-boot package's part of an mrepo's structure: its list and its boot hook.

- **Its packages** (`packages/.layer.json`): the runtime, the protocol
  protocol, and this package last: what it needs to come up on its own.
- **Its hook** (`runtime/hooks/boot.haicc`): at `boot`, `runtime` and
  `warm-boot` activated.
- **No service, no commission**: deployed alone, it answers as soon as
  its runtime runs.
- **Nothing else**: no layer of its own; what it puts in place is in the
  install's work folder, not in an mrepo.

## Runtime config

The hook is runtime config: laid in only when this package is the one
deployed, the last of its own list; so is its link to the schema
registry (`avro/registry/link.json`, `{ "uri": "local/avro-registry" }`). Linked into another package's list
(the boot's), it is not laid in, and that package states its own.
