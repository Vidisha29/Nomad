# echo testing guidelines

this directory contains unit, integration, and accessibility testing portfolios for the `echo` application.

## architecture alignment

testing is separated by domain layer:
1. **services**: mocking/validating ai prompts and api payload contracts
2. **utils**: verifying affinity logic (e.g. cosine similarity vectors)
3. **components**: verifying dynamic gestures, focus states, interactive keyboard listeners, and accessibility roles

## running tests

jest and testing library are pre-configured. to execute tests:
```bash
npm run test
```

to run tests in watch mode:
```bash
npm run test:watch
```
