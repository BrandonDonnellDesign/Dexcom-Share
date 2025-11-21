/**
 * Utility functions for dexcom-share-client
 */

/**
 * Check if a string is a valid UUID
 */
export function isValidUUID(uuid: string | null | undefined): boolean {
    if (!uuid || typeof uuid !== "string") {
        return false;
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
}

/**
 * Parse Dexcom date format: Date(1691455258000-0400)
 * Returns a Date object with timezone information
 */
export function parseDexcomDate(dateString: string): Date {
    const match = dateString.match(/Date\((\d+)([+-]\d{4})?\)/);

    if (!match) {
        throw new Error(`Invalid Dexcom date format: ${dateString}`);
    }

    const timestamp = parseInt(match[1], 10);
    const timezone = match[2];

    if (timezone) {
        // Parse timezone offset (e.g., "-0400" means UTC-4)
        const sign = timezone[0] === '+' ? 1 : -1;
        const hours = parseInt(timezone.slice(1, 3), 10);
        const minutes = parseInt(timezone.slice(3, 5), 10);
        const offsetMinutes = sign * (hours * 60 + minutes);

        // Create date and adjust for timezone
        const date = new Date(timestamp);
        date.setMinutes(date.getMinutes() - offsetMinutes);
        return date;
    }

    return new Date(timestamp);
}
