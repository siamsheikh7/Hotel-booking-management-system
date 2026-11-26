import { useState } from "react";
import { FaUserFriends, FaBed, FaRulerCombined } from "react-icons/fa";
import { roomsData } from "../../Data/RoomData";
import { useNavigate } from "react-router-dom";

export default function AllRoomView() {
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const filteredRooms =
    filter === "All"
      ? roomsData
      : roomsData.filter((room) => room.type === filter);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Title */}
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            All Available Rooms
          </h2>
          <p className="text-gray-500 mt-2">
            Explore all rooms and choose your perfect stay
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["All", "Standard", "Deluxe", "Suite", "Family"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full border transition
                ${
                  filter === type
                    ? "bg-[#f77105] text-white border-[#f77105]"
                    : "bg-white hover:bg-[#f77105] hover:text-white"
                }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
            >
              <img
                src={room.image}
                alt={room.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">
                <h3
                  onClick={() => navigate(`/rooms/${room.id}`)}
                  className="text-xl font-semibold text-gray-900 cursor-pointer hover:text-[#f77105]"
                >
                  {room.title}
                </h3>

                <div className="flex gap-4 text-sm text-gray-500 mt-3">
                  <span className="flex items-center gap-1">
                    <FaUserFriends /> {room.guests}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaBed /> {room.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaRulerCombined /> {room.size}
                  </span>
                </div>

                <div className="flex justify-between mt-6">
                  <span className="text-2xl font-bold text-[#f77105]">
                    ${room.price}
                    <span className="text-sm"> / night</span>
                  </span>

                  <button
                    onClick={() =>
                      navigate("/booking", { state: { room } })
                    }
                    className="px-5 py-2 rounded-full bg-black text-white hover:bg-[#f77105]"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
