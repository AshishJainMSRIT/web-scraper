# Web Scrapper — Quick Start

Prerequisites: Node.js (>=16) and npm installed.

Install and run (from project root):

1. Install dependencies:

    npm install

2. Install Playwright browsers (required for `playwright`):

    npx playwright install

3. Build the project:

    npm run build

4. Run command:

   npm run start

## Notes  

1) Set the zip code when the browser start during execution, for example 60606 for  Chicago, Illinois. It is just one time operation as it store this in session data. This is requried as Amazon show prices based of zip code, if zip is not provided, prices will not be fetched.
2) The CSV generator is generating a new CSV on every run, if we want to append the data at the end to first run then change the `src/csvWriter/csv.ts` file to make `append: true`. Keep note, if we make it append from start then it will not have headers in the csv file.

### Assumptions made during development

- In the instructions section of the assignment, it is mentioend to fetch
    **Price**
    **Title**
    **Description**
    **Number of Reviews**
  But in the output csv file, it is mentioned:
    SKU
    Source (Amazon/Walmart)
    Title
    Description
    Price
    Number of Reviews and rating
  So, I have fetched rating as well in the output csv in the separate column.

### Known limitations

- In the Amazon Scraper, it is fetching the rating as `4.2    4.2 out of 5 stars` which is not the properly extracted data from Amazon, but I didn't find any better approach yet.
