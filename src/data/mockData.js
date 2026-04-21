export const stations = [
  {
    id: 1,
    name: "Tesla Supercharger - Santa Monica",
    address: "1550 5th St, Santa Monica, CA 90401",
    lat: 34.0129,
    lng: -118.4907,
    status: "available",
    type: "Level 3 DC Fast",
    power: "250 kW",
    price: "$0.34/kWh",
    distance: "1.2 miles",
    stalls: "12/16 free",
    rating: 4.9,
  },
  {
    id: 2,
    name: "VoltEdge Hub - Beverly Hills",
    address: "9500 Wilshire Blvd, Beverly Hills, CA 90212",
    lat: 34.0673,
    lng: -118.3997,
    status: "busy",
    type: "Ultra Fast",
    power: "350 kW",
    price: "$0.42/kWh",
    distance: "4.5 miles",
    stalls: "2/8 free",
    rating: 4.8,
  },
  {
    id: 3,
    name: "ChargePoint - Downtown LA",
    address: "601 S Figueroa St, Los Angeles, CA 90017",
    lat: 34.0486,
    lng: -118.2589,
    status: "available",
    type: "Level 2",
    power: "50 kW",
    price: "$0.20/kWh",
    distance: "8.1 miles",
    stalls: "4/4 free",
    rating: 4.5,
  },
  {
    id: 4,
    name: "Electrify America - Culver City",
    address: "8650 Washington Blvd, Culver City, CA 90232",
    lat: 34.0264,
    lng: -118.3915,
    status: "available",
    type: "Fast Charger",
    power: "150 kW",
    price: "$0.31/kWh",
    distance: "2.8 miles",
    stalls: "6/10 free",
    rating: 4.7,
  }
];

export const usageStats = [
  { name: 'Mon', energy: 45 },
  { name: 'Tue', energy: 52 },
  { name: 'Wed', energy: 38 },
  { name: 'Thu', energy: 65 },
  { name: 'Fri', energy: 82 },
  { name: 'Sat', energy: 95 },
  { name: 'Sun', energy: 70 },
];

export const userProfile = {
  name: "Alexander Volt",
  car: "Tesla Model S Plaid",
  battery: 68,
  range: "245 mi",
  history: [
    { date: "Oct 20", station: "Santa Monica Hub", energy: "42kWh", cost: "$14.28" },
    { date: "Oct 18", station: "Beverly Hills", energy: "58kWh", cost: "$24.36" },
  ]
};
