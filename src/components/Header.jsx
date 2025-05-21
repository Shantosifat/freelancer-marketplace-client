import React from 'react';
import { Link } from 'react-router';

const Header = ({ isAuthenticated }) => {
  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <nav className="space-x-4">
        <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
        {isAuthenticated && (
          <>
            <Link to="/add-task" className="text-gray-700 hover:text-blue-600">Add Task</Link>
            <Link to="/my-tasks" className="text-gray-700 hover:text-blue-600">My Posted Tasks</Link>
          </>
        )}
        <Link to="/browse" className="text-gray-700 hover:text-blue-600">Browse Tasks</Link>
        {!isAuthenticated ? (
          <Link to="/login" className="text-blue-500 hover:underline">Login / Signup</Link>
        ) : (
          <button className="text-red-500 hover:underline">Logout</button>
        )}
      </nav>
    </header>
  );
};

export default Header;