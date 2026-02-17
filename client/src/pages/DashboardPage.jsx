import React from 'react';
import { Navbar } from '../components/Navbar';
import { Layout } from '../components/Layout';
import { useAuth } from '../hooks/useAuth';

export const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">
          {user?.role.charAt(0).toUpperCase() + user?.role.slice(1)} Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card">
            <h3 className="text-lg font-semibold mb-2">User</h3>
            <p className="text-2xl font-bold text-blue-600">{user?.name}</p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <p className="text-sm text-gray-600">{user?.email}</p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-2">Role</h3>
            <p className="text-lg font-semibold capitalize text-blue-600">
              {user?.role}
            </p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Quick Start</h2>
          <p className="text-gray-600 mb-4">
            Welcome to your dashboard! Use the sidebar menu to navigate to
            different sections based on your role.
          </p>
          {user?.role === 'admin' && (
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Manage users and vendors</li>
              <li>View and manage memberships</li>
              <li>Monitor all transactions</li>
            </ul>
          )}
          {user?.role === 'vendor' && (
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Add and manage your products</li>
              <li>View customer orders</li>
              <li>Track your transactions</li>
            </ul>
          )}
          {user?.role === 'user' && (
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Browse vendors and products</li>
              <li>Manage your shopping cart</li>
              <li>Checkout and place orders</li>
              <li>Manage your guest list</li>
            </ul>
          )}
        </div>
      </div>
    </Layout>
  );
};
