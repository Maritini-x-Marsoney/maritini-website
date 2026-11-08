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
      { name: "Nyama Choma Platter", description: "Slow-grilled goat, kachumbari, ugali & greens", price: "KSh 1,200" },
      { name: "Maritini Grilled Chicken", description: "Half chicken, garden salad & seasoned fries", price: "KSh 950" },
      { name: "Beef Mishkaki", description: "Spiced beef skewers, pili pili & fries", price: "KSh 750" },
    ],
    favourites: [
      { name: "Kuku Kienyeji", description: "Served with either ugali, chapati, potato wedges, fries or rice", price: "KSh 400" },
      { name: "Pork Medium", description: "Served with either ugali, chapati, potato wedges, fries or rice", price: "KSh 700" },
      { name: "Mbuzi", description: "Served with either ugali, chapati, potato wedges, fries or rice", price: "KSh 450"},
    ],
    drinks: [
      { name: "Tusker Lager (Cold)", description: "500ml local favorite", price: "KSh 300" },
      { name: "Maritini Special Cocktail", description: "Fermented makali, pineapple & mint splash", price: "KSh 300" },
      { name: "Long Island", description: "Tequilla, vodka, gin, run, whisky", price: "KSh 500" },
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