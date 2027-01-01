# Rushi Foods – WhatsApp ordering storefront

A lightweight, bilingual (English/Tamil), mobile-friendly product catalogue with a cart and WhatsApp order handoff. It uses static HTML/CSS/JavaScript and a JSON catalogue; no database, login or payment gateway is required.

## Before publishing

1. Open `config.js`.
2. Replace `91XXXXXXXXXX` with the complete WhatsApp Business number, digits only. Example format: `919876543210`.
3. Review `data/products.json`: replace sample product names, descriptions, prices, weights and availability with your real details.
4. Replace the supplied product and category images in `assets/` with your own product photographs (update the image paths in `data/products.json` or `index.html`). The homepage hero uses `assets/hero-food-scene.png`.
5. Test the site on a phone and place a test order to your own WhatsApp number.

**Important:** The current products and prices are sample placeholders. Do not publish until checked. The order total is an indicative product subtotal; delivery charges and final availability are confirmed directly with the customer. Customers must press Send in WhatsApp.

## Run locally

Because the browser fetches `data/products.json`, run from a local web server rather than opening `index.html` as a `file://` URL.

With Python installed:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

Alternatively, open the folder in VS Code and use the Live Server extension.

## Free static hosting

### GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In repository Settings → Pages, select Deploy from a branch and choose `main` / root.
3. Save and wait for the site URL.
4. Add a custom domain later if desired.

Netlify or Cloudflare Pages can also host this static site on their free plans, subject to their current usage terms.

## Editing products

Edit `data/products.json`. Each product has:
- `id`: unique product identifier
- `category`: `masala`, `sweets` or `snacks`
- `name` / `description`: English (`en`) and Tamil (`ta`) text
- `image`: path to an image under this project
- `variants`: package size and price in INR
- `active`: set to `false` to hide a product

Prices are in INR. The cart is saved in the customer's browser using localStorage. No customer or order data is stored on a server.

## Limitations of this first version

- WhatsApp order handoff is not an automatic order submission; customer taps Send in WhatsApp.
- There is no online payment, live inventory, admin dashboard, order database or delivery calculation.
- Cart contents stay in that browser/device.
- Do not collect sensitive personal information. Use the customer details only to coordinate fulfilment in WhatsApp.


## Current product catalogue
The catalogue has been updated with the five supplied product photos and prices: Idli Chutney Powder (250 g, ₹110), Curry Leaf Powder (250 g, ₹120), Pirandai Powder (250 g, ₹200), Moringa Leaf Powder (250 g, ₹150), and Pasiparuppu Laddu (6 pieces, ₹110). Update `data/products.json` to change product details or prices.


Homepage refresh: the hero now rotates through three product-led slides every 5.5 seconds, with manual previous/next and dot controls. Product cards use pouch-style pack mockups made from the supplied product label artwork. Replace these mockups with professionally photographed final retail pouches if the actual packaging differs.
