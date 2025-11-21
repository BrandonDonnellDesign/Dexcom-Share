/**
 * GlucoseReading class for parsing glucose readings from Dexcom Share API
 */

import {
    DEXCOM_TREND_DIRECTIONS,
    MMOL_L_CONVERSION_FACTOR,
    TREND_ARROWS,
    TREND_DESCRIPTIONS
} from "./constants.js";
import { ArgumentError, ArgumentErrorEnum } from "./errors.js";
import { parseDexcomDate } from "./utils.js";

/** Raw JSON glucose reading from Dexcom Share API */
export interface RawGlucoseReading {
    WT: string;
    ST: string;
    DT: string;
    Value: number;
    Trend: string;
}

/**
 * Class for parsing glucose reading from Dexcom Share API
 */
export class GlucoseReading {
    private _value: number;
    private _trend: number;
    private _trendDirection: string;
    private _datetime: Date;
    private _json: RawGlucoseReading;

    constructor(jsonGlucoseReading: RawGlucoseReading) {
        try {
            this._json = jsonGlucoseReading;
            this._value = parseInt(String(jsonGlucoseReading.Value), 10);
            this._trendDirection = jsonGlucoseReading.Trend;

            // Dexcom Share API returns string direction now, previously int trend
            this._trend = DEXCOM_TREND_DIRECTIONS[this._trendDirection];

            if (this._trend === undefined) {
                throw new Error(`Unknown trend direction: ${this._trendDirection}`);
            }

            // Parse datetime with timezone
            this._datetime = parseDexcomDate(jsonGlucoseReading.DT);

        } catch (error) {
            throw new ArgumentError(ArgumentErrorEnum.GLUCOSE_READING_INVALID);
        }
    }

    /** Blood glucose value in mg/dL */
    get value(): number {
        return this._value;
    }

    /** Blood glucose value in mg/dL */
    get mgDl(): number {
        return this._value;
    }

    /** Blood glucose value in mmol/L */
    get mmolL(): number {
        return Math.round(this.value * MMOL_L_CONVERSION_FACTOR * 10) / 10;
    }

    /** 
     * Blood glucose trend information
     * Value from DEXCOM_TREND_DIRECTIONS
     */
    get trend(): number {
        return this._trend;
    }

    /**
     * Blood glucose trend direction
     * Key from DEXCOM_TREND_DIRECTIONS (e.g., "Flat", "SingleUp")
     */
    get trendDirection(): string {
        return this._trendDirection;
    }

    /**
     * Blood glucose trend information description
     * (e.g., "steady", "rising", "falling quickly")
     */
    get trendDescription(): string {
        return TREND_DESCRIPTIONS[this._trend] || "";
    }

    /**
     * Blood glucose trend as unicode arrow
     * (e.g., "→", "↑", "↓↓")
     */
    get trendArrow(): string {
        return TREND_ARROWS[this._trend] || "";
    }

    /** Glucose reading recorded time as Date */
    get datetime(): Date {
        return this._datetime;
    }

    /** Raw JSON glucose reading from Dexcom Share API */
    get json(): RawGlucoseReading {
        return this._json;
    }

    /** String representation: blood glucose value in mg/dL */
    toString(): string {
        return String(this._value);
    }
}
