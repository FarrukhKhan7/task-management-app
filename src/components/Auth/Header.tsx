import { useState } from "react";
import { Link } from "react-router-dom";
import useUserRole from "../../hooks/useUserRole";
import Logout from "./Logout";

export default function Header() {
  const { role } = useUserRole();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex flex-col max-w-6xl sm:flex-row justify-between items-center">
        <div className="flex w-full sm:w-auto justify-between items-center">
          <h1 className="text-2xl font-bold text-center sm:text-left">
            TASK MANAGEMENT
          </h1>
            <button
              className="sm:hidden ml-2 focus:outline-none"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {menuOpen ? (
                  // X icon
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  // Hamburger icon
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
        </div>
        <div
          className={`
            flex-col sm:flex-row items-center gap-2 sm:gap-4
            ${menuOpen ? "flex" : "hidden"} sm:flex
            w-full sm:w-auto
            bg-gray-800 sm:bg-transparent
            mt-2 sm:mt-0
            py-2 sm:py-0
            z-10
          `}
        >
        {role === "admin" && (
          <>
            <Link to="/" className="hover:text-gray-300 px-2 py-1 block">
              Home
            </Link>
            <Link to="/admin" className="hover:text-gray-300 px-2 py-1 block">
              Admin Panel
            </Link>
          </>
        )}
        <Logout />
        </div>
      </nav>
    </header>
  );
}