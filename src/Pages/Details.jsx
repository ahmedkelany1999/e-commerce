import { useState, useEffect, useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Heart, Star, Truck, RotateCcw, Plus, Minus } from "lucide-react";
import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Cards from "../components/Cards";
import BlueBlock from "../components/BlueBlock";
import Footer from "../components/Footer";
import ProductsData from "../components/productsData";
import Products from "../components/AllProducts1";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useTranslation } from "react-i18next";

const products = Products ?? [];
const productsData = ProductsData ?? [];

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export default function Details() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { addToCart } = useCart() ?? {};
  const { toggleWishlist = () => {}, isInWishlist = () => false } = useWishlist() ?? {};
  const { id } = useParams();

  const product = useMemo(() => {
    const pid = parseInt(id ?? "", 10);
    return productsData[pid] ?? null;
  }, [id]);

  const justForYou = useMemo(() => shuffle(products).slice(0, 5), []);

  const inWishlist = Boolean(product && isInWishlist(product.id));

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0]?.name ?? "");
      setSelectedSize(product.sizes?.[0] ?? "");
      setSelectedImage(0);
      const idt = setTimeout(() => setIsLoading(false), 50);
      return () => clearTimeout(idt);
    }
    setIsLoading(false);
  }, [product]);

  const changeQty = (dir) => setQuantity((q) => Math.max(1, dir === "increment" ? q + 1 : q - 1));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <TopHeader />
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex space-x-4">
              <div className="flex flex-col space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="w-20 h-20 bg-gray-200 rounded-lg animate-pulse" />)}</div>
              <div className="flex-1 bg-gray-200 rounded-lg animate-pulse h-96" />
            </div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
              <div className="h-6 bg-gray-200 rounded animate-pulse w-1/3" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t("productDetails.productNotFound")}</h2>
          <p className="text-gray-600">{t("productDetails.productNotFoundMessage")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-800">Account</a>
          <span>/</span>
          <a href="#" className="hover:text-gray-800">{product.category}</a>
          <span>/</span>
          <span className="text-gray-800">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex space-x-4">
            <div className="flex flex-col space-y-4">
              {product.images?.map((image, idx) => (
                <button key={idx} onClick={() => setSelectedImage(idx)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${selectedImage === idx ? "border-blue-600 scale-105" : "border-gray-200 hover:border-gray-300"}`}>
                  <img src={image} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>

            <div className="flex-1 bg-gray-50 rounded-lg p-8">
              <img src={product.images?.[selectedImage]} alt={product.name} className="w-full h-96 object-contain transition-all duration-300" loading="eager" />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h2>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">{[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < (product.rating ?? 0) ? "text-yellow-400 fill-current" : "text-gray-300"}`} />)}</div>
                <span className="text-sm text-gray-600">{t("productDetails.reviews", { count: product.reviews ?? 0 })}</span>
                <span className={`text-sm ${product.stockStatus === "In Stock" ? "text-green-600" : "text-orange-600"}`}>| {product.stockStatus === "In Stock" ? t("productDetails.inStock") : t("productDetails.outOfStock")}</span>
              </div>

              <div className="flex items-center space-x-3 mb-4">
                <span className="text-3xl font-bold text-gray-900">${product.price}.00</span>
                {product.oldPrice && <span className="text-xl text-gray-500 line-through">${product.oldPrice}.00</span>}
                {product.discount && <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-medium">{t("productDetails.discount")}: {product.discount}</span>}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
            </div>

            {product.colors?.length > 1 && (
              <div>
                <h3 className="text-lg font-medium mb-3">{t("productDetails.colors")}</h3>
                <div className="flex space-x-3">
                  {product.colors.map((c) => (
                    <button key={c.name} onClick={() => setSelectedColor(c.name)} className={`w-8 h-8 rounded-full ${c.color} transition-all duration-200 ${selectedColor === c.name ? "ring-2 ring-offset-2 ring-gray-900 scale-110" : "hover:scale-105"}`} />
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 1 && (
              <div>
                <h3 className="text-lg font-medium mb-3">{t("productDetails.sizes")}</h3>
                <div className="flex space-x-2">
                  {product.sizes.map((s) => (
                    <button key={s} onClick={() => setSelectedSize(s)} className={`px-4 py-2 border rounded-md text-sm font-medium transition-all duration-200 ${selectedSize === s ? "bg-blue-600 text-white border-blue-600 scale-105" : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:scale-105"}`}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-medium mb-3">{t("productDetails.quantity")}</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button onClick={() => changeQty("decrement")} className="p-2 hover:bg-gray-100 transition-colors duration-200"><Minus className="w-4 h-4" /></button>
                  <span className="px-4 py-2 border-l border-r border-gray-300">{quantity}</span>
                  <button onClick={() => changeQty("increment")} className="p-2 hover:bg-gray-100 transition-colors duration-200"><Plus className="w-4 h-4" /></button>
                </div>

                <Link to="/checkout" className="flex-1 flex items-center justify-center">
                  <button onClick={() => { addToCart && addToCart({ ...product, image: product.images?.[0] }, quantity); navigate("/checkout"); }} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-medium transition-all duration-200 hover:scale-105">{t("productDetails.buyNow")}</button>
                </Link>

                <button className={`p-3 border rounded-md transition-all duration-200 hover:scale-105 ${inWishlist ? "bg-red-100 border-red-400" : "bg-white border-gray-300 hover:bg-gray-50"}`} onClick={(e) => toggleWishlist(product.id, e)}>
                  <Heart className="w-5 h-5" color={inWishlist ? "#dc2626" : "currentColor"} fill={inWishlist ? "#dc2626" : "none"} />
                </button>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <Truck className="w-6 h-6 text-gray-700" />
                <div>
                  <h4 className="font-medium">{t("productDetails.freeDelivery")}</h4>
                  <p className="text-sm text-gray-600">{t("productDetails.deliveryNote")}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <RotateCcw className="w-6 h-6 text-gray-700" />
                <div>
                  <h4 className="font-medium">{t("productDetails.returnDelivery")}</h4>
                  <p className="text-sm text-gray-600">{t("productDetails.returnNote")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24" />
      <BlueBlock title={t("productDetails.relatedItems")} />
      <div className="mt-14" />
      <div className="container">
        <Cards products={justForYou} />
      </div>
      <div className="mt-44" />
      <Footer />

      <style jsx>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}
