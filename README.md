# Trade Me Redesign: Home & Living

A full-stack redesign of Trade Me's Marketplace Home & Living pages, with a React front end and an Express + MongoDB API. Built as a team project as part of Mission Ready, 2026. Not affiliated with or endorsed by Trade Me; all bids, purchases and offers are simulated.

This is my fork of the team repo [xeraider/trademe-redesign](https://github.com/xeraider/trademe-redesign), which has the full API reference and contributor guide.

## Features

- Home & Living category page with search, search suggestions and category overlays
- Listings browse and detail pages with a photo viewer, live auction countdown and similar listings
- Simulated bidding, Buy Now and Make an Offer, using MongoDB transactions so simultaneous actions stay consistent
- Watchlist, and a compare tray for viewing listings side by side
- Accounts with hashed passwords (bcryptjs) and sessions stored in MongoDB

## Tech stack

- **Front end:** React 19, React Router 7, Vite, CSS Modules with shared design tokens
- **Back end:** Node.js, Express 5, Mongoose, express-session, connect-mongo, bcryptjs
- **Database:** MongoDB (run as a replica set, as bidding and purchasing use transactions)
- **Hosting:** back end on Render
- **Tooling:** Oxlint, Husky, concurrently, node:test

## Getting started

You need Node.js and MongoDB Community Server running as a replica set.

```bash
git clone https://github.com/Danleinadzmission/trademe-redesign.git
cd trademe-redesign
npm install
cp .env.example .env
```

Fill in `.env`:

```
MONGODB_URI=
PORT=
SESSION_SECRET=
TEST_USER_PASSWORD=
```

Then seed the database and start the front end and API together:

```bash
npm run seed
npm run dev:all
```

The front end runs on http://localhost:5173 and the API on the port in `.env` (5000 by default).

## Usage

Browse Home & Living, search for items, open a listing to bid or make an offer, and add listings to your watchlist or the compare tray. Sign in with the test user created by `npm run seed`, or create an account.

![Screenshot of the Home & Living page](docs/screenshot.png)
<!-- TODO: add a screenshot at docs/screenshot.png -->

## My role

Built the Home & Living pages, search, overlays and the `/api/home-living` endpoint, plus shared components and back-end structure; deployed the app on Render.

## Team / credits

| Member | Feature |
| --- | --- |
| Daniel Overton | Home & Living, search, overlays (`/api/home-living`) |
| Sanzhar Kazhenov | Listings (`/api/listings`) |
| Janitha ([xeraider](https://github.com/xeraider)) | Comparisons (`/api/compare`) |
| Tim Carter | Homepage and login (`/api/auth`) |
