import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 shadow mx-4 rounded-lg text-gray-400">
      <div className="w-full max-w-7xl mx-auto p-4 md:py-8">
        
        {/* Top Section */}
        <div className="sm:flex sm:items-center sm:justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center mb-4 sm:mb-0 space-x-3">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-8"
              alt="Swift Logo"
            />
            <span className="self-center text-2xl font-semibold text-white">
              SwiftChat
            </span>
          </a>

          {/* Links */}
          <ul className="flex flex-wrap items-center mb-6 text-sm sm:mb-0">
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline me-4 md:me-6">
                Licensing
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-700 sm:mx-auto lg:my-8" />

        {/* Bottom */}
        <span className="block text-sm sm:text-center">
          © 2026{" "}
          <a href="#" className="hover:underline">
            SwiftChat
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;