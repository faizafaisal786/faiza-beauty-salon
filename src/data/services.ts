export interface ServiceItem {
  name: string;
  price: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  emoji: string;
  color: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hydra-facial",
    label: "Hydra Facial",
    emoji: "✨",
    color: "from-violet-100 to-purple-50",
    items: [
      { name: "Hydra Facial", price: "5,000 – 7,000" },
    ],
  },
  {
    id: "threading",
    label: "Threading",
    emoji: "🪡",
    color: "from-rose-100 to-pink-50",
    items: [
      { name: "Eyebrows", price: "150" },
      { name: "Upper Lips", price: "100" },
      { name: "Lower Lips", price: "100" },
      { name: "Forehead", price: "100" },
      { name: "Chin", price: "100 – 250" },
      { name: "Full Face", price: "1,000" },
    ],
  },
  {
    id: "waxing",
    label: "Waxing",
    emoji: "🌿",
    color: "from-amber-100 to-yellow-50",
    items: [
      { name: "Half Arms", price: "600" },
      { name: "Full Arms", price: "800" },
      { name: "Half Legs", price: "700" },
      { name: "Full Legs", price: "1,500" },
      { name: "Full Body", price: "4,000+" },
    ],
  },
  {
    id: "hot-wax",
    label: "Hot Wax",
    emoji: "🕯️",
    color: "from-orange-100 to-amber-50",
    items: [
      { name: "Eyebrows", price: "150" },
      { name: "Upper Lips", price: "150" },
      { name: "Side Wax", price: "450" },
      { name: "Chin", price: "250" },
      { name: "Forehead", price: "150" },
      { name: "Full Face", price: "1,200 – 1,500" },
    ],
  },
  {
    id: "facials",
    label: "Facials",
    emoji: "🌸",
    color: "from-pink-100 to-rose-50",
    items: [
      { name: "Normal", price: "1,200" },
      { name: "Herbal", price: "1,800" },
      { name: "Whitening", price: "1,600" },
      { name: "Derma Whitening", price: "1,800" },
      { name: "Fruit", price: "1,800" },
      { name: "Gold", price: "2,500" },
      { name: "Pearl", price: "3,500" },
      { name: "Janssen Whitening", price: "5,500" },
      { name: "Acne", price: "2,000" },
      { name: "Lifting", price: "3,000" },
    ],
  },
  {
    id: "bleach",
    label: "Bleach",
    emoji: "🌟",
    color: "from-yellow-100 to-lime-50",
    items: [
      { name: "Normal Bleach", price: "450" },
      { name: "Herbal Bleach", price: "500" },
      { name: "Whitening Bleach", price: "500" },
      { name: "Skin Polish", price: "700 – 800" },
      { name: "Half Arms", price: "500" },
      { name: "Full Arms", price: "600" },
      { name: "Body Polishing", price: "6,000" },
    ],
  },
  {
    id: "cleansing",
    label: "Cleansing",
    emoji: "💦",
    color: "from-blue-100 to-sky-50",
    items: [
      { name: "Normal", price: "700" },
      { name: "Herbal", price: "800" },
      { name: "Whitening", price: "1,000" },
      { name: "Janssen", price: "2,500" },
      { name: "Fruit", price: "1,800" },
      { name: "Derma Whitening", price: "1,200" },
    ],
  },
  {
    id: "hair-treatment",
    label: "Hair Treatment",
    emoji: "💇‍♀️",
    color: "from-teal-100 to-emerald-50",
    items: [
      { name: "Protein Treatment", price: "1,500 – 3,000" },
      { name: "Organic Treatment", price: "1,500+" },
      { name: "Oil Massage", price: "500" },
      { name: "Shampoo Wash", price: "450" },
    ],
  },
  {
    id: "hair-cutting",
    label: "Hair Cutting",
    emoji: "✂️",
    color: "from-indigo-100 to-blue-50",
    items: [
      { name: "Baby Cut", price: "700" },
      { name: "Mushroom Cut", price: "700 – 1,500" },
      { name: "Bob Cut", price: "800 – 1,500" },
      { name: "V-Cut", price: "700" },
      { name: "U-Cut", price: "700" },
      { name: "Deep U-Cut", price: "800 – 1,500" },
      { name: "Layer Cut", price: "2,000 – 3,000" },
      { name: "Step Cut", price: "2,000 – 3,000" },
      { name: "Volume Cut", price: "2,000 – 3,000" },
    ],
  },
  {
    id: "hair-fashion",
    label: "Hair Fashion",
    emoji: "💫",
    color: "from-fuchsia-100 to-pink-50",
    items: [
      { name: "Rebonding", price: "12,000 – 25,000" },
      { name: "Keratin", price: "12,000 – 25,000" },
      { name: "Relaxing", price: "1,000" },
      { name: "Straightening", price: "7,000 – 12,000" },
      { name: "Curling", price: "12,000" },
      { name: "Balayage", price: "3,500 – 8,000" },
      { name: "Root Touching", price: "1,800 – 3,000" },
      { name: "Fashion Dye", price: "5,000 – 10,000" },
    ],
  },
];
