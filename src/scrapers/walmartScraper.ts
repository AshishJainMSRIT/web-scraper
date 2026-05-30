import { chromium } from 'playwright';

import { ProductData } from '../models/productData';
import { safeTextContent } from '../utils';

export async function scrapeWalmart(sku: string): Promise<ProductData> {
    const context = await chromium.launchPersistentContext(
        './walmart-session',
        {
            headless: false,
            channel: 'chrome',
        },
    );
    const page = context.pages()[0];

    try {
        const url = `https://www.walmart.com/ip/${sku}`;

        await page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 30000,
        });

        const titleLocator = page.locator('#main-title').first();
        await titleLocator.waitFor({
            state: 'visible',
            timeout: 30000,
        });
        const title = await titleLocator.innerText();

        const description = await safeTextContent(
            page.locator('[data-testid="product-description-content"]'),
            'description',
            sku,
        );

        const price = await safeTextContent(
            page.locator('[itemprop="price"]'),
            'price',
            sku,
        );

        const reviews = await safeTextContent(
            page.locator('a[link-identifier="seeAllReviewsStarRating"]'),
            'reviews',
            sku,
        );

        const ratings = await safeTextContent(
            page
                .locator('#item-review-section span.ld_Ec')
                .filter({hasText: 'out of 5 stars'})
                .first(),
            'rating',
            sku,
        );

        return {
            sku,
            source: 'Walmart',
            title: title?.trim() || '',
            description: description?.trim() || '',
            price: price || '',
            reviews: reviews?.trim() || '',
            rating: ratings?.trim() || '',
        };
    } finally {
        await context.close();
    }
}
