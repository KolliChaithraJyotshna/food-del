# 🍔 MERN Food Delivery Application

A full-stack MERN food delivery web application with a customer storefront and a separate admin dashboard. It includes account authentication, menu browsing, cart management, checkout, Stripe payments, order history, food management, and order-status updates.

> **Project status:** Under active development.

## Features

### Customer Storefront

- Browse and filter food items by category
- Register and sign in with JWT authentication
- Add, update, and remove items in the cart
- Place orders with delivery details
- Complete checkout through Stripe
- View order history and order status
- Responsive navigation and food listings

### Admin Dashboard

- Add food items with uploaded images
- Remove existing food items
- View all customer orders
- Update order status
- Protected admin routes

### Backend

- RESTful Express API
- MongoDB and Mongoose models
- Password hashing with bcrypt
- JWT authentication
- Multer image uploads
- Stripe Checkout sessions
- CORS configuration for multiple frontend origins

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Axios |
| Admin Panel | React 19, Vite, React Router, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcrypt |
| Payments | Stripe Checkout |
| Image Uploads | Multer |

## Project Structure

```text
food-del/
├── frontend/     # Customer storefront
├── admin/        # Admin dashboard
├── backend/      # Express REST API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── uploads/
└── README.md
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB, using a local instance or MongoDB Atlas
- A Stripe account and test secret key

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/KolliChaithraJyotshna/food-del.git
cd food-del
```

### 2. Configure environment variables

Create the backend environment file:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with your values:

```dotenv
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/food-delivery
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_TOKEN=replace-with-a-different-long-random-admin-secret
STRIPE_SECRET_KEY=sk_test_your_stripe_secret
CURRENCY=usd
DELIVERY_CHARGE=2
FRONTEND_URL=http://localhost:5173
CLIENT_ORIGINS=http://localhost:5173,http://localhost:5174
```

For hosted MongoDB, set `MONGODB_URI` to your MongoDB Atlas connection string.

The frontend and admin applications also provide `.env.example` files. Create `.env` files when the API URL differs from the default:

```bash
cp frontend/.env.example frontend/.env
cp admin/.env.example admin/.env
```

### 3. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../admin && npm install
```

### 4. Start the applications

Start MongoDB, then run each application in a separate terminal.

```bash
cd backend
npm run server
```

```bash
cd frontend
npm run dev
```

```bash
cd admin
npm run dev
```

The default local URLs are:

- Storefront: `http://localhost:5173`
- Admin dashboard: `http://localhost:5174` if available
- API: `http://localhost:4000`

## Stripe Testing

Use a Stripe test card while placing an order. Never commit real Stripe secret keys or other credentials. Consult Stripe's official test card documentation for the current test card numbers.

## Available Scripts

### Backend

```bash
npm run server  # Start with nodemon
npm start       # Start with Node.js
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Admin

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Security Notes

- Replace every example secret in `.env` with strong, independently generated values.
- Never commit `.env` files or Stripe keys.
- Keep `ADMIN_TOKEN` separate from `JWT_SECRET`.
- Restrict MongoDB Atlas IP access and database users to the minimum required permissions.
- Rotate exposed credentials immediately.

## Production Deployment

Before production deployment:

1. Create a hosted MongoDB database.
2. Add production environment variables to each hosting platform.
3. Set Stripe to the appropriate mode and configure secure keys.
4. Set `FRONTEND_URL` and `CLIENT_ORIGINS` to deployed frontend URLs.
5. Update frontend and admin API URL environment variables.
6. Build and test all three applications.
7. Enforce HTTPS and configure CORS using the final domains.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run the available lint/build checks.
5. Open a pull request with a clear description.

## Author

**Kolli Chaithra Jyotshna**

- GitHub: [@KolliChaithraJyotshna](https://github.com/KolliChaithraJyotshna)

## License

No license has currently been specified. Until a license is added, the repository should be treated as all rights reserved by default.
