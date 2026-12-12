# CRAFTORA — Colourful Art, Crafts & Handmade Shopping Store

CRAFTORA is a responsive **frontend-only** shopping website built with React and Vite. It has a colourful marketplace-style layout for paintings, handmade earrings and jewellery, bird art, resin art, clay pottery, crochet, macrame, paper art and DIY craft kits.

## Features

- 10 focused art-and-craft categories and 30 sample products.
- 30 distinct product image assignments: no product photo is reused for another product card.
- Full-width photographic hero carousel, promotional marquee and category browsing.
- Product search, category filtering, sorting and product detail pages.
- Add to Cart, Buy Now, quantity controls, remove item and Wishlist.
- Checkout with editable name, email, phone, address, city, state and PIN fields.
- Demo payment selection, Place Order confirmation and My Orders history.
- About page with brand story and values.
- Contact page with enquiry form and demo contact details.
- Responsive product-card alignment for desktop, tablet and mobile.
- Cart, wishlist, orders and contact enquiries stored in browser `localStorage`.
- No backend, Java, Spring Boot, database, API server or admin dashboard/navigation.

## Run locally

Requirements: Node.js LTS (includes npm).

1. Extract the ZIP.
2. Open the `CRAFTORA` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open the localhost URL printed by Vite (usually http://localhost:5173/).

To create a production build:

```bash
cd frontend
npm run build
```

The build output is written to `frontend/dist/`.

## Push to GitHub

Run these commands from the main `CRAFTORA` folder (the folder containing this README):

```bash
git init
git add .
git commit -m "Create CRAFTORA frontend shopping website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the GitHub username and repository placeholders with your own values. Create an empty GitHub repository first.

## Demo limitations

- This is a frontend demonstration only. Orders, cart, wishlist and contact enquiries are stored only in the current browser's local storage; they are not sent to a server or synced between devices.
- Cash on Delivery is simulated. UPI and card options are demo selections only; no real payment is processed.
- There is no real delivery, tracking, authentication, admin dashboard or secure user/admin separation.
- Product and banner photos are loaded from external image services, so an internet connection is required to display them.
- Contact information on the demo Contact page is placeholder information, not a staffed support channel.

## Project structure

```text
CRAFTORA/
├── README.md
├── .gitignore
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── components/
        ├── context/
        ├── pages/
        ├── App.jsx
        ├── data.js
        ├── main.jsx
        └── styles.css
```


## Homepage and account features
- Full-width photographic homepage hero carousel with previous/next controls and automatic slide rotation.
- Animated promotional marquee below the hero banner.
- Customer Login and Sign up demo at `/login`; profile is stored in browser localStorage.
- This is a frontend-only demonstration. Login is not secure server authentication and does not verify passwords against a backend.

## Run locally
```bash
cd frontend
npm install
npm run dev
```

## Focused product collection
The catalogue is intentionally limited to art and handmade crafts: paintings, handmade earrings, jewellery, bird-themed art, resin creations, clay and pottery, crochet, macrame, paper/origami art and DIY craft kits. General stationery, office and unrelated shopping products are excluded.
