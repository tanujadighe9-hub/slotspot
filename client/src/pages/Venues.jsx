import { Link } from "react-router-dom";
import { useState } from "react";

const venues = [
  {
    id: 1,
    name: "Pune Sports Arena",
    location: "Baner, Pune",
    sports: ["Football", "Cricket"],
    price: 800,
    rating: 4.7,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Smash Sports Club",
    location: "Wakad, Pune",
    sports: ["Badminton", "Pickleball"],
    price: 500,
    rating: 4.5,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "GamePoint Turf",
    location: "Kothrud, Pune",
    sports: ["Football", "Cricket"],
    price: 700,
    rating: 4.3,
    reviews: 67,
    image:
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Elite Badminton Arena",
    location: "Viman Nagar, Pune",
    sports: ["Badminton"],
    price: 450,
    rating: 4.8,
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=900&q=80",
  },
];

function Venues() {
  const [search, setSearch] = useState("");
  const [sport, setSport] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");
  const [minRating, setMinRating] = useState("All");

  const filteredVenues = venues.filter((venue) => {
    const searchMatch =
      venue.name.toLowerCase().includes(search.toLowerCase()) ||
      venue.location.toLowerCase().includes(search.toLowerCase());

    const sportMatch =
      sport === "All" || venue.sports.includes(sport);

    const priceMatch =
      maxPrice === "All" || venue.price <= Number(maxPrice);

    const ratingMatch =
      minRating === "All" || venue.rating >= Number(minRating);

    return (
      searchMatch &&
      sportMatch &&
      priceMatch &&
      ratingMatch
    );
  });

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

          </div>

        </div>
      </nav>


      {/* PAGE HEADER */}
      <section className="bg-white border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-6 py-10">

          <h1 className="text-4xl font-bold text-gray-900">
            Find Sports Venues
          </h1>

          <p className="mt-3 text-gray-600">
            Discover the best turfs and courts near you.
          </p>

        </div>

      </section>


      {/* SEARCH + FILTERS */}
      <section className="max-w-7xl mx-auto px-6 py-8">

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">

          <div className="grid md:grid-cols-4 gap-4">

            {/* Search */}
            <div className="md:col-span-2">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>

              <div className="relative">

                <span className="absolute left-4 top-3.5">
                  🔍
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search venue or location"
                  className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

            </div>


            {/* Sport */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sport
              </label>

              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All</option>
                <option>Football</option>
                <option>Cricket</option>
                <option>Badminton</option>
                <option>Pickleball</option>
              </select>

            </div>


            {/* Price */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Price
              </label>

              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">Any price</option>
                <option value="500">₹500</option>
                <option value="700">₹700</option>
                <option value="1000">₹1000</option>
              </select>

            </div>

          </div>


          {/* Rating */}
          <div className="mt-4 flex items-center gap-3">

            <span className="text-sm font-medium text-gray-700">
              Minimum rating:
            </span>

            <select
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
            >
              <option value="All">Any</option>
              <option value="4">4+</option>
              <option value="4.5">4.5+</option>
              <option value="4.7">4.7+</option>
            </select>

          </div>

        </div>

      </section>


      {/* VENUE RESULTS */}
      <main className="max-w-7xl mx-auto px-6 pb-16">

        <div className="flex items-center justify-between mb-6">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Available Venues
            </h2>

            <p className="text-gray-500 mt-1">
              {filteredVenues.length} venue
              {filteredVenues.length !== 1 ? "s" : ""} found
            </p>
          </div>

        </div>


        {filteredVenues.length === 0 ? (

          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">

            <div className="text-5xl">
              🔎
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mt-4">
              No venues found
            </h3>

            <p className="text-gray-500 mt-2">
              Try changing your search or filters.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredVenues.map((venue) => (

              <div
                key={venue.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition"
              >

                {/* Image */}
                <div className="h-48 overflow-hidden">

                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />

                </div>


                {/* Details */}
                <div className="p-5">

                  <div className="flex items-start justify-between gap-3">

                    <h3 className="text-xl font-bold text-gray-900">
                      {venue.name}
                    </h3>

                    <span className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-1 rounded-lg text-sm font-semibold">
                      ⭐ {venue.rating}
                    </span>

                  </div>


                  <p className="text-gray-500 mt-2">
                    📍 {venue.location}
                  </p>


                  {/* Sports */}
                  <div className="flex flex-wrap gap-2 mt-4">

                    {venue.sports.map((item) => (
                      <span
                        key={item}
                        className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}

                  </div>


                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">

                    <div>

                      <p className="text-xs text-gray-500">
                        Starting from
                      </p>

                      <p className="text-lg font-bold text-gray-900">
                        ₹{venue.price}
                        <span className="text-sm font-normal text-gray-500">
                          {" "}
                          / hour
                        </span>
                      </p>

                    </div>


                    <Link
                      to={`/venues/${venue.id}`}
                      className="px-4 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                    >
                      View Details
                    </Link>

                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    {venue.reviews} reviews
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default Venues;