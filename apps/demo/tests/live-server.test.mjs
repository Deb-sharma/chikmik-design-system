import { spawn } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";
import test from "node:test";

async function waitForStatus(port) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/api/live-status`);
      if (response.ok) return response.json();
    } catch {
      await delay(100);
    }
  }
  throw new Error("Live server did not start.");
}

test("live server stays off without a key", async () => {
  const port = 4182;
  const child = spawn(process.execPath, ["server/live.mjs"], {
    env: { ...process.env, CHIKMIK_DEMO_API_KEY: "", CHIKMIK_DEMO_LIVE_PORT: String(port) },
    stdio: "ignore",
  });
  try {
    const status = await waitForStatus(port);
    assert.equal(status.enabled, false);
    const generated = await fetch(`http://127.0.0.1:${port}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "Show sales" }),
    });
    assert.equal(generated.status, 503);
  } finally {
    child.kill();
  }
});

test("built browser assets do not contain a planted live-mode key", async () => {
  const planted = "planted-demo-key-do-not-leak";
  const dist = path.resolve("dist");
  const files = await readdir(path.join(dist, "assets"));
  const contents = await Promise.all(
    ["index.html", ...files.map((name) => path.join("assets", name))].map((file) =>
      readFile(path.join(dist, file), "utf8"),
    ),
  );
  for (const text of contents) {
    assert.equal(text.includes(planted), false);
    assert.equal(text.includes("CHIKMIK_DEMO_API_KEY"), false);
  }
});
