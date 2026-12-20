# web-font-budget

Check compressed font transfer budgets in CI.

**Developer preview · MIT**

Run node check.mjs 100000 file.woff2 other.woff2. The CLI exits with status 1 when the selected files exceed the byte budget.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
