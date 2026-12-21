# Karma Brothers — Industrial Electrical, Switchgear, Lighting, Networking & CCTV

Official business website for Karma Brothers, serving Indore, Rau, Mhow, Pithampur, Betma, Depalpur, Dhar, Dhamnod and nearby areas in Madhya Pradesh. Contact: +91 81207 02868 / +91 91091 57019 · karmabrothers2024@gmail.com · GSTIN 23HJYPK6834C1ZT.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Included
- Responsive premium storefront
- Category filters and sample product catalogue
- Shopping cart
- Checkout form that sends an order request to WhatsApp (+91 81207 02868)
- Retail and wholesale enquiry links

## Important before accepting real orders
1. Replace sample products, prices and descriptions with the store's actual catalogue.
2. Confirm stock, delivery charges, return policy, GST details and final prices.
3. WhatsApp checkout sends an enquiry/order request; it does not create a confirmed paid order.
4. Online payments are not yet connected. To accept online payments, create a Razorpay merchant account and integrate its Checkout API through a secure backend. Never put secret API keys in `script.js`.
5. For production, add a backend/database, admin login, inventory/order management, privacy policy and terms.

## Deploy
Upload these files to a static host such as GitHub Pages, Netlify or Vercel. For production checkout/payment functionality, deploy a backend as well.


## Operations dashboard (new)
Open `service-inventory.html` to use the light-fitting service and stock inventory dashboard.

### Service management
- Create and edit customer service jobs.
- Capture customer contact, address, service type, visit date and technician.
- Track Requested → Scheduled → In Progress → Completed; Cancelled can be set while editing.

### Inventory management
- Maintain SKU, category, quantity, reorder level, unit cost and selling price.
- Filter low-stock and out-of-stock items.
- Record stock-in and stock-out movements with a quantity check.
- Export product and service records to CSV.

### Demo data and limitations
The dashboard is a browser-only MVP using `localStorage`. Seed records are illustrative and should be replaced with actual business data. Data is local to the browser/device and is not a secure multi-user inventory system. For production, implement a backend API and PostgreSQL database, staff authentication/roles, server-side validation, transactional stock ledger, audit history, backups, and deployment monitoring. The current CSV export is an operational convenience, not a backup strategy.


## Business profile and SEO
- Primary business name: Karma Brothers.
- Service areas: Indore, Rau, Mhow, Pithampur, Betma, Depalpur, Dhar, Dhamnod and nearby areas along the Indore–Dhamnod corridor. Confirm delivery/service availability for each enquiry.
- Main brands: Polycab, Havells, D-Link, CP Plus, ABB, Schneider Electric, Siemens, L&T and Philips.
- Search metadata, canonical URL, Open Graph tags, LocalBusiness structured data, robots.txt and sitemap.xml are maintained in the site root.
- Search engine indexing and rankings are controlled by search engines; submit the sitemap in Google Search Console and verify each eligible business location in Google Business Profile.


## Admin and inventory system (starter)
- Admin page: [Open KARMA BROTHERS Admin](https://karmaprakash97534.github.io/karma-electrical-lighting/admin.html)
- Backend setup and deployment: [backend/README.md](backend/README.md)
- Database schema for Supabase: [backend/schema.sql](backend/schema.sql)

The admin dashboard requires a Supabase project and a separately deployed Node.js backend. It is not live-connected until those owner-controlled setup steps are completed. Sample catalogue entries are not verified stock.
