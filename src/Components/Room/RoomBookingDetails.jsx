import { motion } from "framer-motion";
import { FaPlane, FaMapMarkerAlt, FaStar } from "react-icons/fa";


export default function RoomBookingDetails() {
  const keyPoints = [
    "2 Beds, 1 Bath",
    "Ocean View Balcony",
    "Free Wi-Fi & Breakfast",
    "Air Conditioning",
    "Room Service 24/7",
    "Luxury Amenities",
  ];

  return (
    <section className="relative py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Road with moving icons */}
        <div className="relative w-full h-[500px] flex justify-center items-center">
          

          {/* SVG Road Path */}
          <svg className="absolute w-full h-full" viewBox="0 0 500 500" fill="none">
            <path
              d="M50 50 C150 100, 350 400, 450 450"
              stroke="#f77105"
              strokeWidth="3"
              strokeDasharray="10 10"
            />
          </svg>

          {/* Icons moving along the road */}
          <motion.div
            animate={{ pathLength: [0, 1] }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className="absolute"
          >
            <motion.div
              className="text-[#f77105] text-xl absolute"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              style={{
                offsetDistance: "0%",
                position: "absolute",
              }}
            >
              <FaPlane />
            </motion.div>
          </motion.div>

          {/* Additional icons */}
          <motion.div
            animate={{ x: [0, 200, 0], y: [0, 150, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            className="absolute text-[#f77105] text-lg"
          >
            <FaStar />
          </motion.div>

          <motion.div
            animate={{ x: [100, 300, 100], y: [50, 200, 50] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            className="absolute text-[#f77105] text-sm"
          >
            <FaMapMarkerAlt />
          </motion.div>
        </div>

        {/* Right Side: Hotel Details */}
        <div className="text-gray-900">
          <span className="inline-block mb-4 bg-[#f77105] text-white text-xs font-semibold px-4 py-1 rounded-full">
            Luxury Room
          </span>

          <h2 className="text-4xl font-bold mb-4">
            Deluxe Ocean View Room
          </h2>

          <p className="text-gray-600 mb-6 max-w-md">
            Experience the ultimate luxury with breathtaking ocean views, modern amenities, and exceptional service.
          </p>

          {/* Key Points */}
          <ul className="mb-6 space-y-2">
            {keyPoints.map((point, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <FaStar className="text-[#f77105]" /> {point}
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap">
            <button className="px-6 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
              Book Now
            </button>
            <button className="px-6 py-3 rounded-full border border-[#f77105] text-[#f77105] font-semibold hover:bg-[#f77105] hover:text-white transition cursor-pointer">
              View More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
