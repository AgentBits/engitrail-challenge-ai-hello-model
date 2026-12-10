// Talk to a model inference endpoint: send a prompt, get the reply's text back.
//
// The endpoint speaks the Messages API format:
//   POST {baseUrl}/v1/messages
//   headers: x-api-key, anthropic-version: 2023-06-01, content-type: application/json
//   body:    { "model": "...", "max_tokens": 512, "messages": [{ "role": "user", "content": "..." }] }
// A reply looks like { "content": [{ "type": "text", "text": "..." }], "usage": {...}, ... }
// and an error like { "type": "error", "error": { "type": "...", "message": "..." } }.

export const API_VERSION = "2023-06-01";
export const DEFAULT_BASE_URL = "https://api.anthropic.com";
export const DEFAULT_MODEL = "claude-haiku-5-5";
export const DEFAULT_MAX_TOKENS = 512;
export const DEFAULT_TIMEOUT_MS = 30_000;

/** Settings for one call. Anything left out comes from the environment or the defaults above. */
export interface ModelClientOptions {
  /** Default: the MODEL_API_KEY environment variable. */
  apiKey?: string;
  /** Default: the MODEL_BASE_URL environment variable, else DEFAULT_BASE_URL. */
  baseUrl?: string;
  model?: string;
  maxTokens?: number;
  timeoutMs?: number;
}

/** What went wrong, so callers can decide what to do. */
export type ModelErrorKind =
  | "config" // no API key
  | "invalid_input" // the prompt is empty
  | "auth" // 401 or 403: the key is wrong or not allowed
  | "bad_request" // any other 4xx: the request itself is wrong
  | "server" // 5xx, or the endpoint couldn't be reached
  | "timeout"; // no reply in time

export class ModelError extends Error {
  readonly kind: ModelErrorKind;
  /** The HTTP status, when the endpoint answered. */
  readonly status?: number;

  constructor(kind: ModelErrorKind, message: string, status?: number) {
    super(message);
    this.name = "ModelError";
    this.kind = kind;
    this.status = status;
  }
}

/** Sends `prompt` to the model and returns the reply's text. */
export async function askModel(prompt: string, options: ModelClientOptions = {}): Promise<string> {
  // TODO: build the request, send it, and return the text of the reply.
  void prompt;
  void options;
  throw new Error("askModel isn't built yet");
}
