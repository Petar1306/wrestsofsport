# WrestSofSport

Static demo e-commerce website for a martial arts sportswear brand, built as a university project. Nothing on this site is for sale and no payments are taken.

Tagline: **BUILT FOR THE FIGHT**

## Stack
- HTML5
- CSS3 (mobile-first, custom design system)
- Vanilla JavaScript ES modules
- LocalStorage (cart, newsletter capture)

## Project Structure

```text
wrestsofsport/
├── index.html
├── shop.html
├── product.html
├── cart.html
├── checkout.html
├── about.html
├── contact.html
├── css/
│   ├── main.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── cart.js
│   ├── products.js
│   ├── ui.js
│   └── checkout.js
├── assets/
│   ├── logo/
│   │   ├── logo.svg
│   │   └── logo-white.svg
│   └── images/
│       └── products/   (11 product photos)
└── README.md
```

## Products
All product data lives in `js/products.js` (name, category, image, price, sizes, short and full description, pack contents).

## Features
- Dark-mode only aggressive visual identity.
- Sticky navbar with scroll state and mobile slide-in menu.
- Hero with red diagonal overlays and grain texture.
- Category strip (Wrestling, Boxing, Kickboxing, MMA, Hoodies) with photo thumbnails.
- 11 products with real photos, descriptions, GBP prices and selectable sizes; multi-item packs list their contents.
- Product list and single-product detail pages.
- Full client-side cart logic:
  - `addToCart(productId, size, color, quantity)`
  - `removeFromCart(productId)`
  - `updateQuantity(productId, newQty)`
  - `getCart()`
  - `getCartTotal()`
  - `getCartCount()`
  - `clearCart()`
  - `renderCartPage()`
  - `updateCartBadge()`
- Checkout validation and simulated payment flow.
- Product JSON-LD on `product.html`.

## LocalStorage Keys
- `wss_cart_v2`: cart items and quantities.
- `wss_newsletter_emails`: captured email subscribers.

## Run Locally
1. Open the `WrestSofSport` folder in VS Code.
2. Use a static server (for ES module imports), for example:
   - `python3 -m http.server 8080`
3. Open `http://localhost:8080/index.html`.

## Accessibility and SEO
- Buttons and controls include `aria-label` attributes.
- Product photos include alt text.
- Required meta description, OG tags, and canonical link are added to all pages.

## Deployment
Deploy as a static site to GitHub Pages, Netlify, Vercel static hosting, or any CDN-backed static hosting service.
