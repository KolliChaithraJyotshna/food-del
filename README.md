# Food Delivery — MERN application

A complete food-ordering application based on the GreatStack React + Node/Express + MongoDB tutorial. It contains a customer storefront (`frontend`), REST API (`backend`), and menu/order administration UI (`admin`).

## Features

- Browse and filter the menu, manage a cart, and register/sign in.
- Authenticated cart persistence and checkout with server-calculated prices.
- Stripe Checkout integration, payment verification against Stripe, and order history data.
- Admin menu management and order-status management.
- Uploads served from the backend, API health endpoint, configurable origins and environment-based settings.

## Requirements

Node.js 20.19+ (or 22.12+), npm, MongoDB, and a Stripe account/test secret key for checkout.

## Setup

Install dependencies in each app directory:

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../admin && npm install
```

Create `backend/.env` (never commit secrets):

```dotenv
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/food-delivery
JWT_SECRET=replace-with-a-long-random-secret
STRIPE_SECRET_KEY=sk_test_your_key
CURRENCY=usd
DELIVERY_CHARGE=2
FRONTEND_URL=http://localhost:5173
CLIENT_ORIGINS=http://localhost:5173,http://localhost:5174
```

For both Vite apps, optionally configure `.env`:

```dotenv
VITE_API_URL=http://localhost:4000
```

Start MongoDB, then run each application in its own terminal:

```bash
cd backend && npm run server
cd frontend && npm run dev
cd admin && npm run dev
```

The storefront defaults to port 5173 and the admin app to Vite's next available port (typically 5174). Add the actual frontend URL to `FRONTEND_URL` and `CLIENT_ORIGINS` if it differs. Use Stripe test card `4242 4242 4242 4242` with a future expiry and any CVC when testing checkout.

## API overview

- `GET /api/health`
- `GET /api/food/list`, `POST /api/food/add`, `POST /api/food/remove`
- `POST /api/user/register`, `POST /api/user/login`
- `POST /api/cart/add`, `/remove`, `/get` (JWT required)
- `POST /api/order/place`, `/verify`, `/userorders` (JWT required)
- `GET /api/order/list`, `POST /api/order/status` (admin interface)

Payment confirmation is verified using the Stripe Checkout Session on the server. The amount received from the browser is not used to calculate the charge; each item and price is reloaded from MongoDB.

## Project layout

```text
admin/     React/Vite menu and order administration
backend/   Express API, MongoDB models, authentication, Stripe, uploads
frontend/  React/Vite customer storefront
```
