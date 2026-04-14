// src/houseConfig.js
export const HOUSE_DATA = {
  address: "Blk 5 Lot 20, Hudson Street, Broadway Homes, Muntingpulo, Lipa City",
  price: "₱1,300,000",
  cashOut: "As low as 1.1M",
  whatsappNumber: "639123456789", 
  description: "Experience the best of Lipa in this premium corner lot home. Nestled in a quiet and blooming community, this property offers a stunning view of Mt. Malarayat and the naturally cool Lipa climate. Strategically located for convenience, offering quick access to Lipa City Proper via the Lipa-Alaminos Road and the STAR Tollway. You're minutes away from top-tier private and public schools, major shopping malls, and high-level hospitals.",
  stats: {
    beds: "3",
    baths: "1",
    floor: "60 sqm",
    lot: "93 sqm",
  },
  // THE GALLERY: First item shows address, others show description
  gallery: [
    { url: "/images/20250410_183450.jpeg", description: "" },
    { url: "/images/20250410_183451.jpg", description: "" },
    { url: "/images/20250410_183537.jpg", description: "" },
    { url: "/images/20250410_183735.jpg", description: "" },
    { url: "/images/20250410_183944.jpg", description: "Spacious Professionally Landscaped Garden" },
    { url: "/images/20250410_187057.jpg", description: "Covered Service Area with Exit Door" },
    { url: "/images/20250410_195701.jpeg", description: "Toilet and Bathroom" },
    { url: "/images/20250411_075700.jpg", description: "Dining Area" },
    { url: "/images/20250411_075759.jpg", description: "Living area" },
    { url: "/images/20250411_075817.jpg", description: "" },
    { url: "/images/20250411_185419.jpg", description: "Room 1: Master's Bedroom" },
    { url: "/images/20250411_186955.jpg", description: "Room 2" },
    { url: "/images/20250411_194640.jpg", description: "Room 3" },
  ],
  checklist: [
    { label: "Premium Corner Lot", included: true },
    { label: "Tiled Parking Space", included: true },
    { label: "Covered & Tiled Service Area", included: true },
    { label: "Landscaped Garden", included: true },
    { label: "Screen Doors Installed", included: true },
    { label: "Grilled Windows (Padlock Ready)", included: true },
    { label: "Aircon Slots (2 Rooms)", included: true },
    { label: "Exit Door in Service Area", included: true },
  ],
  payment: {
    cashOut: "₱1,300,000",
    negotiable: true,
    monthlyAmortization: "₱15,367",
    amortizationPaid: "25 months",
    totalRemainingBalance: "Approx. ₱2,500,000",
    financing: "Pag-IBIG"
  }
};
