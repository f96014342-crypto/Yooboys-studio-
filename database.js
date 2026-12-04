/* =====================================
   YOOBOYS STUDIO - DATABASE.JS
   Gaming Mods Website Database
===================================== */

// GAME DATABASE
export const games = [
  {
    id: 1,
    name: "GTA San Andreas",
    category: "Android Games",
    platform: "Android",
    badge: "VERIFIED",
    rating: "9.4/10",
    downloads: "24.5K",
    description: "Explore the open world of San Andreas with classic missions, vehicles, and street action.",
    image: "https://placehold.co/600x400/171326/c47aff?text=GTA+San+Andreas",
    icon: "🎮",
    version: "2.11",
    size: "2 GB",
    requirements: {
      os: "Android 7.0+",
      ram: "4 GB RAM",
      storage: "2.6 GB Free"
    },
    downloadUrl: "#",
    features: ["Open World", "Action", "Adventure"]
  },
  {
    id: 2,
    name: "GTA Vice City",
    category: "Android Games",
    platform: "Android",
    badge: "VERIFIED",
    rating: "9.1/10",
    downloads: "18.1K",
    description: "Experience the classic 80s neon Vice City adventure with iconic cars and storylines.",
    image: "https://placehold.co/600x400/171326/c47aff?text=GTA+Vice+City",
    icon: "🌆",
    version: "1.09",
    size: "1.5 GB",
    requirements: {
      os: "Android 7.0+",
      ram: "3 GB RAM",
      storage: "2 GB Free"
    },
    downloadUrl: "#",
    features: ["Open World", "Cars", "Missions"]
  },
  {
    id: 3,
    name: "GTA III",
    category: "Android Games",
    platform: "Android",
    badge: "FREE",
    rating: "8.7/10",
    downloads: "9.4K",
    description: "Explore Liberty City where the 3D open-world crime genre began.",
    image: "https://placehold.co/600x400/171326/c47aff?text=GTA+III",
    icon: "🚗",
    version: "1.8",
    size: "700 MB",
    requirements: {
      os: "Android 7.0+",
      ram: "2 GB RAM",
      storage: "1.2 GB Free"
    },
    downloadUrl: "#",
    features: ["Action", "Open World"]
  },
  {
    id: 4,
    name: "Hitman Blood Money",
    category: "PC Games",
    platform: "PC",
    badge: "VERIFIED",
    rating: "9.2/10",
    downloads: "12.8K",
    description: "A classic stealth action game featuring contracts, disguises, and tactical planning.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Hitman",
    icon: "🎯",
    version: "1.0",
    size: "2 GB",
    requirements: {
      os: "Windows 10 / 11",
      ram: "4 GB RAM",
      storage: "5 GB Free"
    },
    downloadUrl: "#",
    features: ["Stealth", "Action", "Story"]
  },
  {
    id: 5,
    name: "Resident Evil 4",
    category: "PC Games",
    platform: "PC",
    badge: "VERIFIED",
    rating: "9.5/10",
    downloads: "15.6K",
    description: " intense survival horror adventure with action-packed combat and atmosphere.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Resident+Evil+4",
    icon: "🧟",
    version: "1.0",
    size: "4 GB",
    requirements: {
      os: "Windows 10 / 11",
      ram: "8 GB RAM",
      storage: "12 GB Free"
    },
    downloadUrl: "#",
    features: ["Horror", "Adventure", "Action"]
  },
  {
    id: 6,
    name: "Red Dead Redemption",
    category: "PC Games",
    platform: "PC",
    badge: "FEATURED",
    rating: "9.6/10",
    downloads: "21.0K",
    description: "Explore a vast frontier open world filled with outlaws, bounties, and stories.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Red+Dead+Redemption",
    icon: "🤠",
    version: "1.0",
    size: "10 GB",
    requirements: {
      os: "Windows 10 / 11",
      ram: "8 GB RAM",
      storage: "15 GB Free"
    },
    downloadUrl: "#",
    features: ["Open World", "Adventure", "Action"]
  }
];

// MOD DATABASE
export const mods = [
  {
    id: 101,
    name: "Realistic Graphics Mod",
    game: "GTA San Andreas",
    category: "Graphics Mods",
    platform: "PC / Android",
    badge: "VERIFIED",
    rating: "9.3/10",
    downloads: "14.2K",
    description: "Improve the visual appearance of the game with sharper lighting, reflections, and shaders.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Graphics+Mod",
    version: "1.0",
    requirements: {
      os: "Android 8+ / Windows 10+",
      ram: "4 GB+ Recommended",
      storage: "350 MB Free"
    },
    downloadUrl: "#",
    features: ["HD Graphics", "Visual Effects", "Better Lighting"]
  },
  {
    id: 102,
    name: "Supercar Mod",
    game: "GTA San Andreas",
    category: "Car Mods",
    platform: "Android",
    badge: "POPULAR",
    rating: "9.0/10",
    downloads: "19.7K",
    description: "Add custom high-speed supercars with detailed interiors and handling to your game.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Supercar+Mod",
    version: "1.0",
    requirements: {
      os: "Android 7.0+",
      ram: "4 GB RAM",
      storage: "500 MB Free"
    },
    downloadUrl: "#",
    features: ["New Cars", "Custom Models", "Fast Handling"]
  },
  {
    id: 103,
    name: "HD Skin Pack",
    game: "GTA Vice City",
    category: "Skin Mods",
    platform: "Android",
    badge: "FREE",
    rating: "8.8/10",
    downloads: "7.8K",
    description: "A collection of custom character skins with crisp textures for Vice City.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Skin+Pack",
    version: "1.0",
    requirements: {
      os: "Android 7.0+",
      ram: "3 GB RAM",
      storage: "180 MB Free"
    },
    downloadUrl: "#",
    features: ["HD Skins", "New Characters"]
  },
  {
    id: 104,
    name: "Vehicle Pack",
    game: "GTA Vice City",
    category: "Car Mods",
    platform: "PC / Android",
    badge: "VERIFIED",
    rating: "8.9/10",
    downloads: "10.3K",
    description: "Add new vehicle designs, sports cars, and classics with clean textures.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Vehicle+Pack",
    version: "1.0",
    requirements: {
      os: "Android 7+ / Windows 10+",
      ram: "4 GB RAM",
      storage: "420 MB Free"
    },
    downloadUrl: "#",
    features: ["Vehicles", "Custom Designs"]
  },
  {
    id: 105,
    name: "HD Graphics Pack",
    game: "GTA III",
    category: "Graphics Mods",
    platform: "Android",
    badge: "FREE",
    rating: "8.6/10",
    downloads: "6.5K",
    description: "Enhanced graphics, cleaner textures, and improved visual effects for Liberty City.",
    image: "https://placehold.co/600x400/171326/c47aff?text=HD+Graphics",
    version: "1.0",
    requirements: {
      os: "Android 7.0+",
      ram: "3 GB RAM",
      storage: "250 MB Free"
    },
    downloadUrl: "#",
    features: ["HD Textures", "Lighting"]
  }
];

// CATEGORY DATABASE
export const categories = [
  "All",
  "GTA Mods",
  "Car Mods",
  "Graphics Mods",
  "Skin Mods",
  "Android Games",
  "PC Games"
];
     
