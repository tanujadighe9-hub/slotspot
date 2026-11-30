import { Link, useLocation, useNavigate } from "react-router-dom";
import { isLoggedIn } from "../services/auth";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  if (!isLoggedIn()) {
    navigate("/login");
    return null;
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50">

        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4">

            <Link to="/" className="flex items-center gap-2 w-fit">

              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">
                  S
                </span>
              </div>

              <span className="text-2xl font-bold text-gray-900">
                Slot<span className="text-blue-600">Spot</span>
              </span>

            </Link>

          </div>
        </nav>

        <div className="max-w-2xl mx-auto px-6 py-20 text-center">

          <div className="bg-white border border-gray-200 rounded-2xl p-8">

            <div className="text-5xl mb-4">
              📅
            </div>

            <h1 className="text-2xl font-bold text-gray-900">
              No booking selected
            </h1>

            <p className="text-gray-600 mt-3">
              Please select a venue, court, date and time slot
              before continuing.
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

          <div className="hidden md:flex items-center gap-8">

            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Home
            </Link>

            <Link
              to="/venues"
              className="text-blue-600 font-semibold"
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

          <div className="flex items-center gap-3">

            <span className="text-gray-700 font-medium">
              Booking
            </span>

          </div>

        </div>

      </nav>


      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 pt-6">

        <div className="flex items-center gap-2 text-sm text-gray-500">

          <Link
            to="/venues"
            className="hover:text-blue-600"
          >
            Venues
          </Link>

          <span>›</span>

          <Link
            to={`/venues/${venue.id}`}
            className="hover:text-blue-600"
          >
            {venue.name}
          </Link>

          <span>›</span>

          <span className="text-gray-900">
            Booking
          </span>

        </div>

      </div>


      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid lg:grid-cols-3 gap-6">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-6">

            {/* HEADER */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8">

              <span className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                Confirm Your Booking
              </span>

              <h1 className="text-3xl font-bold text-gray-900 mt-4">
                Review your booking details
              </h1>

              <p className="text-gray-600 mt-2">
                Please check the details below before confirming
                your booking.
              </p>

            </div>


            {/* VENUE DETAILS */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

              <h2 className="text-xl font-bold text-gray-900">
                Venue Details
              </h2>

              <div className="mt-5 grid md:grid-cols-2 gap-4">

                <DetailCard
                  label="Venue"
                  value={venue.name}
                />

                <DetailCard
                  label="Location"
                  value={venue.location}
                />

                <DetailCard
                  label="Sport"
                  value={selectedSport}
                />

                <DetailCard
                  label="Court"
                  value={selectedCourt.name}
                />

              </div>

            </div>


            {/* DATE AND TIME */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">

              <h2 className="text-xl font-bold text-gray-900">
                Date & Time
              </h2>

              <div className="mt-5 grid md:grid-cols-2 gap-4">

                <DetailCard
                  label="Booking Date"
                  value={selectedDate}
                />

                <DetailCard
                  label="Time Slot"
                  value={selectedSlot}
                />

              </div>

            </div>


            {/* INFORMATION */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">

              <h2 className="font-bold text-blue-900">
                Important Information
              </h2>

              <ul className="mt-3 space-y-2 text-sm text-blue-800">

                <li>
                  • Please arrive at the venue 10–15 minutes
                  before your slot.
                </li>

                <li>
                  • Your booking will be confirmed after
                  successful payment.
                </li>

                <li>
                  • The selected slot will be subject to
                  availability at the time of confirmation.
                </li>

                <li>
                  • Please check the venue's cancellation policy
                  before completing payment.
                </li>

              </ul>

            </div>

          </div>


          {/* RIGHT */}
          <aside>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">

              <h2 className="text-xl font-bold text-gray-900">
                Payment Summary
              </h2>

              <div className="mt-5 space-y-4">

                <SummaryRow
                  label="Venue"
                  value={venue.name}
                />

                <SummaryRow
                  label="Sport"
                  value={selectedSport}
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

                <SummaryRow
                  label="Price"
                  value={`₹${selectedCourt.price}`}
                />

              </div>


              {/* TOTAL */}
              <div className="border-t border-gray-200 mt-6 pt-6">

                <div className="flex items-center justify-between">

                  <span className="text-gray-600">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold text-gray-900">
                    ₹{total}
                  </span>

                </div>

              </div>


              {/* CONFIRM */}
              <button
                onClick={handleConfirmBooking}
                className="w-full mt-6 bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Confirm & Continue
              </button>


              {/* CHANGE */}
              <Link
                to={`/venues/${venue.id}`}
                className="block text-center mt-4 text-blue-600 font-medium hover:text-blue-700"
              >
                ← Change Selection
              </Link>

              <p className="text-xs text-gray-500 text-center mt-5">
                Payment and final booking confirmation will be
                connected to the SlotSpot backend next.
              </p>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

function DetailCard({ label, value }) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">

      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="text-base font-semibold text-gray-900 mt-1">
        {value}
      </p>

    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">

      <span className="text-sm text-gray-500">
        {label}
      </span>

      <span className="text-sm font-medium text-gray-900 text-right">
        {value}
      </span>

    </div>
  );
}

export default Booking;