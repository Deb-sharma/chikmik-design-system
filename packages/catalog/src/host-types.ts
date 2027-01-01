export type HostComponent = {
  id: string;
  component: string;
  [key: string]: unknown;
};

export type HostDataModel = Record<string, unknown>;

export type SurfaceRead = {
  components: HostComponent[];
  dataModel: HostDataModel;
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
