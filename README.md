# FORMA. Furniture & Interiors

A frontend-only digital showroom built with Next.js App Router and local TypeScript data. Browse by room and collection, explore concept projects and offers, and prepare a quotation with a PDF, print view, or WhatsApp handoff.

## Run locally

    npm ci --legacy-peer-deps
    npm run dev

Open http://localhost:3000.

    npm run lint
    npm run typecheck
    npm run build
    npm start

Edit the company settings in src/app/data.ts before using the site with customers. Set phone and whatsapp to your own international numbers. With no WhatsApp number configured, the app opens WhatsApp’s recipient chooser. Quotation contents, wishlist and comparison selections are saved in the current browser.

Product details, prices, stock and projects are demonstration data. Imagery is AI-generated and some photographs represent a product family. All catalog and collection counts come from the local inventory.
