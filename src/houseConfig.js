// src/houseConfig.js
export const HOUSE_DATA = {
  greeting: "Hello! Thank you for your interest in this property.",
  address: "123 Maple Avenue, Springfield",
  price: "$450,000",
  description: "A beautiful 3-bedroom home with a modern kitchen and a spacious backyard.",
  stats: {
    beds: 3,
    baths: 2,
    sqft: "2,100",
    lot: "0.5 Acres",
  },
  // Only the 'true' items will show up on your poster
  checklist: [
    { label: "Professional Photos", included: true },
    { label: "Floor Plan", included: true },
    { label: "Virtual Tour", included: false },
    { label: "Inspection Report", included: true },
    { label: "Energy Audit", included: false },
  ],
  contact: "Call or Text: (555) 012-3456"
};
