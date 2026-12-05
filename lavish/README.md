# The Lavish Restaurant — website

React + Vite site for The Lavish Restaurant, 7 Hills Rd, Jyothinagar, Karimnagar.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Edit content
All text, menu, photos, hours and links live in **`src/data/restaurant.js`**.
Items marked `TODO` are placeholders to replace before launch:
- Menu dishes and prices (`price: null` shows "Ask our team")
- Photos (stock stand-ins; put real photos in `public/images/`)
- Google review quotes (the quote block stays hidden until you add real ones)
- Social links (hidden while empty)
- Confirm 088219 55955 is on WhatsApp
- Replace `https://www.example.com/` in `index.html`, `public/robots.txt`, `public/sitemap.xml` with your domain

## Deploy
Netlify settings are in `netlify.toml` (build `npm run build`, publish `dist`).
