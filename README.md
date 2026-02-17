# 🍺 b-group.de — Restaurant Tracker

A cozy, dark-themed web app for the **B-Group** to track restaurant visits, beers, participants, and ratings.

## Features

- 📋 **Restaurant Archive** — list of all visited restaurants with search & sorting
- ⭐ **1–5 Star Ratings** — per-member ratings for Atmosphere, Food, and Drinks
- 🍺 **Beer Tracking** — log all beers available at each restaurant
- 👥 **Participant Tracking** — record who attended each visit
- 📝 **Notes** — free-text impressions and highlights
- 💾 **JSON-based storage** — all data persists in browser `localStorage` (no server needed)

## Tech Stack

- **Vue.js 3** (Composition API)
- **Vue Router 4** (hash-based routing)
- **Vite** (dev server & build tool)
- **localStorage** for data persistence

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Deployment

Since this is a fully static app, you can deploy it anywhere:

- **GitHub Pages**: `npm run build` → push `dist/` folder
- **Netlify / Vercel**: connect repo, set build command to `npm run build`, publish dir to `dist`
- **Any web host**: upload the contents of `dist/`

> **Note:** Data is stored in each user's browser `localStorage`. For shared data across devices, a backend (e.g. Supabase or Firebase) would be needed.

## Project Structure

```
b-group.de/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js              # App entry + router setup
    ├── App.vue              # Root layout + global styles
    ├── store.js             # Data layer (localStorage)
    ├── components/
    │   ├── StarRating.vue   # Reusable star rating widget
    │   └── RestaurantForm.vue # Shared add/edit form
    └── views/
        ├── HomeView.vue         # Restaurant list
        ├── RestaurantView.vue   # Restaurant detail
        ├── AddRestaurantView.vue
        └── EditRestaurantView.vue
```

## Members

Members are stored in `localStorage` and can be added directly from the "Add Visit" form. Default members: Alex, Ben, Chris, Dana, Emil.

## License

Private project — B-Group internal use only. 🍻
