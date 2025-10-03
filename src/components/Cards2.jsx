import { useState, useMemo, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../contexts/WishlistContext";
import { useCart } from "../contexts/CartContext";

const STAR_PATH = "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z";
const HEART_PATH = "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z";
const STAR_ARRAY = [0, 1, 2, 3, 4];
const STOCK_COLORS = { "In Stock": "text-emerald-600", "Low Stock": "text-amber-600", default: "text-red-600" };
const BADGE_CONFIGS = { discount: "bg-red-500", new: "bg-emerald-500", bestseller: "bg-orange-500" };

const Icon = memo(({ path, className, fill, stroke = "currentColor" }) => (
  <svg className={className} fill={fill} stroke={stroke} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
));
Icon.displayName = "Icon";

const Star = memo(({ filled }) => (
  <svg className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
    <path d={STAR_PATH} />
  </svg>
));
Star.displayName = "Star";

const StarRating = memo(({ rating, reviews }) => (
  <div className="flex items-center gap-2">
    <div className="flex items-center">{STAR_ARRAY.map(i => <Star key={i} filled={i < rating} />)}</div>
    <span className="text-sm text-gray-500 font-medium">({reviews})</span>
  </div>
));
StarRating.displayName = "StarRating";

const Badge = memo(({ text, type }) => (
  <span className={`${BADGE_CONFIGS[type]} text-white text-xs font-semibold px-2 py-1 rounded-full`}>{text}</span>
));
Badge.displayName = "Badge";

const ProductBadges = memo(({ discount, isNew, isBestseller, showDiscount }) => {
  if (!(showDiscount && discount) && !isNew && !isBestseller) return null;
  return (
    <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
      {showDiscount && discount && <Badge text={discount} type="discount" />}
      {isNew && <Badge text="NEW" type="new" />}
      {isBestseller && <Badge text="BESTSELLER" type="bestseller" />}
    </div>
  );
});
ProductBadges.displayName = "ProductBadges";

const WishlistButton = memo(({ isInWishlist, onClick }) => (
  <button onClick={onClick} aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"} type="button"
    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md hover:scale-110 ${isInWishlist ? "bg-red-500 text-white" : "bg-white hover:bg-red-50 text-gray-600 hover:text-red-500"}`}>
    <Icon path={HEART_PATH} className="w-5 h-5" fill={isInWishlist ? "currentColor" : "none"} />
  </button>
));
WishlistButton.displayName = "WishlistButton";

const PriceInfo = memo(({ price, oldPrice }) => (
  <div className="flex items-center gap-2 mb-3">
    <span className="text-lg font-bold text-blue-600">{price}</span>
    {oldPrice && <span className="text-sm text-gray-500 line-through">{oldPrice}</span>}
  </div>
));
PriceInfo.displayName = "PriceInfo";

const ProductImage = memo(({ id, image, name }) => (
  <div className="flex items-center justify-center h-full">
    <Link to={`/product/${id}`} aria-label={`View ${name}`}>
      <img className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" src={image} alt={name} loading="lazy" decoding="async" />
    </Link>
  </div>
));
ProductImage.displayName = "ProductImage";

const ProductCard = memo(({ product, onWishlistToggle, onAddToCart, isInWishlist = false, isInCart = false, showDiscount = true, showStock = true, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const handleWishlistClick = useCallback((e) => { e.stopPropagation(); onWishlistToggle?.(product.id, e); }, [onWishlistToggle, product.id]);
  const handleAddToCart = useCallback((e) => { e.stopPropagation(); onAddToCart?.(product.id, e); }, [onAddToCart, product.id]);
  const stockStatusColor = useMemo(() => showStock && product.stockStatus ? (STOCK_COLORS[product.stockStatus] || STOCK_COLORS.default) : null, [product.stockStatus, showStock]);
  const cartButtonConfig = useMemo(() => ({
    text: isInCart ? "Remove from Cart" : "Add to Cart",
    bgClass: isInCart ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800" : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
  }), [isInCart]);

  return (
    <article className={`group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-gray-200 ${className}`}
      onMouseEnter={useCallback(() => setIsHovered(true), [])} onMouseLeave={useCallback(() => setIsHovered(false), [])}>
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6 h-64 overflow-hidden cursor-pointer">
        <ProductBadges discount={product.discount} isNew={product.isNew} isBestseller={product.isBestseller} showDiscount={showDiscount} />
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <WishlistButton isInWishlist={isInWishlist} onClick={handleWishlistClick} />
        </div>
        <ProductImage id={product.id} image={product.image} name={product.name} />
        <button onClick={handleAddToCart} aria-label={cartButtonConfig.text} type="button"
          className={`absolute bottom-0 left-0 right-0 ${cartButtonConfig.bgClass} text-white font-medium py-3 transition-all duration-500 ease-out ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
          {cartButtonConfig.text}
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 flex-1">{product.name}</h3>
          {stockStatusColor && <span className={`text-xs font-medium ml-2 ${stockStatusColor}`}>{product.stockStatus}</span>}
        </div>
        <PriceInfo price={product.price} oldPrice={product.oldPrice} />
        <StarRating rating={product.rating} reviews={product.reviews} />
      </div>
    </article>
  );
});
ProductCard.displayName = "ProductCard";

const Cards2 = ({ products = [] }) => {
  const { wishlist = new Set(), toggleWishlist = () => {} } = useWishlist();
  const { cartItems = [], addToCart = () => {}, removeFromCart = () => {} } = useCart();
  const productsMap = useMemo(() => new Map(products.map(p => [p.id, p])), [products]);
  const cartItemsSet = useMemo(() => new Set(cartItems.map(item => item.id)), [cartItems]);
  const handleCartToggle = useCallback((productId, e) => {
    e.stopPropagation();
    const product = productsMap.get(productId);
    if (!product) return;
    cartItemsSet.has(productId) ? removeFromCart(productId) : addToCart(product);
  }, [productsMap, cartItemsSet, addToCart, removeFromCart]);

  if (!products?.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 px-4 mt-16">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onWishlistToggle={toggleWishlist} onAddToCart={handleCartToggle}
          isInWishlist={wishlist.has(product.id)} isInCart={cartItemsSet.has(product.id)} />
      ))}
    </div>
  );
};

export { ProductCard, Cards2 };
export default Cards2;