import { FaPaperPlane } from "react-icons/fa";
import bgImage from "../../assets/hero.jpg";

export default function Newsletter() {
  return (
    <section className="relative py-10 min-h-[400px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* Left Visual */}
        <div className="hidden lg:flex justify-center items-center">
          <div className="w-72 h-72 relative bg-white/10 rounded-3xl flex items-center justify-center shadow-lg">
            {/* Plane Icon Floating */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#f77105] text-white p-3 rounded-full shadow-lg">
              <FaPaperPlane className="text-xl" />
            </div>
            <p className="absolute bottom-6 text-white font-semibold text-lg text-center">
              Explore the World
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="text-white">
          <span className="inline-block mb-4 bg-[#f77105] text-xs font-semibold px-4 py-1 rounded-full">
            Newsletter
          </span>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Subscribe for Exclusive Travel Deals
          </h2>

          <p className="text-white/80 mb-8 max-w-md">
            Join our newsletter to receive handpicked travel destinations, tips, and limited-time offers.
          </p>

          {/* Form */}
          <form className="flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3 rounded-full outline-none border border-white/30 bg-white/10 placeholder-white/70 focus:bg-white/20 transition"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-[#f77105] hover:bg-orange-600 transition font-semibold text-white cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
