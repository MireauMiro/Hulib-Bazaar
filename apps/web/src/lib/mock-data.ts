export type ListingCondition = "new" | "like_new" | "good" | "fair" | "parts";
export type ListingStatus = "active" | "pending" | "sold";

export type Listing = {
  id: string;
  title: string;
  description: string;
  price: number;
  negotiable: boolean;
  category: string;
  condition: ListingCondition;
  pickupLabel: string;
  photos: string[];
  status: ListingStatus;
  seller: {
    id: string;
    displayName: string;
    fullName: string;
    avatarUrl?: string;
    memberSince: string;
    ratingAvg: number;
    ratingCount: number;
  };
  createdAt: string;
};

export const CATEGORIES = [
  "Electronics",
  "Furniture",
  "Clothing",
  "Home Goods",
  "Hobbies",
  "Autos",
  "Musical Instruments",
  "Other",
] as const;

export const CONDITION_LABELS: Record<ListingCondition, string> = {
  new: "New",
  like_new: "Like New",
  good: "Good",
  fair: "Fair",
  parts: "For Parts",
};

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "1",
    title: "Mid-century modern walnut dresser",
    description:
      "Six-drawer walnut dresser in great condition. Minor scuffs on top surface but drawers slide smooth. Picked this up at an estate sale — not my style but too nice to toss. Buyer arranges pickup.",
    price: 280,
    negotiable: true,
    category: "Furniture",
    condition: "good",
    pickupLabel: "Mississippi Ave, Portland",
    photos: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&crop=entropy",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u1",
      displayName: "Jordan K.",
      fullName: "Jordan Kim",
      memberSince: "2024-03",
      ratingAvg: 4.8,
      ratingCount: 12,
    },
    createdAt: "2026-06-07T14:22:00Z",
  },
  {
    id: "2",
    title: "Trek FX3 commuter bike — 2022",
    description:
      "Lightly used commuter. New chain and brake pads last month. Size M. Comes with rear rack and lights. I bought a road bike so this is just sitting in the garage.",
    price: 550,
    negotiable: false,
    category: "Sports & Outdoors",
    condition: "like_new",
    pickupLabel: "Hawthorne, Portland",
    photos: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u2",
      displayName: "Sam R.",
      fullName: "Sam Rivera",
      memberSince: "2023-11",
      ratingAvg: 5.0,
      ratingCount: 7,
    },
    createdAt: "2026-06-08T09:45:00Z",
  },
  {
    id: "3",
    title: "KitchenAid stand mixer — Aqua Sky",
    description:
      "5 qt tilt-head mixer, aqua sky color. Works perfectly. Selling because we got a larger bowl-lift model. Includes all original attachments.",
    price: 175,
    negotiable: true,
    category: "Appliances",
    condition: "good",
    pickupLabel: "St. Johns, Portland",
    photos: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u3",
      displayName: "Maya T.",
      fullName: "Maya Torres",
      memberSince: "2025-01",
      ratingAvg: 4.6,
      ratingCount: 4,
    },
    createdAt: "2026-06-06T18:10:00Z",
  },
  {
    id: "4",
    title: "Fender Player Stratocaster — Sonic Red",
    description:
      "2021 Player Series Strat in Sonic Red with maple neck. Plays great, set up by a tech last fall. Small ding on the lower bout (see photo). Hard case not included, gig bag is.",
    price: 620,
    negotiable: true,
    category: "Musical Instruments",
    condition: "good",
    pickupLabel: "Sellwood, Portland",
    photos: [
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u4",
      displayName: "Chris M.",
      fullName: "Chris Morales",
      memberSince: "2024-07",
      ratingAvg: 4.9,
      ratingCount: 19,
    },
    createdAt: "2026-06-09T08:00:00Z",
  },
  {
    id: "5",
    title: "DeWalt 20V Max drill + driver combo",
    description:
      "DCK240C2 combo kit. Both tools work great. Batteries hold charge. I have duplicates from a job lot, don't need two sets.",
    price: 90,
    negotiable: false,
    category: "Tools",
    condition: "good",
    pickupLabel: "Beaverton",
    photos: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u5",
      displayName: "Pat W.",
      fullName: "Patrick Walsh",
      memberSince: "2025-03",
      ratingAvg: 4.7,
      ratingCount: 3,
    },
    createdAt: "2026-06-08T16:30:00Z",
  },
  {
    id: "6",
    title: "Patagonia Down Sweater — Men's L",
    description:
      "Classic down sweater in navy blue, size L. A couple washes but still lofty. No rips or snags.",
    price: 65,
    negotiable: true,
    category: "Clothing",
    condition: "good",
    pickupLabel: "Pearl District, Portland",
    photos: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u6",
      displayName: "Alex B.",
      fullName: "Alex Brooks",
      memberSince: "2024-09",
      ratingAvg: 4.5,
      ratingCount: 8,
    },
    createdAt: "2026-06-07T11:00:00Z",
  },
  {
    id: "7",
    title: "Sony WH-1000XM5 noise-cancelling headphones",
    description:
      "Barely used. Bought last year, upgraded to speakers. Comes with original case, cable, and box. Sound quality is unreal.",
    price: 220,
    negotiable: true,
    category: "Electronics",
    condition: "like_new",
    pickupLabel: "Irvington, Portland",
    photos: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u7",
      displayName: "Priya N.",
      fullName: "Priya Nair",
      memberSince: "2025-02",
      ratingAvg: 5.0,
      ratingCount: 6,
    },
    createdAt: "2026-06-09T10:15:00Z",
  },
  {
    id: "8",
    title: "M2 MacBook Air 13\" — 16GB/512GB Midnight",
    description:
      "Excellent condition, kept in a sleeve its entire life. No scratches. Battery health 97%. Selling because work issued a new machine. Charger included.",
    price: 950,
    negotiable: false,
    category: "Electronics",
    condition: "like_new",
    pickupLabel: "NW Portland",
    photos: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u8",
      displayName: "Theo L.",
      fullName: "Theo Li",
      memberSince: "2024-04",
      ratingAvg: 4.9,
      ratingCount: 22,
    },
    createdAt: "2026-06-08T08:30:00Z",
  },
  {
    id: "9",
    title: "Le Creuset 5.5 qt Dutch oven — Marseille",
    description:
      "Classic round Dutch oven in the Marseille blue. A few minor chips on the interior enamel from use but nothing that affects cooking. These last forever.",
    price: 140,
    negotiable: true,
    category: "Home Goods",
    condition: "good",
    pickupLabel: "Woodstock, Portland",
    photos: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u9",
      displayName: "Dana F.",
      fullName: "Dana Fischer",
      memberSince: "2024-11",
      ratingAvg: 4.7,
      ratingCount: 9,
    },
    createdAt: "2026-06-06T14:00:00Z",
  },
  {
    id: "10",
    title: "Set of 4 mid-century dining chairs",
    description:
      "Teak frames with new foam cushions reupholstered in charcoal boucle. Very sturdy. Selling as a set only. Pickup from garage, need two people to carry.",
    price: 320,
    negotiable: true,
    category: "Home Goods",
    condition: "good",
    pickupLabel: "Division St, Portland",
    photos: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u10",
      displayName: "Nico B.",
      fullName: "Nico Bellamy",
      memberSince: "2023-08",
      ratingAvg: 4.8,
      ratingCount: 14,
    },
    createdAt: "2026-06-07T09:00:00Z",
  },
  {
    id: "11",
    title: "Fujifilm X-T30 II mirrorless camera + 18-55mm lens",
    description:
      "Great travel kit. Body shutter count under 3,000. Lens is sharp with no fungus or haze. Comes with two batteries, charger, and strap.",
    price: 780,
    negotiable: true,
    category: "Hobbies",
    condition: "like_new",
    pickupLabel: "Alberta Arts District, Portland",
    photos: [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u11",
      displayName: "Marta C.",
      fullName: "Marta Castillo",
      memberSince: "2024-06",
      ratingAvg: 5.0,
      ratingCount: 11,
    },
    createdAt: "2026-06-09T07:45:00Z",
  },
  {
    id: "12",
    title: "Pandemic Legacy Season 1 — fully played through",
    description:
      "Complete playthrough, all stickers applied. Comes with all components intact. Great for someone who wants to experience the campaign — nothing is missing.",
    price: 25,
    negotiable: false,
    category: "Hobbies",
    condition: "good",
    pickupLabel: "Beaverton",
    photos: [
      "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u12",
      displayName: "Felix O.",
      fullName: "Felix Owens",
      memberSince: "2025-01",
      ratingAvg: 4.6,
      ratingCount: 5,
    },
    createdAt: "2026-06-05T20:00:00Z",
  },
  {
    id: "13",
    title: "2018 Honda Civic EX — 62k miles",
    description:
      "One owner, no accidents. Silver exterior, black cloth interior. New tires in 2025. All service records available. Very clean inside and out.",
    price: 17500,
    negotiable: true,
    category: "Autos",
    condition: "good",
    pickupLabel: "Tigard",
    photos: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u13",
      displayName: "Rosa M.",
      fullName: "Rosa Martinez",
      memberSince: "2023-05",
      ratingAvg: 4.9,
      ratingCount: 3,
    },
    createdAt: "2026-06-08T12:00:00Z",
  },
  {
    id: "14",
    title: "2015 Subaru Outback 2.5i Premium — 91k miles",
    description:
      "AWD, heated seats, backup camera. Timing belt replaced at 85k. Some scratches on the rear bumper. Runs great, no CEL.",
    price: 12800,
    negotiable: true,
    category: "Autos",
    condition: "good",
    pickupLabel: "Lake Oswego",
    photos: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u14",
      displayName: "Greg H.",
      fullName: "Greg Hoffman",
      memberSince: "2024-02",
      ratingAvg: 4.4,
      ratingCount: 2,
    },
    createdAt: "2026-06-07T16:00:00Z",
  },
  {
    id: "16",
    title: "Teak side table — mid-century round",
    description:
      "Solid teak round side table, about 18\" diameter. Pairs well with mid-century chairs. Light surface scratches, all four legs solid.",
    price: 85,
    negotiable: true,
    category: "Furniture",
    condition: "good",
    pickupLabel: "Division St, Portland",
    photos: [
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u10",
      displayName: "Nico B.",
      fullName: "Nico Bellamy",
      memberSince: "2023-08",
      ratingAvg: 4.8,
      ratingCount: 14,
    },
    createdAt: "2026-06-08T10:00:00Z",
  },
  {
    id: "15",
    title: "Box of misc moving stuff — take it all",
    description:
      "Moving next week, just get it out of here. Box of random useful things: extension cords, a surge protector, picture hanging kit, zip ties, hooks, misc screws. All works.",
    price: 10,
    negotiable: false,
    category: "Other",
    condition: "good",
    pickupLabel: "Montavilla, Portland",
    photos: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    status: "active",
    seller: {
      id: "u15",
      displayName: "Jamie S.",
      fullName: "Jamie Sato",
      memberSince: "2025-05",
      ratingAvg: 4.5,
      ratingCount: 1,
    },
    createdAt: "2026-06-09T09:00:00Z",
  },
];
