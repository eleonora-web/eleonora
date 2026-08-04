# ELEONORA — Backend API

Node.js + Express + MongoDB. Handles products, orders, and login/register
for the ELEONORA storefront. Designed to run on free tiers end to end.

## Why these choices

- **Node/Express** — same language as the React frontend, nothing new to learn.
- **MongoDB Atlas** (not a self-hosted database) — free tier, no server to
  maintain, works well with product/order-shaped data.
- **Cloudinary** for product photos — Render/Railway's free tiers wipe the
  disk on every redeploy, so photos saved locally would disappear. Cloudinary
  keeps them and also resizes/optimizes automatically.
- **Payment: cash-on-delivery / bank-transfer only, for now.** Real card
  processing (Stripe, or a Georgian bank's gateway like TBC/BOG) needs a
  registered business and a compliance review — that's a bigger step than
  "add a package." Orders save with `paymentMethod: 'cash_on_delivery'` today;
  swap in a real processor once the business side is ready — nothing else
  in the codebase needs to change, the Order model already has a `card`
  option waiting.

## 1. Local setup

```bash
cd eleonora-backend
npm install
cp .env.example .env
```

You need two accounts before `.env` will work — both free, no credit card:

### MongoDB Atlas (database)
1. https://www.mongodb.com/cloud/atlas/register
2. Create a free **M0** cluster
3. Database Access → add a user (username/password)
4. Network Access → Add IP Address → **Allow access from anywhere** (0.0.0.0/0) — fine for a small store, tighten later if you want
5. Connect → Drivers → copy the connection string → paste into `.env` as `MONGODB_URI`, replacing `<password>` with your real one

### Cloudinary (product photos)
1. https://cloudinary.com/users/register/free
2. Dashboard shows **Cloud name**, **API Key**, **API Secret** — copy all three into `.env`

### Generate JWT_SECRET
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Paste the output into `.env` as `JWT_SECRET`.

### Run it
```bash
npm run dev
```
Should print `ELEONORA API running on port 5000`. Test it:
```bash
curl http://localhost:5000/api/health
```

## 2. Load starter products + create your admin login

```bash
# in .env, set:
# SEED_ADMIN_EMAIL=you@example.com
# SEED_ADMIN_PASSWORD=pick-a-real-password

npm run seed
```

This loads the four starter products and creates your first admin user.
**After it runs once, blank out `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` in `.env`** —
running seed again would otherwise re-insert products.

## 3. Connect the frontend

In `eleonora-site/.env` (create it from `.env.example`):
```
VITE_API_BASE_URL=http://localhost:5000/api
```
Then follow the frontend wiring steps — see the note in the main chat reply
for exactly which files change.

## 4. Deploy for real (free tier)

**Backend → Render**
1. Push `eleonora-backend/` to its own GitHub repo
2. https://render.com → New → Web Service → connect the repo
3. Build command: `npm install` · Start command: `npm start`
4. Add every variable from your `.env` under Render's "Environment" tab
   (use your **production** Mongo/Cloudinary values, and set `CORS_ORIGIN`
   to your Vercel URL once you have it — step below)
5. Deploy — Render gives you a URL like `https://eleonora-api.onrender.com`

**Frontend → Vercel**
1. Push `eleonora-site/` to its own GitHub repo
2. https://vercel.com → New Project → import the repo (it auto-detects Vite)
3. Add environment variable `VITE_API_BASE_URL` = `https://eleonora-api.onrender.com/api`
4. Deploy — Vercel gives you a URL like `https://eleonora.vercel.app`

**Then go back to Render** and set `CORS_ORIGIN` to that Vercel URL (comma-separate
with `http://localhost:5173` if you still want local dev to work against
production data), and redeploy the backend once.

Render's free tier sleeps after inactivity — the first request after a
quiet period takes ~30–50 seconds to wake up. That's normal, not a bug.

## API reference (quick)

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/register | — | create account |
| POST | /api/auth/login | — | get a token |
| GET | /api/auth/me | Bearer | current user |
| GET | /api/products | — | list (supports `?category=`, `?q=`) |
| GET | /api/products/:id | — | one product |
| POST | /api/products | admin | create |
| PUT | /api/products/:id | admin | update |
| DELETE | /api/products/:id | admin | delete |
| POST | /api/upload | admin | upload one image → `{ url }` |
| POST | /api/orders | optional | create order (guest checkout allowed) |
| GET | /api/orders/mine | Bearer | my orders |
| GET | /api/orders | admin | all orders |
| PATCH | /api/orders/:id/status | admin | update order status |
