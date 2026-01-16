import brand1 from "../../assets/Btand-1.jpg";
import brand2 from "../../assets/Brand-2.png";
import brand3 from "../../assets/Brand-3.jpg";
import brand4 from "../../assets/Brand-4.png";

export default function TrustedBrands() {
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-15 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Title */}
        <span className="text-sm md:text-base text-gray-600 font-medium">
          Trusted by leading travel & hospitality brands
        </span>

        {/* Right Logos */}
        <div className="flex items-center gap-10 flex-wrap justify-center">
          <img
            src={brand1}
            alt="Brand 1"
            className="h-6 object-contain opacity-70 hover:opacity-100 transition"
          />
          <img
            src={brand2}
            alt="Brand 2"
            className="h-6 object-contain opacity-70 hover:opacity-100 transition"
          />
          <img
            src={brand3}
            alt="Brand 3"
            className="h-6 object-contain opacity-70 hover:opacity-100 transition"
          />
          <img
            src={brand4}
            alt="Brand 4"
            className="h-6 object-contain opacity-70 hover:opacity-100 transition"
          />
        </div>

      </div>
    </section>
  );
}
