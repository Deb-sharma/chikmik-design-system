export type GoldenPrompt = {
  id: string;
  prompt: string;
  must_include: string[];
  must_bind: string[];
  must_not_include: string[];
  dataModel?: Record<string, unknown>;
};

export type ModelProvider = {
  complete(input: { system: string; user: string }): Promise<string>;
};

export type PromptScore = {
  id: string;
  valid: boolean;
  passed: boolean;
  failures: string[];
};

export type EvalReport = {
  promptCount: number;
  validCount: number;
  passCount: number;
  firstTryValidity: number;
  passRate: number;
  results: PromptScore[];
};
