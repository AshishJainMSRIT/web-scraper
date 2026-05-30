import fs from 'fs';
import { Locator } from 'playwright';

export function logError(message: string): void {
    fs.appendFileSync(
        'errors.log',
        `${new Date().toISOString()} - ${message}\n`,
    );
}

export async function safeTextContent(
    locator: Locator,
    fieldName: string,
    sku: string,
): Promise<string> {
    try {
        await locator.waitFor({
            state: 'attached',
            timeout: 10000,
        });

        const text = await locator.textContent();

        return text?.trim() || '';
    } catch (error) {
        console.error(`Failed to fetch ${fieldName} for SKU ${sku}`);
        logError(`Failed to fetch ${fieldName} for SKU ${sku}: ${error}`);
        return '';
    }
}

export async function withRetry<T>(
    fn: () => Promise<T>,
    retries = 3,
    delayMs = 1000,
): Promise<T> {
    let lastError: any;

    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;
            console.error(`Retry ${i + 1}/${retries} failed:`, err);
            logError(`Retry ${i + 1}/${retries} failed: ${err}`);
            await new Promise((res) => setTimeout(res, delayMs * (i + 1)));
        }
    }

    throw lastError;
}
