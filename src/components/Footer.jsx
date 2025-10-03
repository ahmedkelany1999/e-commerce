import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const linkClass = "block text-gray-300 hover:text-white transition-colors";

function Footer() {
  const { t } = useTranslation();

  const sections = [
    {
      title: t("footer.support"),
      items: [
        { label: t("footer.address") },
        { label: t("footer.email") },
        { label: t("footer.phone") },
      ],
    },
    {
      title: t("footer.account"),
      items: [
        { to: "/account", label: t("footer.myAccount") },
        { to: "/login", label: t("footer.loginRegister") },
        { to: "/cart", label: t("navigation.cart") },
        { to: "/wishlist", label: t("navigation.wishlist") },
        { to: "/products", label: t("footer.shop") },
      ],
    },
    {
      title: t("footer.quickLink"),
      items: [
        { to: "#", label: t("footer.privacyPolicy") },
        { to: "#", label: t("footer.termsOfUse") },
        { to: "#", label: t("footer.faq") },
        { to: "/contact", label: t("navigation.contact") },
      ],
    },
  ];

  const socialIcons = ["Facebook", "Twitter", "Instagram", "Linkedin"];

  return (
    <footer className="bg-black text-white pt-16">
      <div className="container !px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">

          {/* Subscribe */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold inter">{t("footer.exclusive")}</h3>
            <div className="space-y-4">
              <h4 className="text-xl font-medium">{t("footer.subscribe")}</h4>
              <p className="text-gray-300">{t("footer.subscribeOffer")}</p>
              <div className="relative">
                <input
                  type="email"
                  placeholder={t("footer.enterEmail")}
                  className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 pr-12 text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-gray-300 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Sections */}
          {sections.map(({ title, items }) => (
            <FooterSection key={title} title={title}>
              {items.map(({ to, label }) =>
                to ? <Link key={label} to={to} className={linkClass}>{label}</Link>
                   : <p key={label}>{label}</p>
              )}
            </FooterSection>
          ))}

          {/* Download App + Social */}
          <FooterSection title={t("footer.downloadApp")}>
            <p className="text-sm text-gray-400">{t("footer.appOffer")}</p>
            <div className="flex gap-3">
              <img src="/public/Frame 719.png" alt="App Download" />
            </div>
            <div className="flex gap-6 pt-4">
              {socialIcons.map(icon => (
                <a key={icon} href="#" className="hover:text-gray-300 transition-colors">
                  <img src={`/public/socialMediaIcon/Icon-${icon}.svg`} alt={icon} />
                </a>
              ))}
            </div>
          </FooterSection>
        </div>

        <div className="mt-12 pt-8 pb-6 text-center">
          <p className="text-gray-500">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterSection({ title, children }) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-medium">{title}</h3>
      <div className="space-y-3 text-gray-300">{children}</div>
    </div>
  );
}

export default Footer;
