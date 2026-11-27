# MERN Food Delivery

A complete MERN food delivery project with customer storefront, JWT authentication, Stripe Checkout, persistent cart, order history, and an authenticated admin panel.

## Setup

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../admin && npm install
```

Copy `backend/.env.example` to `backend/.env`, and configure MongoDB, JWT, admin, Stripe, and local URLs. Copy `frontend/.env.example` and `admin/.env.example` when custom API URLs are needed.

Run MongoDB, then in separate terminals:

```bash
cd backend && npm run server
cd frontend && npm run dev
cd admin && npm run dev
```

Open the storefront at `http://localhost:5173` and the admin app at `http://localhost:5174` if that port is available. Use a Stripe test card for checkout. Admin food/order routes require the `ADMIN_TOKEN` configured on the backend and entered in the admin panel.
