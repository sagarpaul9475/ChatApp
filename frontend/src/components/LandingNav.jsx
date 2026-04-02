import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";

const LandingNav = () => {
  const { isAuthenticated } = useAuth();

  return (
    <nav className="bg-gray-900 border-b border-gray-700">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8"
            alt="Swift Logo"
          />
          <span className="self-center text-2xl font-semibold text-white">
            Swift-Chat
          </span>
        </a>

        {/* Mobile Button */}
        <button
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        {/* Nav Links */}
        <div className="hidden w-full md:flex md:w-auto gap-4">
          <Link
            to={isAuthenticated ? "/chathome" : "/login"}
            className="block py-2 px-3 text-white hover:text-indigo-400"
          >
            {isAuthenticated ? "Home" : "Login"}
          </Link>

          {/* ❌ FIX: Link instead of href */}
          <Link
            to="/contact"
            className="block py-2 px-3 text-white hover:text-indigo-400"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default LandingNav;