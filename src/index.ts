/**
 * turkish-plate
 * Copyright (c) 2026 Çağatay Lüleci (cagatyllc)
 * Licensed under the MIT License. See LICENSE in the project root.
 */

export {
  PLATE_LETTERS,
  formatPlate,
  getPlateProvince,
  isValidPlate,
  normalizePlate,
  parsePlate,
  validatePlate,
} from "./plate.js";
export type { Plate, PlateError, PlateResult } from "./plate.js";
export { PROVINCES, getProvinceName } from "./provinces.js";
