/**
 * Quick Test Script for dexcom-share-client
 * 
 * Usage:
 *   1. Create a .env or .local.env file with your credentials:
 *      DEXCOM_USERNAME=your_username
 *      DEXCOM_PASSWORD=your_password
 *      DEXCOM_REGION=us
 *   2. Run: npm run test:quick
 */

import DexcomShare, {
    Region,
    AccountError,
    SessionError,
    ArgumentError,
    ServerError
} from "./index.js";
import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Load environment variables from .local.env or .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
config({ path: join(__dirname, ".local.env") });
config({ path: join(__dirname, ".env") });

// ============================================================================
// CONFIGURATION - Loaded from .env, .local.env, or environment variables
// ============================================================================

const CONFIG = {
    username: process.env.DEXCOM_USERNAME || "YOUR_USERNAME_HERE",
    password: process.env.DEXCOM_PASSWORD || "YOUR_PASSWORD_HERE",
    region: (process.env.DEXCOM_REGION as Region) || Region.US
};

// ============================================================================
// Test Functions
// ============================================================================

async function testAuthentication() {
    console.log("\n📝 Test 1: Authentication");
    console.log("─".repeat(50));

    try {
        const dexcom = new DexcomShare({
            username: CONFIG.username,
            password: CONFIG.password,
            region: CONFIG.region
        });

        console.log("✅ DexcomShare instance created");
        console.log(`   Username: ${dexcom.username}`);
        console.log(`   Region: ${dexcom.region}`);

        return dexcom;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ Authentication failed:", message);
        throw error;
    }
}

async function testGetCurrentReading(dexcom: DexcomShare) {
    console.log("\n📝 Test 2: Get Current Reading (last 10 minutes)");
    console.log("─".repeat(50));

    try {
        const reading = await dexcom.getCurrentGlucoseReading();

        if (reading) {
            console.log("✅ Current reading retrieved:");
            console.log(`   Glucose: ${reading.value} mg/dL (${reading.mmolL} mmol/L)`);
            console.log(`   Trend: ${reading.trendArrow} ${reading.trendDirection} (${reading.trendDescription})`);
            console.log(`   Time: ${reading.datetime.toLocaleString()}`);
            console.log(`   Trend Value: ${reading.trend}`);
        } else {
            console.log("⚠️  No current reading available (none in last 10 minutes)");
        }

        return reading;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ Failed to get current reading:", message);
        throw error;
    }
}

async function testGetLatestReading(dexcom: DexcomShare) {
    console.log("\n📝 Test 3: Get Latest Reading (last 24 hours)");
    console.log("─".repeat(50));

    try {
        const reading = await dexcom.getLatestGlucoseReading();

        if (reading) {
            console.log("✅ Latest reading retrieved:");
            console.log(`   Glucose: ${reading.value} mg/dL (${reading.mmolL} mmol/L)`);
            console.log(`   Trend: ${reading.trendArrow} ${reading.trendDirection}`);
            console.log(`   Time: ${reading.datetime.toLocaleString()}`);
        } else {
            console.log("⚠️  No readings available in last 24 hours");
        }

        return reading;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ Failed to get latest reading:", message);
        throw error;
    }
}

async function testGetMultipleReadings(dexcom: DexcomShare) {
    console.log("\n📝 Test 4: Get Multiple Readings (last 1 hour)");
    console.log("─".repeat(50));

    try {
        const readings = await dexcom.getGlucoseReadings(60, 12);

        console.log(`✅ Retrieved ${readings.length} readings:`);

        if (readings.length > 0) {
            console.log("\n   Recent readings:");
            readings.slice(0, 5).forEach((reading, index) => {
                console.log(
                    `   ${index + 1}. ${reading.value} mg/dL ${reading.trendArrow} ` +
                    `at ${reading.datetime.toLocaleTimeString()}`
                );
            });

            if (readings.length > 5) {
                console.log(`   ... and ${readings.length - 5} more`);
            }
        }

        return readings;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ Failed to get multiple readings:", message);
        throw error;
    }
}

async function testGlucoseReadingProperties(dexcom: DexcomShare) {
    console.log("\n📝 Test 5: Glucose Reading Properties");
    console.log("─".repeat(50));

    try {
        const reading = await dexcom.getLatestGlucoseReading();

        if (reading) {
            console.log("✅ All properties accessible:");
            console.log(`   value: ${reading.value}`);
            console.log(`   mgDl: ${reading.mgDl}`);
            console.log(`   mmolL: ${reading.mmolL}`);
            console.log(`   trend: ${reading.trend}`);
            console.log(`   trendDirection: ${reading.trendDirection}`);
            console.log(`   trendDescription: ${reading.trendDescription}`);
            console.log(`   trendArrow: ${reading.trendArrow}`);
            console.log(`   datetime: ${reading.datetime.toISOString()}`);
            console.log(`   toString(): ${reading.toString()}`);
            console.log(`   json: ${JSON.stringify(reading.json)}`);
        } else {
            console.log("⚠️  No reading available to test properties");
        }
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ Failed to access properties:", message);
        throw error;
    }
}

async function testErrorHandling() {
    console.log("\n📝 Test 6: Error Handling");
    console.log("─".repeat(50));

    try {
        // Test with invalid credentials
        const badDexcom = new DexcomShare({
            username: "invalid_user_12345",
            password: "wrong_password_12345"
        });

        await badDexcom.getCurrentGlucoseReading();
        console.log("❌ Should have thrown an error!");
    } catch (error: unknown) {
        if (error instanceof AccountError) {
            console.log("✅ AccountError caught correctly:", error.message);
        } else if (error instanceof SessionError) {
            console.log("✅ SessionError caught correctly:", error.message);
        } else if (error instanceof ArgumentError) {
            console.log("✅ ArgumentError caught correctly:", error.message);
        } else if (error instanceof ServerError) {
            console.log("✅ ServerError caught correctly:", error.message);
        } else {
            const message = error instanceof Error ? error.message : String(error);
            console.log("⚠️  Unknown error type:", message);
        }
    }
}

async function testInputValidation(dexcom: DexcomShare) {
    console.log("\n📝 Test 7: Input Validation");
    console.log("─".repeat(50));

    let passed = 0;
    let failed = 0;

    // Test invalid minutes
    try {
        await dexcom.getGlucoseReadings(2000, 10); // Max is 1440
        console.log("❌ Should have validated minutes");
        failed++;
    } catch (error: unknown) {
        if (error instanceof ArgumentError) {
            console.log("✅ Minutes validation works");
            passed++;
        } else {
            console.log("⚠️  Wrong error type for minutes");
            failed++;
        }
    }

    // Test invalid max count
    try {
        await dexcom.getGlucoseReadings(60, 500); // Max is 288
        console.log("❌ Should have validated max count");
        failed++;
    } catch (error: unknown) {
        if (error instanceof ArgumentError) {
            console.log("✅ Max count validation works");
            passed++;
        } else {
            console.log("⚠️  Wrong error type for max count");
            failed++;
        }
    }

    console.log(`\n   Validation tests: ${passed} passed, ${failed} failed`);
}

async function testLegacyMethods(dexcom: DexcomShare) {
    console.log("\n📝 Test 8: Legacy Method Compatibility");
    console.log("─".repeat(50));

    try {
        // Test deprecated methods still work
        const reading1 = await dexcom.getLatestGlucose();
        console.log("✅ getLatestGlucose() (deprecated) still works");

        const readings = await dexcom.getGlucoseValues(60, 5);
        console.log("✅ getGlucoseValues() (deprecated) still works");
        console.log(`   Retrieved ${readings.length} readings`);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ Legacy methods failed:", message);
    }
}

// ============================================================================
// Main Test Runner
// ============================================================================

async function runAllTests() {
    console.log("\n" + "=".repeat(60));
    console.log("🧪 DEXCOM SHARE CLIENT - TEST SUITE");
    console.log("=".repeat(60));

    // Check configuration
    if (CONFIG.username === "YOUR_USERNAME_HERE" || CONFIG.password === "YOUR_PASSWORD_HERE") {
        console.log("\n⚠️  WARNING: Please set your Dexcom credentials!");
        console.log("\nOptions:");
        console.log("1. Create a .env or .local.env file:");
        console.log("   DEXCOM_USERNAME=your_username");
        console.log("   DEXCOM_PASSWORD=your_password");
        console.log("   DEXCOM_REGION=us");
        console.log("\n2. Or set environment variables:");
        console.log('   $env:DEXCOM_USERNAME="your_username"');
        console.log('   $env:DEXCOM_PASSWORD="your_password"');
        console.log("   npm run test:quick\n");
        process.exit(1);
    }

    console.log(`\n🔐 Using credentials:`);
    console.log(`   Username: ${CONFIG.username}`);
    console.log(`   Password: ${"*".repeat(CONFIG.password.length)}`);
    console.log(`   Region: ${CONFIG.region}`);

    let dexcom: DexcomShare;
    let testsPassed = 0;
    let testsFailed = 0;

    try {
        // Test 1: Authentication
        dexcom = await testAuthentication();
        testsPassed++;

        // Test 2: Current Reading
        try {
            await testGetCurrentReading(dexcom);
            testsPassed++;
        } catch {
            testsFailed++;
        }

        // Test 3: Latest Reading
        try {
            await testGetLatestReading(dexcom);
            testsPassed++;
        } catch {
            testsFailed++;
        }

        // Test 4: Multiple Readings
        try {
            await testGetMultipleReadings(dexcom);
            testsPassed++;
        } catch {
            testsFailed++;
        }

        // Test 5: Properties
        try {
            await testGlucoseReadingProperties(dexcom);
            testsPassed++;
        } catch {
            testsFailed++;
        }

        // Test 6: Error Handling
        try {
            await testErrorHandling();
            testsPassed++;
        } catch {
            testsFailed++;
        }

        // Test 7: Input Validation
        try {
            await testInputValidation(dexcom);
            testsPassed++;
        } catch {
            testsFailed++;
        }

        // Test 8: Legacy Methods
        try {
            await testLegacyMethods(dexcom);
            testsPassed++;
        } catch {
            testsFailed++;
        }

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("\n❌ Critical error:", message);
        testsFailed++;
    }

    // Summary
    console.log("\n" + "=".repeat(60));
    console.log("📊 TEST RESULTS");
    console.log("=".repeat(60));
    console.log(`✅ Passed: ${testsPassed}`);
    console.log(`❌ Failed: ${testsFailed}`);
    console.log(`📈 Success Rate: ${Math.round((testsPassed / (testsPassed + testsFailed)) * 100)}%`);
    console.log("=".repeat(60) + "\n");

    if (testsFailed === 0) {
        console.log("🎉 All tests passed! Your implementation is working correctly!\n");
        process.exit(0);
    } else {
        console.log("⚠️  Some tests failed. Check the output above for details.\n");
        process.exit(1);
    }
}

// Run tests
runAllTests().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error("\n💥 Unhandled error:", message);
    process.exit(1);
});
