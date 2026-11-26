import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaSearch, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Facilities", path: "/facilities" },
    { name: "Offers", path: "/offers" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* ================= NAVBAR ================= */}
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
              <FaSearch
                onClick={() => setSearchOpen(true)}
                className="text-white hover:text-black cursor-pointer"
              />

              <NavLink to="/signup">
                <FaUserCircle className="text-white text-xl hover:text-black cursor-pointer" />
              </NavLink>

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

      {/* ================= SEARCH POPUP ================= */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-8 relative"
            >
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
              >
                <FaTimes />
              </button>

              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                Search Rooms & Tours
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Find rooms, facilities, offers, or destinations
              </p>

              <input
                type="text"
                placeholder="Search here..."
                className="w-full px-5 py-4 border rounded-lg outline-none focus:border-[#f77105]"
              />

              <button className="mt-5 w-full bg-[#f77105] text-white py-3 rounded-lg hover:bg-orange-600 transition font-medium">
                Search Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
