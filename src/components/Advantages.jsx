import { useTranslation } from "react-i18next";

function Advantages() {
  const { t } = useTranslation();

  const services = [
    {
      img: "/public/icons/E Commerce Website ِAlmdrasa (1)/Services.svg",
      title: t("services.freeDelivery"),
      desc: t("services.freeDeliveryDesc"),
    },
    {
      img: "/public/icons/E Commerce Website ِAlmdrasa (1)/Services (1).svg",
      title: t("services.customerService"),
      desc: t("services.customerServiceDesc"),
    },
    {
      img: "/public/icons/E Commerce Website ِAlmdrasa (1)/Services-1.svg",
      title: t("services.moneyBack"),
      desc: t("services.moneyBackDesc"),
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-20 justify-center items-center xl:my-12 text-center">
      {services.map(({ img, title, desc }, i) => (
        <div key={i} className="flex flex-col items-center">
          <img src={img} alt={title} />
          <p className="text-xl font-semibold mt-6">{title}</p>
          <p className="text-sm mt-2">{desc}</p>
        </div>
      ))}
    </div>
  );
}

export default Advantages;
 