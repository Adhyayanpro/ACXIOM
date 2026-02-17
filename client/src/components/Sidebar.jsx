import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Sidebar = () => {
  const { user } = useAuth();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { label: 'Dashboard', path: '/admin' },
          { label: 'Memberships', path: '/admin/memberships' },
          { label: 'Users', path: '/admin/users' },
          { label: 'Vendors', path: '/admin/vendors' },
          { label: 'Transactions', path: '/admin/transactions' },
        ];
      case 'vendor':
        return [
          { label: 'Dashboard', path: '/vendor' },
          { label: 'Products', path: '/vendor/products' },
          { label: 'Add Product', path: '/vendor/add-product' },
          { label: 'Orders', path: '/vendor/orders' },
        ];
      case 'user':
        return [
          { label: 'Dashboard', path: '/user' },
          { label: 'Browse Vendors', path: '/user/vendors' },
          { label: 'Cart', path: '/user/cart' },
          { label: 'Orders', path: '/user/orders' },
          { label: 'Guests', path: '/user/guests' },
        ];
      default:
        return [];
    }
  };

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-4 hidden md:block">
      <h2 className="text-xl font-bold mb-8">Menu</h2>
      <nav className="space-y-2">
        {getMenuItems().map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="block px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};
