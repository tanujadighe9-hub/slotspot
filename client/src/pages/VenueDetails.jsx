
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { isLoggedIn } from "../services/auth";
import Navbar from "../components/Navbar";

const venueData = {
  1: {
    name: "Pune Sports Arena",
    location: "Baner, Pune, Maharashtra",
    rating: 4.7,
    reviews: 124,
    description:
      "A modern sports facility with well-maintained football and cricket grounds. Perfect for casual games, tournaments, and weekend matches.",
    sports: ["Football", "Cricket"],
    image:
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=1200&q=80",
    courts: [
      {
        name: "Football Turf 1",
        sport: "Football",
        price: 800,
      },
      {
        name: "Football Turf 2",
        sport: "Football",
        price: 800,
      },
      {
        name: "Cricket Ground 1",
        sport: "Cricket",
        price: 1000,
      },
    ],
  },

  2: {
    name: "Smash Sports Club",
    location: "Wakad, Pune, Maharashtra",
    rating: 4.5,
    reviews: 89,
    description:
      "A premium indoor sports club offering badminton and pickleball courts with excellent lighting and facilities.",
    sports: ["Badminton", "Pickleball"],
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    courts: [
      {
        name: "Badminton Court 1",
        sport: "Badminton",
        price: 500,
      },
      {
        name: "Badminton Court 2",
        sport: "Badminton",
        price: 500,
      },
      {
        name: "Pickleball Court 1",
        sport: "Pickleball",
        price: 600,
      },
    ],
  },

  3: {
    name: "GamePoint Turf",
    location: "Kothrud, Pune, Maharashtra",
    rating: 4.3,
    reviews: 67,
    description:
      "Spacious outdoor turf suitable for football and cricket matches. A popular choice for groups and regular players.",
    sports: ["Football", "Cricket"],
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80",
    courts: [
      {
        name: "Football Turf",
        sport: "Football",
        price: 700,
      },
      {
        name: "Cricket Turf",
        sport: "Cricket",
        price: 900,
      },
    ],
  },

  4: {
    name: "Elite Badminton Arena",
    location: "Viman Nagar, Pune, Maharashtra",
    rating: 4.8,
    reviews: 156,
    description:
      "Professional indoor badminton facility with high-quality courts, excellent lighting, and comfortable changing facilities.",
    sports: ["Badminton"],
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    courts: [
      {
        name: "Badminton Court 1",
        sport: "Badminton",
        price: 450,
      },
      {
        name: "Badminton Court 2",
        sport: "Badminton",
        price: 450,
      },
      {
        name: "Badminton Court 3",
        sport: "Badminton",
        price: 500,
      },
    ],
  },
};

const timeSlots = [
  "06:00 AM",
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
];

function VenueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const venue = venueData[id];

  const [selectedSport, setSelectedSport] = useState(
    venue?.sports?.[0] || ""
  );

  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  if (!venue) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <div className="bg-white border border-gray-200 rounded-2xl p-10">
            <div className="text-5xl mb-4">🏟️</div>

            <h1 className="text-2xl font-bold text-gray-900">
              Venue not found
            </h1>

            <p className="text-gray-600 mt-3">
              The venue you are looking for does not exist.
            </p>

            <Link
              to="/venues"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
            >
              Back to Venues
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const filteredCourts = venue.courts.filter(
    (court) => court.sport === selectedSport
  );

  const handleBooking = () => {
    /*
      User must be logged in before booking.
      If not logged in, send them to Login.
    */
    if (!isLoggedIn()) {
      navigate("/login", {
        state: {
          from: `/venues/${id}`,
        },
      });

      return;
    }

    if (!selectedCourt) {
      alert("Please select a court.");
      return;
    }

    if (!selectedDate) {
      alert("Please select a date.");
      return;
    }

    if (!selectedSlot) {
      alert("Please select a time slot.");
      return;
    }

    navigate("/booking", {
      state: {
        venue: {
          ...venue,
          id,
        },
        selectedSport,
        selectedCourt,
        selectedDate,
        selectedSlot,
        total: selectedCourt.price,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Shared Navbar */}
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <span>›</span>

          <Link to="/venues" className="hover:text-blue-600">
            Find Venues
          </Link>

          <span>›</span>

          <span className="text-gray-700 font-medium">
            {venue.name}
          </span>
        </div>
      </div>

      {/* Venue Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-6">
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200">
          <div className="grid md:grid-cols-2">
            <div className="h-80 md:h-[420px]">
              <img
                src={venue.image}
                alt={venue.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {venue.sports.join(" • ")}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {venue.name}
              </h1>

              <div className="flex items-center gap-2 mt-4 text-gray-600">
                <span>📍</span>
                <span>{venue.location}</span>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <span className="text-yellow-500 text-lg">★</span>

                <span className="font-bold text-gray-900">
                  {venue.rating}
                </span>

                <span className="text-gray-500">
                  ({venue.reviews} reviews)
                </span>
              </div>

              <p className="text-gray-600 leading-7 mt-6">
                {venue.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Selection */}
          <div className="lg:col-span-2 space-y-8">
            {/* Sport Selection */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-900">
                1. Select Sport
              </h2>

              <div className="flex flex-wrap gap-3 mt-5">
                {venue.sports.map((sport) => (
                  <button
                    key={sport}
                    onClick={() => {
                      setSelectedSport(sport);
                      setSelectedCourt(null);
                    }}
                    className={`px-5 py-3 rounded-xl font-semibold border transition ${
                      selectedSport === sport
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:text-blue-600"
                    }`}
                  >
                    {sport}
                  </button>
                ))}
              </div>
            </div>

            {/* Court Selection */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-900">
                2. Select Court
              </h2>

              <div className="grid md:grid-cols-2 gap-4 mt-5">
                {filteredCourts.map((court) => {
                  const selected =
                    selectedCourt?.name === court.name;

                  return (
                    <button
                      key={court.name}
                      onClick={() => setSelectedCourt(court)}
                      className={`text-left p-5 rounded-xl border-2 transition ${
                        selected
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-blue-400"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {court.name}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            {court.sport}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-lg font-bold text-blue-600">
                            ₹{court.price}
                          </p>

                          <p className="text-xs text-gray-500">
                            per hour
                          </p>
                        </div>
                      </div>

                      {selected && (
                        <div className="mt-4 text-sm font-semibold text-blue-600">
                          ✓ Court selected
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date Selection */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-900">
                3. Select Date
              </h2>

              <div className="mt-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Booking Date
                </label>

                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full md:w-auto border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Time Selection */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-900">
                4. Select Time Slot
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Select an available one-hour slot.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-5">
                {timeSlots.map((slot, index) => {
                  const unavailable =
                    index === 2 || index === 8;

                  const selected = selectedSlot === slot;

                  return (
                    <button
                      key={slot}
                      disabled={unavailable}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3 py-3 rounded-xl border text-sm font-semibold transition ${
                        unavailable
                          ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                          : selected
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:text-blue-600"
                      }`}
                    >
                      {slot}

                      {unavailable && (
                        <span className="block text-xs mt-1">
                          Unavailable
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right - Booking Summary */}
          <div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900">
                Booking Summary
              </h2>

              <div className="mt-6 space-y-4">
                <SummaryRow
                  label="Venue"
                  value={venue.name}
                />

                <SummaryRow
                  label="Location"
                  value={venue.location}
                />

                <SummaryRow
                  label="Sport"
                  value={selectedSport || "Not selected"}
                />

                <SummaryRow
                  label="Court"
                  value={
                    selectedCourt?.name || "Not selected"
                  }
                />

                <SummaryRow
                  label="Date"
                  value={selectedDate || "Not selected"}
                />

                <SummaryRow
                  label="Time"
                  value={selectedSlot || "Not selected"}
                />
              </div>

              <div className="border-t border-gray-200 my-6"></div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600">
                  Total
                </span>

                <span className="text-2xl font-bold text-gray-900">
                  ₹{selectedCourt?.price || 0}
                </span>
              </div>

              <button
                onClick={handleBooking}
                className="w-full mt-6 bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition"
              >
                Continue to Booking
              </button>

              {!isLoggedIn() && (
                <p className="text-center text-xs text-gray-500 mt-3">
                  You will be asked to login before booking.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-sm text-gray-500">
        {label}
      </span>

      <span className="text-sm font-semibold text-gray-900 text-right">
        {value}
      </span>
    </div>
  );
}

export default VenueDetails;
