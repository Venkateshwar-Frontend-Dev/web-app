const BASE_PRODUCTS = [
  { image: "/shoes/1.png" },
  { image: "/shoes/2.png" },
  { image: "/shoes/3.png" },
  { image: "/shoes/4.png" },
];

const BRANDS = ["Nike", "Adidas", "Puma", "Reebok", "Asics"];
const TYPES = ["Runner", "Trainer", "Sneaker", "Sport", "Pro"];

// 🆕 extra words for long titles
const FEATURES = [
  "Lightweight Breathable Mesh",
  "High Performance Cushioning",
  "Ultra Comfort Foam Sole",
  "Shock Absorbing Technology",
  "Premium Flexible Fit Design",
];

const USES = [
  "Running Shoes for Men",
  "Gym Training Sneakers",
  "Casual Wear Sports Shoes",
  "Outdoor Performance Footwear",
  "Daily Comfort Walking Shoes",
];

export const PRODUCTS = Array.from({ length: 50 }, (_, i) => {
  const base = BASE_PRODUCTS[i % BASE_PRODUCTS.length];

  const brand = BRANDS[i % BRANDS.length];
  const type = TYPES[i % TYPES.length];
  const feature = FEATURES[i % FEATURES.length];
  const use = USES[i % USES.length];

  // 💰 random price
  const price = Math.floor(Math.random() * 100) + 50;

  // 🎯 offer
  const hasOffer = Math.random() > 0.5;

  let oldPrice = null;
  let badge = null;

  if (hasOffer) {
    const discount = Math.floor(Math.random() * 30) + 10;
    oldPrice = Math.floor(price / (1 - discount / 100));
    badge = `SAVE ${discount}%`;
  }

  // ⭐ rating
  const rating = (Math.random() * 2 + 3).toFixed(1);

  return {
    id: i + 1,
    title: `${brand} ${type} ${feature}  - Model ${i + 1}`, // 👈 long title
    price,
    rating: Number(rating),
    image: base.image,
    ...(oldPrice && { oldPrice }),
    ...(badge && { badge }),
  };
});