# Seme FC Frontend (seme-fc-frontend)

The official public website and administration platform for **Seme FC** football club and online merchandise store.

## Tech Stack
- **React 19**
- **Vite 6**
- **Tailwind CSS v4** (Modern light football aesthetic with emerald & gold accents)
- **React Router v7**
- **Lucide React Icons**

## Features Implemented
1. **Club Identity & Navigation**
   - Brand crest, badge, and custom football typography (`Cabinet Grotesk` & `Inter`).
   - Sticky navbar with match announcement ticker and active route highlights.
2. **Core Pages**
   - **Home (`/`)**: Hero banner, next matchday spotlight card, latest result strip, squad highlights, store spotlight, news preview, and mini league table.
   - **About (`/about`)**: Club history, mission & vision, "Green Wave" tactical philosophy, leadership team, and Seme Sports Ground (Kombewa) fortress profile.
   - **Squad Roster (`/players`, `/players/:id`)**: Comprehensive player cards, position filtering (Goalkeepers, Defenders, Midfielders, Forwards), full stats (appearances, goals, assists, cards), and individual biographies.
   - **Fixtures & Results (`/fixtures`)**: Filterable schedule (All, Upcoming, Previous Results), scores, match reports, and Man of the Match awards.
   - **Standings (`/standings`)**: Western Regional League table with MP, W, D, L, GF, GA, GD, Pts, and 5-match form pills.
   - **News & Media (`/news`, `/news/:slug`)**: Official announcements, match reports, academy updates, and full article view.
   - **Photo Gallery (`/gallery`)**: High-definition matchday, training, and fan celebrations categorised with hover overlays.
   - **Official Merchandise Store (`/shop`)**: Home & away jerseys, training wear, caps, scarves, and hoodies with size selector and stock tracking.
   - **Shopping Cart & Checkout (`/checkout`)**: Slide-out cart drawer, M-Pesa STK push checkout simulation with Safaricom PIN confirmation callback.
   - **Supporter Registration & Voting (`/supporters`)**: Membership registration with real-time digital membership card generation and Player of the Month voting tally.
   - **Contact & Partnerships (`/contact`)**: Form for sponsorships, youth trials, and general inquiries.
   - **Admin Management Console (`/admin`)**: Login portal (`/login`), overview metrics, squad management, fixture scheduling, store merchandise publishing, and order status tracking.

## Getting Started
```bash
npm install
npm run dev
```
Runs at `http://localhost:5173`.
