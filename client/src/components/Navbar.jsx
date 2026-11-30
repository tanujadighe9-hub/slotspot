import { Link, useNavigate } from "react-router-dom";
import { getUser, isLoggedIn, logout } from "../services/auth";

function Navbar() {
  const navigate = useNavigate();

  const loggedIn = isLoggedIn();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">
              S
            </span>
          </div>

          <span className="text-2xl font-bold text-gray-900">
            Slot<span className="text-blue-600">Spot</span>
          </span>
        </Link>

        {/* MAIN NAVIGATION */}
        <div className="hidden md:flex items-center gap-8">

          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/venues"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Find Venues
          </Link>

          {loggedIn && user?.role === "player" && (
            <Link
              to="/bookings"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              My Bookings
            </Link>
          )}

          {loggedIn && user?.role === "owner" && (
            <Link
              to="/owner/dashboard"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Owner Dashboard
            </Link>
          )}

          {loggedIn && user?.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Admin Dashboard
            </Link>
          )}

        </div>

        {/* AUTHENTICATION */}
        <div className="flex items-center gap-3">

          {!loggedIn ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/profile"
                className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition"
              >
                Profile
              </Link>

              <span className="text-gray-600 hidden lg:block">
                Hi, {user?.name}
              </span>

              <button
                onClick={handleLogout}
                className="px-5 py-2.5 border border-red-500 text-red-600 rounded-lg font-medium hover:bg-red-50 transition"
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;