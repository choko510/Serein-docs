# Comparison evidence format

The 34 JSON files retain the original schema, filenames, records and field values. Top-level array elements are serialized one per line; nested arrays and objects are compact. Read with a normal JSON parser, not a JSONL reader.

The formatting-only conversion compared `JSON.stringify(JSON.parse(original))` and `JSON.stringify(JSON.parse(compact))` for every file, and fetched each new Git blob to check exact text equality before updating the branch.

Original snapshot: [`e6ad37dbf5d96953cc652e1ee6416026402d8b61`](https://github.com/choko510/Serein-docs/tree/e6ad37dbf5d96953cc652e1ee6416026402d8b61/research/reports/R10/compares).

This is a lossless formatting change, not deduplication or additional audit coverage. Existing evidence limits and research status are unchanged. For inspection, use a JSON formatter locally (e.g. `python -m json.tool branch-01.json`). Keep future comparison records compact rather than committing fully indented dumps.
