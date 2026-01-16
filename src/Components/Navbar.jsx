import { useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaSearch, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Facilities", path: "/facilities" },
    { name: "Offers", path: "/offers" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-[#f77105] shadow-md"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-15 py-5 flex items-center justify-between">
          
          {/* Logo */}
          <NavLink to="/" className="text-2xl font-bold text-white">
            OceanTour.
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-white font-medium">
            {navLinks.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-semibold"
                      : "hover:text-black transition"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-5">
            <FaSearch className="text-white hover:text-black cursor-pointer" />
            <FaUserCircle className="text-white text-xl hover:text-black cursor-pointer" />
            <NavLink
              to="/booking"
              className="bg-black text-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition"
            >
              Book Now
            </NavLink>
          </div>

          {/* Mobile Menu Icon */}
          <div
            className="md:hidden text-xl cursor-pointer text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-[#f77105] px-6 pb-6"
          >
            <ul className="flex flex-col gap-4 text-white font-medium">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block pb-2 border-b border-white/30 ${
                        isActive ? "text-black" : "hover:text-black"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}

              <NavLink
                to="/booking"
                onClick={() => setOpen(false)}
                className="mt-4 text-center bg-black text-white py-2 rounded-full hover:bg-white hover:text-black transition"
              >
                Book Now
              </NavLink>
            </ul>
          </motion.div>
        )}
      </motion.nav>
    </header>
  );
}
