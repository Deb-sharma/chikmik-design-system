import { describe, expect, it } from "vitest";
import { componentContractSchema, contracts, dataTableContract, selectContract } from "../src/index.js";
import { selectProps } from "../src/generated/types.js";

describe("contracts", () => {
  it("validates the Select contract", () => {
    expect(componentContractSchema.parse(selectContract).name).toBe("Select");
    expect(selectContract.description.use.length).toBeGreaterThan(0);
    expect(selectContract.description.avoid.length).toBeGreaterThan(0);
  });

  it("generates Select prop names that match the contract", () => {
    expect([...selectProps]).toEqual(selectContract.props.map((prop) => prop.name));
  });

  it("includes use and avoid guidance on every published contract", () => {
    for (const contract of contracts) {
      expect(contract.description.use).toBeTruthy();
      expect(contract.description.avoid).toBeTruthy();
    }
  });

  it("validates the DataTable contract", () => {
    expect(componentContractSchema.parse(dataTableContract).name).toBe("DataTable");
  });
});
