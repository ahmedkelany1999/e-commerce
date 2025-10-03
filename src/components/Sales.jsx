import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../contexts/WishlistContext";
import { useCart } from "../contexts/CartContext";

const Icon = ({ path, className = "w-4 h-4", filled = false }) => (
  <svg className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={path} />
  </svg>
);

const Badge = ({ discount, isNew }) => (
  <>
    <div className="absolute top-3 left-3 z-20 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium">{discount}</div>
    {isNew && <div className="absolute top-10 left-3 z-20 bg-green-500 text-white px-2 py-1 rounded-md text-xs font-medium">New</div>}
  </>
);

const ProductCard = ({ product, hovered, setHovered, isWished, isInCart, toggleWishlist, addToCart, slidesPerView }) => {
  const { id, name, image, discount, isNew, price, oldPrice, rating, reviews, stockStatus } = product;
  const isHovered = hovered === id;

  return (
    <div className="group flex-shrink-0 px-2" style={{ width: `${100 / slidesPerView}%` }} onMouseEnter={() => setHovered(id)} onMouseLeave={() => setHovered(null)}>
      <div className="flex flex-col h-full">
        <div className="relative bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-300 h-full">
          <Badge discount={discount} isNew={isNew} />
          
          <button onClick={(e) => toggleWishlist(id, e)} className={`absolute top-3 right-3 z-20 p-2 rounded-md transition-all duration-300 ${isWished ? "bg-red-50 text-red-500 border border-red-200" : "bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-red-500 border border-gray-200"}`}>
            <Icon path="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" filled={isWished} />
          </button>

          <Link to={`/product/${id}`} className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden flex items-center justify-center p-6">
            <img src={image} alt={name} className="w-full h-auto max-h-32 sm:max-h-40 lg:max-h-48 object-contain transform transition-all duration-300 group-hover:scale-105" />
          </Link>

          <button onClick={(e) => addToCart(id, e)} className={`absolute w-full bottom-0 left-0 transition-all duration-300 transform font-medium ${isInCart ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} text-white ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"} px-4 py-3`}>
            <span className="flex items-center justify-center gap-2 text-sm">
              <Icon path={isInCart ? "M5 13l4 4L19 7" : "M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 1.5M16 16a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM9 19.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"} />
              {isInCart ? "Added to Cart" : "Add to Cart"}
            </span>
          </button>
        </div>

        <div className="bg-white p-4 mt-3">
          <h3 className="font-medium text-gray-800 mb-2 leading-tight text-sm lg:text-base line-clamp-2">{name}</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-gray-900">{price}</span>
            <span className="text-gray-400 line-through font-medium text-sm">{oldPrice}</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3 h-3 ${i < rating ? "text-yellow-400" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviews})</span>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${stockStatus === "In Stock" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>{stockStatus}</span>
        </div>
      </div>
    </div>
  );
};

const checkItem = (collection, id) => {
  if (Array.isArray(collection)) return collection.some((item) => item.id === id);
  if (collection?.has) return collection.has(id);
  if (collection && typeof collection === "object") return Object.prototype.hasOwnProperty.call(collection, id);
  return false;
};

const getSlides = () => {
  if (typeof window === "undefined") return 5;
  const w = window.innerWidth;
  return w < 640 ? 1 : w < 768 ? 2 : w < 1024 ? 3 : w < 1280 ? 4 : 5;
};

function Sales({ products }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hovered, setHovered] = useState(null);
  const [slidesPerView, setSlidesPerView] = useState(getSlides());
  const { cartItems, addToCart, removeFromCart } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();
  const sliderRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => setSlidesPerView(getSlides());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleCart = (id, e) => {
    e.stopPropagation();
    checkItem(cartItems, id) ? removeFromCart(id) : addToCart(products.find((p) => p.id === id));
  };

  const navigate = (dir) => setCurrentSlide((prev) => {
    const max = products.length - slidesPerView;
    return dir === "next" ? (prev >= max ? 0 : prev + 1) : (prev <= 0 ? max : prev - 1);
  });

  return (
    <div className="relative container mx-auto px-4 py-8">
      {["prev", "next"].map((dir) => (
        <div key={dir} className={`absolute top-1/2 -translate-y-1/2 ${dir === "prev" ? "-left-4" : "-right-4"} z-20`}>
          <button onClick={() => navigate(dir)} className="group bg-white hover:bg-gray-50 shadow-md hover:shadow-lg p-3 rounded-full transition-all duration-300 border border-gray-200">
            <Icon className="w-5 h-5 text-gray-600 group-hover:text-gray-800 transition-colors duration-300" path={dir === "prev" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
          </button>
        </div>
      ))}

      <div className="relative overflow-hidden rounded-xl bg-white shadow-sm border border-gray-200 p-4 select-none" ref={sliderRef}>
        <div className="flex transition-transform duration-300 ease-out gap-4" style={{ transform: `translateX(-${currentSlide * (100 / slidesPerView)}%)` }}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              hovered={hovered}
              setHovered={setHovered}
              isWished={checkItem(wishlistItems, product.id)}
              isInCart={checkItem(cartItems, product.id)}
              toggleWishlist={toggleWishlist}
              addToCart={toggleCart}
              slidesPerView={slidesPerView}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: Math.ceil(products.length / slidesPerView) }).map((_, i) => (
          <button key={i} onClick={() => setCurrentSlide(i * slidesPerView)} className={`w-2 h-2 rounded-full transition-all duration-300 ${Math.floor(currentSlide / slidesPerView) === i ? "bg-blue-600 w-6" : "bg-gray-300 hover:bg-gray-400"}`} />
        ))}
      </div>
    </div>
  );
}

export default Sales;