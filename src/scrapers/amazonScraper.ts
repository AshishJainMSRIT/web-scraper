import { chromium } from 'playwright';

import { ProductData } from '../models/productData';
import { safeTextContent } from '../utils';

export async function scrapeAmazon(sku: string): Promise<ProductData> {
    const context = await chromium.launchPersistentContext('./amazon-session', {
        headless: false,
    });

    const page = context.pages()[0];

    try {
        const url = `https://www.amazon.com/dp/${sku}`;

        await page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 30000,
        });

        // Debugging: Capture screenshot after page load

        // await page.screenshot({
        //     path: `debug-${sku}.png`,
        //     fullPage: true,
        // });
        // console.log(`Screenshot saved: debug-${sku}.png`);

        const titleLocator = page.locator('span#productTitle');

        await titleLocator.waitFor({
            state: 'visible',
            timeout: 30000,
        });

        const title = await titleLocator.textContent();

        const price = await safeTextContent(
            page.locator('#apex-pricetopay-accessibility-label').first(),
            'price',
            sku,
        );

        const description = await safeTextContent(
            page.locator('#productDescription'),
            'description',
            sku,
        );

        const reviews = await safeTextContent(
            page.locator('#acrCustomerReviewText').first(),
            'reviews',
            sku,
        );

        const rating = await safeTextContent(
            page.locator('#acrPopover').first(),
            'rating',
            sku,
        );

        return {
            sku,
            source: 'Amazon',
            title: title?.trim() || '',
            description: description?.trim() || '',
            price: price?.trim() || '',
            reviews: reviews?.trim() || '',
            rating: rating?.trim() || '',
        };
    } finally {
        await context.close();
    }
}
