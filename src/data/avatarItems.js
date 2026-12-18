/**
 * Katalog Item Kostum & Aksesoris Avatar SOKRABOT (Gaya Chibi Qbit)
 * Terhubung dengan progres misi (unlock setiap selesai misi 1–5 + Arena Rantai Makanan)
 */

export const SKIN_TONES = [
  { id: "skin_1", name: "Cerah Hangat", color: "#FDE4CF" },
  { id: "skin_2", name: "Kuning Langsat", color: "#F6C8A4" },
  { id: "skin_3", name: "Sawo Matang", color: "#E0A87E" },
  { id: "skin_4", name: "Cokelat Hangat", color: "#C68642" },
  { id: "skin_5", name: "Cokelat Gelap", color: "#7C4A2D" }
];

export const HAIR_COLORS = [
  { id: "hcol_black", name: "Hitam", color: "#1F2937" },
  { id: "hcol_brown", name: "Cokelat", color: "#5C3A21" },
  { id: "hcol_amber", name: "Kastanye", color: "#B45309" },
  { id: "hcol_teal", name: "Teal", color: "#0F766E" },
  { id: "hcol_purple", name: "Ungu", color: "#7C3AED" },
  { id: "hcol_rose", name: "Merah Mawar", color: "#E11D48" }
];

export const OUTFIT_COLORS = [
  { id: "ocol_green", name: "Hijau Sawah", color: "#2E7D32" },
  { id: "ocol_blue", name: "Biru Langit", color: "#0284C7" },
  { id: "ocol_amber", name: "Kuning Energi", color: "#D97706" },
  { id: "ocol_red", name: "Merah Berani", color: "#DC2626" },
  { id: "ocol_purple", name: "Ungu Misteri", color: "#7C3AED" },
  { id: "ocol_pink", name: "Merah Muda", color: "#EC4899" },
  { id: "ocol_teal", name: "Toska Alam", color: "#0D9488" },
  { id: "ocol_slate", name: "Abu Gelap", color: "#334155" }
];

export const HAIR_STYLES = [
  { id: "none_hair", name: "Botak", rarity: "Umum", unlockRequirement: null },
  { id: "short_spiky", name: "Pendek Rapi", rarity: "Umum", unlockRequirement: null },
  { id: "parted_middle", name: "Belah Tengah", rarity: "Umum", unlockRequirement: null },
  { id: "bob_cute", name: "Rambut Bob", rarity: "Umum", unlockRequirement: null },
  { id: "long_straight", name: "Rambut Panjang", rarity: "Umum", unlockRequirement: null },
  { id: "ponytail", name: "Kuncir Kuda", rarity: "Umum", unlockRequirement: null },
  { id: "twin_buns", name: "Cepol Dua", rarity: "Umum", unlockRequirement: null },
  { id: "curly", name: "Keriting", rarity: "Umum", unlockRequirement: null },
  { id: "hijab_casual", name: "Hijab", rarity: "Umum", unlockRequirement: null },
  {
    id: "hijab_explorer",
    name: "Hijab Petualang",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  }
];

export const OUTFIT_STYLES = [
  // ── STARTER (GRATIS SEJAK AWAL) ───────────────────────────────────────────
  { id: "tshirt", name: "Kaos Polos", rarity: "Umum", unlockRequirement: null },
  { id: "hoodie_green", name: "Hoodie Santai", rarity: "Umum", unlockRequirement: null },
  { id: "school_uniform", name: "Seragam SD", rarity: "Umum", unlockRequirement: null },
  { id: "overalls", name: "Baju Kebun", rarity: "Umum", unlockRequirement: null },
  { id: "varsity_jacket", name: "Jaket Varsity", rarity: "Umum", unlockRequirement: null },
  { id: "rainbow_sweater", name: "Sweter Pelangi", rarity: "Umum", unlockRequirement: null },
  { id: "jersey_persib", name: "Jersey Persib", rarity: "Umum", unlockRequirement: null },
  { id: "jersey_mu", name: "Jersey Man United", rarity: "Umum", unlockRequirement: null },
  { id: "brown_floral_dress", name: "Tunik Bunga Cokelat", rarity: "Umum", unlockRequirement: null },
  { id: "lab_coat", name: "Jas Ilmuwan", rarity: "Umum", unlockRequirement: null },

  // ── UNLOCK MISI 1 ─────────────────────────────────────────────────────────
  {
    id: "leaf_jacket",
    name: "Jaket Peneliti Daun",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "tropical_shirt",
    name: "Kemeja Bunga Tropis",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },

  // ── UNLOCK MISI 2 ─────────────────────────────────────────────────────────
  {
    id: "energy_vest",
    name: "Rompi Pelacak Energi",
    rarity: "Langka",
    unlockRequirement: "misi_2",
    unlockLabel: "Selesaikan Misi 2"
  },
  {
    id: "puffer_orange",
    name: "Jaket Puffer Oranye",
    rarity: "Langka",
    unlockRequirement: "misi_2",
    unlockLabel: "Selesaikan Misi 2"
  },

  // ── UNLOCK MISI 3 ─────────────────────────────────────────────────────────
  {
    id: "eagle_cape",
    name: "Jubah Pengintai Elang",
    rarity: "Epik",
    unlockRequirement: "misi_3",
    unlockLabel: "Selesaikan Misi 3"
  },
  {
    id: "cloud_cloak",
    name: "Jaket Awan Merah",
    rarity: "Epik",
    unlockRequirement: "misi_3",
    unlockLabel: "Selesaikan Misi 3"
  },

  // ── UNLOCK MISI 4 ─────────────────────────────────────────────────────────
  {
    id: "eco_ranger",
    name: "Seragam Tim Ekosistem",
    rarity: "Epik",
    unlockRequirement: "misi_4",
    unlockLabel: "Selesaikan Misi 4"
  },
  {
    id: "batik_nusantara",
    name: "Kemeja Batik Sawah",
    rarity: "Epik",
    unlockRequirement: "misi_4",
    unlockLabel: "Selesaikan Misi 4"
  },

  // ── UNLOCK MISI 5 & ARENA ─────────────────────────────────────────────────
  {
    id: "master_suit",
    name: "Zirah Penyelamat Alam",
    rarity: "Legendaris",
    unlockRequirement: "misi_5",
    unlockLabel: "Selesaikan Misi 5"
  },
  {
    id: "astro_suit",
    name: "Setelan Penjelajah Bintang",
    rarity: "Legendaris",
    unlockRequirement: "arena_game",
    unlockLabel: "Selesaikan Arena Rantai Makanan"
  }
];

export const PANTS_STYLES = [
  { id: "jeans_blue", name: "Celana Jeans", color: "#1D4ED8", type: "pants", rarity: "Umum", unlockRequirement: null },
  { id: "cargo_dark", name: "Celana Kargo", color: "#1E293B", type: "cargo", rarity: "Umum", unlockRequirement: null },
  { id: "chino_khaki", name: "Celana Krem", color: "#B45309", type: "pants", rarity: "Umum", unlockRequirement: null },
  { id: "shorts_teal", name: "Celana Pendek", color: "#0D9488", type: "shorts", rarity: "Umum", unlockRequirement: null },
  { id: "pleated_skirt", name: "Rok Lipit", color: "#B91C1C", type: "skirt", rarity: "Umum", unlockRequirement: null },
  { id: "jogger_grey", name: "Celana Jogger", color: "#475569", type: "jogger", rarity: "Umum", unlockRequirement: null },
  {
    id: "ranger_olive",
    name: "Celana Rimba",
    color: "#166534",
    type: "cargo",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "batik_pants",
    name: "Celana Batik",
    color: "#78350F",
    type: "batik",
    rarity: "Epik",
    unlockRequirement: "misi_3",
    unlockLabel: "Selesaikan Misi 3"
  },
  {
    id: "gold_trim",
    name: "Celana Master",
    color: "#4C1D95",
    type: "master",
    rarity: "Legendaris",
    unlockRequirement: "misi_5",
    unlockLabel: "Selesaikan Misi 5"
  }
];

export const SHOE_STYLES = [
  { id: "sneakers_red", name: "Sneakers Merah", color: "#EF4444", rarity: "Umum", unlockRequirement: null },
  { id: "sneakers_blue", name: "Sneakers Biru", color: "#2563EB", rarity: "Umum", unlockRequirement: null },
  { id: "boots_brown", name: "Sepatu Bot", color: "#78350F", rarity: "Umum", unlockRequirement: null },
  { id: "shoes_black", name: "Sepatu Sekolah", color: "#111827", rarity: "Umum", unlockRequirement: null },
  { id: "gold_boots", name: "Sepatu Emas", color: "#D97706", rarity: "Epik", unlockRequirement: "misi_3", unlockLabel: "Selesaikan Misi 3" }
];

export const HAT_STYLES = [
  { id: "none", name: "Tanpa Topi", rarity: "Umum", unlockRequirement: null },
  { id: "beanie", name: "Kupluk Rajut", rarity: "Umum", unlockRequirement: null },
  { id: "cap", name: "Topi Baseball", rarity: "Umum", unlockRequirement: null },
  { id: "bucket_hat", name: "Topi Bucket", rarity: "Umum", unlockRequirement: null },
  { id: "headband", name: "Ikat Kepala", rarity: "Umum", unlockRequirement: null },
  {
    id: "detective_hat",
    name: "Topi Detektif",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "caping",
    name: "Caping Pak Budi",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "sun_visor",
    name: "Topi Surya",
    rarity: "Langka",
    unlockRequirement: "misi_2",
    unlockLabel: "Selesaikan Misi 2"
  },
  {
    id: "cowboy_hat",
    name: "Topi Koboi",
    rarity: "Epik",
    unlockRequirement: "misi_3",
    unlockLabel: "Selesaikan Misi 3"
  },
  {
    id: "ranger_beret",
    name: "Baret Penjaga",
    rarity: "Epik",
    unlockRequirement: "misi_4",
    unlockLabel: "Selesaikan Misi 4"
  },
  {
    id: "eco_crown",
    name: "Mahkota Ekosistem",
    rarity: "Legendaris",
    unlockRequirement: "misi_5",
    unlockLabel: "Selesaikan Misi 5"
  }
];

export const ACCESSORY_STYLES = [
  { id: "none", name: "Polos", rarity: "Umum", unlockRequirement: null },
  { id: "glasses", name: "Kacamata", rarity: "Umum", unlockRequirement: null },
  { id: "necklace_gold", name: "Kalung Rantai", rarity: "Umum", unlockRequirement: null },
  { id: "necklace_pearl", name: "Kalung Mutiara", rarity: "Umum", unlockRequirement: null },
  { id: "scarf_red", name: "Syal Merah", rarity: "Umum", unlockRequirement: null },
  {
    id: "necklace_leaf",
    name: "Kalung Liontin Daun",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "magnifying_glass",
    name: "Kaca Pembesar",
    rarity: "Langka",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "solar_shades",
    name: "Kacamata Surya",
    rarity: "Langka",
    unlockRequirement: "misi_2",
    unlockLabel: "Selesaikan Misi 2"
  },
  {
    id: "binoculars",
    name: "Teropong Elang",
    rarity: "Epik",
    unlockRequirement: "misi_3",
    unlockLabel: "Selesaikan Misi 3"
  },
  {
    id: "foodchain_medal",
    name: "Medali Rantai Makanan",
    rarity: "Epik",
    unlockRequirement: "arena_game",
    unlockLabel: "Selesaikan Arena Rantai Makanan"
  }
];

export const BG_STYLES = [
  { id: "mint", name: "Hijau Segar", rarity: "Umum", gradient: "linear-gradient(135deg, #D1FAE5, #A7F3D0)", unlockRequirement: null },
  { id: "sky", name: "Langit Cerah", rarity: "Umum", gradient: "linear-gradient(135deg, #E0F2FE, #BAE6FD)", unlockRequirement: null },
  { id: "peach", name: "Persik Hangat", rarity: "Umum", gradient: "linear-gradient(135deg, #FFEDD5, #FED7AA)", unlockRequirement: null },
  { id: "lavender", name: "Ungu Muda", rarity: "Umum", gradient: "linear-gradient(135deg, #F3E8FF, #DDD6FE)", unlockRequirement: null },
  {
    id: "rice_field",
    name: "Sawah Pagi",
    rarity: "Langka",
    gradient: "linear-gradient(135deg, #FEF9C3, #86EFAC)",
    unlockRequirement: "misi_1",
    unlockLabel: "Selesaikan Misi 1"
  },
  {
    id: "golden_energy",
    name: "Cahaya Energi",
    rarity: "Langka",
    gradient: "linear-gradient(135deg, #FEF3C7, #FBBF24)",
    unlockRequirement: "misi_2",
    unlockLabel: "Selesaikan Misi 2"
  },
  {
    id: "ocean_breeze",
    name: "Biru Samudra",
    rarity: "Epik",
    gradient: "linear-gradient(135deg, #0EA5E9, #1E3A8A)",
    unlockRequirement: "misi_3",
    unlockLabel: "Selesaikan Misi 3"
  },
  {
    id: "sunset_field",
    name: "Sawah Senja",
    rarity: "Epik",
    gradient: "linear-gradient(135deg, #FB923C, #DC2626)",
    unlockRequirement: "misi_4",
    unlockLabel: "Selesaikan Misi 4"
  },
  {
    id: "galaxy_eco",
    name: "Bintang Ekosistem",
    rarity: "Legendaris",
    gradient: "linear-gradient(135deg, #1E1B4B, #6D28D9)",
    unlockRequirement: "misi_5",
    unlockLabel: "Selesaikan Misi 5"
  }
];

export const DEFAULT_AVATAR_CONFIG = {
  skinTone: "#E0A87E",
  hairStyle: "none_hair",
  hairColor: "#1F2937",
  outfitStyle: "hoodie_green",
  outfitColor: "#2E7D32",
  pantsStyle: "cargo_dark",
  shoeStyle: "sneakers_red",
  hatStyle: "beanie",
  accessoryStyle: "none",
  bgStyle: "mint"
};

export function getItemsUnlockedByRequirement(requirementId) {
  const allGroups = [
    { category: "Rambut/Hijab", items: HAIR_STYLES },
    { category: "Baju / Kostum", items: OUTFIT_STYLES },
    { category: "Celana", items: PANTS_STYLES },
    { category: "Sepatu", items: SHOE_STYLES },
    { category: "Topi", items: HAT_STYLES },
    { category: "Aksesoris", items: ACCESSORY_STYLES },
    { category: "Latar Belakang", items: BG_STYLES }
  ];

  const unlocked = [];
  allGroups.forEach((group) => {
    group.items.forEach((item) => {
      if (item.unlockRequirement === requirementId) {
        unlocked.push({ ...item, category: group.category });
      }
    });
  });
  return unlocked;
}
