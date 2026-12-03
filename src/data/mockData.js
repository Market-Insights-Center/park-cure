// ParkEasy Chicago - Mock Data Store
// Realistic Chicago events, venues, private residential driveways, and sample users

export const CHICAGO_EVENTS = [
  {
    id: "soldier-field-bears",
    name: "Bears vs. Packers",
    venue: "Soldier Field",
    neighborhood: "South Loop / Museum Campus",
    category: "NFL",
    date: "Sun, Oct 25 • 3:25 PM",
    coords: [41.8623, -87.6167],
    expectedCrowd: "61,500 attendees",
    trafficNotice: "Heavy congestion along S DuSable Lake Shore Drive and E Roosevelt Rd.",
    badge: "High Demand",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wrigley-field-cubs",
    name: "Cubs vs. Cardinals",
    venue: "Wrigley Field",
    neighborhood: "Wrigleyville / Lakeview",
    category: "MLB",
    date: "Sat, Oct 24 • 1:20 PM",
    coords: [41.9484, -87.6553],
    expectedCrowd: "41,000 attendees",
    trafficNotice: "Clark & Addison closed. Street parking restricted to City Zone 383 permits.",
    badge: "Zone 383 Enforced",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "united-center-bulls",
    name: "Bulls vs. Celtics",
    venue: "United Center",
    neighborhood: "Near West Side / West Loop",
    category: "NBA",
    date: "Fri, Oct 23 • 7:00 PM",
    coords: [41.8807, -87.6742],
    expectedCrowd: "21,000 attendees",
    trafficNotice: "Official lots $45-$60 with long post-game exit delays.",
    badge: "Official Lots Full",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "grant-park-fest",
    name: "Autumn Harvest & Music Fest",
    venue: "Grant Park",
    neighborhood: "The Loop / Downtown",
    category: "Festival",
    date: "Sat, Oct 24 • 11:00 AM",
    coords: [41.8757, -87.6189],
    expectedCrowd: "75,000 attendees",
    trafficNotice: "Columbus Dr & Jackson Blvd closed to vehicular traffic.",
    badge: "Road Closures",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80"
  }
];

export const INITIAL_SPOTS = [
  {
    id: "spot-5276",
    eventId: "soldier-field-bears",
    title: "Double-Wide Paved Driveway",
    address: "5276 W Street St, Chicago, IL 60605",
    shortAddress: "5276 W Street St",
    city: "Chicago, IL",
    coords: [41.8601, -87.6234],
    ratePerHour: 15,
    eventFlatRate: 35,
    walkTimeMin: 6,
    distanceMiles: 0.35,
    isOptimal: true,
    rating: 4.96,
    reviewsCount: 38,
    spotType: "Private Double Driveway",
    maxVehicle: "Full-Size SUV / Pickup Friendly",
    amenities: ["Camera Monitored", "Paved & Level", "No Blocking (Easy In/Out)", "Night Lighting"],
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80",
    host: {
      name: "Marcus & Sarah Jenkins",
      badge: "Superhost • 4 Yrs",
      phone1: "(123) 456-7890",
      phone2: "(123) 576-0694",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      note: "Park on the right side of the driveway. Pull forward past the sidewalk. We are home during the game if you need anything."
    },
    status: "available"
  },
  {
    id: "spot-1734",
    eventId: "soldier-field-bears",
    title: "Gated Concrete Parking Pad",
    address: "1734 W Street St, Chicago, IL 60616",
    shortAddress: "1734 W Street St",
    city: "Chicago, IL",
    coords: [41.8569, -87.6288],
    ratePerHour: 14,
    eventFlatRate: 30,
    walkTimeMin: 9,
    distanceMiles: 0.55,
    isOptimal: false,
    rating: 4.88,
    reviewsCount: 22,
    spotType: "Gated Pad behind House",
    maxVehicle: "Standard Sedan / Compact SUV",
    amenities: ["Gated Alley Access", "Motion Floodlights", "Keypad Entry"],
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80",
    host: {
      name: "Dave K.",
      badge: "Verified Resident",
      phone1: "(312) 491-0021",
      phone2: "(312) 491-0022",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      note: "Gate keypad code is 4492#. Drive right in and park adjacent to the brick garage."
    },
    status: "available"
  },
  {
    id: "spot-4821",
    eventId: "soldier-field-bears",
    title: "Covered Carport Space",
    address: "4821 W Street St, Chicago, IL 60605",
    shortAddress: "4821 W Street St",
    city: "Chicago, IL",
    coords: [41.8645, -87.6251],
    ratePerHour: 18,
    eventFlatRate: 40,
    walkTimeMin: 5,
    distanceMiles: 0.3,
    isOptimal: false,
    rating: 4.92,
    reviewsCount: 47,
    spotType: "Covered Carport",
    maxVehicle: "All Passenger Vehicles",
    amenities: ["Weather Protected", "Direct Sidewalk to Stadium", "Ring Doorbell"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80",
    host: {
      name: "Elena Rostova",
      badge: "Superhost",
      phone1: "(312) 880-9114",
      phone2: "(312) 880-9115",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      note: "Quick exit onto Michigan Ave after the game without highway bottleneck."
    },
    status: "available"
  },
  {
    id: "spot-5430",
    eventId: "soldier-field-bears",
    title: "Prairie District Driveway",
    address: "5430 S Indiana Ave, Chicago, IL 60616",
    shortAddress: "5430 S Indiana Ave",
    city: "Chicago, IL",
    coords: [41.8542, -87.6223],
    ratePerHour: 12,
    eventFlatRate: 28,
    walkTimeMin: 11,
    distanceMiles: 0.65,
    isOptimal: false,
    rating: 4.82,
    reviewsCount: 19,
    spotType: "Single Lane Driveway",
    maxVehicle: "Sedan or EV",
    amenities: ["Level 2 EV Charging Available", "Quiet Street"],
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    host: {
      name: "Jamal Washington",
      badge: "Verified Resident",
      phone1: "(773) 610-8290",
      phone2: "(773) 610-8291",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      note: "EV 240V plug on the exterior garage wall if you need a top-off."
    },
    status: "available"
  },
  {
    id: "spot-2767",
    eventId: "wrigley-field-cubs",
    title: "Sheffield Ave Two-Flat Driveway",
    address: "2767 N Sheffield Ave, Chicago, IL 60657",
    shortAddress: "2767 N Sheffield Ave",
    city: "Chicago, IL",
    coords: [41.9455, -87.6539],
    ratePerHour: 16,
    eventFlatRate: 40,
    walkTimeMin: 4,
    distanceMiles: 0.22,
    isOptimal: true,
    rating: 4.98,
    reviewsCount: 64,
    spotType: "Private Double Driveway",
    maxVehicle: "SUV / Sedan",
    amenities: ["Avoids All City Tow Zones", "Direct Path to Left Field Gate", "CCTV"],
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=800&q=80",
    host: {
      name: "Pat & Courtney O'Connor",
      badge: "Wrigleyville Resident",
      phone1: "(773) 555-0182",
      phone2: "(773) 555-0183",
      avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
      note: "Park on the left side of our driveway. Please do not block the sidewalk ramp."
    },
    status: "available"
  },
  {
    id: "spot-1820",
    eventId: "united-center-bulls",
    title: "Madison St Townhome Driveway",
    address: "1820 W Madison St, Chicago, IL 60612",
    shortAddress: "1820 W Madison St",
    city: "Chicago, IL",
    coords: [41.8819, -87.6718],
    ratePerHour: 15,
    eventFlatRate: 35,
    walkTimeMin: 4,
    distanceMiles: 0.2,
    isOptimal: true,
    rating: 4.95,
    reviewsCount: 42,
    spotType: "Paved Residential Pad",
    maxVehicle: "All Passenger Vehicles",
    amenities: ["Direct West Loop Access", "Skip Arena Lot Queues", "Lit Driveway"],
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80",
    host: {
      name: "Reggie Vance",
      badge: "Verified Host",
      phone1: "(312) 701-3389",
      phone2: "(312) 701-3390",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      note: "Footbridge to United Center Atrium is just 300 feet east."
    },
    status: "available"
  }
];

export const DEMO_BUYER_VEHICLES = [
  {
    id: "veh-subaru",
    name: "2024 Silver Subaru Outback",
    plate: "IL • CHI-8921",
    type: "Mid-size SUV",
    color: "Silver"
  },
  {
    id: "veh-tesla",
    name: "2023 White Tesla Model Y",
    plate: "IL • WINDY-7",
    type: "Electric SUV",
    color: "White"
  },
  {
    id: "veh-civic",
    name: "2021 Blue Honda Civic",
    plate: "IL • 482-LKE",
    type: "Sedan",
    color: "Blue"
  }
];

export const DEMO_BUYER = {
  name: "Alex Miller",
  car: "2024 Silver Subaru Outback",
  plate: "IL • CHI-8921",
  vehicleType: "Mid-size SUV",
  phone: "(312) 555-0199",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
  currentLocation: [41.8781, -87.6298]
};

export const DEMO_SELLER = {
  name: "Marcus Jenkins",
  title: "South Loop Host",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  totalEarnings: 717.50,
  pendingEarnings: 35.00,
  completedBookings: 24,
  rating: 4.96,
  drivewayAddress: "5276 W Street St, Chicago, IL",
  capacity: "2 Spaces"
};

