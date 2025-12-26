import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-gray-700 to-gray-800 text-white shadow-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-3 sm:p-4 md:p-6">
        
        {/* Logo / Title */}
        <p className="text-lg font-bold tracking-tight text-white sm:text-lg md:text-xl">
          Home Services
        </p>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8">
            
            <li>
              <Link
                to="/"
                className="text-sm font-medium text-white/95 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-4 sm:text-base"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="text-sm font-medium text-white/95 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-4 sm:text-base"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/login"
                className="rounded-lg bg-green-600 px-2 py-1.5 text-xs font-semibold text-white shadow-md transition-all duration-200 hover:bg-gray-500 hover:shadow-lg active:scale-95 sm:px-3 sm:py-1.5 sm:text-sm md:px-4 md:py-2 md:text-base"
              >
                Sign In
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                className="rounded-lg bg-white px-2 py-1.5 text-xs font-semibold text-green-700 shadow-md transition-all duration-200 hover:bg-gray-100 hover:shadow-lg active:scale-95 sm:px-3 sm:py-1.5 sm:text-sm md:px-4 md:py-2 md:text-base"
              >
                Sign Up
              </Link>
            </li>

          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;