/**
 * Example usage of dexcom-share-client
 * 
 * This demonstrates all features of the library
 */

import DexcomShare, {
    Region,
    GlucoseReading,
    AccountError,
    SessionError,
    ArgumentError,
    ServerError,
    TREND_DESCRIPTIONS,
    TREND_ARROWS
} from "dexcom-share-client";

// ============================================================================
// Example 1: Basic Usage (US Region)
// ============================================================================

async function basicExample() {
    console.log("=== Basic Example ===\n");

    try {
        const dexcom = new DexcomShare({
            username: "your_username",  // or email or phone
            password: "your_password"
        });

        // Get current reading (last 10 minutes)
        const current = await dexcom.getCurrentGlucoseReading();

        if (current) {
            console.log(`Current Glucose: ${current.value} mg/dL (${current.mmolL} mmol/L)`);
            console.log(`Trend: ${current.trendArrow} ${current.trendDescription}`);
            console.log(`Time: ${current.datetime.toLocaleString()}\n`);
        } else {
            console.log("No current reading available\n");
        }

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// ============================================================================
// Example 2: Multiple Regions
// ============================================================================

async function regionExample() {
    console.log("=== Region Example ===\n");

    // US Region (default)
    const dexcomUS = new DexcomShare({
        username: "us_username",
        password: "password",
        region: Region.US
    });

    // Outside US
    const dexcomOUS = new DexcomShare({
        username: "ous_username",
        password: "password",
        region: Region.OUS
    });

    // Japan
    const dexcomJP = new DexcomShare({
        username: "jp_username",
        password: "password",
        region: Region.JP
    });

    console.log(`US Region: ${dexcomUS.region}`);
    console.log(`OUS Region: ${dexcomOUS.region}`);
    console.log(`JP Region: ${dexcomJP.region}\n`);
}

// ============================================================================
// Example 3: Different Username Formats
// ============================================================================

async function usernameFormatsExample() {
    console.log("=== Username Formats Example ===\n");

    // Username
    const dexcom1 = new DexcomShare({
        username: "myusername",
        password: "password"
    });

    // Email
    const dexcom2 = new DexcomShare({
        username: "user@example.com",
        password: "password"
    });

    // Phone number
    const dexcom3 = new DexcomShare({
        username: "+11234567890",
        password: "password"
    });

    // Account ID (if you already have it)
    const dexcom4 = new DexcomShare({
        accountId: "12345678-90ab-cdef-1234-567890abcdef",
        password: "password"
    });

    console.log("All username formats are supported!\n");
}

// ============================================================================
// Example 4: Getting Multiple Readings
// ============================================================================

async function multipleReadingsExample() {
    console.log("=== Multiple Readings Example ===\n");

    try {
        const dexcom = new DexcomShare({
            username: "your_username",
            password: "your_password"
        });

        // Get last 2 hours of readings (max 24 readings, one per 5 min)
        const readings = await dexcom.getGlucoseReadings(120, 24);

        console.log(`Retrieved ${readings.length} readings:\n`);

        readings.forEach((reading, index) => {
            console.log(
                `${index + 1}. ${reading.value} mg/dL ${reading.trendArrow} ` +
                `at ${reading.datetime.toLocaleTimeString()}`
            );
        });
        console.log();

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// ============================================================================
// Example 5: Comprehensive Glucose Reading Data
// ============================================================================

async function comprehensiveReadingExample() {
    console.log("=== Comprehensive Reading Data ===\n");

    try {
        const dexcom = new DexcomShare({
            username: "your_username",
            password: "your_password"
        });

        const reading = await dexcom.getLatestGlucoseReading();

        if (reading) {
            console.log("Glucose Values:");
            console.log(`  mg/dL: ${reading.value}`);
            console.log(`  mg/dL (alias): ${reading.mgDl}`);
            console.log(`  mmol/L: ${reading.mmolL}`);
            console.log();

            console.log("Trend Information:");
            console.log(`  Trend Value: ${reading.trend}`);
            console.log(`  Trend Direction: ${reading.trendDirection}`);
            console.log(`  Trend Description: ${reading.trendDescription}`);
            console.log(`  Trend Arrow: ${reading.trendArrow}`);
            console.log();

            console.log("Timestamp:");
            console.log(`  Date: ${reading.datetime.toLocaleDateString()}`);
            console.log(`  Time: ${reading.datetime.toLocaleTimeString()}`);
            console.log(`  ISO: ${reading.datetime.toISOString()}`);
            console.log();

            console.log("Raw JSON:");
            console.log(JSON.stringify(reading.json, null, 2));
            console.log();

            console.log("String representation:");
            console.log(`  ${reading.toString()}`);
            console.log();
        }

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// ============================================================================
// Example 6: Error Handling
// ============================================================================

async function errorHandlingExample() {
    console.log("=== Error Handling Example ===\n");

    try {
        // This will fail with invalid credentials
        const dexcom = new DexcomShare({
            username: "invalid_user",
            password: "wrong_password"
        });

        await dexcom.getCurrentGlucoseReading();

    } catch (error) {
        if (error instanceof AccountError) {
            console.log("❌ Account Error:", error.message);
            console.log("   Check your username and password\n");
        } else if (error instanceof SessionError) {
            console.log("⚠️  Session Error:", error.message);
            console.log("   Session expired (automatically retried)\n");
        } else if (error instanceof ArgumentError) {
            console.log("❌ Argument Error:", error.message);
            console.log("   Check your input parameters\n");
        } else if (error instanceof ServerError) {
            console.log("❌ Server Error:", error.message);
            console.log("   Dexcom API issue\n");
        } else {
            console.log("❌ Unknown Error:", error.message, "\n");
        }
    }
}

// ============================================================================
// Example 7: Input Validation
// ============================================================================

async function validationExample() {
    console.log("=== Input Validation Example ===\n");

    try {
        const dexcom = new DexcomShare({
            username: "your_username",
            password: "your_password"
        });

        // This will throw ArgumentError - minutes out of range
        await dexcom.getGlucoseReadings(2000, 10);  // Max is 1440 minutes

    } catch (error) {
        if (error instanceof ArgumentError) {
            console.log("✓ Validation works! Error caught:", error.message, "\n");
        }
    }

    try {
        const dexcom = new DexcomShare({
            username: "your_username",
            password: "your_password"
        });

        // This will throw ArgumentError - max count out of range
        await dexcom.getGlucoseReadings(60, 500);  // Max is 288 readings

    } catch (error) {
        if (error instanceof ArgumentError) {
            console.log("✓ Validation works! Error caught:", error.message, "\n");
        }
    }
}

// ============================================================================
// Example 8: Trend Analysis
// ============================================================================

async function trendAnalysisExample() {
    console.log("=== Trend Analysis Example ===\n");

    try {
        const dexcom = new DexcomShare({
            username: "your_username",
            password: "your_password"
        });

        const reading = await dexcom.getCurrentGlucoseReading();

        if (reading) {
            console.log(`Current: ${reading.value} mg/dL ${reading.trendArrow}\n`);

            // Analyze trend
            if (reading.trend <= 1) {
                console.log("⚠️  ALERT: Glucose rising rapidly!");
            } else if (reading.trend === 2) {
                console.log("⬆️  Glucose is rising");
            } else if (reading.trend === 3) {
                console.log("↗️  Glucose rising slightly");
            } else if (reading.trend === 4) {
                console.log("✓ Glucose is steady");
            } else if (reading.trend === 5) {
                console.log("↘️  Glucose falling slightly");
            } else if (reading.trend === 6) {
                console.log("⬇️  Glucose is falling");
            } else if (reading.trend >= 7) {
                console.log("⚠️  ALERT: Glucose falling rapidly!");
            }
            console.log();

            // Check ranges
            if (reading.value < 70) {
                console.log("🔴 LOW - Take action!");
            } else if (reading.value > 180) {
                console.log("🔴 HIGH - Monitor closely");
            } else {
                console.log("🟢 In range");
            }
            console.log();
        }

    } catch (error) {
        console.error("Error:", error.message);
    }
}

// ============================================================================
// Example 9: Monitoring Loop
// ============================================================================

async function monitoringLoopExample() {
    console.log("=== Monitoring Loop Example ===\n");
    console.log("(This would run continuously in a real application)\n");

    const dexcom = new DexcomShare({
        username: "your_username",
        password: "your_password"
    });

    // Check every 5 minutes
    const checkGlucose = async () => {
        try {
            const reading = await dexcom.getCurrentGlucoseReading();

            if (reading) {
                const timestamp = new Date().toLocaleTimeString();
                console.log(
                    `[${timestamp}] ${reading.value} mg/dL ${reading.trendArrow} ` +
                    `(${reading.trendDescription})`
                );

                // Alert conditions
                if (reading.value < 70 || reading.value > 250) {
                    console.log("  ⚠️  ALERT: Glucose out of range!");
                }
            }
        } catch (error) {
            console.error(`[${new Date().toLocaleTimeString()}] Error:`, error.message);
        }
    };

    // Run once for demo
    await checkGlucose();

    // In a real app, you would use setInterval:
    // setInterval(checkGlucose, 5 * 60 * 1000); // Every 5 minutes
    console.log();
}

// ============================================================================
// Example 10: Using Constants
// ============================================================================

function constantsExample() {
    console.log("=== Constants Example ===\n");

    console.log("Trend Descriptions:");
    TREND_DESCRIPTIONS.forEach((desc, index) => {
        if (desc) {
            console.log(`  ${index}: ${TREND_ARROWS[index]} - ${desc}`);
        }
    });
    console.log();

    console.log("Limits:");
    console.log(`  Max minutes: 1440 (24 hours)`);
    console.log(`  Max readings: 288 (one per 5 minutes)`);
    console.log(`  mmol/L conversion: multiply mg/dL by 0.0555`);
    console.log();
}

// ============================================================================
// Run Examples
// ============================================================================

async function runAllExamples() {
    console.log("\n" + "=".repeat(60));
    console.log("DEXCOM SHARE CLIENT - EXAMPLES");
    console.log("=".repeat(60) + "\n");

    // Run non-API examples
    regionExample();
    usernameFormatsExample();
    constantsExample();

    // Uncomment to run API examples (requires valid credentials):
    // await basicExample();
    // await multipleReadingsExample();
    // await comprehensiveReadingExample();
    // await errorHandlingExample();
    // await validationExample();
    // await trendAnalysisExample();
    // await monitoringLoopExample();

    console.log("=".repeat(60));
    console.log("Note: API examples are commented out.");
    console.log("Uncomment and add your credentials to test them.");
    console.log("=".repeat(60) + "\n");
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    runAllExamples().catch(console.error);
}

export {
    basicExample,
    regionExample,
    usernameFormatsExample,
    multipleReadingsExample,
    comprehensiveReadingExample,
    errorHandlingExample,
    validationExample,
    trendAnalysisExample,
    monitoringLoopExample,
    constantsExample
};
