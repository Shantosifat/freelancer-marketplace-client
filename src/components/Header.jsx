import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <header className=" shadow-md px-10 py-4 flex justify-between items-center">
      {/* left */}
      <div>
        <div className="flex items-center space-x-2">
          <svg
            className="w-10 h-10 text-blue-600"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.59 13.41L9.17 12l4.24-4.24a3 3 0 114.24 4.24l-1.41 1.41"
              stroke="#FFCC00"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M13.41 10.59L14.83 12l-4.24 4.24a3 3 0 11-4.24-4.24l1.41-1.41"
              stroke="#FFCC00"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          <span className="text-2xl font-bold">SkillLink</span>
        </div>
      </div>
      {/* middle */}
      <nav className="space-x-5">
        <Link to="/" className=" hover:text-blue-600">
          Home
        </Link>
        <Link to="/addTask" className=" hover:text-blue-600">
          Add Task
        </Link>
        <Link to="/myTasks" className=" hover:text-blue-600">
          My Posted Tasks
        </Link>
        <Link to="/browse" className=" hover:text-blue-600">
          Browse Tasks
        </Link>
      </nav>
      {/* right */}
      <nav>
        <Link to="/auth/login" className="text-blue-500 hover:underline">
          Login / Signup
        </Link>
      </nav>
    </header>
  );
};

export default Header;
