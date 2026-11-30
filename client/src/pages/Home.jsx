
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, getUser, logout } from "../services/auth";

function Home() {
  const navigate = useNavigate();

  const loggedIn = isLoggedIn();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">S</span>
            </div>

            <span className="text-2xl font-bold text-gray-900">
              Slot<span className="text-blue-600">Spot</span>
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <Link
              to="/"
              className="text-blue-600 font-semibold"
            >
              Home
            </Link>

            <Link
              to="/venues"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Find Venues
            </Link>

            {loggedIn && (
              <Link
                to="/bookings"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                My Bookings
              </Link>
            )}

          </div>

          {/* Authentication */}
          <div className="flex items-center gap-3">

            {loggedIn ? (
              <>
                <span className="text-gray-700 font-medium">
                  Hi, {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="px-5 py-2.5 border border-red-500 text-red-600 rounded-lg font-semibold hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}

          </div>

        </div>
      </nav>


      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="max-w-3xl">

            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              Find your perfect sports venue
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Find. Book.
              <span className="text-blue-600"> Play.</span>
            </h1>

            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Discover and book sports turfs and courts near you.
              Check real-time availability and reserve your slot in minutes.
            </p>

            {/* Search box */}
            <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-200 p-3">

              <div className="grid md:grid-cols-3 gap-3">

                <div className="flex items-center px-4 py-3 bg-gray-50 rounded-xl">
                  <span className="text-xl mr-3">📍</span>

                  <div>
                    <p className="text-xs text-gray-500">
                      Location
                    </p>

                    <p className="text-sm font-medium text-gray-800">
                      Your city
                    </p>
                  </div>
                </div>

                <div className="flex items-center px-4 py-3 bg-gray-50 rounded-xl">
                  <span className="text-xl mr-3">⚽</span>

                  <div>
                    <p className="text-xs text-gray-500">
                      Sport
                    </p>

                    <p className="text-sm font-medium text-gray-800">
                      All sports
                    </p>
                  </div>
                </div>

                <Link
                  to="/venues"
                  className="bg-blue-600 text-white rounded-xl flex items-center justify-center font-semibold hover:bg-blue-700 transition"
                >
                  Search Venues
                </Link>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* SPORTS */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Play Your Favorite Sport
          </h2>

          <p className="mt-3 text-gray-600">
            Find courts and turfs for the sports you love.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <SportCard
            icon="⚽"
            name="Football"
          />

          <SportCard
            icon="🏏"
            name="Cricket"
          />

          <SportCard
            icon="🏸"
            name="Badminton"
          />

          <SportCard
            icon="🏓"
            name="Pickleball"
          />

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="bg-white border-y border-gray-200">

        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold text-gray-900">
              How SlotSpot Works
            </h2>

            <p className="mt-3 text-gray-600">
              Booking your next game is simple.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-10">

            <Step
              number="1"
              title="Find a Venue"
              text="Search nearby sports venues and choose the sport you want to play."
            />

            <Step
              number="2"
              title="Choose a Slot"
              text="Check court availability and select the date and time you want."
            />

            <Step
              number="3"
              title="Book & Play"
              text="Complete your booking and show up at the venue ready to play."
            />

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-blue-600">

        <div className="max-w-7xl mx-auto px-6 py-16 text-center">

          <h2 className="text-3xl font-bold text-white">
            Ready to play?
          </h2>

          <p className="mt-3 text-blue-100">
            Find a venue and book your next game today.
          </p>

          <Link
            to="/venues"
            className="inline-block mt-6 px-8 py-3.5 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100"
          >
            Explore Venues
          </Link>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400">

        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-4">

          <p>
            © 2026 SlotSpot. All rights reserved.
          </p>

          <div className="flex gap-6">

            <Link to="/venues" className="hover:text-white">
              Venues
            </Link>

            {!loggedIn && (
              <>
                <Link to="/login" className="hover:text-white">
                  Login
                </Link>

                <Link to="/register" className="hover:text-white">
                  Register
                </Link>
              </>
            )}

          </div>

        </div>

      </footer>

    </div>
  );
}


function SportCard({ icon, name }) {
  return (
    <Link
      to="/venues"
      className="bg-white border border-gray-200 rounded-2xl p-7 text-center hover:shadow-xl hover:-translate-y-1 transition"
    >
      <div className="text-5xl mb-4">
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        {name}
      </h3>

      <p className="text-sm text-gray-500 mt-2">
        Find {name.toLowerCase()} venues
      </p>
    </Link>
  );
}


function Step({ number, title, text }) {
  return (
    <div className="text-center">

      <div className="w-14 h-14 mx-auto bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
        {number}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 text-gray-600 leading-relaxed">
        {text}
      </p>

    </div>
  );
}


export default Home;
