# Karma Electrical & Lighting website

A responsive storefront starter for Karma Electrical & Lighting, Dhamnod, Madhya Pradesh.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Included
- Responsive premium storefront
- Category filters and sample product catalogue
- Shopping cart
- Checkout form that sends an order request to WhatsApp (+91 62320 87158)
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
