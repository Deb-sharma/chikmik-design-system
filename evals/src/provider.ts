import type { ModelProvider } from "./types.js";

export function createFakeProvider(
  complete: (input: { system: string; user: string }) => string | Promise<string>,
): ModelProvider {
  return {
    async complete(input) {
      return complete(input);
    },
  };
}

export function createOpenAiCompatibleProvider(options: {
  apiKey: string;
  baseUrl?: string;
  model?: string;
  fetchImpl?: typeof fetch;
}): ModelProvider {
  const baseUrl = (options.baseUrl ?? process.env.CHIKMIK_EVAL_BASE_URL ?? "https://api.openai.com/v1").replace(
    /\/$/,
    "",
  );
  const model = options.model ?? process.env.CHIKMIK_EVAL_MODEL ?? "gpt-4.1-mini";
  const fetchImpl = options.fetchImpl ?? fetch;

  return {
    async complete(input) {
      const response = await fetchImpl(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${options.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: input.system },
            { role: "user", content: input.user },
          ],
        }),
      });
      if (!response.ok) {
        throw new Error(`Model provider returned HTTP ${response.status}.`);
      }
      const body = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = body.choices?.[0]?.message?.content;
      if (typeof content !== "string") {
        throw new Error("Model provider returned no message content.");
      }
      return content;
    },
  };
}
