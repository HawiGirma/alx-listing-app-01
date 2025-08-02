import React from "react";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-indigo-600 cursor-pointer">
          ALX Listing
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-indigo-600">
            Rooms
          </a>
          <a href="#" className="hover:text-indigo-600">
            Mansion
          </a>
          <a href="#" className="hover:text-indigo-600">
            Countryside
          </a>
          {/* Add more accommodation types */}
        </nav>

        {/* Search & Auth Buttons */}
        <div className="flex items-center space-x-4">
          <input
            type="search"
            placeholder="Search properties..."
            className="hidden md:block border rounded-md px-3 py-1 focus:outline-indigo-500"
          />
          <button className="text-indigo-600 font-semibold hover:underline">
            Sign In
          </button>
          <button className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
