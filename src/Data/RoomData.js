import room1 from "../assets/room/room-1.jpg";
import room2 from "../assets/room/room-2.jpg";
import room3 from "../assets/room/room-3.jpg";
import room4 from "../assets/room/room-4.jpg";
import room5 from "../assets/room/room-5.jpg";
import room6 from "../assets/room/room-6.jpg";

export const roomsData = [
  {
    id: 1,
    slug: "deluxe-ocean-view",
    title: "Deluxe Ocean View",
    type: "Deluxe",
    price: 180,
    guests: 2,
    beds: 1,
    size: "35m²",
    image: room1,
    description:
      "Enjoy a luxurious stay with stunning ocean views, modern amenities, and premium comfort.",
    amenities: ["Ocean View", "Free WiFi", "Air Conditioning", "Balcony"],
  },
  {
    id: 2,
    slug: "family-suite",
    title: "Family Suite",
    type: "Family",
    price: 260,
    guests: 4,
    beds: 2,
    size: "55m²",
    image: room2,
    description:
      "Spacious family suite perfect for a relaxing vacation with kids and loved ones.",
    amenities: ["Family Friendly", "Free WiFi", "Mini Bar", "TV"],
  },
  {
    id: 3,
    slug: "luxury-king-suite",
    title: "Luxury King Suite",
    type: "Suite",
    price: 320,
    guests: 2,
    beds: 1,
    size: "60m²",
    image: room3,
    description:
      "Premium king suite offering top-tier comfort and exclusive services.",
    amenities: ["King Bed", "Jacuzzi", "Sea View", "Room Service"],
  },
  {
    id: 4,
    slug: "standard-comfort-room",
    title: "Standard Comfort Room",
    type: "Standard",
    price: 120,
    guests: 2,
    beds: 1,
    size: "28m²",
    image: room4,
    description:
      "A cozy and affordable room with all essential facilities for comfort.",
    amenities: ["Free WiFi", "Air Conditioning", "TV"],
  },
  {
    id: 5,
    slug: "premium-deluxe-room",
    title: "Premium Deluxe Room",
    type: "Deluxe",
    price: 210,
    guests: 2,
    beds: 1,
    size: "40m²",
    image: room5,
    description:
      "An upgraded deluxe room with stylish interior and enhanced comfort.",
    amenities: ["Balcony", "Free WiFi", "Mini Bar"],
  },
  {
    id: 6,
    slug: "executive-suite",
    title: "Executive Suite",
    type: "Suite",
    price: 380,
    guests: 3,
    beds: 2,
    size: "70m²",
    image: room6,
    description:
      "Executive suite designed for luxury travelers with premium services.",
    amenities: ["Living Area", "Jacuzzi", "Ocean View"],
  },
];
