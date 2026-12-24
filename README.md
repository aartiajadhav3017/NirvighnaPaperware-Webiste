# Nirvighna Paperware

## Local development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`. Open the URL printed by Vite. On Windows, use npm.cmd if PowerShell blocks npm.ps1.

Run `npm run build` to create dist and `npm run preview` to serve it locally. Run `npm test` after building to check the production output in Microsoft Edge at three viewport widths. Install Edge if needed. Tests use port 4182, mock Google Maps and intercept quotation links without sending messages.

## Content and launch checks

- Edit src/data/business.js for phone numbers, address and contact person. The first number receives WhatsApp enquiries. The current form accepts ten Indian digits with an optional +91 prefix. Customers must send their message inside WhatsApp. No enquiries are stored on the site.
- Update the covers and examples in src/data/products.js to change the square WebP photos in public/images/products. Photos represent designs and do not confirm sizes. The About section uses assortment.webp. The homepage banner uses the same assortment photo. Cups still use an illustration. Options sharing an image appear on one card. The replaceable logo mark is src/assets/mark.svg.
- The contact map and directions search the supplied address. Confirm the exact entrance with the owner and replace the search and directions URLs in src/pages/Info.jsx and src/data/business.js with verified Google Maps links before relying on precise navigation.
- Confirm both telephone links, the live map and WhatsApp handoff on a phone before launch.

## Vercel

Import this project into Vercel using the Vite preset and Node.js 24. Use the project root, build command `npm run build` and output directory `dist`. vercel.json handles direct visits to each React route.

Set `VITE_SITE_URL` to the full public HTTPS origin before building for a custom domain. Otherwise the build uses Vercel's production host, then the deployment host, then localhost for local builds. Rebuild after changing domains. Check /robots.txt and /sitemap.xml on the deployed domain. The build also writes the Open Graph URLs and LocalBusiness data into index.html.
