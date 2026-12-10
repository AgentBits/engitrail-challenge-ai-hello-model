import { afterEach, beforeEach, expect, it } from "vitest";
import { askModel } from "../../../src/model-client";
import {
  startFakeModelServer,
  type FakeModelServer,
} from "../../../test/support/fake-model-server";

let server: FakeModelServer;
const saved = { ...process.env };
beforeEach(async () => {
  server = await startFakeModelServer();
  delete process.env.MODEL_API_KEY;
  delete process.env.MODEL_BASE_URL;
});
afterEach(async () => {
  process.env = { ...saved };
  await server.close();
});

it("returns the text of the model's reply", async () => {
  const reply = await askModel("Hello", { baseUrl: server.url, apiKey: server.apiKey });
  expect(reply).toBe("You said: Hello");
});

it("sends the request in the endpoint's format", async () => {
  await askModel("What is a token?", {
    baseUrl: server.url,
    apiKey: server.apiKey,
    model: "small-model",
    maxTokens: 100,
  });
  expect(server.requests).toHaveLength(1);
  const [req] = server.requests;
  expect(req.method).toBe("POST");
  expect(req.path).toBe("/v1/messages");
  expect(req.headers["x-api-key"]).toBe(server.apiKey);
  expect(req.headers["anthropic-version"]).toBe("2023-06-01");
  expect(req.headers["content-type"]).toContain("application/json");
  expect(req.body).toEqual({
    model: "small-model",
    max_tokens: 100,
    messages: [{ role: "user", content: "What is a token?" }],
  });
});

it("reads the key and the endpoint from the environment", async () => {
  process.env.MODEL_API_KEY = server.apiKey;
  process.env.MODEL_BASE_URL = server.url;
  expect(await askModel("Hi")).toBe("You said: Hi");
});
