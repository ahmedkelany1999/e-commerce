import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { WishlistProvider } from "./contexts/WishlistContext";
import CartProvider from "./contexts/CartContext";
import AuthProvider from "./contexts/AuthContext";


const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Cart = lazy(() => import("./Pages/Cart"));
const Checkout = lazy(() => import("./Pages/Checkout"));
const LogIn = lazy(() => import("./Pages/LogIn"));
const SignUp = lazy(() => import("./Pages/SignUp"));
const WishList = lazy(() => import("./Pages/WishList"));
const ContactPage = lazy(() => import("./Pages/ContactPage"));
const Error = lazy(() => import("./Pages/Error"));
const Details = lazy(() => import("./Pages/Details"));
const ProductsPage = lazy(() => import("./Pages/ProductsPage"));
const PaymentDetails = lazy(() => import("./Pages/payment-details"));
const CategoryPage = lazy(() => import("./Pages/Category"));
const SearchPage = lazy(() => import("./Pages/SearchPage"));
const Account = lazy(() => import("./Pages/Account"));
const ForgotPassword = lazy(() => import("./Pages/ForgotPassword"));

// Loading Component
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/wishlist" element={<WishList />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<LogIn />} />
              <Route path="/product/:id" element={<Details />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/payment-details" element={<PaymentDetails />} />
              <Route path="/category/:categoryName" element={<CategoryPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/account" element={<Account />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="*" element={<Error />} />
            </Routes>
          </Suspense>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;