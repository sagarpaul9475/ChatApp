import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authContext";

const Nav = () => {
  const { logout, isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobile(!isMobile)}
        className="fixed bottom-5 left-5 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white lg:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>

      {/* Sidebar */}
      {(isMobile || window.innerWidth >= 1024) && (
        <header className="fixed lg:static h-screen w-45 bg-gray-900 text-white z-40 p-4 flex flex-col justify-between">
          
          {/* Logo */}
          <Link
            to="/"
            className="flex gap-2 items-center justify-center mb-6"
          >
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-8"
              alt="Swift Logo"
            />
            <span className="font-semibold text-xl">Swift</span>
          </Link>

          {/* Nav Links */}
          <nav className="flex flex-col gap-6 flex-1">
            
            <Link
              to="/profile"
              className="flex items-center gap-2 hover:text-indigo-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 017.5 0ZM4.5 20.25a8.25 8.25 0 0115 0"
                />
              </svg>
              <span>Profile</span>
            </Link>

            <Link
              to="/chathome"
              className="flex items-center gap-2 hover:text-indigo-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.625 12h.008v.008h-.008V12Zm3.75 0h.008v.008h-.008V12Zm3.75 0h.008v.008h-.008V12ZM21 12c0 4.97-4.03 9-9 9a9.75 9.75 0 01-4.5-1.1L3 21l1.1-4.5A9.75 9.75 0 013 12c0-4.97 4.03-9 9-9s9 4.03 9 9Z"
                />
              </svg>
              <span>Chats</span>
            </Link>
          </nav>

          {/* Logout */}
          <div className="mb-6">
            <button
              onClick={logout}
              className="flex items-center gap-2 hover:text-red-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M18 12h-9m0 0 3-3m-3 3 3 3"
                />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </header>
      )}
    </>
  );
};

export default Nav;