import { createObjectCsvWriter } from 'csv-writer';

export const csvWriter = createObjectCsvWriter({
    path: 'product_data.csv',
    header: [
        {id: 'sku', title: 'SKU'},
        {id: 'source', title: 'Source'},
        {id: 'title', title: 'Title'},
        {id: 'description', title: 'Description'},
        {id: 'price', title: 'Price'},
        {id: 'reviews', title: 'Number of Reviews'},
        {id: 'rating', title: 'Rating'},
    ],
    append: false,
});
