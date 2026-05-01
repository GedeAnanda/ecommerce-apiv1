#  Ecommerce API

A RESTful API for an e-commerce application built with Node.js, Express, PostgreSQL, and Prisma ORM. This project implements a complete backend system with authentication, product management, shopping cart, and order processing.

---

##  Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma 5
- **Authentication**: JWT (JSON Web Token)
- **Validation**: Zod
- **Documentation**: Swagger UI (OpenAPI 3.0)

---

##  Features

- 🔐 **Authentication** — Register & login with JWT
- 👥 **Role-based Access Control** — Admin & Customer roles
- 📦 **Product Management** — CRUD operations (Admin only)
- 🗂️ **Category Management** — Organize products by category
- 🛒 **Shopping Cart** — Add, update, remove items
- 📋 **Order Management** — Checkout with automatic stock update
- ✅ **Input Validation** — Request validation using Zod
- 📖 **API Documentation** — Interactive Swagger UI

---

## Database Schema (ERD)

```
User ||--|| Cart : has
User ||--o{ Order : places
Cart ||--o{ CartItem : contains
CartItem }o--|| Product : references
Order ||--o{ OrderItem : contains
OrderItem }o--|| Product : references
Product }o--|| Category : belongs_to
```

---

## Project Structure

```
ecommerce-api/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   ├── product.controller.js
│   │   ├── cart.controller.js
│   │   └── order.controller.js
│   ├── docs/
│   │   └── swagger.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── validate.middleware.js
│   ├── routes/
│   │   ├── auth.route.js
│   │   ├── category.route.js
│   │   ├── product.route.js
│   │   ├── cart.route.js
│   │   └── order.route.js
│   ├── validations/
│   │   ├── auth.validation.js
│   │   ├── product.validation.js
│   │   ├── cart.validation.js
│   │   └── order.validation.js
│   ├── prisma.js
│   └── app.js
├── .env.example
├── .gitignore
└── package.json
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |

### Category
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/categories` | Get all categories | Public |
| POST | `/api/categories` | Create category | Admin |

### Product
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products` | Get all products | Public |
| GET | `/api/products/:id` | Get product by ID | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |

### Cart
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/cart` | Get user cart | Customer |
| POST | `/api/cart` | Add item to cart | Customer |
| PUT | `/api/cart/:id` | Update cart item | Customer |
| DELETE | `/api/cart/:id` | Remove cart item | Customer |

### Order
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/orders/checkout` | Checkout from cart | Customer |
| GET | `/api/orders` | Get user orders | Customer |
| GET | `/api/orders/:id` | Get order detail | Customer |
| PUT | `/api/orders/:id/status` | Update order status | Admin |

---

## Installation & Setup

### Prerequisites
- Node.js v18+
- PostgreSQL

### Steps

**1. Clone the repository**
```bash
git clone https://github.com/username/ecommerce-apiv1.git
cd ecommerce-apiv1
```

**2. Install dependencies**
```bash
npm install
```

**3. Setup environment variables**
```bash
cp .env.example .env
```

Fill in your `.env` file:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/ecommerce_db"
JWT_SECRET="your_jwt_secret"
PORT=3000
```

**4. Run database migrations**
```bash
npx prisma migrate dev
```

**5. Start the server**
```bash
npm run dev
```

**6. Open API Documentation**

Visit `http://localhost:3000/api-docs`

---

## 📖 API Documentation

This project includes interactive API documentation powered by Swagger UI.

After running the server locally, visit:
```
http://localhost:3000/api-docs
```

---

## 🔑 Authentication

This API uses JWT Bearer token authentication.

1. Register or login to get a token
2. Include the token in the `Authorization` header:
```
Authorization: Bearer <your_token>
```

---

## 💡 Key Implementation Details

- **Prisma Transaction** — Checkout process uses `prisma.$transaction` to ensure data consistency. If any operation fails (creating order, updating stock, clearing cart), all changes are rolled back.
- **Role-based Middleware** — `authenticate` middleware verifies JWT token, `authorizeAdmin` middleware checks if user has ADMIN role.
- **Auto Cart Creation** — When a user registers, a cart is automatically created for them.
- **Price Snapshot** — Order items store the price at the time of purchase, so historical orders remain accurate even if product prices change later.

---

## 👨‍💻 Author

**Nanda** — Informatics Engineering Student at Telkom University Bandung
