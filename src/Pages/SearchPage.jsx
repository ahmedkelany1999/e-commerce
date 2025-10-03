import { useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import allProducts from "../components/AllProducts1";
import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Cards from "../components/Cards";
import { useTranslation } from "react-i18next";

function SearchPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("relevance");
  const [priceRange, setPriceRange] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const query = searchParams.get("q")?.trim().toLowerCase() || "";

  const searchResults = useMemo(() => 
    query ? allProducts.filter(p =>
      [p.name, p.category, p.description].filter(Boolean)
        .some(f => f.toLowerCase().includes(query))
    ) : []
  , [query]);

  const categoryFiltered = useMemo(() =>
    categoryFilter === "all" ? searchResults 
      : searchResults.filter(p => p.category?.toLowerCase() === categoryFilter.toLowerCase())
  , [searchResults, categoryFilter]);

  const priceFiltered = useMemo(() =>
    priceRange === "all" ? categoryFiltered : categoryFiltered.filter(({ price }) =>
      (priceRange === "0-50" && price <= 50) ||
      (priceRange === "50-100" && price > 50 && price <= 100) ||
      (priceRange === "100-200" && price > 100 && price <= 200) ||
      (priceRange === "200+" && price > 200)
    )
  , [categoryFiltered, priceRange]);

  const finalResults = useMemo(() => {
    const r = [...priceFiltered];
    switch (sortBy) {
      case "price-low": return r.sort((a, b) => a.price - b.price);
      case "price-high": return r.sort((a, b) => b.price - a.price);
      case "name": return r.sort((a, b) => a.name.localeCompare(b.name));
      case "rating": return r.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default: return r.sort((a, b) =>
        a.name.toLowerCase().includes(query) && !b.name.toLowerCase().includes(query) ? -1 :
        b.name.toLowerCase().includes(query) && !a.name.toLowerCase().includes(query) ? 1 : 0
      );
    }
  }, [priceFiltered, sortBy, query]);

  const categories = useMemo(() =>
    [...new Set(searchResults.map(p => p.category).filter(Boolean))]
  , [searchResults]);

  const resetFilters = () => {
    setCategoryFilter("all");
    setPriceRange("all");
    setSortBy("relevance");
  };

  return (
    <>
      <TopHeader />
      <Header />
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t("searchPage.title")}</h1>
          <p className="text-gray-600">
            {query
              ? t("searchPage.resultsFound", { count: finalResults.length, query })
              : t("searchPage.noQuery")}
          </p>
        </div>

        {query && (
          <>
            {searchResults.length > 0 && (
              <div className="flex flex-col lg:flex-row gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  {categories.length > 0 && (
                    <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="all">{t("searchPage.allCategories")}</option>
                      {categories.map(c => <option key={c} value={c}>{c[0].toUpperCase()+c.slice(1)}</option>)}
                    </select>
                  )}
                  <select value={priceRange} onChange={e => setPriceRange(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {["all","0-50","50-100","100-200","200+"].map(val => (
                      <option key={val} value={val}>{t(`searchPage.${val==="all"?"allPrices":val.replace("+","Over").replace("-","To")}`)}</option>
                    ))}
                  </select>
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="relevance">{t("searchPage.relevance")}</option>
                    <option value="price-low">{t("searchPage.priceLowHigh")}</option>
                    <option value="price-high">{t("searchPage.priceHighLow")}</option>
                    <option value="name">{t("searchPage.nameAZ")}</option>
                    <option value="rating">{t("searchPage.rating")}</option>
                  </select>
                </div>
                <button onClick={resetFilters}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-white transition-colors">
                  {t("searchPage.clearFilters")}
                </button>
              </div>
            )}

            {finalResults.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-semibold mb-2 text-gray-800">{t("searchPage.noResultsTitle")}</h2>
                <p className="text-gray-600 mb-6">{t("searchPage.noResultsMessage")}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => navigate("/products")}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    {t("searchPage.browseAll")}
                  </button>
                  <button onClick={resetFilters}
                    className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                    {t("searchPage.clearAll")}
                  </button>
                </div>
              </div>
            ) : <Cards products={finalResults} />}
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default SearchPage;
