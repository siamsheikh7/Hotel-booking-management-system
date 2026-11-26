import { useParams } from "react-router-dom";
import { roomsData } from "../../Data/RoomData";
import {
  FaUserFriends,
  FaBed,
  FaRulerCombined,
  FaCheckCircle,
} from "react-icons/fa";

export default function RoomView() {
  const { slug } = useParams();
  const room = roomsData.find((r) => r.slug === slug);

  if (!room) {
    return <div className="py-20 text-center">Room not found</div>;
  }

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative h-[80vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${room.image})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6  text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {room.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-sm">
              <span className="flex items-center gap-2">
                <FaUserFriends /> {room.guests} Guests
              </span>
              <span className="flex items-center gap-2">
                <FaBed /> {room.beds} Beds
              </span>
              <span className="flex items-center gap-2">
                <FaRulerCombined /> {room.size}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DETAILS SECTION ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* ===== LEFT CONTENT ===== */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-6">
              Room Description
            </h2>

            <p className="text-gray-600 leading-relaxed mb-10">
              {room.description}
            </p>

            {/* Amenities */}
            <h3 className="text-2xl font-semibold mb-4">
              Room Amenities
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {room.amenities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-600"
                >
                  <FaCheckCircle className="text-[#f77105]" />
                  {item}
                </div>
              ))}
            </div>

            {/* Policies */}
            <div className="mt-12">
              <h3 className="text-2xl font-semibold mb-4">
                Hotel Policies
              </h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Check-in: 2:00 PM – Check-out: 12:00 PM</li>
                <li>No smoking inside rooms</li>
                <li>Pets are not allowed</li>
                <li>Free cancellation within 24 hours</li>
              </ul>
            </div>
          </div>

          {/* ===== RIGHT SIDEBAR (BOOKING CARD) ===== */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-28">

              <div className="mb-6">
                <span className="text-3xl font-bold text-[#f77105]">
                  ${room.price}
                </span>
                <span className="text-gray-500"> / night</span>
              </div>

              <div className="space-y-4">
                <input
                  type="date"
                  className="w-full border rounded-lg px-4 py-2"
                />
                <input
                  type="date"
                  className="w-full border rounded-lg px-4 py-2"
                />
                <select className="w-full border rounded-lg px-4 py-2">
                  <option>{room.guests} Guests</option>
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                </select>
              </div>

              <button className="w-full mt-6 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition">
                Book This Room
              </button>

              <p className="text-center text-sm text-gray-500 mt-4">
                No payment required now
              </p>
            </div>
          </aside>

        </div>
      </section>
    </>
  );
}
