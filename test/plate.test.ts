/**
 * turkish-plate
 * Copyright (c) 2026 Çağatay Lüleci (cagatyllc)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

import { describe, expect, it } from "vitest";
import {
  PROVINCES,
  formatPlate,
  getPlateProvince,
  getProvinceName,
  isValidPlate,
  normalizePlate,
  parsePlate,
  validatePlate,
} from "../src/index.js";

describe("provinces", () => {
  it("has all 81 provinces with consecutive codes", () => {
    // Keys like "10" count as integer keys, so object order is not 01..81.
    const codes = Object.keys(PROVINCES).sort();
    expect(codes).toHaveLength(81);
    codes.forEach((code, i) => {
      expect(code).toBe(String(i + 1).padStart(2, "0"));
    });
  });

  it("looks up names by code", () => {
    expect(getProvinceName("34")).toBe("İstanbul");
    expect(getProvinceName(6)).toBe("Ankara");
    expect(getProvinceName("6")).toBe("Ankara");
    expect(getProvinceName("81")).toBe("Düzce");
    expect(getProvinceName("00")).toBeNull();
    expect(getProvinceName("82")).toBeNull();
    expect(getProvinceName("abc")).toBeNull();
  });
});

describe("valid plates", () => {
  // One example for each of the six layouts.
  const cases: Array<[string, string]> = [
    ["06 A 1234", "06 A 1234"],
    ["34 T 12345", "34 T 12345"],
    ["35 AB 123", "35 AB 123"],
    ["16 AB 1234", "16 AB 1234"],
    ["01 ABC 12", "01 ABC 12"],
    ["34 ABC 123", "34 ABC 123"],
  ];

  it.each(cases)("accepts %s", (input, formatted) => {
    expect(isValidPlate(input)).toBe(true);
    expect(formatPlate(input)).toBe(formatted);
  });

  it("parses every part", () => {
    expect(parsePlate("34 ABC 123")).toEqual({
      provinceCode: "34",
      province: "İstanbul",
      letters: "ABC",
      digits: "123",
      formatted: "34 ABC 123",
      compact: "34ABC123",
    });
  });

  it("keeps leading zeros in the number", () => {
    expect(parsePlate("34 AB 0123")?.digits).toBe("0123");
  });
});

describe("messy input", () => {
  it("handles case, spacing and separators", () => {
    expect(formatPlate("34abc123")).toBe("34 ABC 123");
    expect(formatPlate("  34   abc   123 ")).toBe("34 ABC 123");
    expect(formatPlate("34-ABC-123")).toBe("34 ABC 123");
    expect(formatPlate("34.abc.123")).toBe("34 ABC 123");
  });

  it("folds Turkish dotted and dotless i into I", () => {
    // "i".toLocaleUpperCase("tr") is "İ", which is easy to get by accident.
    expect(formatPlate("34 İK 123")).toBe("34 IK 123");
    expect(formatPlate("34 ık 123")).toBe("34 IK 123");
    expect(formatPlate("34 ik 123")).toBe("34 IK 123");
  });

  it("drops a leading TR band", () => {
    expect(formatPlate("TR 34 ABC 123")).toBe("34 ABC 123");
    expect(normalizePlate("tr-06-ab-1234")).toBe("06AB1234");
  });
});

describe("invalid plates", () => {
  const cases: Array<[string, string]> = [
    ["", "EMPTY"],
    ["   ", "EMPTY"],
    ["ABC 123", "BAD_FORMAT"],
    ["34 123", "BAD_FORMAT"],
    ["34 ABCD 12", "BAD_FORMAT"],
    ["3 ABC 123", "BAD_FORMAT"],
    ["34 ABC 1", "BAD_FORMAT"],
    ["00 A 1234", "UNKNOWN_PROVINCE"],
    ["82 A 1234", "UNKNOWN_PROVINCE"],
    ["99 AB 123", "UNKNOWN_PROVINCE"],
    ["34 ÇA 123", "INVALID_LETTER"],
    ["34 AŞ 123", "INVALID_LETTER"],
    ["34 ÖÜ 123", "INVALID_LETTER"],
    ["34 Ğ 1234", "INVALID_LETTER"],
    ["34 QA 123", "INVALID_LETTER"],
    ["34 W 1234", "INVALID_LETTER"],
    ["34 AXB 12", "INVALID_LETTER"],
    ["34 A 123", "BAD_LENGTH"],
    ["34 AB 12", "BAD_LENGTH"],
    ["34 AB 12345", "BAD_LENGTH"],
    ["34 ABC 1234", "BAD_LENGTH"],
  ];

  it.each(cases)("rejects %j as %s", (input, error) => {
    expect(validatePlate(input)).toEqual({ valid: false, error });
    expect(isValidPlate(input)).toBe(false);
    expect(formatPlate(input)).toBeNull();
  });

  it("does not throw on non-string input", () => {
    expect(validatePlate(undefined as unknown as string)).toEqual({
      valid: false,
      error: "EMPTY",
    });
  });
});

describe("getPlateProvince", () => {
  it("reads the province from a plate", () => {
    expect(getPlateProvince("06 AB 1234")).toBe("Ankara");
    expect(getPlateProvince("63 ABC 12")).toBe("Şanlıurfa");
    expect(getPlateProvince("not a plate")).toBeNull();
  });
});
