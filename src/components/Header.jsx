import React, { useState, use } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const Header = () => {
  const { user, logOut } = use(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate()

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire("Log Out Successful!");
        navigate('/auth/login')
      })
      .catch((error) => {
        alert(error);
      });
  };

  return (
    <header className="shadow-md px-4 md:px-10 py-4 flex justify-between items-center relative z-50">
      {/* Left: Logo + Hamburger */}
      <div className="flex items-center space-x-3">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <svg
            className="w-8 h-8 text-blue-600"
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
          <span className="text-xl font-bold">SkillLink</span>
        </div>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <svg
              className="w-6 h-6 text-blue-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex space-x-5">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/addTask" className="hover:text-blue-600">Add Task</Link>
        <Link to="/postedTask" className="hover:text-blue-600">My Posted Tasks</Link>
        <Link to="/browse" className="hover:text-blue-600">Browse Tasks</Link>
      </nav>

      {/* Right: Auth Buttons */}
      <div className="flex gap-3 items-center">
        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <img
                src={user.photo || "https://i.postimg.cc/1tW7zfk7/IMG-1058.jpg"}
                alt="User"
                className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                title={user.displayName || "No Name"}
              />
              <button
                onClick={handleLogOut}
                className="btn btn-outline btn-primary px-6 py-2"
              >
                Log Out
              </button>
            </>
          ) : (
            <Link to="/auth/login" className="text-blue-500 hover:underline">
              Login / Signup
            </Link>
          )}
        </div>

        {/* Mobile Auth Button */}
        <div className="md:hidden">
          {user ? (
            <button
              onClick={handleLogOut}
              className="text-sm text-blue-600 border border-blue-500 px-3 py-1 rounded"
            >
              Log Out
            </button>
          ) : (
            <Link
              to="/auth/login"
              className="text-sm text-blue-600 border border-blue-500 px-3 py-1 rounded"
            >
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-4 mt-2 bg-slate-500 border rounded shadow-md p-4 w-48 z-50 md:hidden">
          <nav className="flex flex-col space-y-2">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/addTask" onClick={() => setMenuOpen(false)}>Add Task</Link>
            <Link to="/postedTask" onClick={() => setMenuOpen(false)}>My Posted Tasks</Link>
            <Link to="/browse" onClick={() => setMenuOpen(false)}>Browse Tasks</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
