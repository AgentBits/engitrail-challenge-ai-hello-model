# Hello, model

Everything runs on your computer. The tests start their own fake model endpoint, so you don't need
an API key or a paid account.

## Run the tests

On a fresh copy, `npm test` shows **3 failed, 1 passed**. The three starter tests in
`challenges/starter/visible/` fail with `Error: askModel isn't built yet` until you build
`askModel` in `src/model-client.ts`. That's the starting point, not a broken setup. The one that
passes is the template's own test in `test/`, and it should keep passing. `npm run typecheck` is
clean from the start.

## Run the app

Start the fake endpoint in one terminal. It keeps running until you press Ctrl+C:

```sh
npm run fake-model
```

It prints two `export` lines (`MODEL_BASE_URL` and `MODEL_API_KEY`). Run them in a second
terminal, then:

```sh
npm run ask -- "What is a token?"
```

Until `askModel` is built, this prints `Error: askModel isn't built yet`.

### Windows

The printed `export` lines are for macOS and Linux shells. In PowerShell, set the same values
like this:

```powershell
$env:MODEL_BASE_URL = "http://127.0.0.1:8787"
$env:MODEL_API_KEY = "test-key-not-secret"
```

## If something goes wrong

- **`Unknown file extension ".ts"` (`ERR_UNKNOWN_FILE_EXTENSION`) from `npm run fake-model` or
  `npm run ask`:** your Node.js is older than 22.18, which runs `.ts` files directly. The tests
  may still run on an older Node, but these commands won't. Install Node 22.18 or newer (`node
  --version` to check), then run `npm ci` again.
- **`npm warn EBADENGINE Unsupported engine`** during `npm ci`: the same cause. Update Node.
- **`EADDRINUSE: address already in use 127.0.0.1:8787`:** a fake endpoint is already running,
  maybe in another terminal. Use that one, stop it with Ctrl+C, or start this one on another
  port with `PORT=8788 npm run fake-model` (PowerShell: `$env:PORT = "8788"` first).
