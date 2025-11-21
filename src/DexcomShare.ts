/**
 * Dexcom Share API client
 */

import axios, { AxiosInstance, AxiosResponse } from "axios";
import {
  Region,
  DEXCOM_APPLICATION_IDS,
  DEXCOM_BASE_URLS,
  DEXCOM_AUTHENTICATE_ENDPOINT,
  DEXCOM_LOGIN_ID_ENDPOINT,
  DEXCOM_GLUCOSE_READINGS_ENDPOINT,
  HEADERS,
  DEFAULT_UUID,
  MAX_MINUTES,
  MAX_MAX_COUNT
} from "./constants.js";
import {
  AccountError,
  AccountErrorEnum,
  SessionError,
  SessionErrorEnum,
  ArgumentError,
  ArgumentErrorEnum,
  ServerError,
  ServerErrorEnum,
  DexcomError
} from "./errors.js";
import { GlucoseReading, RawGlucoseReading } from "./GlucoseReading.js";
import { isValidUUID } from "./utils.js";

/** Dexcom Share API error response */
interface DexcomErrorResponse {
  Code?: string;
  Message?: string;
}

/** Options for creating a Dexcom instance */
export interface DexcomOptions {
  /** Password for the Dexcom Share user */
  password: string;
  /** Account ID for the Dexcom Share user (UUID) */
  accountId?: string;
  /** Username for the Dexcom Share user (username, email, or phone) */
  username?: string;
  /** Region: "us", "ous" (outside US), or "jp" (Japan) */
  region?: Region;
}

/**
 * Class for communicating with Dexcom Share API
 */
export default class DexcomShare {
  private _baseUrl: string;
  private _applicationId: string;
  private _password: string;
  private _username: string | null;
  private _accountId: string | null;
  private _sessionId: string | null;
  private _session: AxiosInstance;
  private _region: Region;

  constructor(options: DexcomOptions) {
    const { password, accountId, username, region = Region.US } = options;

    this._validateRegion(region);
    this._validateUserIds(accountId, username);
    this._validatePassword(password);

    this._region = region;
    this._baseUrl = DEXCOM_BASE_URLS[region];
    this._applicationId = DEXCOM_APPLICATION_IDS[region];
    this._password = password;
    this._username = username || null;
    this._accountId = accountId || null;
    this._sessionId = null;

    this._session = axios.create({
      headers: HEADERS
    });
  }

  /** Get username */
  get username(): string | null {
    return this._username;
  }

  /** Get account ID */
  get accountId(): string | null {
    return this._accountId;
  }

  /** Get region */
  get region(): Region {
    return this._region;
  }

  /**
   * Send POST request to Dexcom Share API
   */
  private async _post(
    endpoint: string,
    params?: Record<string, any>,
    json?: Record<string, any>
  ): Promise<any> {
    try {
      const response: AxiosResponse = await this._session.post(
        `${this._baseUrl}${endpoint}`,
        json || {},
        { params }
      );

      return response.data;
    } catch (error: any) {
      if (error.response?.data) {
        throw this._handleErrorCode(error.response.data);
      }

      if (error.response?.status) {
        throw new ServerError(ServerErrorEnum.UNEXPECTED);
      }

      throw new ServerError(ServerErrorEnum.INVALID_JSON);
    }
  }

  /**
   * Parse error response for DexcomError
   */
  private _handleErrorCode(json: DexcomErrorResponse): DexcomError {
    const { Code: code, Message: message } = json;

    if (code === "SessionIdNotFound") {
      return new SessionError(SessionErrorEnum.NOT_FOUND);
    }
    if (code === "SessionNotValid") {
      return new SessionError(SessionErrorEnum.INVALID);
    }
    if (code === "AccountPasswordInvalid") {
      return new AccountError(AccountErrorEnum.FAILED_AUTHENTICATION);
    }
    if (code === "SSO_AuthenticateMaxAttemptsExceeded") {
      return new AccountError(AccountErrorEnum.MAX_ATTEMPTS);
    }
    if (code === "SSO_InternalError") {
      if (
        message &&
        (message.includes("Cannot Authenticate by AccountName") ||
          message.includes("Cannot Authenticate by AccountId"))
      ) {
        return new AccountError(AccountErrorEnum.FAILED_AUTHENTICATION);
      }
    }
    if (code === "InvalidArgument") {
      if (message?.includes("accountName")) {
        return new ArgumentError(ArgumentErrorEnum.USERNAME_INVALID);
      }
      if (message?.includes("password")) {
        return new ArgumentError(ArgumentErrorEnum.PASSWORD_INVALID);
      }
      if (message?.includes("UUID")) {
        return new ArgumentError(ArgumentErrorEnum.ACCOUNT_ID_INVALID);
      }
    }

    if (code && message) {
      console.error(`Dexcom API Error - ${code}: ${message}`);
      return new ServerError(ServerErrorEnum.UNKNOWN_CODE);
    }

    console.error("Unexpected Dexcom API response:", json);
    return new ServerError(ServerErrorEnum.UNEXPECTED);
  }

  /** Validate region */
  private _validateRegion(region: Region): void {
    if (!Object.values(Region).includes(region)) {
      throw new ArgumentError(ArgumentErrorEnum.REGION_INVALID);
    }
  }

  /** Validate user IDs (must have exactly one of accountId or username) */
  private _validateUserIds(
    accountId: string | undefined,
    username: string | undefined
  ): void {
    const userIds = [accountId, username].filter(id => id !== undefined && id !== null);

    if (userIds.length === 0) {
      throw new ArgumentError(ArgumentErrorEnum.USER_ID_REQUIRED);
    }
    if (userIds.length > 1) {
      throw new ArgumentError(ArgumentErrorEnum.USER_ID_MULTIPLE);
    }
  }

  /** Validate session ID */
  private _validateSessionId(): void {
    if (
      !this._sessionId ||
      typeof this._sessionId !== "string" ||
      !isValidUUID(this._sessionId)
    ) {
      throw new ArgumentError(ArgumentErrorEnum.SESSION_ID_INVALID);
    }
    if (this._sessionId === DEFAULT_UUID) {
      throw new ArgumentError(ArgumentErrorEnum.SESSION_ID_DEFAULT);
    }
  }

  /** Validate username */
  private _validateUsername(username?: string): void {
    const user = username || this._username;
    if (!user || typeof user !== "string") {
      throw new ArgumentError(ArgumentErrorEnum.USERNAME_INVALID);
    }
  }

  /** Validate password */
  private _validatePassword(password?: string): void {
    const pass = password || this._password;
    if (!pass || typeof pass !== "string") {
      throw new ArgumentError(ArgumentErrorEnum.PASSWORD_INVALID);
    }
  }

  /** Validate account ID */
  private _validateAccountId(accountId?: string): void {
    const accId = accountId || this._accountId;
    if (
      !accId ||
      typeof accId !== "string" ||
      !isValidUUID(accId)
    ) {
      throw new ArgumentError(ArgumentErrorEnum.ACCOUNT_ID_INVALID);
    }
    if (accId === DEFAULT_UUID) {
      throw new ArgumentError(ArgumentErrorEnum.ACCOUNT_ID_DEFAULT);
    }
  }

  /** Validate minutes and max count parameters */
  private _validateMinutesMaxCount(minutes: number, maxCount: number): void {
    if (
      !Number.isInteger(minutes) ||
      minutes < 0 ||
      minutes > MAX_MINUTES
    ) {
      throw new ArgumentError(ArgumentErrorEnum.MINUTES_INVALID);
    }
    if (
      !Number.isInteger(maxCount) ||
      maxCount < 0 ||
      maxCount > MAX_MAX_COUNT
    ) {
      throw new ArgumentError(ArgumentErrorEnum.MAX_COUNT_INVALID);
    }
  }

  /**
   * Retrieve account ID from the authentication endpoint
   */
  private async _getAccountId(): Promise<string> {
    return await this._post(DEXCOM_AUTHENTICATE_ENDPOINT, undefined, {
      accountName: this._username,
      password: this._password,
      applicationId: this._applicationId
    });
  }

  /**
   * Retrieve session ID from the login endpoint
   */
  private async _getSessionId(): Promise<string> {
    return await this._post(DEXCOM_LOGIN_ID_ENDPOINT, undefined, {
      accountId: this._accountId,
      password: this._password,
      applicationId: this._applicationId
    });
  }

  /**
   * Create Dexcom Share API session
   */
  private async _getSession(): Promise<void> {
    this._validatePassword();

    if (this._accountId === null) {
      this._validateUsername();
      this._accountId = await this._getAccountId();
    }

    this._validateAccountId();
    this._sessionId = await this._getSessionId();
    this._validateSessionId();
  }

  /**
   * Retrieve raw glucose readings from the glucose readings endpoint
   */
  private async _getGlucoseReadings(
    minutes: number = MAX_MINUTES,
    maxCount: number = MAX_MAX_COUNT
  ): Promise<RawGlucoseReading[]> {
    this._validateMinutesMaxCount(minutes, maxCount);

    return await this._post(
      DEXCOM_GLUCOSE_READINGS_ENDPOINT,
      {
        sessionId: this._sessionId,
        minutes,
        maxCount
      }
    );
  }

  /**
   * Get glucose readings within specified number of minutes
   * 
   * Automatically handles session expiration and retries once if needed.
   * 
   * @param minutes - Number of minutes to retrieve glucose readings from (1-1440)
   * @param maxCount - Maximum number of glucose readings to retrieve (1-288)
   * @returns Array of GlucoseReading objects
   */
  async getGlucoseReadings(
    minutes: number = MAX_MINUTES,
    maxCount: number = MAX_MAX_COUNT
  ): Promise<GlucoseReading[]> {
    let jsonGlucoseReadings: RawGlucoseReading[] = [];

    try {
      // Ensure we have a valid session
      if (!this._sessionId) {
        await this._getSession();
      }

      // Validate session ID before using
      this._validateSessionId();
      jsonGlucoseReadings = await this._getGlucoseReadings(minutes, maxCount);
    } catch (error) {
      if (error instanceof SessionError) {
        // Attempt to update expired session ID and retry
        await this._getSession();
        jsonGlucoseReadings = await this._getGlucoseReadings(minutes, maxCount);
      } else {
        throw error;
      }
    }

    return jsonGlucoseReadings.map(reading => new GlucoseReading(reading));
  }

  /**
   * Get latest available glucose reading, within the last 24 hours
   * 
   * @returns Latest GlucoseReading or null if none available
   */
  async getLatestGlucoseReading(): Promise<GlucoseReading | null> {
    const readings = await this.getGlucoseReadings(MAX_MINUTES, 1);
    return readings.length > 0 ? readings[0] : null;
  }

  /**
   * Get current available glucose reading, within the last 10 minutes
   * 
   * @returns Current GlucoseReading or null if none available
   */
  async getCurrentGlucoseReading(): Promise<GlucoseReading | null> {
    const readings = await this.getGlucoseReadings(10, 1);
    return readings.length > 0 ? readings[0] : null;
  }

  /**
   * Legacy method name for backwards compatibility
   * @deprecated Use getGlucoseReadings instead
   */
  async getGlucoseValues(
    minutes: number = MAX_MINUTES,
    maxCount: number = MAX_MAX_COUNT
  ): Promise<GlucoseReading[]> {
    return this.getGlucoseReadings(minutes, maxCount);
  }

  /**
   * Legacy method name for backwards compatibility
   * @deprecated Use getLatestGlucoseReading instead
   */
  async getLatestGlucose(): Promise<GlucoseReading | null> {
    return this.getLatestGlucoseReading();
  }
}
