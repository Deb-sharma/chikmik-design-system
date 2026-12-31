import { runEvals } from "./run.js";

const result = await runEvals({});
process.exitCode = result.exitCode;
