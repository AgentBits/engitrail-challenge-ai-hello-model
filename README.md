# EngiTrail AI challenge: Hello, model

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Beginner**.
Interview type: **coding**.

## The problem

Every AI feature starts the same way: your code sends a prompt to a model endpoint over HTTP and
reads the reply. `askModel(prompt)` in `src/model-client.ts` is meant to do that, but it isn't
built yet.

Build it so it sends the prompt to the endpoint in the Messages API format and returns the text of
the reply. When something goes wrong, it must say clearly what went wrong, without crashing in
confusing ways and without leaking the API key.

You don't need a paid account. The tests run a **fake model endpoint** on your own machine
(`test/support/fake-model-server.ts`). It uses the same format as a real one but only echoes what
you send.

## Constraints

- No new dependencies. Use the built-in `fetch`.
- The API key comes from `options.apiKey`, else the `MODEL_API_KEY` environment variable. Never
  write a key into the code, and never print or log it, not even inside an error message.
- The endpoint comes from `options.baseUrl`, else `MODEL_BASE_URL`, else `DEFAULT_BASE_URL`.
- Send `POST {baseUrl}/v1/messages` with the headers `x-api-key`, `anthropic-version: 2023-06-01`
  and `content-type: application/json`, and a body with `model`, `max_tokens` and one user message.
  Use the defaults in `src/model-client.ts` for anything not given.
- Keep the exported names and types in `src/model-client.ts` unchanged.

## Done means

- `askModel` returns the reply's text. When the reply has several text blocks, join them in order
  and skip any block that isn't text.
- With no key, it throws a `ModelError` of kind `config`, and with an empty prompt one of kind
  `invalid_input`. In both cases it sends nothing.
- A `401` or `403` answer throws kind `auth`, any other `4xx` throws `bad_request` with the
  endpoint's own error message, and a `5xx` throws `server`. Each error carries the HTTP status.
- With no answer within `timeoutMs`, it throws kind `timeout` instead of waiting forever.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build askModel
npm run typecheck
```

To try it by hand, start the fake endpoint in one terminal and ask it something in another:

```sh
npm run fake-model                      # prints two `export` lines: run them in the other terminal
npm run ask -- "What is a token?"
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
