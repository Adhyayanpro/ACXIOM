# Event Management System

A complete MERN stack application with role-based access control for managing events, vendors, products, and orders.

## 🎯 Features

- **Role-Based Access Control**: Admin, Vendor, and User roles
- **JWT Authentication**: Secure with bcryptjs password hashing
- **Admin**: Manage users, vendors, memberships, and transactions
- **Vendor**: Manage products and view orders
- **User**: Browse vendors, shopping cart, orders, and guest management

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React 18, React Router, Axios, Tailwind CSS, Vite
- **Security**: JWT, bcryptjs

## 🚀 Quick Start

### Backend Setup
```bash
cd server
npm install
npm run seed    # Creates admin user
npm run dev     # Runs on port 5000
```

Create `.env`:
```
MONGO_URI=mongodb://localhost:27017/event_management
JWT_SECRET=your_secret_key
PORT=5000
```

### Frontend Setup
```bash
cd client
npm install
npm run dev     # Runs on port 3000
```

## 👤 Default Credentials
- **Email**: admin@admin.com
- **Password**: admin123

## 📚 Key API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register user |
| `/api/auth/login` | POST | Login |
| `/api/products` | GET | Get all products |
| `/api/cart` | GET/POST | Cart operations |
| `/api/orders` | GET/POST | Order management |
| `/api/users` | GET/POST | Admin: User management |
| `/api/memberships` | GET/POST | Admin: Memberships |
| `/api/transactions` | GET | Admin: Transactions |

## 📁 Project Structure

```
event-management/
├── server/          # Node.js + Express + MongoDB
│   ├── config/      # Database config
│   ├── controllers/ # Business logic
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   └── server.js    # Entry point
└── client/          # React + Tailwind
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   └── services/
    └── package.json
```

## 📄 License

MIT

