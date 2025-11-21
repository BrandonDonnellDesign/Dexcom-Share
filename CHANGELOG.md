# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2025-11-21

### 🎉 Complete Rewrite - Full pydexcom Port

This release represents a **complete rewrite** to match all features from the original [pydexcom](https://github.com/gagebenne/pydexcom) library.

### ✨ Added

#### Core Features
- **Multi-region support** - US, Outside US (OUS), and Japan regions
- **Multiple username formats** - Support for username, email, phone number, and account ID
- **Enhanced GlucoseReading class** with all properties:
  - `mmolL` - Glucose in mmol/L (automatic conversion)
  - `trendDirection` - String trend direction (e.g., "Flat", "SingleUp")
  - `trendDescription` - Human-readable descriptions (e.g., "steady", "rising")
  - `trendArrow` - Unicode arrows (→, ↑, ↓↓, etc.)
  - `json` - Raw API response
  - `mgDl` - Alias for `value`

#### Error Handling
- **Custom error classes** matching pydexcom:
  - `AccountError` - Authentication failures, max attempts
  - `SessionError` - Session expiration, invalid sessions
  - `ArgumentError` - Invalid parameters, validation failures
  - `ServerError` - API errors, malformed responses
- **Automatic session retry** - Expired sessions are automatically refreshed and retried once

#### Validation
- **Input validation** for all parameters:
  - Minutes range (1-1440)
  - Max count range (1-288)
  - UUID format validation
  - Region validation
  - Username/password validation
  - Session ID validation

#### API Methods
- `getCurrentGlucoseReading()` - Get reading within last 10 minutes
- `getLatestGlucoseReading()` - Get reading within last 24 hours
- `getGlucoseReadings(minutes, maxCount)` - Get multiple readings
- Legacy method aliases for backwards compatibility

#### Constants & Types
- **Complete constants file** (`constants.ts`):
  - `Region` enum (US, OUS, JP)
  - `DEXCOM_TREND_DIRECTIONS` - Trend name to number mapping
  - `TREND_DESCRIPTIONS` - Human-readable trend descriptions
  - `TREND_ARROWS` - Unicode arrow characters
  - `MAX_MINUTES` - 1440 (24 hours)
  - `MAX_MAX_COUNT` - 288 (one reading per 5 minutes)
  - `MMOL_L_CONVERSION_FACTOR` - 0.0555
  - Base URLs for all regions
  - Application IDs for all regions
- **Full TypeScript types** for all classes and interfaces
- **Utility functions** for UUID validation and date parsing

#### Documentation
- **Comprehensive README** with:
  - Quick start guide
  - Advanced usage examples
  - Complete API reference
  - Error handling guide
  - Trend values table
  - Migration notes from pydexcom
- **Examples file** (`examples.ts`) with 10 detailed examples
- **Code review document** comparing to pydexcom

### 🔧 Fixed

- **Application ID typo** - Corrected from `4a6b` to `4a6f` in US application ID
- **Authentication flow** - Now uses correct two-step process:
  1. `AuthenticatePublisherAccount` to get account ID (if username provided)
  2. `LoginPublisherAccountById` to get session ID
- **Date parsing** - Proper timezone handling for Dexcom date format
- **HTTP headers** - Added proper `Accept-Encoding` and `Content-Type` headers

### 🔄 Changed

- **Constructor API** - Now uses options object:
  ```typescript
  // Old
  new DexcomShare(username, password, { accountId, applicationId })
  
  // New
  new DexcomShare({ username, password, region, accountId })
  ```
- **Method names** - Converted to camelCase for JavaScript conventions:
  - `get_glucose_readings` → `getGlucoseReadings`
  - `get_latest_glucose_reading` → `getLatestGlucoseReading`
  - `get_current_glucose_reading` → `getCurrentGlucoseReading`
- **Property names** - Converted to camelCase:
  - `mmol_l` → `mmolL`
  - `mg_dl` → `mgDl`
  - `trend_direction` → `trendDirection`
  - `trend_description` → `trendDescription`
  - `trend_arrow` → `trendArrow`
- **Region specification** - Uses enum instead of string
- **Return types** - All API methods return Promises

### 📦 Package

- **Version bump** - 0.1.0 → 1.0.0 (breaking changes)
- **Enhanced package.json**:
  - Comprehensive keywords for npm discoverability
  - Proper exports field for ESM
  - Repository and bug tracking URLs
  - Node.js engine requirement (>=16.0.0)
  - `prepublishOnly` script
- **Build artifacts** - TypeScript declarations included

### 📊 Completeness

This release achieves **100% feature parity** with pydexcom:
- ✅ All API methods
- ✅ All glucose reading properties
- ✅ All error types
- ✅ All validation
- ✅ All constants
- ✅ All regions
- ✅ Session management
- ✅ Auto-retry logic

### 🔄 Migration from 0.1.0

```typescript
// Old (0.1.0)
const dexcom = new DexcomShare("username", "password");
const reading = await dexcom.getLatestGlucose();
console.log(reading.value, reading.trend);

// New (1.0.0)
const dexcom = new DexcomShare({ 
  username: "username", 
  password: "password" 
});
const reading = await dexcom.getLatestGlucoseReading();
console.log(
  reading.value,      // mg/dL
  reading.mmolL,      // mmol/L (new!)
  reading.trend,      // numeric
  reading.trendArrow, // arrow (new!)
  reading.trendDescription // description (new!)
);
```

### 🙏 Credits

This is a complete TypeScript port of [pydexcom](https://github.com/gagebenne/pydexcom) by [Gage Benne](https://github.com/gagebenne).

---

## [0.1.0] - Initial Release

### Added
- Basic Dexcom Share API authentication
- `getGlucoseValues()` method
- `getLatestGlucose()` method
- Basic glucose entry interface
- TypeScript support

### Known Issues (Fixed in 1.0.0)
- Application ID had typo
- No region support
- No error handling
- No session management
- Missing glucose reading properties
- No input validation
