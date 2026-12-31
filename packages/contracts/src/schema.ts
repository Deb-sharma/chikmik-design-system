import { z } from "zod";

export const propSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["string", "number", "boolean", "array", "object", "child", "childList"]),
  required: z.boolean(),
  description: z.string().min(1),
  bindable: z.boolean().default(false),
});

export const eventSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  detail: z.string().min(1),
});

export const exampleSchema = z.object({
  title: z.string().min(1),
  props: z.record(z.string(), z.unknown()),
});

export const componentContractSchema = z.object({
  name: z.string().regex(/^[A-Za-z][A-Za-z0-9]*$/),
  tag: z.string().regex(/^chikmik-[a-z0-9-]+$/),
  description: z.object({
    use: z.string().min(1),
    avoid: z.string().min(1),
  }),
  props: z.array(propSchema).min(1),
  events: z.array(eventSchema),
  tokens: z.array(z.string().min(1)).min(1),
  states: z.array(z.string().min(1)).min(1),
  examples: z.array(exampleSchema).min(1),
});

export type ComponentContract = z.infer<typeof componentContractSchema>;
export type ComponentProp = z.infer<typeof propSchema>;
