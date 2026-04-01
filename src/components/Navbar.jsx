import React from "react";
import { NavLink } from "react-router-dom";
import { Sun, CloudSun } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-gradient-to-r from-blue-500/80 via-purple-500/80 to-pink-500/80 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-2 text-white font-semibold text-lg">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
              <Sun className="h-5 w-5 text-yellow-300" />
            </div>
            <span className="tracking-wide">WeatherVue</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-2 bg-white/10 p-1 rounded-xl backdrop-blur-md">
            
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-white text-gray-900 shadow-md"
                    : "text-white/90 hover:bg-white/20"
                }`
              }
            >
              <span className="flex items-center gap-1">
                <CloudSun className="w-4 h-4" />
                Current
              </span>
            </NavLink>

            <NavLink
              to="/historical"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-white text-gray-900 shadow-md"
                    : "text-white/90 hover:bg-white/20"
                }`
              }
            >
              Historical
            </NavLink>

          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;