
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
    description: "Explore the open world of San Andreas.",
    image: "https://placehold.co/600x400/171326/c47aff?text=GTA+San+Andreas",
    icon: "🎮",
    version: "1.0",
    size: "2 GB",
    downloadUrl: "#",
    features: ["Open World", "Action", "Adventure"]
  },
  {
    id: 2,
    name: "GTA Vice City",
    category: "Android Games",
    description: "Experience the classic Vice City adventure.",
    image: "https://placehold.co/600x400/171326/c47aff?text=GTA+Vice+City",
    icon: "🌆",
    version: "1.0",
    size: "1.5 GB",
    downloadUrl: "#",
    features: ["Open World", "Cars", "Missions"]
  },
  {
    id: 3,
    name: "GTA III",
    category: "Android Games",
    description: "Explore Liberty City.",
    image: "https://placehold.co/600x400/171326/c47aff?text=GTA+III",
    icon: "🚗",
    version: "1.0",
    size: "700 MB",
    downloadUrl: "#",
    features: ["Action", "Open World"]
  },
  {
    id: 4,
    name: "Hitman Blood Money",
    category: "PC Games",
    description: "A classic stealth action game.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Hitman",
    icon: "🎯",
    version: "1.0",
    size: "2 GB",
    downloadUrl: "#",
    features: ["Stealth", "Action", "Story"]
  },
  {
    id: 5,
    name: "Resident Evil 4",
    category: "PC Games",
    description: "Survival horror adventure.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Resident+Evil+4",
    icon: "🧟",
    version: "1.0",
    size: "4 GB",
    downloadUrl: "#",
    features: ["Horror", "Adventure", "Action"]
  },
  {
    id: 6,
    name: "Red Dead Redemption",
    category: "PC Games",
    description: "Explore a western open world.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Red+Dead+Redemption",
    icon: "🤠",
    version: "1.0",
    size: "10 GB",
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
    description: "Improve the visual appearance of the game.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Graphics+Mod",
    version: "1.0",
    downloadUrl: "#",
    features: ["HD Graphics", "Visual Effects"]
  },
  {
    id: 102,
    name: "Supercar Mod",
    game: "GTA San Andreas",
    category: "Car Mods",
    description: "Add custom supercars to your game.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Supercar+Mod",
    version: "1.0",
    downloadUrl: "#",
    features: ["New Cars", "Custom Models"]
  },
  {
    id: 103,
    name: "HD Skin Pack",
    game: "GTA Vice City",
    category: "Skin Mods",
    description: "A collection of custom character skins.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Skin+Pack",
    version: "1.0",
    downloadUrl: "#",
    features: ["HD Skins", "New Characters"]
  },
  {
    id: 104,
    name: "Vehicle Pack",
    game: "GTA Vice City",
    category: "Car Mods",
    description: "Add new vehicle designs.",
    image: "https://placehold.co/600x400/171326/c47aff?text=Vehicle+Pack",
    version: "1.0",
    downloadUrl: "#",
    features: ["Vehicles", "Custom Designs"]
  },
  {
    id: 105,
    name: "HD Graphics Pack",
    game: "GTA III",
    category: "Graphics Mods",
    description: "Enhanced graphics and visual effects.",
    image: "https://placehold.co/600x400/171326/c47aff?text=HD+Graphics",
    version: "1.0",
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


// GAME FUNCTIONS
export function getAllGames() {
  return games;
}

export function getGameById(id) {
  return games.find(game => game.id === Number(id));
}

export function getGamesByCategory(category) {
  if (category === "All") return games;

  return games.filter(game =>
    game.category.toLowerCase() === category.toLowerCase()
  );
}

export function searchGames(query) {
  const q = query.toLowerCase().trim();

  return games.filter(game =>
    game.name.toLowerCase().includes(q) ||
    game.category.toLowerCase().includes(q) ||
    game.description.toLowerCase().includes(q)
  );
}


// MOD FUNCTIONS
export function getAllMods() {
  return mods;
}

export function getModById(id) {
  return mods.find(mod => mod.id === Number(id));
}

export function getModsByCategory(category) {
  if (category === "All") return mods;

  return mods.filter(mod =>
    mod.category.toLowerCase() === category.toLowerCase()
  );
}

export function searchMods(query) {
  const q = query.toLowerCase().trim();

  return mods.filter(mod =>
    mod.name.toLowerCase().includes(q) ||
    mod.game.toLowerCase().includes(q) ||
    mod.category.toLowerCase().includes(q) ||
    mod.description.toLowerCase().includes(q)
  );
}
