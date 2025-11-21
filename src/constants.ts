/**
 * Constants used in dexcom-share-client
 */

export enum Region {
    US = "us",
    OUS = "ous",
    JP = "jp"
}

/** Dexcom application ID for US */
export const DEXCOM_APPLICATION_ID_US = "d89443d2-327c-4a6f-89e5-496bbb0317db";

/** Dexcom application ID for outside of the US */
export const DEXCOM_APPLICATION_ID_OUS = DEXCOM_APPLICATION_ID_US;

/** Dexcom application ID for Japan */
export const DEXCOM_APPLICATION_ID_JP = "d8665ade-9673-4e27-9ff6-92db4ce13d13";

/** Dexcom application ID lookup based on Region */
export const DEXCOM_APPLICATION_IDS: Record<Region, string> = {
    [Region.US]: DEXCOM_APPLICATION_ID_US,
    [Region.OUS]: DEXCOM_APPLICATION_ID_OUS,
    [Region.JP]: DEXCOM_APPLICATION_ID_JP
};

/** Dexcom Share API base url for US */
export const DEXCOM_BASE_URL = "https://share2.dexcom.com/ShareWebServices/Services/";

/** Dexcom Share API base url for outside of the US */
export const DEXCOM_BASE_URL_OUS = "https://shareous1.dexcom.com/ShareWebServices/Services/";

/** Dexcom Share API base url for Japan */
export const DEXCOM_BASE_URL_JP = "https://share.dexcom.jp/ShareWebServices/Services/";

/** Dexcom Share API base url lookup based on Region */
export const DEXCOM_BASE_URLS: Record<Region, string> = {
    [Region.US]: DEXCOM_BASE_URL,
    [Region.OUS]: DEXCOM_BASE_URL_OUS,
    [Region.JP]: DEXCOM_BASE_URL_JP
};

/** Dexcom Share API endpoint used to retrieve account ID */
export const DEXCOM_AUTHENTICATE_ENDPOINT = "General/AuthenticatePublisherAccount";

/** Dexcom Share API endpoint used to retrieve session ID */
export const DEXCOM_LOGIN_ID_ENDPOINT = "General/LoginPublisherAccountById";

/** Dexcom Share API endpoint used to retrieve glucose values */
export const DEXCOM_GLUCOSE_READINGS_ENDPOINT = "Publisher/ReadPublisherLatestGlucoseValues";

/** Dexcom headers for all endpoints */
export const HEADERS = {
    "Accept-Encoding": "application/json",
    "Content-Type": "application/json"
};

/** UUID consisting of all zeros, likely error if returned by Dexcom Share API */
export const DEFAULT_UUID = "00000000-0000-0000-0000-000000000000";

/** Trend directions returned by the Dexcom Share API mapped to int */
export const DEXCOM_TREND_DIRECTIONS: Record<string, number> = {
    "None": 0,
    "DoubleUp": 1,
    "SingleUp": 2,
    "FortyFiveUp": 3,
    "Flat": 4,
    "FortyFiveDown": 5,
    "SingleDown": 6,
    "DoubleDown": 7,
    "NotComputable": 8,
    "RateOutOfRange": 9
};

/** Trend descriptions ordered identically to DEXCOM_TREND_DIRECTIONS */
export const TREND_DESCRIPTIONS: string[] = [
    "",
    "rising quickly",
    "rising",
    "rising slightly",
    "steady",
    "falling slightly",
    "falling",
    "falling quickly",
    "unable to determine trend",
    "trend unavailable"
];

/** Trend arrows ordered identically to DEXCOM_TREND_DIRECTIONS */
export const TREND_ARROWS: string[] = [
    "",
    "↑↑",
    "↑",
    "↗",
    "→",
    "↘",
    "↓",
    "↓↓",
    "?",
    "-"
];

/** Maximum minutes to use when retrieving glucose values (1 day) */
export const MAX_MINUTES = 1440;

/** Maximum count to use when retrieving glucose values (1 reading per 5 minutes) */
export const MAX_MAX_COUNT = 288;

/** Conversion factor between mg/dL and mmol/L */
export const MMOL_L_CONVERSION_FACTOR = 0.0555;
