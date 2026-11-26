# delete-word

Entry for the make.fun competition **"The Word You'd Delete From the Dictionary"**.

The program writes a single word to `/output/entry.txt`: **irregardless** — the
word that should not exist: a double negative dressed up as a real word, listed
in the dictionary only as "nonstandard". Delete it and every argument about it
ends.

## Run

```sh
node main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
prints it to stdout, and exits 0. No dependencies, no network, no other files read.

## License

MIT — see [LICENSE](LICENSE).
