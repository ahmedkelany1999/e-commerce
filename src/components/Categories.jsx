// src/components/Categories.jsx
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import * as Icons from "./icons";

const CATEGORIES = [
  { key: "phones", icon: "PhoneIcon" },
  { key: "computers", icon: "ComputerIcon" },
  { key: "smartwatches", icon: "WatchIcon" },
  { key: "cameras", icon: "CameraIcon" },
  { key: "headphones", icon: "HeadphoneIcon" },
  { key: "gaming", icon: "GameIcon" },
];

const LINK_CLASS = "flex-1 flex flex-col items-center justify-center gap-4 py-6 px-14 rounded hover:bg-blue-600 hover:text-white transition-all duration-300 border-2 border-gray-300 hover:border-blue-600 active:scale-95";

function Categories() {
  const { t } = useTranslation();

  return (
    <div className="flex container gap-8 flex-wrap !mt-5">
      {CATEGORIES.map(({ key, icon }) => {
        const IconComponent = Icons[icon];
        return (
          <Link key={key} to={`/category/${key}`} className={LINK_CLASS}>
            <IconComponent />
            <span>{t(`categories.${key}`)}</span>
          </Link>
        );
      })}
    </div>
  );
}

export default Categories;