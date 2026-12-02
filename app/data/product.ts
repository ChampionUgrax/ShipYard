export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  image: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    image: "/images/wave-runner.svg",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    image: "/images/pulse-buds.svg",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "cloud-step",
    name: "Cloud Step",
    tagline: "Comfortable shoes for everyday walks.",
    price: 109,
    category: "Sneakers",
    emoji: "👟",
    image: "/images/cloud-step.svg",
    accent: "#83b7a0",
    description:
      "A comfortable walking shoe with a soft sole and a breathable mesh upper.",
    specs: ["Mesh upper", "Cushioned sole", "Lightweight", "Unisex sizing"],
  },
  {
    id: "studio-headphones",
    name: "Studio Headphones",
    tagline: "Clear sound for work, travel, and music.",
    price: 149,
    category: "Audio",
    emoji: "🎧",
    image: "/images/studio-headphones.svg",
    accent: "#d28c6c",
    description:
      "Over-ear headphones with comfortable padding and a foldable design.",
    specs: ["Wireless", "30h battery", "Foldable design", "USB-C charging"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "Simple everyday tracking on your wrist.",
    price: 179,
    category: "Wearables",
    emoji: "⌚",
    image: "/images/orbit-watch.svg",
    accent: "#72a7c9",
    description:
      "A lightweight smartwatch for tracking activity, sleep, and notifications.",
    specs: ["Activity tracking", "Sleep tracking", "Water resistant", "5-day battery"],
  },
  {
    id: "fit-band",
    name: "Fit Band",
    tagline: "A lightweight band for daily activity.",
    price: 59,
    category: "Wearables",
    emoji: "⌚",
    image: "/images/fit-band.svg",
    accent: "#d28cac",
    description:
      "A simple fitness band that tracks steps and daily movement.",
    specs: ["Step tracking", "Heart-rate monitor", "Water resistant", "7-day battery"],
  },
  {
    id: "pocket-projector",
    name: "Pocket Projector",
    tagline: "Take movie night with you.",
    price: 229,
    category: "Gadgets",
    emoji: "📽️",
    image: "/images/pocket-projector.svg",
    accent: "#9b9b6c",
    description:
      "A compact projector for watching videos at home or while travelling.",
    specs: ["Compact size", "HD input", "Built-in speaker", "USB-C power"],
  },
  {
    id: "snap-charger",
    name: "Snap Charger",
    tagline: "A compact charger for your everyday devices.",
    price: 39,
    category: "Gadgets",
    emoji: "🔌",
    image: "/images/snap-charger.svg",
    accent: "#6caeae",
    description:
      "A small USB-C charger that is easy to carry in a bag or pocket.",
    specs: ["USB-C port", "Fast charging", "Compact design", "Overheat protection"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}