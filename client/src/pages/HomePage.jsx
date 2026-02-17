import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';

export const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Welcome to Event Management</h1>
          <p className="text-xl text-gray-600">
            Role-Based Event Management System
          </p>
        </div>

        {user ? (
          <div className="card max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}!</h2>
            <p className="text-gray-600 mb-4">Role: <span className="font-semibold capitalize">{user.role}</span></p>

            <div className="space-y-2">
              {user.role === 'admin' && (
                <Link to="/admin" className="btn-primary block text-center">
                  Go to Admin Dashboard
                </Link>
              )}
              {user.role === 'vendor' && (
                <Link to="/vendor" className="btn-primary block text-center">
                  Go to Vendor Dashboard
                </Link>
              )}
              {user.role === 'user' && (
                <>
                  <Link to="/user" className="btn-primary block text-center">
                    Go to User Dashboard
                  </Link>
                  <Link to="/user/vendors" className="btn-secondary block text-center">
                    Browse Vendors
                  </Link>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Get Started</h3>
              <p className="text-gray-600 mb-4">
                Create an account to access our platform
              </p>
              <div className="space-y-2">
                <Link to="/register-user" className="btn-primary block text-center">
                  Register as User
                </Link>
                <Link to="/register-vendor" className="btn-secondary block text-center">
                  Register as Vendor
                </Link>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold mb-4">Already Registered?</h3>
              <p className="text-gray-600 mb-4">
                Sign in to your account
              </p>
              <Link to="/login" className="btn-primary block text-center">
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
