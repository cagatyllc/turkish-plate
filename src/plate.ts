/**
 * turkish-plate
 * Copyright (c) 2026 Çağatay Lüleci (cagatyllc)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

import { PROVINCES } from "./provinces.js";

/**
 * Letters that can appear in the serial part of a plate. The Turkish-only
 * letters (Ç, Ğ, İ, Ö, Ş, Ü) are never used, and neither are Q, W and X.
 */
export const PLATE_LETTERS = "ABCDEFGHIJKLMNOPRSTUVYZ";

/**
 * How many digits are allowed after a given number of letters.
 * Letters plus digits never go above six characters:
 *
 *   99 X 9999   99 X 99999
 *   99 XX 999   99 XX 9999
 *   99 XXX 99   99 XXX 999
 */
const DIGITS_FOR_LETTERS: Readonly<Record<number, readonly number[]>> = {
  1: [4, 5],
  2: [3, 4],
  3: [2, 3],
};

export type PlateError =
  | "EMPTY"
  | "BAD_FORMAT"
  | "UNKNOWN_PROVINCE"
  | "INVALID_LETTER"
  | "BAD_LENGTH";

export interface Plate {
  /** Two digit province code, e.g. "34". */
  provinceCode: string;
  /** Province name with Turkish spelling, e.g. "İstanbul". */
  province: string;
  /** Serial letters, e.g. "ABC". */
  letters: string;
  /** Serial number exactly as written, leading zeros kept, e.g. "123". */
  digits: string;
  /** Display form with single spaces, e.g. "34 ABC 123". */
  formatted: string;
  /** Compact form with no spaces, handy as a database key, e.g. "34ABC123". */
  compact: string;
}

export type PlateResult =
  | { valid: true; plate: Plate }
  | { valid: false; error: PlateError };

// Province code, a letter block and a digit block. The letter block also
// accepts the Turkish-only letters so we can report them as INVALID_LETTER
// instead of a vague BAD_FORMAT.
const SHAPE = /^(\d{2})([A-ZÇĞİÖŞÜ]{1,3})(\d{2,5})$/;

/**
 * Cleans up user input before parsing: trims it, drops spaces, dashes and
 * dots, removes a leading "TR" country band and upper-cases the rest.
 *
 * People typing on a Turkish keyboard often get "İ" or "ı" when they mean the
 * plain "I", so both are folded into "I" here. Plates never use dotted İ.
 */
export function normalizePlate(input: string): string {
  let value = input
    .replace(/[İı]/g, "I")
    .toUpperCase()
    .replace(/[\s\-.·_]/g, "");

  // A pasted plate sometimes includes the blue "TR" band on the left.
  if (/^TR\d/.test(value)) value = value.slice(2);
  return value;
}

/**
 * Validates a plate and tells you why it failed if it did.
 *
 * @example
 * validatePlate("34abc123")
 * // { valid: true, plate: { provinceCode: "34", province: "İstanbul", ... } }
 *
 * validatePlate("82 A 1234")
 * // { valid: false, error: "UNKNOWN_PROVINCE" }
 */
export function validatePlate(input: string): PlateResult {
  if (typeof input !== "string" || input.trim() === "") {
    return { valid: false, error: "EMPTY" };
  }

  const value = normalizePlate(input);
  const match = SHAPE.exec(value);
  if (!match) return { valid: false, error: "BAD_FORMAT" };

  const [, provinceCode, letters, digits] = match as unknown as [
    string,
    string,
    string,
    string,
  ];

  const province = PROVINCES[provinceCode];
  if (!province) return { valid: false, error: "UNKNOWN_PROVINCE" };

  for (const letter of letters) {
    if (!PLATE_LETTERS.includes(letter)) {
      return { valid: false, error: "INVALID_LETTER" };
    }
  }

  const allowed = DIGITS_FOR_LETTERS[letters.length];
  if (!allowed || !allowed.includes(digits.length)) {
    return { valid: false, error: "BAD_LENGTH" };
  }

  return {
    valid: true,
    plate: {
      provinceCode,
      province,
      letters,
      digits,
      formatted: `${provinceCode} ${letters} ${digits}`,
      compact: `${provinceCode}${letters}${digits}`,
    },
  };
}

/** Parses a plate, or returns null when it is not a valid standard plate. */
export function parsePlate(input: string): Plate | null {
  const result = validatePlate(input);
  return result.valid ? result.plate : null;
}

/** True when the input is a valid standard Turkish plate. */
export function isValidPlate(input: string): boolean {
  return validatePlate(input).valid;
}

/**
 * Returns the plate in its usual written form, "34 ABC 123",
 * or null when the input is not valid.
 */
export function formatPlate(input: string): string | null {
  return parsePlate(input)?.formatted ?? null;
}

/** Reads the province name straight from a plate, e.g. "06 AB 1234" gives "Ankara". */
export function getPlateProvince(input: string): string | null {
  return parsePlate(input)?.province ?? null;
}
