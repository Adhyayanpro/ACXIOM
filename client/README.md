# Event Management System - Frontend

A modern React-based frontend for role-based event management system with Tailwind CSS styling.

## Features

- **Authentication**: Login and registration for different user roles (Admin, Vendor, User)
- **Role-Based Dashboards**: Different layouts and functionality based on user role
- **Responsive Design**: Mobile-friendly with Tailwind CSS
- **Modern UI**: Clean, intuitive interface with smooth interactions
- **Protected Routes**: Route protection based on user authentication and role

## Tech Stack

- React 18 with Hooks
- React Router DOM v6
- Axios for API calls
- Tailwind CSS for styling
- Vite for bundling

## Installation

1. Install dependencies:
```bash
npm install
```

## Running

### Development
```bash
npm run dev
```
Frontend runs on `http://localhost:3000`

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## Project Structure

```
client/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Layout.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/             # React Context
│   │   └── AuthContext.jsx
│   ├── hooks/               # Custom hooks
│   │   └── useAuth.js
│   ├── pages/               # Page components
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   └── UnauthorizedPage.jsx
│   ├── services/            # API service layer
│   │   └── api.js
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Authentication

The app uses JWT tokens stored in localStorage for authentication. All API requests automatically include the token in the Authorization header.

## Default Demo Credentials

- Email: admin@admin.com
- Password: admin123

## Routes

### Public Routes
- `/` - Home page
- `/login` - Login page
- `/register-user` - User registration
- `/register-vendor` - Vendor registration

### Protected Routes
- `/admin` - Admin dashboard (Admin only)
- `/vendor` - Vendor dashboard (Vendor only)
- `/user` - User dashboard (User only)

## License

MIT
