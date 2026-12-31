import { spawn } from "node:child_process";

const live = spawn(process.execPath, ["server/live.mjs"], {
  stdio: "inherit",
  env: process.env,
});
const vite = spawn("npx", ["vite", "--host", "127.0.0.1", "--port", "4178"], {
  stdio: "inherit",
  env: process.env,
});

function shutdown() {
  live.kill();
  vite.kill();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
