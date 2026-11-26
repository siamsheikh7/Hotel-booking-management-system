import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { FaBed, FaBath, FaUser } from "react-icons/fa";
import {offers} from '../../Data/LimitedRoomData';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";




export default function SpecialOffers() {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-2 bg-[#f77105] text-white text-sm font-semibold px-5 py-2 rounded-full shadow">
            Hot Offer
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Limited Time Deals
          </h2>
          <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
            Book now and enjoy exclusive offers on our premium rooms for a limited time.
          </p>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={3}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {offers.map((offer) => (
            <SwiperSlide key={offer.id}>
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition relative">

                {/* Image */}
                <div className="h-56 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col justify-between ">
                  <div>
                    <Link to={`/special-offer/${offer.id}`}>
                     <h3 className="text-lg font-semibold text-gray-900 hover:text-[#f77105] transition cursor-pointer">
                     {offer.title}
                     </h3>
                    </Link>

                    <p className="text-sm text-gray-500 mt-1">{offer.nights}</p>
                    

                    {/* Amenities */}
                    <div className="flex items-center gap-4 mt-3 text-gray-500 text-sm">
                      <span className="flex items-center gap-1">
                        <FaBed className="text-[#f77105]" /> {offer.beds} Beds
                      </span>
                      <span className="flex items-center gap-1">
                        <FaBath className="text-[#f77105]" /> {offer.baths} Baths
                      </span>
                      <span className="flex items-center gap-1">
                        <FaUser className="text-[#f77105]" /> {offer.people} People
                      </span>
                    </div>
                  </div>

                  {/* Price & Button */}
                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-gray-400 line-through text-sm">${offer.oldPrice}</span>
                      <span className="text-[#f77105] font-bold text-lg">${offer.newPrice}</span>
                    </div>
                    <button 
                    onClick={() =>
                     navigate("/booking", {
                     state: {
                      room,
                      },
                     })
                    }
                    
                    className="px-3 py-1 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition text-sm font-semibold cursor-pointer">
                      Book Now
                    </button>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
