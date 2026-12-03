# Project tools

Python 3 standard library scripts; run them from the repository root:

```sh
python3 tools/dump-project.py
python3 tools/export-assets.py
python3 -m unittest tools/test_dump_project.py
```

`dump-project.py` writes one readable pseudo-code file per Scratch target under
`docs/project-dump/`. `export-assets.py` records human-readable target and costume names
in `app/src/data/assets.json` while retaining the original hash-based filenames.
Re-run both export tools after the project changes.
