# Ecomm

A deploy-ready full stack e-commerce app built with MongoDB, Express, React, and Node.

## Features

- Product catalog with search, category filters, sorting, featured products, and product detail pages
- JWT authentication with register, login, profile update, protected routes, and admin roles
- Cart persisted in local storage
- Checkout flow with server-side order totals, tax, shipping, and stock validation
- Order details, user order history, payment status, and delivery status
- Product reviews
- Admin product create, edit, delete, and inventory management
- Admin order dashboard with delivery updates
- Optional Stripe payment intent endpoint for real card collection integration
- Production server serves the built React app from Express
- Dockerfile and Render blueprint included

## Tech Stack

- Frontend: React, React Router, Vite
- Backend: Node, Express, Mongoose
- Database: MongoDB Atlas or local MongoDB
- Auth: JWT and bcrypt
- Payments: optional Stripe server endpoint

## Local Setup

1. Install dependencies:

```bash
npm run install-all
```

2. Create the server environment file:

```bash
cp server/.env.example server/.env
```

Set `MONGO_URI` and `JWT_SECRET` in `server/.env`.

3. Optional: seed demo data:

```bash
npm run seed
```

Demo accounts after seeding:

- Admin: `admin@example.com` / `password123`
- User: `demo@example.com` / `password123`

4. Start development servers:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Production Build

```bash
npm run install-all
npm run build
NODE_ENV=production npm start
```

In production, Express serves `client/dist` and all API routes from the same host.

## Environment Variables

Server variables:

- `NODE_ENV`: `development` or `production`
- `PORT`: defaults to `5000`
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: long random signing secret
- `JWT_EXPIRES_IN`: default `30d`
- `CLIENT_URL`: comma-separated allowed frontend origins for CORS
- `STRIPE_SECRET_KEY`: optional, required only for `/api/payments/create-intent`

Client variables:

- `VITE_API_URL`: API origin in development, for example `http://localhost:5000`. Leave unset in production when Express serves the app and API from the same domain.

## Deploy To Render

1. Push this project to GitHub.
2. Create a MongoDB Atlas cluster and copy the connection string.
3. In Render, create a new Blueprint from this repo or use `render.yaml`.
4. Set `MONGO_URI`.
5. Update `CLIENT_URL` to the deployed Render URL if the service name changes.
6. Deploy.
7. Run the seed command once from the Render shell if you want demo products:

```bash
npm run seed
```

## Docker

Build and run:

```bash
docker build -t ecomm .
docker run -p 5000:5000 --env-file server/.env ecomm
```

Open `http://localhost:5000`.

## API Overview

- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `GET /api/products`
- `GET /api/products/featured`
- `GET /api/products/:id`
- `POST /api/products` admin
- `PUT /api/products/:id` admin
- `DELETE /api/products/:id` admin
- `POST /api/products/:id/reviews`
- `POST /api/orders`
- `GET /api/orders/mine`
- `GET /api/orders/:id`
- `PUT /api/orders/:id/pay`
- `GET /api/orders` admin
- `PUT /api/orders/:id/deliver` admin
- `POST /api/payments/create-intent`
