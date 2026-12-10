import { expect, it } from "vitest";
import { ModelError } from "../src/model-client";

it("ModelError carries a kind and an optional status", () => {
  const err = new ModelError("auth", "invalid key", 401);
  expect(err).toBeInstanceOf(Error);
  expect(err.name).toBe("ModelError");
  expect(err.kind).toBe("auth");
  expect(err.status).toBe(401);
});
