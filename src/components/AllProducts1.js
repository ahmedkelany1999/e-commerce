const baseProduct = {
  discount: null,
  oldPrice: null,
  rating: 0,
  reviews: 0,
  isNew: false,
  isBestseller: false,
  stockStatus: "In Stock",
  category: null,
};

const products = [
  { id: 1, image: "/coat.webp", name: "The north coat", discount: "-40%", price: 120, oldPrice: 160, rating: 4, reviews: 88 },
  { id: 2, image: "/bag.webp", name: "Gucci duffle bag", discount: "-35%", price: 150, oldPrice: 260, rating: 4, reviews: 75, isNew: true, stockStatus: "Low Stock" },
  { id: 3, image: "/headphones.webp", name: "RGB liquid CPU Cooler", discount: "-30%", price: 370, oldPrice: 400, rating: 5, reviews: 99 },
  { id: 4, image: "/bookshelf.webp", name: "Small BookSelf", discount: "-25%", price: 375, oldPrice: 400, rating: 4, reviews: 58 },
  { id: 5, image: "/chair.webp", name: "S-Series Comfort Chair", discount: "-25%", price: 375, oldPrice: 400, rating: 4, reviews: 58, isNew: true },
  { id: 6, image: "/playstation.webp", name: "PlayStation 5", discount: "-15%", price: 499, oldPrice: 590, rating: 5, reviews: 120, isNew: true, category: "gaming" },
  { id: 11, image: "/dogfood.webp", name: "Breed Dry Dog Food", discount: "-40%", price: 120, oldPrice: 160, rating: 4, reviews: 88, isBestseller: true },
  { id: 13, image: "/laptop.webp", name: "ASUS FHD Gaming Laptop", discount: "-30%", price: 370, oldPrice: 400, rating: 5, reviews: 99, isBestseller: true, category: "computers" },
  { id: 30, image: "/phone1.webp", name: "infinix Zero Ultra", discount: "-20%", price: 950, oldPrice: 1190, rating: 5, reviews: 142, isNew: true, category: "phones" },
  { id: 35, image: "/watch.webp", name: "Apple Watch Series 9", discount: "-15%", price: 399, oldPrice: 470, rating: 5, reviews: 198, isNew: true, category: "smartwatches" },
  { id: 41, image: "/headphone1.webp", name: "Sony WH-1000XM4", discount: "-25%", price: 300, oldPrice: 400, rating: 5, reviews: 450, isNew: true, category: "headphones" },
  { id: 46, image: "/gaming3.webp", name: "Redragon K552 Mechanical Keyboard", discount: "-30%", price: 60, oldPrice: 85, rating: 4, reviews: 312, category: "gaming" },
].map(p => ({ ...baseProduct, ...p }));

export default products;
