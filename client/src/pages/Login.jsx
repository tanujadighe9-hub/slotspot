
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Remove old error when user starts typing again
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      console.log("Login response:", response.data);

      // Save access token for authenticated API requests
      localStorage.setItem(
        "accessToken",
        response.data.accessToken
      );

      // Save user information
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setSuccess("Login successful! Redirecting...");

      // Go to home page after successful login
      setTimeout(() => {
        navigate("/home");
      }, 800);

    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        // Backend responded with an error
        setError(
          error.response.data?.message ||
            "Login failed. Please check your email and password."
        );
      } else if (error.request) {
        // Request was sent but server did not respond
        setError(
          "Cannot connect to the SlotSpot server. Make sure the backend is running."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-200">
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

          <div className="text-sm text-gray-600">
            Don't have an account?

            <Link
              to="/register"
              className="ml-2 text-blue-600 font-semibold hover:text-blue-700"
            >
              Create account
            </Link>
          </div>

        </div>
      </nav>


      {/* LOGIN AREA */}
      <main className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="text-center mb-8">

            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center">
              <span className="text-3xl">
                ⚽
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mt-5">
              Welcome back
            </h1>

            <p className="text-gray-600 mt-2">
              Login to continue booking your favorite venues.
            </p>

          </div>


          {/* LOGIN CARD */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">

            <form onSubmit={handleSubmit}>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                  {error}
                </div>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <div className="mb-5 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm">
                  {success}
                </div>
              )}


              {/* EMAIL */}
              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                />

              </div>


              {/* PASSWORD */}
              <div className="mt-5">

                <div className="flex items-center justify-between mb-2">

                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-sm text-blue-600 font-medium hover:text-blue-700"
                    onClick={() =>
                      alert("Forgot password will be connected later.")
                    }
                  >
                    Forgot password?
                  </button>

                </div>


                <div className="relative">

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    disabled={loading}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    disabled={loading}
                    className="absolute right-4 top-3 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>

                </div>

              </div>


              {/* REMEMBER ME */}
              <div className="flex items-center mt-5">

                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 accent-blue-600"
                />

                <label
                  htmlFor="remember"
                  className="ml-2 text-sm text-gray-600"
                >
                  Remember me
                </label>

              </div>


              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>


            {/* DIVIDER */}
            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 h-px bg-gray-200"></div>

              <span className="text-sm text-gray-400">
                or
              </span>

              <div className="flex-1 h-px bg-gray-200"></div>

            </div>


            {/* REGISTER */}
            <div className="text-center">

              <p className="text-sm text-gray-600">
                Don't have a SlotSpot account?
              </p>

              <Link
                to="/register"
                className="inline-block mt-2 text-blue-600 font-semibold hover:text-blue-700"
              >
                Create an account
              </Link>

            </div>

          </div>


          {/* BACK */}
          <div className="text-center mt-6">

            <Link
              to="/"
              className="text-sm text-gray-500 hover:text-blue-600"
            >
              ← Back to SlotSpot
            </Link>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Login;
