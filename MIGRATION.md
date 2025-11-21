# Migration Guide: v0.1.0 → v1.0.0

This guide helps you migrate from the incomplete v0.1.0 to the complete v1.0.0 release.

## 🚨 Breaking Changes

### 1. Constructor API Changed

**Before (v0.1.0):**
```typescript
const dexcom = new DexcomShare("username", "password");
```

**After (v1.0.0):**
```typescript
const dexcom = new DexcomShare({
  username: "username",
  password: "password"
});
```

**Why?** The options object pattern is more flexible and allows for optional parameters like `region` and `accountId`.

### 2. Method Names Changed (Backwards Compatible)

Old method names still work but are deprecated:

| Old (Deprecated) | New (Recommended) |
|-----------------|-------------------|
| `getLatestGlucose()` | `getLatestGlucoseReading()` |
| `getGlucoseValues()` | `getGlucoseReadings()` |

**Migration:**
```typescript
// Old - still works but deprecated
const reading = await dexcom.getLatestGlucose();

// New - recommended
const reading = await dexcom.getLatestGlucoseReading();
```

### 3. GlucoseEntry Interface Renamed

**Before:**
```typescript
interface GlucoseEntry {
  timestamp: Date;
  value: number;
  trend: number;
}
```

**After:**
```typescript
class GlucoseReading {
  datetime: Date;      // was: timestamp
  value: number;
  mgDl: number;        // NEW: alias for value
  mmolL: number;       // NEW: converted value
  trend: number;
  trendDirection: string;     // NEW
  trendDescription: string;   // NEW
  trendArrow: string;         // NEW
  json: RawGlucoseReading;   // NEW
}
```

**Migration:**
```typescript
// Old
const reading = await dexcom.getLatestGlucose();
console.log(reading.timestamp, reading.value, reading.trend);

// New
const reading = await dexcom.getLatestGlucoseReading();
console.log(reading.datetime, reading.value, reading.trend);
// Plus new properties!
console.log(reading.mmolL, reading.trendArrow, reading.trendDescription);
```

## ✨ New Features You Can Use

### 1. Region Support

```typescript
import { Region } from "dexcom-share-client";

// US (default)
const dexcom = new DexcomShare({
  username: "user",
  password: "pass",
  region: Region.US
});

// Outside US
const dexcomOUS = new DexcomShare({
  username: "user",
  password: "pass",
  region: Region.OUS
});

// Japan
const dexcomJP = new DexcomShare({
  username: "user",
  password: "pass",
  region: Region.JP
});
```

### 2. Enhanced Glucose Data

```typescript
const reading = await dexcom.getCurrentGlucoseReading();

// Old properties (still work)
console.log(reading.value);  // 120
console.log(reading.trend);  // 4

// NEW properties
console.log(reading.mmolL);            // 6.7
console.log(reading.trendDirection);   // "Flat"
console.log(reading.trendDescription); // "steady"
console.log(reading.trendArrow);       // "→"
```

### 3. Error Handling

```typescript
import {
  AccountError,
  SessionError,
  ArgumentError,
  ServerError
} from "dexcom-share-client";

try {
  const reading = await dexcom.getCurrentGlucoseReading();
} catch (error) {
  if (error instanceof AccountError) {
    console.error("Login failed:", error.message);
  } else if (error instanceof SessionError) {
    // Automatically retried, but you can handle it
    console.error("Session error:", error.message);
  } else if (error instanceof ArgumentError) {
    console.error("Invalid input:", error.message);
  } else if (error instanceof ServerError) {
    console.error("API error:", error.message);
  }
}
```

### 4. New API Method

```typescript
// Get current reading (within last 10 minutes)
const current = await dexcom.getCurrentGlucoseReading();

// Get latest reading (within last 24 hours)
const latest = await dexcom.getLatestGlucoseReading();

// Get multiple readings
const readings = await dexcom.getGlucoseReadings(60, 12);
```

### 5. Multiple Username Formats

```typescript
// Username
new DexcomShare({ username: "myuser", password: "pass" });

// Email
new DexcomShare({ username: "user@example.com", password: "pass" });

// Phone
new DexcomShare({ username: "+11234567890", password: "pass" });

// Account ID (advanced)
new DexcomShare({ accountId: "uuid-here", password: "pass" });
```

## 📋 Step-by-Step Migration

### Step 1: Update Package

```bash
npm install dexcom-share-client@latest
```

### Step 2: Update Imports

```typescript
// Add new imports if needed
import DexcomShare, {
  Region,
  GlucoseReading,
  AccountError,
  SessionError
} from "dexcom-share-client";
```

### Step 3: Update Constructor

```typescript
// Before
const dexcom = new DexcomShare("username", "password");

// After
const dexcom = new DexcomShare({
  username: "username",
  password: "password"
});
```

### Step 4: Update Property Access (Optional)

```typescript
// Before
const time = reading.timestamp;

// After
const time = reading.datetime;
```

### Step 5: Add Error Handling (Recommended)

```typescript
try {
  const reading = await dexcom.getCurrentGlucoseReading();
  // Use reading
} catch (error) {
  if (error instanceof AccountError) {
    // Handle authentication error
  }
  // Handle other errors
}
```

### Step 6: Use New Features (Optional)

```typescript
// Take advantage of new properties
const reading = await dexcom.getCurrentGlucoseReading();
console.log(`${reading.value} mg/dL (${reading.mmolL} mmol/L)`);
console.log(`Trend: ${reading.trendArrow} ${reading.trendDescription}`);
```

## 🔧 Common Migration Patterns

### Pattern 1: Basic Usage

```typescript
// Before (v0.1.0)
const dexcom = new DexcomShare("user", "pass");
const reading = await dexcom.getLatestGlucose();
console.log(reading.value);

// After (v1.0.0)
const dexcom = new DexcomShare({ username: "user", password: "pass" });
const reading = await dexcom.getLatestGlucoseReading();
console.log(reading.value, reading.mmolL, reading.trendArrow);
```

### Pattern 2: Multiple Readings

```typescript
// Before (v0.1.0)
const readings = await dexcom.getGlucoseValues(60, 12);
readings.forEach(r => console.log(r.value, r.timestamp));

// After (v1.0.0)
const readings = await dexcom.getGlucoseReadings(60, 12);
readings.forEach(r => console.log(
  r.value,
  r.datetime,
  r.trendArrow,
  r.trendDescription
));
```

### Pattern 3: With Error Handling

```typescript
// Before (v0.1.0) - no error handling
const reading = await dexcom.getLatestGlucose();

// After (v1.0.0) - with error handling
try {
  const reading = await dexcom.getLatestGlucoseReading();
  // Use reading
} catch (error) {
  if (error instanceof AccountError) {
    console.error("Authentication failed");
  } else if (error instanceof SessionError) {
    console.error("Session expired (auto-retried)");
  }
}
```

## ⚠️ Deprecation Warnings

These will be removed in v2.0.0:

- `getLatestGlucose()` → Use `getLatestGlucoseReading()`
- `getGlucoseValues()` → Use `getGlucoseReadings()`

Update your code now to avoid breaking changes in v2.0.0.

## 🆘 Need Help?

- See [README.md](./README.md) for complete documentation
- See [examples.ts](./examples.ts) for 10 detailed examples
- See [CHANGELOG.md](./CHANGELOG.md) for all changes

## ✅ Migration Checklist

- [ ] Updated to v1.0.0
- [ ] Changed constructor to use options object
- [ ] Updated `timestamp` to `datetime` (if used)
- [ ] Replaced deprecated method names
- [ ] Added error handling
- [ ] Tested with your credentials
- [ ] Explored new features (mmolL, trends, etc.)

## 🎉 You're Done!

Your code is now using the complete, production-ready version of dexcom-share-client with 100% pydexcom feature parity!
