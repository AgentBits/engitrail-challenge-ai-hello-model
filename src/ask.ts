// Try your client from the command line:
//   npm run fake-model                 (in a second terminal; it prints two export lines)
//   npm run ask -- "What is a token?"
// With a real key, set MODEL_API_KEY (and leave MODEL_BASE_URL unset) to use a real model.
import { askModel, ModelError } from "./model-client.ts";

const prompt = process.argv.slice(2).join(" ");
try {
  console.log(await askModel(prompt));
} catch (err) {
  if (err instanceof ModelError) console.error(`${err.kind}: ${err.message}`);
  else console.error(err);
  process.exitCode = 1;
}
