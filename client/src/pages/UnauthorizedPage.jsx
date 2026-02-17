import React from 'react';
import { Navbar } from '../components/Navbar';

export const UnauthorizedPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex justify-center items-center min-h-[calc(100vh-80px)]">
        <div className="card max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4">403</h2>
          <h3 className="text-xl font-semibold mb-2">Unauthorized</h3>
          <p className="text-gray-600">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    </div>
  );
};
