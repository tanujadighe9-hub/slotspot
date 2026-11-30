
import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/auth";
import Navbar from "../components/Navbar";

function Profile() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="text-gray-600 mt-2">
            Manage your SlotSpot account and view your activities.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center gap-5 pb-6 border-b border-gray-200">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-600">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {user.name}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {user.email}
                  </p>

                  <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold capitalize">
                    {user.role}
                  </span>
                </div>
              </div>

              {/* Account Information */}
              <div className="mt-7">
                <h3 className="text-lg font-bold text-gray-900 mb-5">
                  Account Information
                </h3>

                <div className="grid md:grid-cols-2 gap-5">
                  <InfoCard
                    label="Full Name"
                    value={user.name}
                  />

                  <InfoCard
                    label="Email Address"
                    value={user.email}
                  />

                  <InfoCard
                    label="Phone Number"
                    value={user.phone}
                  />

                  <InfoCard
                    label="Account Type"
                    value={user.role}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Quick Actions
              </h3>

              <div className="mt-5 space-y-3">
                {user.role === "player" && (
                  <Link
                    to="/bookings"
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                  >
                    My Bookings
                  </Link>
                )}

                <Link
                  to="/venues"
                  className="block w-full border border-gray-300 text-gray-700 text-center py-3 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-600 transition"
                >
                  Find Venues
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full border border-red-300 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mt-6">
              <h3 className="font-bold text-gray-900">
                Account Status
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                Your SlotSpot account is active and ready to use.
              </p>

              <div className="flex items-center gap-2 mt-4">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>

                <span className="text-sm font-semibold text-green-700">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="text-gray-900 font-semibold mt-1">
        {value || "Not available"}
      </p>
    </div>
  );
}

export default Profile;