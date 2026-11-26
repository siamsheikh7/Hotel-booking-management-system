import { NavLink } from "react-router-dom";

export default function Signup() {
  return (
    <section className="min-h-[700px] flex items-center justify-center bg-gray-100 px-4">
      
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8">
        
        {/* Header */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Create Account
        </h2>
        <p className="text-center text-gray-500 text-sm mt-1">
          Sign up to book rooms and manage reservations
        </p>

        {/* Form */}
        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:border-[#f77105]"
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:border-[#f77105]"
          />

          <button
            type="submit"
            className="w-full bg-[#f77105] text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="text-[#f77105] font-medium hover:underline"
          >
            Login
          </NavLink>
        </p>
      </div>

    </section>
  );
}
