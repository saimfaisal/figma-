import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#FFF6F3] border-b border-gray-200">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Left: Logo */}
        <Link to="#" className="flex items-center gap-2" aria-label="SaaSto home">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gray-800 text-white font-bold">
            S
          </span>
          <span className="text-xl font-semibold tracking-tight text-gray-800">
            SaaSto
          </span>
        </Link>

        {/* Center: Desktop Nav links */}
        <div className="hidden md:flex items-center justify-center gap-8">
          {["Demos", "Features", "Pricing", "Contact"].map((item) => (
            <Link
              key={item}
              to="#"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="#"
            className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Login
          </Link>

          <Link
            to="#"
            className="rounded-full bg-orange-500 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-600 transition-colors"
          >
            Sign up
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex items-center justify-center p-2 rounded-md text-orange-500 hover:bg-gray-200"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#FFF6F3] border-t border-gray-200">
          <div className="flex flex-col items-center gap-4 py-4">
            {["Demos", "Features", "Pricing", "Contact"].map((item) => (
              <Link
                key={item}
                to="#"
                className="text-sm text-gray-700 hover:text-orange-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}

            <Link
              to="#"
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>

            <Link
              to="#"
              className="rounded-full bg-orange-500 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-orange-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
