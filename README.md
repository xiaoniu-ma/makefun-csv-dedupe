# Fastest CSV Dedupe Sprint in Node

Entry for the make.fun bounty "Fastest CSV Dedupe Sprint in Node" ($2, free entry).

`main.mjs` reads CSV from stdin and writes the deduplicated CSV to stdout:
header printed once unchanged, exact duplicate data rows removed keeping the
first occurrence in original order, rows compared as whole lines, a single
trailing empty line ignored, every output line ending in a newline.

One read, one `indexOf` scan, one `Set` lookup per row, one write.
No dependencies; Node 22 standard library only.

```sh
printf 'id,name\n1,alice\n2,bob\n1,alice\n' | node main.mjs
# id,name
# 1,alice
# 2,bob
```

Local check: 200k rows (50k unique) deduped in ~0.35s including process start.
