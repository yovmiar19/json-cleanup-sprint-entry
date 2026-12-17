# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yovmiar19/json-cleanup-sprint-entry/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yovmiar19/json-cleanup-sprint-entry/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty **JSON Cleanup Sprint: One Program, Perfect Output**.

`main.ts` (Node.js 22, standard library only) writes the entry text to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT` when set). The entry is the source
of a JavaScript program that:

- reads a JSON array of objects from stdin,
- keeps the first record for each `id` in one pass with a `Map`
  (later duplicates, even with different data, are dropped),
- sorts the survivors by ascending numeric `id` — negatives and large
  safe integers included, never string ordering,
- writes exactly the resulting JSON array to stdout, every field of the
  surviving records preserved, and an empty array in gives `[]` out.

## Run

```sh
node main.ts            # writes /output/entry.txt
```

## License

MIT
