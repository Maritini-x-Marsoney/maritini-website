export const siteConfig = {
  name: "The Maritini Lounge & Garden Restaurant",
  location: "Bungoma Town, Bungoma County, Kenya",
  whatsapp: "+254722325395",
  email: "info@maritinilounge.co.ke",
  hours: "Open daily: 8 AM - late",
  
  // Navigation Links
  navLinks: [
    { label: "Rooms", href: "/#rooms" },
    { label: "The Bar", href: "/#bar" },
    { label: "Menu", href: "/#menu" },
    { label: "Garden", href: "/#garden" },
    { label: "What's On", href: "/whats-on"},
  ],

  // Accommodations Section
  rooms: [
    {
      id: "standard-room",
      name: "Standard Room",
      description: "A warm, well-appointed room with a double bed, en-suite bathroom, air conditioning, and free Wi-Fi. Perfect for a quiet overnight stay.",
      capacity: "2 guests",
      style: "Cosy & comfortable",
      price: "KSh 3,500 / night",
      image: "/images/rooms/standard-room.jpg",
    },
    {
      id: "deluxe-room",
      name: "Deluxe Room",
      description: "Spacious layout with a king-size bed, premium finishes, seating area, and garden views.",
      capacity: "2 guests",
      style: "Executive & relaxed",
      price: "KSh 5,000 / night",
      image: "/images/rooms/deluxe-room.jpg",
    },
    {
      id: "family-suite",
      name: "Family Suite",
      description: "Multi-room suite with living spaces, perfect for families or small groups visiting Bungoma.",
      capacity: "4 guests",
      style: "Spacious luxury",
      price: "KSh 8,500 / night",
      image: "/images/rooms/family-suite.jpg",
    },
  ],

  // Menu Section
  menu: {
    grill: [
      { name: "Mbuzi Choma 1/2", description: "Slow-grilled goat, ugali and kachumbari", price: "KSh 750" },
      { name: "Mbuzi Choma (Mkono)", description: "A whole leg of goat off the grill, made for sharing", price: "KSh 2000" },
      { name: "Pork Ribs / Chops", description: "Served with ugali, chapati, potato wedges, fries or rice", price: "KSh 750" },
    ],
    favourites: [
      { name: "Fish (Tilapia Kachero)", description: "Jumbo whole tilapia with ugali, fries or rice", price: "KSh 1600" },
      { name: "Tumbukiza 1/2", description: "Slow-stimmered stew, the Western Kenya favourite", price: "KSh 700" },
      { name: "Chicken Biryani", description: "Fragrant rice dish with tender chicken pieces", price: "KSh 1500" },
    ],
    drinks: [
      { name: "Lumboka Legend", description: "House special: makali, fresh fruits and lime", price: "KSh 400" },
      { name: "Maritini Special", description: "Fermented makali, pineapple watermelon & pawpaw", price: "KSh 300" },
      { name: "Tusker lager", description: "Always cold", price: "KSh 300" },
    ],
  },

  // Car Wash Rates
  carWash: [
    { service: "Exterior Wash & Rinse", price: "KSh 300" },
    { service: "Full Wash + Interior Vacuum", price: "KSh 500" },
    { service: "Full Wash + Polish", price: "KSh 800" },
    { service: "Engine Wash (on request)", price: "KSh 400" },
  ],

  // Instagram Mock Data
  instagramFeed: [
    {
      id: "1",
      caption: "Slow weekend mornings, the Maritini way.",
      image: "/images/instagram/post-1.jpg",
      link: "https://instagram.com/themaritinilounge",
    },
    {
      id: "2",
      caption: "Sunset pours and good company.",
      image: "/images/instagram/post-2.jpg",
      link: "https://instagram.com/themaritinilounge",
    },
    {
      id: "3",
      caption: "Live in the garden. See you this weekend.",
      image: "/images/instagram/post-3.jpg",
      link: "https://instagram.com/themaritinilounge",
    },
  ],
};