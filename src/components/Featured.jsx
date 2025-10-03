import { Link } from "react-router-dom";
import BlueBlock from "./BlueBlock";
import Title from "./Title";
import productsData from "./productsData";
import { useTranslation } from "react-i18next";

const FEATURED_PRODUCTS = [
  {
    id: 6,
    img: "/playstation.webp",
    title: "products.playstation5",
    desc: "products.ps5Description",
    btn: "🎮",
    gradient: "from-gray-900 via-black to-purple-900",
    shadow: "hover:shadow-purple-500/20",
    btnGradient: "from-purple-600 to-blue-600",
    size: "w-40 sm:w-48 lg:w-56",
    position: "center",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    height: "h-64 sm:h-80 lg:h-full"
  },
  {
    id: 7,
    img: "/womenCollections.webp",
    title: "products.womenCollections",
    desc: "products.womenDescription",
    btn: "👗",
    gradient: "from-pink-900 via-rose-900 to-purple-900",
    shadow: "hover:shadow-pink-500/20",
    btnGradient: "from-pink-600 to-rose-600",
    size: "w-32 sm:w-40 lg:w-48",
    position: "right",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-1",
    height: "h-48 lg:h-auto"
  },
  {
    id: 8,
    img: "/speakers.webp",
    title: "products.speakers",
    desc: "products.speakersDescription",
    btn: "🔊",
    gradient: "from-blue-900 via-cyan-900 to-teal-900",
    shadow: "hover:shadow-cyan-500/30",
    btnGradient: "from-cyan-600 to-blue-600",
    size: "w-20 sm:w-24 lg:w-28",
    position: "center",
    span: "",
    height: "h-48 lg:h-auto"
  },
  {
    id: 9,
    img: "/perfume.webp",
    title: "products.perfume",
    desc: "products.perfumeDescription",
    btn: "🌸",
    gradient: "from-amber-900 via-yellow-900 to-orange-900",
    shadow: "hover:shadow-amber-500/30",
    btnGradient: "from-amber-600 to-yellow-600",
    size: "w-16 sm:w-20 lg:w-24",
    position: "center",
    span: "",
    height: "h-48 lg:h-auto"
  },
];

const ProductCard = ({ product, t }) => {
  const isLarge = product.id === 6;
  const isWomen = product.id === 7;
  
  return (
    <div className={`${product.span} ${product.height} bg-gradient-to-br ${product.gradient} rounded-2xl relative overflow-hidden group cursor-pointer transform transition-all duration-500 hover:scale-${isLarge ? '[1.02]' : '105'} hover:shadow-2xl ${product.shadow}`}>
      <div className="absolute inset-0 flex items-center justify-center p-${isLarge ? '4' : '3'}">
        <div className={`relative transform transition-all duration-700 group-hover:scale-${isLarge ? '105' : '110'} group-hover:rotate-${isLarge ? '1' : product.id === 8 ? '3' : '-2'} ${isWomen ? 'absolute right-2 sm:right-4 top-1/2 -translate-y-1/2' : ''}`}>
          <img src={product.img} alt={t(product.title)} className={`${product.size} h-auto filter drop-shadow-xl`} loading="lazy" />
        </div>
      </div>
      <div className={`absolute ${isLarge ? 'bottom-4 left-4 right-4' : isWomen ? 'left-3 sm:left-4 top-1/2 -translate-y-1/2 max-w-[50%]' : 'bottom-3 left-3 right-3'} text-white z-${isLarge ? '20' : '10'}`}>
        <div className={`bg-black/${isLarge ? '50' : '40'} backdrop-blur-${isLarge ? 'md' : 'sm'} border border-white/10 rounded-${isLarge ? 'xl' : 'lg'} p-3 ${isLarge ? 'lg:p-4' : ''}`}>
          <h3 className={`${isLarge ? 'text-lg sm:text-xl lg:text-2xl' : 'text-sm sm:text-base'} font-bold mb-${isLarge ? '2' : '1'} bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent`}>
            {t(product.title)}
          </h3>
          <p className={`text-gray-300 mb-${isLarge ? '3' : '2'} text-xs ${isLarge ? 'sm:text-sm leading-relaxed' : ''}`}>
            {t(product.desc)}
          </p>
          <Link to={`/product/${productsData[product.id].id}`}>
            <button className={`bg-gradient-to-r ${product.btnGradient} px-${isLarge ? '4' : '3'} py-${isLarge ? '2' : '1'} rounded-full text-xs ${isLarge ? 'sm:text-sm' : ''} font-semibold transform transition-all duration-300 hover:scale-105`}>
              {t("promotions.shopNow")} {product.btn}
            </button>
          </Link>
        </div>
      </div>
      {isLarge && <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>}
      {isWomen && <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>}
    </div>
  );
};

function Featured() {
  const { t } = useTranslation();
  return (
    <div className="relative container mx-auto mt-36 px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      <div className="relative z-10 flex flex-col gap-5 mb-12">
        <BlueBlock title={t("products.featured")} />
        <Title title={t("products.newArrival")} />
      </div>
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 h-auto lg:h-[500px]">
        {FEATURED_PRODUCTS.map(product => <ProductCard key={product.id} product={product} t={t} />)}
      </div>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-twinkle { animation: twinkle 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

export default Featured;