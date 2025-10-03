import BlueBlock from "../components/BlueBlock";
import Cards from "../components/Cards";
import Footer from "../components/Footer";
import Header from "../components/Header";
import TopHeader from "../components/TopHeader";
import { useWishlist } from "../contexts/WishlistContext";
import Products from "../components/AllProducts1";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { useCart } from "../contexts/CartContext";
import { useTranslation } from "react-i18next";

const allProducts = Products;

const getRandomProducts = (products, count, excludeIds = []) => {
  const exclude = new Set(excludeIds);
  const available = products.filter((p) => !exclude.has(p.id));
  for (let i = available.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [available[i], available[j]] = [available[j], available[i]];
  }
  return available.slice(0, count);
};

export default function WishList() {
  const { t } = useTranslation();
  const { wishlistItems = new Set(), wishlistCount = (wishlistItems.size ?? 0), toggleWishlist } = useWishlist() || {};
  const { setCartItems = () => {} } = useCart() || {};

  const wishlistProducts = allProducts.filter((p) => typeof wishlistItems.has === "function" && wishlistItems.has(p.id));
  const justForYou = getRandomProducts(allProducts, 5, Array.from(wishlistItems));

  const handleMoveAllToCart = () => {
    if (!wishlistProducts.length) return;

    setCartItems((prev = []) => {
      const map = new Map(prev.map((i) => [i.id, { ...i }]));
      wishlistProducts.forEach((product) => {
        const item = map.get(product.id);
        if (item) item.quantity = (item.quantity || 1) + 1;
        else map.set(product.id, { ...product, quantity: 1 });
        toggleWishlist && toggleWishlist(product.id);
      });
      return Array.from(map.values());
    });

    Swal.fire({
      title: t("wishlist.moveSuccessTitle") || "Success!",
      text: t("wishlist.moveSuccessDesc", { count: wishlistProducts.length }) || `${wishlistProducts.length} items moved to cart successfully!`,
      icon: "success",
      confirmButtonText: t("common.ok") || "Great!",
      confirmButtonColor: "#ef4444",
      timer: 3000,
      timerProgressBar: true,
      showClass: { popup: "animate__animated animate__fadeInDown" },
      hideClass: { popup: "animate__animated animate__fadeOutUp" },
    });
  };

  return (
    <div>
      <TopHeader />
      <Header />

      {wishlistCount > 0 && (
        <div className="flex container justify-between items-center pt-20 !my-12">
          <p className="text-lg font-medium">{t("wishlist.title")}</p>
          <button onClick={handleMoveAllToCart} className="px-6 xl:px-12 xl:py-4 py-2 border border-gray-600 hover:bg-gray-600 hover:text-white transition duration-300 ease-in-out rounded font-medium">
            {t("wishlist.moveAllToCart")}
          </button>
        </div>
      )}

      <div className="container">
        {wishlistCount > 0 ? (
          <Cards products={wishlistProducts} isWishlist />
        ) : (
          <div className="text-center py-20">
            <div className="text-gray-400 text-6xl mb-4">♡</div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">{t("wishlist.emptyMessageTitle")}</h3>
            <p className="text-gray-500 mb-6">{t("wishlist.emptyMessageDesc")}</p>
            <Link to="/products" className="inline-block px-8 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-300">{t("wishlist.startShopping")}</Link>
          </div>
        )}
      </div>

      {wishlistCount > 0 && (
        <div className="pt-20 pb-16">
          <BlueBlock title={t("wishlist.justForYou")} />
          <div className="!pt-16 pb-36 container">
            <Cards products={justForYou} />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
