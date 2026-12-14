# demo-node-jest-glob

A Jest app with 24 test suites whose `test` script uses an **unquoted glob**:

```
"test": "jest ./src/**/*.test.js --coverage"
```

Without `globstar`, the shell treats `**` as `*`, so only files **exactly one folder below
`src/`** match. The 6 suites directly in `src/` (`app`, `config`, `errors`, `logger`,
`stats`, `utils`) are never passed to Jest — only **18 of 24** suites run, and the pipeline
stays green.
