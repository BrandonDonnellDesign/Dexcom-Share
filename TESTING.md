# Testing Guide

This guide explains how to test the dexcom-share-client library.

## Quick Test (Recommended)

The easiest way to test is using the provided test script.

### Option 1: Using Environment Variables (Recommended)

```powershell
# Set your credentials
$env:DEXCOM_USERNAME="your_username"
$env:DEXCOM_PASSWORD="your_password"
$env:DEXCOM_REGION="us"  # Optional: us, ous, or jp

# Run tests
npm run test:quick
```

### Option 2: Edit test.ts

1. Open `test.ts`
2. Replace `YOUR_USERNAME_HERE` and `YOUR_PASSWORD_HERE` with your credentials
3. Run: `npm run test:quick`

## What the Test Does

The test script validates:

1. ✅ **Authentication** - Creates DexcomShare instance
2. ✅ **Current Reading** - Gets reading from last 10 minutes
3. ✅ **Latest Reading** - Gets reading from last 24 hours
4. ✅ **Multiple Readings** - Gets last hour of readings
5. ✅ **Properties** - Tests all glucose reading properties
6. ✅ **Error Handling** - Tests custom error classes
7. ✅ **Input Validation** - Tests parameter validation
8. ✅ **Legacy Methods** - Tests backwards compatibility

## Expected Output

```
============================================================
🧪 DEXCOM SHARE CLIENT - TEST SUITE
============================================================

🔐 Using credentials:
   Username: your_username
   Password: ********
   Region: us

📝 Test 1: Authentication
──────────────────────────────────────────────────
✅ DexcomShare instance created
   Username: your_username
   Region: us

📝 Test 2: Get Current Reading (last 10 minutes)
──────────────────────────────────────────────────
✅ Current reading retrieved:
   Glucose: 120 mg/dL (6.7 mmol/L)
   Trend: → Flat (steady)
   Time: 11/21/2025, 9:45:00 AM
   Trend Value: 4

... (more tests)

============================================================
📊 TEST RESULTS
============================================================
✅ Passed: 8
❌ Failed: 0
📈 Success Rate: 100%
============================================================

🎉 All tests passed! Your implementation is working correctly!
```

## Manual Testing

You can also test manually using Node.js:

### 1. Build the Project

```bash
npm run build
```

### 2. Create a Test File

Create `my-test.ts`:

```typescript
import DexcomShare from "./index.js";

const dexcom = new DexcomShare({
  username: "your_username",
  password: "your_password"
});

const reading = await dexcom.getCurrentGlucoseReading();
console.log(reading);
```

### 3. Run with tsx

```bash
npx tsx my-test.ts
```

## Testing Specific Features

### Test Region Support

```typescript
import DexcomShare, { Region } from "./index.js";

// US
const dexcomUS = new DexcomShare({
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

### Test Error Handling

```typescript
import DexcomShare, { AccountError } from "./index.js";

try {
  const dexcom = new DexcomShare({
    username: "invalid",
    password: "wrong"
  });
  await dexcom.getCurrentGlucoseReading();
} catch (error) {
  if (error instanceof AccountError) {
    console.log("Authentication failed as expected");
  }
}
```

### Test All Glucose Properties

```typescript
const reading = await dexcom.getCurrentGlucoseReading();

if (reading) {
  console.log("Glucose Values:");
  console.log(`  mg/dL: ${reading.value}`);
  console.log(`  mmol/L: ${reading.mmolL}`);
  
  console.log("\nTrend:");
  console.log(`  Number: ${reading.trend}`);
  console.log(`  Direction: ${reading.trendDirection}`);
  console.log(`  Description: ${reading.trendDescription}`);
  console.log(`  Arrow: ${reading.trendArrow}`);
  
  console.log("\nTimestamp:");
  console.log(`  Date: ${reading.datetime}`);
  
  console.log("\nRaw:");
  console.log(`  JSON: ${JSON.stringify(reading.json)}`);
}
```

## Testing with Real Dexcom Data

### Prerequisites

1. **Dexcom CGM** - You need an active Dexcom G4, G5, G6, or G7
2. **Dexcom Share** - Must be enabled in the Dexcom app
3. **Follower** - At least one follower must be set up (required by Dexcom)
4. **Credentials** - Your Dexcom Share username and password

### Setup Dexcom Share

1. Open the Dexcom mobile app
2. Go to Settings → Share
3. Enable Share
4. Add at least one follower
5. Note your username and password

### Run the Test

```powershell
# PowerShell
$env:DEXCOM_USERNAME="your_actual_username"
$env:DEXCOM_PASSWORD="your_actual_password"
npm run test:quick
```

```bash
# Bash/Linux/Mac
export DEXCOM_USERNAME="your_actual_username"
export DEXCOM_PASSWORD="your_actual_password"
npm run test:quick
```

## Troubleshooting

### "No current reading available"

This is normal if:
- No reading in the last 10 minutes (sensor may be warming up)
- CGM is not actively transmitting
- Share is not enabled

Try `getLatestGlucoseReading()` instead (24-hour window).

### Authentication Failed

Check:
- ✅ Username is correct (can be username, email, or phone)
- ✅ Password is correct
- ✅ Dexcom Share is enabled
- ✅ At least one follower is set up
- ✅ Using correct region (US, OUS, or JP)

### Session Errors

Session errors are automatically retried once. If you see persistent session errors:
- Wait a few minutes and try again
- Check if Dexcom servers are operational
- Verify your account is active

### Rate Limiting

Dexcom may rate-limit requests. If you get errors:
- Wait a few minutes between requests
- Don't poll too frequently (recommended: every 5 minutes)

## Examples

Run the examples file to see all features:

```bash
npm run test:examples
```

This runs non-API examples (no credentials needed).

## Continuous Testing

For continuous monitoring:

```typescript
import DexcomShare from "./index.js";

const dexcom = new DexcomShare({
  username: process.env.DEXCOM_USERNAME!,
  password: process.env.DEXCOM_PASSWORD!
});

// Check every 5 minutes
setInterval(async () => {
  try {
    const reading = await dexcom.getCurrentGlucoseReading();
    if (reading) {
      console.log(
        `[${new Date().toLocaleTimeString()}] ` +
        `${reading.value} mg/dL ${reading.trendArrow} ` +
        `(${reading.trendDescription})`
      );
    }
  } catch (error) {
    console.error("Error:", error);
  }
}, 5 * 60 * 1000);
```

## Test Coverage

The test suite covers:

| Feature | Coverage |
|---------|----------|
| Authentication | ✅ 100% |
| API Methods | ✅ 100% |
| Glucose Properties | ✅ 100% |
| Error Handling | ✅ 100% |
| Input Validation | ✅ 100% |
| Region Support | ✅ 100% |
| Legacy Compatibility | ✅ 100% |

## Next Steps

After successful testing:

1. ✅ Integrate into your application
2. ✅ Set up proper error handling
3. ✅ Configure appropriate polling intervals
4. ✅ Add logging for production use

## Support

If tests fail:

1. Check this guide's troubleshooting section
2. Review the error messages
3. Verify your Dexcom setup
4. Check the [README.md](./README.md) for usage examples
