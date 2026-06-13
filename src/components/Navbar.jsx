import React from "react";
import { BiLogoReact } from "react-icons/bi";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-center bg-slate-800 shadow-lg fixed top-0 left-1/2 -translate-x-1/2">
      <div className="flex items-center w-[1320px] justify-between py-2 px-8 ">
        {/* Logo - Left */}
        <Link to="/">
          <span className="font-semibold text-lg flex items-center gap-3 text-blue-400">
            <BiLogoReact className="text-6xl" />
            <span className="font-semibold text-2xl">React Logo</span>
          </span>
        </Link>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-5">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-sky-300 bg-slate-700 py-1 px-3 text-lg rounded-2xl"
                  : "text-white py-1 px-3 text-lg font-light hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-sky-300 bg-slate-700 py-1 px-3 text-lg rounded-2xl"
                  : "text-white py-1 px-3 text-lg font-light hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-sky-300 bg-slate-700 py-1 px-3 text-lg rounded-2xl"
                  : "text-white py-1 px-3 text-lg font-light hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
              }
            >
              Contact
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive
                  ? "text-sky-300 bg-slate-700 py-1 px-3 text-lg rounded-2xl"
                  : "text-white py-1 px-3 text-lg font-light hover:text-sky-300 rounded-2xl hover:bg-slate-700 transition duration-300"
              }
            >
              Products
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
