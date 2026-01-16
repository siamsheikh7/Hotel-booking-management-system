import { useState } from "react";
import { FaUserFriends, FaBed, FaRulerCombined } from "react-icons/fa";
import room1 from '../../assets/room/room-1.jpg';
import room2 from '../../assets/room/room-2.jpg';
import room3 from '../../assets/room/room-3.jpg';
import room4 from '../../assets/room/room-4.jpg';
import room5 from '../../assets/room/room-5.jpg';
import room6 from '../../assets/room/room-6.jpg';





const roomsData = [
  {
    id: 1,
    title: "Deluxe Ocean View",
    type: "Deluxe",
    price: 180,
    guests: 2,
    beds: 1,
    size: "35m²",
    image: room1,
  },
  {
    id: 2,
    title: "Family Suite",
    type: "Family",
    price: 260,
    guests: 4,
    beds: 2,
    size: "55m²",
    image: room2,
  },
  {
    id: 3,
    title: "Luxury King Suite",
    type: "Suite",
    price: 320,
    guests: 2,
    beds: 1,
    size: "60m²",
    image: room3,
  },
  {
    id: 4,
    title: "Standard Comfort Room",
    type: "Standard",
    price: 120,
    guests: 2,
    beds: 1,
    size: "28m²",
    image: room4,
  },
  {
    id: 5,
    title: "Premium Deluxe Room",
    type: "Deluxe",
    price: 210,
    guests: 2,
    beds: 1,
    size: "40m²",
    image: room5,
  },
  {
    id: 6,
    title: "Executive Suite",
    type: "Suite",
    price: 380,
    guests: 3,
    beds: 2,
    size: "70m²",
    image: room6,
  },
];

export default function RoomsSection() {
  const [filter, setFilter] = useState("All");

  const filteredRooms =
    filter === "All"
      ? roomsData
      : roomsData.filter((room) => room.type === filter);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* ===== Section Title ===== */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Choose Your Perfect Room
          </h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">
            Select from a range of rooms tailored to your comfort.
          </p>
        </div>

        {/* ===== Filter Bar ===== */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 cursor-pointer">
          {["All", "Standard", "Deluxe", "Suite", "Family"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full border transition cursor-pointer
                ${
                  filter === type
                    ? "bg-[#f77105] text-white border-[#f77105]"
                    : "bg-white text-gray-700 hover:bg-[#f77105] hover:text-white"
                }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* ===== Rooms Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="h-56 w-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  {room.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mt-3">
                  <span className="flex items-center gap-1">
                    <FaUserFriends /> {room.guests} Guests
                  </span>
                  <span className="flex items-center gap-1">
                    <FaBed /> {room.beds} Bed
                  </span>
                  <span className="flex items-center gap-1">
                    <FaRulerCombined /> {room.size}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-2xl font-bold text-[#f77105]">
                    ${room.price}
                    <span className="text-sm text-gray-500"> / night</span>
                  </span>

                  <button className="px-5 py-2 rounded-full bg-black text-white hover:bg-[#f77105] transition cursor-pointer">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
            <button className="mt-12 px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition mx-auto block cursor-pointer
            ">
              View All Rooms
            </button>
        </div>

      </div>
    </section>
  );
}
