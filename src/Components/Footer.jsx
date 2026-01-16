import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-15 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-white text-xl font-bold">
              OceanTour
            </span>
          </div>

          <p className="text-gray-400 leading-relaxed">
            Discover unforgettable journeys with trusted travel experts.
            Premium destinations, transparent pricing, and exceptional service.
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-6">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#f77105] transition cursor-pointer"
                >
                  <Icon className="text-sm text-white" />
                </div>
              )
            )}
          </div>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="text-white font-semibold mb-5">Company</h4>
          <ul className="space-y-3 text-sm">
            {["About Us", "Careers", "Blog", "Press", "Contact"].map(
              (item, idx) => (
                <li
                  key={idx}
                  className="hover:text-white transition cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-white font-semibold mb-5">Services</h4>
          <ul className="space-y-3 text-sm">
            {[
              "Hotel Booking",
              "Tour Packages",
              "Flight Booking",
              "Visa Assistance",
              "Travel Insurance",
            ].map((item, idx) => (
              <li
                key={idx}
                className="hover:text-white transition cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-white font-semibold mb-5">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 text-[#f77105]" />
              <span>Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#f77105]" />
              +880 1234 567 890
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[#f77105]" />
              support@oceantour.com
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-15 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <span>
            © {new Date().getFullYear()} OceanTour. All rights reserved.
          </span>

          <div className="flex gap-6 mt-4 md:mt-0">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item, idx) => (
                <span
                  key={idx}
                  className="hover:text-white transition cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
