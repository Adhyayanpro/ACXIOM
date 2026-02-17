# Event Management System - Backend

A modern, optimized Node.js backend for role-based event management with MongoDB.

## Features

- **Authentication**: JWT-based with secure password hashing
- **Role-Based Access Control**: Admin, Vendor, and User roles
- **Product Management**: CRUD operations with availability status
- **Shopping Cart**: Add, update, and manage items
- **Order Management**: Complete order lifecycle
- **Membership Management**: Vendor membership with duration options
- **Guest Management**: User guest list management
- **Transaction Tracking**: Complete payment and transaction history

## Tech Stack

- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password security

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file based on `.env.example`:
```
MONGO_URI=mongodb://localhost:27017/acxiom_management
JWT_SECRET=your_secure_key_here
PORT=5000
NODE_ENV=development
```

3. Seed the default admin user:
```bash
npm run seed
```

## Running

```bash
npm run dev      # Development with nodemon
npm start        # Production
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (protected)

### Users (Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Vendors (Admin only)
- `GET /api/vendors` - Get all vendors
- `POST /api/vendors` - Create vendor
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor

### Products
- `GET /api/products` - Get all products (public)
- `GET /api/products/:id` - Get product details (public)
- `POST /api/products` - Create product (vendor)
- `PUT /api/products/:id` - Update product (vendor)
- `PUT /api/products/:id/status` - Update product status (vendor)
- `DELETE /api/products/:id` - Delete product (vendor)

### Cart
- `GET /api/cart` - Get cart (user)
- `POST /api/cart` - Add item (user)
- `PUT /api/cart/:itemId` - Update cart item (user)
- `DELETE /api/cart/:itemId` - Remove item (user)

### Orders
- `GET /api/orders` - Get user/vendor orders
- `POST /api/orders` - Create order (user)
- `PUT /api/orders/:id/cancel` - Cancel order

### Guests
- `GET /api/guests` - Get guests (user)
- `POST /api/guests` - Add guest (user)
- `PUT /api/guests/:id` - Update guest (user)
- `DELETE /api/guests/:id` - Delete guest (user)

### Memberships (Admin only)
- `GET /api/memberships` - Get all memberships
- `POST /api/memberships` - Create membership
- `PUT /api/memberships/:id/extend` - Extend membership
- `PUT /api/memberships/:id/cancel` - Cancel membership

### Transactions (Admin/Vendor)
- `GET /api/transactions` - Get transactions (admin)
- `GET /api/transactions/vendor` - Get vendor transactions

## Default Admin Credentials

- Email: admin@admin.com
- Password: admin123

## Project Structure

```
server/
├── config/          # Database configuration
├── controllers/     # Route controllers
├── middleware/      # Authentication & error handling
├── models/          # Mongoose schemas
├── routes/          # API routes
├── scripts/         # Utility scripts
├── utils/           # Helper functions
└── server.js        # Main server file
```

## License

MIT
