# ShopEasy: E-Commerce Web Application (MERN)

Full-stack online store built for the Thiranex internship task.

## Features
- Product catalog with search, category filter and pagination
- Product detail page, add to cart, cart quantity management (saved in localStorage)
- Checkout with shipping address and payment method (COD / UPI / Card demo)
- User registration and login with JWT authentication
- Role-based access: **user** and **admin**
- Order placement with server-side price validation and stock reduction
- Order tracking for users (Pending, Processing, Shipped, Delivered, Cancelled)
- Admin: add / edit / delete products, view all orders, update order status
- REST APIs backed by MongoDB (Mongoose)

## Tech stack
| Layer    | Tech                                            |
|----------|-------------------------------------------------|
| Frontend | React 18, Vite, React Router, Context API       |
| Backend  | Node.js, Express, JWT, bcryptjs                 |
| Database | MongoDB + Mongoose                              |

## Folder structure
```
ecommerce-mern/
├── server/   (Express API: models, routes, middleware, seed script)
└── client/   (React app: pages, components, context)
```

## Setup

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

### 2. Backend
```bash
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env  (then edit JWT_SECRET)
npm run seed              # inserts demo products + admin and user accounts
npm run dev               # API on http://localhost:5000
```

### 3. Frontend (new terminal)
```bash
cd client
npm install
npm run dev               # App on http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:5000`, so no extra config is needed.

## Demo accounts (created by `npm run seed`)
| Role  | Email          | Password |
|-------|----------------|----------|
| Admin | admin@shop.com | admin123 |
| User  | user@shop.com  | user123  |

New sign-ups always get the `user` role. Admins can only be created through the seed script or directly in the database.

## API reference
| Method | Endpoint                  | Access | Description                         |
|--------|---------------------------|--------|-------------------------------------|
| POST   | /api/auth/register        | Public | Create account                      |
| POST   | /api/auth/login           | Public | Login, returns JWT                  |
| GET    | /api/auth/me              | User   | Current user                        |
| GET    | /api/products             | Public | List (search, category, page, limit)|
| GET    | /api/products/:id         | Public | Single product                      |
| POST   | /api/products             | Admin  | Create product                      |
| PUT    | /api/products/:id         | Admin  | Update product                      |
| DELETE | /api/products/:id         | Admin  | Delete product                      |
| POST   | /api/orders               | User   | Place order                         |
| GET    | /api/orders/mine          | User   | My orders                           |
| GET    | /api/orders               | Admin  | All orders                          |
| PUT    | /api/orders/:id/status    | Admin  | Update order status                 |

Protected routes need the header `Authorization: Bearer <token>`.

## Notes
- Payment is a demo only (no real gateway).
- Order prices are re-read from the database on the server, so the client cannot change them.
- Stock is checked and reduced when an order is placed.
