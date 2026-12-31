import { createServer } from "node:http";
import { createOpenAiCompatibleProvider } from "@chikmik/evals";
import { CATALOG_ID } from "@chikmik/catalog/catalog-id";

const port = Number(process.env.CHIKMIK_DEMO_LIVE_PORT ?? 4181);
const apiKey = process.env.CHIKMIK_DEMO_API_KEY ?? "";

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/live-status") {
    send(res, 200, { enabled: Boolean(apiKey) });
    return;
  }

  if (req.method === "POST" && req.url === "/api/generate") {
    if (!apiKey) {
      send(res, 503, { error: "Live mode is off because CHIKMIK_DEMO_API_KEY is not set." });
      return;
    }
    try {
      const body = JSON.parse(await readBody(req));
      const prompt = typeof body.prompt === "string" ? body.prompt : "";
      const provider = createOpenAiCompatibleProvider({ apiKey });
      const text = await provider.complete({
        system: `Compose an A2UI 1.0 payload for catalog ${CATALOG_ID}. Return JSON only.`,
        user: prompt,
      });
      send(res, 200, JSON.parse(text));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Live generation failed.";
      send(res, 500, { error: message.replaceAll(apiKey, "[redacted]") });
    }
    return;
  }

  send(res, 404, { error: "Not found" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Live demo server on http://127.0.0.1:${port}`);
});
