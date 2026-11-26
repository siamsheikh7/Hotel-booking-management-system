import { NavLink } from "react-router-dom";

export default function Login() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">

        {/* Header */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 text-sm mt-1">
          Login to manage your bookings and profile
        </p>

        {/* Form */}
        <form className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:border-[#f77105]"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:border-[#f77105]"
          />

          {/* Extra Options */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-500">
              <input type="checkbox" className="accent-[#f77105]" />
              Remember me
            </label>

            <NavLink
              to="/forgot-password"
              className="text-[#f77105] hover:underline"
            >
              Forgot password?
            </NavLink>
          </div>

          <button
            type="submit"
            className="w-full bg-[#f77105] text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition cursor-pointer"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <NavLink
            to="/signup"
            className="text-[#f77105] font-medium hover:underline"
          >
            Sign up
          </NavLink>
        </p>
      </div>

    </section>
  );
}
