# Mini E-Commerce FullStack

A beginner-friendly mini e-commerce store built with React, Vite, Node.js, and Express.

## Project Overview

This full stack project contains:
- `frontend/` — React app using Vite, responsive CSS, product browsing, search, filter, cart, and checkout.
- `backend/` — Express server with REST API endpoints, CORS enabled, and JSON data storage.

## Features

- Product listing
- Search and filter by category
- Shopping cart with add, update, remove actions
- Checkout form with order submission
- Loading and error states
- Simple responsive UI

## Installation

From the project root:

```bash
npm run install-all
```

Or install separately:

```bash
cd backend
npm install
cd ../frontend
npm install
```

## Running the Backend

```bash
cd backend
npm run dev
```

The backend runs on `http://localhost:5000`.

## Running the Frontend

```bash
cd frontend
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## API Endpoints

### Products
- `GET /api/products` — returns all products
- `GET /api/products/:id` — returns a single product

### Cart
- `GET /api/cart` — returns cart items
- `POST /api/cart` — add product to cart
- `PUT /api/cart/:id` — update cart item quantity
- `DELETE /api/cart/:id` — remove item from cart

### Orders
- `POST /api/orders` — submit checkout order

## Project Structure

```
Mini-Ecommerce-FullStack/
  backend/
    controllers/
    data/
    routes/
    server.js
    package.json
  frontend/
    src/
      components/
      pages/
      services/
      styles/
      App.jsx
      main.jsx
    package.json
  README.md
  package.json
  .gitignore
```

## Notes

- Data is stored in JSON files under `backend/data/`.
- The frontend uses the Fetch API to communicate with the backend.
- No Tailwind; styles are written in plain CSS.
