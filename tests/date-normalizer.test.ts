import { describe, expect, it } from "vitest";
import { normalizeDateRangeToStrings } from "../lib/date-normalizer";

describe("normalizeDateRange", () => {
  const reference = new Date("2025-10-15T18:30:00.000Z");

  it("uses the prior seven calendar days for last week and excludes today", () => {
    expect(normalizeDateRangeToStrings("last week", reference)).toEqual({
      startDate: "2025-10-08",
      endDate: "2025-10-14",
    });
  });

  it("starts this month on the first and includes today", () => {
    expect(normalizeDateRangeToStrings("this month", reference)).toEqual({
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });
  });

  it("supports explicit inclusive date ranges", () => {
    expect(normalizeDateRangeToStrings("2025-05-01 to 2025-10-31", reference)).toEqual({
      startDate: "2025-05-01",
      endDate: "2025-10-31",
    });
  });

  it("rejects unsupported phrases", () => {
    expect(() => normalizeDateRangeToStrings("past quarter", reference)).toThrow(/Unsupported/);
  });
});
