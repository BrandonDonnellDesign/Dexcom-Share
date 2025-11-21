/**
 * Error classes for dexcom-share-client
 */

/** Base class for all error enums */
export enum DexcomErrorType {
    ACCOUNT = "AccountError",
    SESSION = "SessionError",
    ARGUMENT = "ArgumentError",
    SERVER = "ServerError"
}

/** Account error messages */
export enum AccountErrorEnum {
    FAILED_AUTHENTICATION = "Failed to authenticate",
    MAX_ATTEMPTS = "Maximum authentication attempts exceeded"
}

/** Session error messages */
export enum SessionErrorEnum {
    NOT_FOUND = "Session ID not found",
    INVALID = "Session not active or timed out"
}

/** Argument error messages */
export enum ArgumentErrorEnum {
    MINUTES_INVALID = "Minutes must be an integer between 1 and 1440",
    MAX_COUNT_INVALID = "Max count must be an integer between 1 and 288",
    USERNAME_INVALID = "Username must be non-empty string",
    USER_ID_MULTIPLE = "Only one of account_id, username should be provided",
    USER_ID_REQUIRED = "At least one of account_id, username should be provided",
    PASSWORD_INVALID = "Password must be non-empty string",
    REGION_INVALID = "Region must be 'us', 'ous', or 'jp'",
    ACCOUNT_ID_INVALID = "Account ID must be UUID",
    ACCOUNT_ID_DEFAULT = "Account ID default",
    SESSION_ID_INVALID = "Session ID must be UUID",
    SESSION_ID_DEFAULT = "Session ID default",
    GLUCOSE_READING_INVALID = "JSON glucose reading incorrectly formatted"
}

/** Server error messages */
export enum ServerErrorEnum {
    INVALID_JSON = "Invalid or malformed JSON in server response",
    UNKNOWN_CODE = "Unknown error code in server response",
    UNEXPECTED = "Unexpected server response"
}

/** Base class for all Dexcom errors */
export class DexcomError extends Error {
    public readonly errorType: DexcomErrorType;
    public readonly errorEnum: AccountErrorEnum | SessionErrorEnum | ArgumentErrorEnum | ServerErrorEnum;

    constructor(
        type: DexcomErrorType,
        errorEnum: AccountErrorEnum | SessionErrorEnum | ArgumentErrorEnum | ServerErrorEnum
    ) {
        super(errorEnum);
        this.name = type;
        this.errorType = type;
        this.errorEnum = errorEnum;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

/** Errors involving Dexcom Share API credentials */
export class AccountError extends DexcomError {
    constructor(errorEnum: AccountErrorEnum) {
        super(DexcomErrorType.ACCOUNT, errorEnum);
    }
}

/** Errors involving Dexcom Share API session */
export class SessionError extends DexcomError {
    constructor(errorEnum: SessionErrorEnum) {
        super(DexcomErrorType.SESSION, errorEnum);
    }
}

/** Errors involving arguments */
export class ArgumentError extends DexcomError {
    constructor(errorEnum: ArgumentErrorEnum) {
        super(DexcomErrorType.ARGUMENT, errorEnum);
    }
}

/** Errors involving unexpected or malformed server responses */
export class ServerError extends DexcomError {
    constructor(errorEnum: ServerErrorEnum) {
        super(DexcomErrorType.SERVER, errorEnum);
    }
}
