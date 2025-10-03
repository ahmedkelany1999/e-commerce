import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Team from "../components/Team";
import Advantages from "../components/Advantages";
import Footer from "../components/Footer";
import { Grid, DollarSign, BarChart3, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const metricsData = (t) => [
  { id: 1, value: "10.5k", label: t('about.metrics.sellers'), Icon: Grid, bg: "bg-white", iconBg: "bg-gray-900" },
  { id: 2, value: "33k", label: t('about.metrics.monthlySales'), Icon: DollarSign, bg: "bg-red-500", iconBg: "bg-white", textColor: "text-white" },
  { id: 3, value: "45.5k", label: t('about.metrics.customers'), Icon: BarChart3, bg: "bg-white", iconBg: "bg-gray-900" },
  { id: 4, value: "25k", label: t('about.metrics.annualSales'), Icon: TrendingUp, bg: "bg-white", iconBg: "bg-gray-900" },
];

function About() {
  const { t } = useTranslation();
  const metrics = metricsData(t);
  const crumbs = [t('about.breadcrumbHome'), t('about.breadcrumbAbout')];

  return (
    <div>
      <TopHeader />
      <Header />
      <div className="xl:pt-0 pt-20" />

      <div className="container flex flex-col py-20">
        <nav className="flex text-sm text-gray-600 mb-8">
          {crumbs.map((c, i) => (
            <span key={i} className="hover:text-blue-600 cursor-pointer">
              {c}{i < crumbs.length - 1 && <span className="mx-2">/</span>}
            </span>
          ))}
        </nav>

        <div className="flex xl:flex-row flex-col gap-10">
          <div className="flex flex-col justify-center">
            <h1 className="font-semibold text-5xl inter">{t('about.title')}</h1>
            {[t('about.paragraph1'), t('about.paragraph2')].map((p, i) => (
              <p key={i} className={`mt-${i === 0 ? "10" : "6"} max-w-[525px]`}>{p}</p>
            ))}
          </div>
          <img className="w-full" src="/Side Image.svg" alt="" />
        </div>

        <div className="flex flex-wrap gap-6 p-8 mt-20 justify-center">
          {metrics.map((m) => {
            const { id, value, label, Icon, bg, iconBg, textColor } = m;
            return (
              <div key={id} className={`${bg} rounded-lg border border-gray-200 p-8 flex-1 min-w-64 max-w-80 shadow-sm hover:shadow-md transition-shadow duration-200`}>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`${iconBg} rounded-full p-4 flex items-center justify-center`}>
                    <Icon size={32} className={textColor === "text-white" ? "text-red-500" : "text-white"} />
                  </div>
                  <div className={`text-4xl font-bold ${textColor || "text-gray-900"}`}>{value}</div>
                  <div className={`text-sm font-medium ${textColor || "text-gray-600"} max-w-48 leading-relaxed`}>{label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Team />
      <Advantages />
      <div className="pt-20" />
      <Footer />
    </div>
  );
}

export default About;
