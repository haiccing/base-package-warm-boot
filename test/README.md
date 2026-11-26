# test/

The warm-boot package's tests: two of its own, `mounted` and `folders-in-situ`, and the generic ones, a folder each.

The generic ones come with the template: `info`, `code`, `mrepo`,
`package`, `modules`, `info-in-situ`, `mrepo-in-situ`.

## Links

- [mounted](mounted/)
- [folders-in-situ](folders-in-situ/)
- [info](info/)
- [code](code/)
- [mrepo](mrepo/)
- [package](package/)
- [modules](modules/)
- [info-in-situ](info-in-situ/)
- [mrepo-in-situ](mrepo-in-situ/)

## Sets

| set | tests |
|---|---|
| `validate` | `mounted`, `info`, `code`, `mrepo`, `package` |
| `validate-in-situ` | `folders-in-situ`, `info-in-situ`, `mrepo-in-situ`: run in a running mrepo with `runtime run`; what the platform runs to check the package where it is installed |
| `full` | `mounted`, `info`, `code`, `mrepo`, `package`, `modules` |
