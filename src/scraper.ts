import fs from 'fs';

import { csvWriter } from './csvWriter/csv';
import { ProductData } from './models/productData';
import { SKUItem } from './models/skuItem';
import { scrapeAmazon } from './scrapers/amazonScraper';
import { scrapeWalmart } from './scrapers/walmartScraper';
import { logError, withRetry } from './utils';

async function main() {
    const rawData = fs.readFileSync('skus.json', 'utf-8');

    const parsedData = JSON.parse(rawData);

    const skus: SKUItem[] = parsedData.skus;

    const results: ProductData[] = [];

    for (const skuItem of skus) {
        try {
            let product: ProductData;

            if (skuItem.Type === 'Amazon') {
                // product = await scrapeAmazon(skuItem.SKU);
                product = await withRetry(async () => {
                    return await scrapeAmazon(skuItem.SKU);
                });
            } else {
                product = await withRetry(async () => {
                    return await scrapeWalmart(skuItem.SKU);
                });
            }

            results.push(product);
        } catch (error) {
            logError(`Failed for ${skuItem.Type} SKU ${skuItem.SKU}: ${error}`);
        }
    }

    await csvWriter.writeRecords(results);

    console.log('Scraping completed.');
}

main();
