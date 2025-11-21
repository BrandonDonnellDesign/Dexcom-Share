// Main exports
export { default } from "./src/DexcomShare.js";
export { default as DexcomShare } from "./src/DexcomShare.js";

// Export types and interfaces
export type { DexcomOptions } from "./src/DexcomShare.js";
export type { RawGlucoseReading } from "./src/GlucoseReading.js";
export { GlucoseReading } from "./src/GlucoseReading.js";

// Export constants
export {
    Region,
    DEXCOM_APPLICATION_ID_US,
    DEXCOM_APPLICATION_ID_OUS,
    DEXCOM_APPLICATION_ID_JP,
    DEXCOM_APPLICATION_IDS,
    DEXCOM_BASE_URL,
    DEXCOM_BASE_URL_OUS,
    DEXCOM_BASE_URL_JP,
    DEXCOM_BASE_URLS,
    DEXCOM_TREND_DIRECTIONS,
    TREND_DESCRIPTIONS,
    TREND_ARROWS,
    MAX_MINUTES,
    MAX_MAX_COUNT,
    MMOL_L_CONVERSION_FACTOR
} from "./src/constants.js";

// Export error classes
export {
    DexcomError,
    AccountError,
    SessionError,
    ArgumentError,
    ServerError,
    DexcomErrorType,
    AccountErrorEnum,
    SessionErrorEnum,
    ArgumentErrorEnum,
    ServerErrorEnum
} from "./src/errors.js";

// Export utilities
export { isValidUUID, parseDexcomDate } from "./src/utils.js";
