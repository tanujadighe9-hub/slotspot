import { Link, useLocation, useNavigate } from "react-router-dom";
import { isLoggedIn } from "../services/auth";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  // Direct access protection
  if (!isLoggedIn()) {
    navigate("/login");
    return null;
  }

  // If someone opens /booking without selecting a venue
  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <Link to="/" className="flex items-center gap-2 w-fit">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">S</span>
              </div>

              <span className="text-2xl font-bold text-gray-900">
                Slot<span className="text-blue-600">Spot</span>
              </span>
            </Link>
          </div>
        </nav>

        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <div className="bg-white border border-gray-200 rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-gray-900">
              No booking selected
            </h1>

            <p className="text-gray-600 mt-3">
              Please select a venue and time slot before continuing.
            </p>

            <Link
              to="/venues"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Find Venues
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const {
    venue,
    selectedSport,
    selectedCourt,
    selectedDate,
    selectedSlot,
    total,
  } = booking;

  const handleConfirmBooking = () => {
    alert("Booking confirmation will be connected to the backend next.");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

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

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Home
            </Link>

            <Link
              to="/venues"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Find Venues
            </Link>

            <Link
              to="/bookings"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              My Bookings
            </Link>
          </div>

        </div>
      </nav>

      {/* PAGE */}
      <main className="max-w-5xl mx-auto px-6 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/venues" className="hover:text-blue-600">
            Venues
          </Link>

          <span>›</span>

          <span className="text-gray-900">
            {venue.name}
          </span>

          <span>›</span>

          <span className="text-gray-900">
            Booking
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* BOOKING DETAILS */}
          <div className="lg:col-span-2">

            <div className="bg-white border border-gray-200 rounded-2xl p-8">

              <h1 className="text-3xl font-bold text-gray-900">
                Confirm Your Booking
              </h1>

              <p className="text-gray-600 mt-2">
                Review your selected slot before confirming.
              </p>

              {/* Venue */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-gray-900">
                  Venue
                </h2>

                <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl p-5">
                  <h3 className="text-xl font-bold text-gray-900">
                    {venue.name}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    📍 {venue.location}
                  </p>
                </div>
              </div>

              {/* Selected Booking */}
              <div className="mt-8">
                <h2 className="text-lg font-bold text-gray-900">
                  Booking Details
                </h2>

                <div className="mt-3 grid sm:grid-cols-2 gap-4">

                  <DetailCard
                    label="Sport"
                    value={selectedSport}
                  />

                  <DetailCard
                    label="Court"
                    value={selectedCourt.name}
                  />

                  <DetailCard
                    label="Date"
                    value={selectedDate}
                  />

                  <DetailCard
                    label="Time"
                    value={selectedSlot}
                  />

                </div>
              </div>

              {/* Important Information */}
              <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-5">
                <h3 className="font-bold text-yellow-900">
                  Important
                </h3>

                <ul className="mt-2 text-sm text-yellow-800 space-y-1">
                  <li>• Please arrive 10–15 minutes before your slot.</li>
                  <li>• Your booking will be confirmed after payment.</li>
                  <li>• The selected slot may become unavailable if another booking is confirmed first.</li>
                </ul>
              </div>

            </div>

          </div>

          {/* PRICE SUMMARY */}
          <aside>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">

              <h2 className="text-xl font-bold text-gray-900">
                Payment Summary
              </h2>

              <div className="mt-6 space-y-4">

                <SummaryRow
                  label="Venue"
                  value={venue.name}
                />

                <SummaryRow
                  label="Court"
                  value={selectedCourt.name}
                />

                <SummaryRow
                  label="Date"
                  value={selectedDate}
                />

                <SummaryRow
                  label="Time"
                  value={selectedSlot}
                />

              </div>

              <div className="border-t border-gray-200 mt-6 pt-6">

                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-gray-900">
                    ₹{total}
                  </span>
                </div>

              </div>

              <button
                onClick={handleConfirmBooking}
                className="w-full mt-6 bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Confirm & Continue
              </button>

              <Link
                to={`/venues/${venue.id}`}
                className="block text-center text-sm text-gray-600 hover:text-blue-600 mt-4"
              >
                ← Change selection
              </Link>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

function DetailCard({ label, value }) {
  return (
    <div className="border border-gray-200 rounded-xl p-4">
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="text-sm font-bold text-gray-900 mt-1">
        {value}
      </p>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="text-sm font-medium text-gray-900 mt-1">
        {value}
      </p>
    </div>
  );
}

export default Booking;