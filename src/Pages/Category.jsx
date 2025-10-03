import { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import allProducts from "../components/AllProducts1";
import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Cards from "../components/Cards";
import { useTranslation } from "react-i18next";

const CATEGORY_KEYWORDS = {
  clothes: ["coat", "shirt", "jacket"],
  clothing: ["coat", "shirt", "jacket"],
  bags: ["bag", "handbag"],
  accessories: ["bag", "handbag"],
  electronics: ["phone", "laptop", "headphone"],
};

export default function CategoryPage() {
  const { t } = useTranslation();
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState("all");
  const [loading, setLoading] = useState(true);
  const category = (categoryName || "").toLowerCase();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 150);
    return () => clearTimeout(timer);
  }, [category]);

  const filteredProducts = useMemo(() => {
    if (!category) return [];
    return allProducts.filter((p) => {
      const prodCat = p.category?.toLowerCase();
      if (prodCat) return prodCat === category;
      const name = (p.name || "").toLowerCase();
      const keywords = CATEGORY_KEYWORDS[category];
      return keywords ? keywords.some((k) => name.includes(k)) : false;
    });
  }, [category]);

  const sortedProducts = useMemo(() => {
    const arr = [...filteredProducts];
    if (sortBy === "price-low") return arr.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") return arr.sort((a, b) => b.price - a.price);
    if (sortBy === "name") return arr.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "rating") return arr.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return arr;
  }, [filteredProducts, sortBy]);

  const finalProducts = useMemo(() => {
    if (priceRange === "all") return sortedProducts;
    return sortedProducts.filter((p) => {
      if (priceRange === "0-50") return p.price <= 50;
      if (priceRange === "50-100") return p.price > 50 && p.price <= 100;
      if (priceRange === "100-200") return p.price > 100 && p.price <= 200;
      if (priceRange === "200+") return p.price > 200;
      return true;
    });
  }, [sortedProducts, priceRange]);

  if (loading) {
    return (
      <>
        <TopHeader />
        <Header />
        <div className="container mx-auto px-4 py-10">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-300 h-80 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <TopHeader />
      <Header />
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 capitalize text-gray-800">
              {t("categoryPage.title", { category: categoryName })}
            </h1>
            <p className="text-gray-600">{t("categoryPage.foundProducts", { count: finalProducts.length })}</p>
          </div>

          {filteredProducts.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 mt-4 md:mt-0">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="default">{t("categoryPage.sortBy")}</option>
                <option value="price-low">{t("categoryPage.priceLowHigh")}</option>
                <option value="price-high">{t("categoryPage.priceHighLow")}</option>
                <option value="name">{t("categoryPage.nameAZ")}</option>
                <option value="rating">{t("categoryPage.rating")}</option>
              </select>

              <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">{t("categoryPage.allPrices")}</option>
                <option value="0-50">{t("categoryPage.under50")}</option>
                <option value="50-100">{t("categoryPage.between50And100")}</option>
                <option value="100-200">{t("categoryPage.between100And200")}</option>
                <option value="200+">{t("categoryPage.over200")}</option>
              </select>
            </div>
          )}
        </div>

        {finalProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛍️</div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">{t("categoryPage.noProducts")}</h2>
            <p className="text-gray-600 mb-6">{t("categoryPage.tryOther")}</p>
            <button onClick={() => navigate("/products")} className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
              {t("categoryPage.browseAll")}
            </button>
          </div>
        ) : (
          <Cards products={finalProducts} />
        )}
      </div>
      <Footer />
    </>
  );
}
