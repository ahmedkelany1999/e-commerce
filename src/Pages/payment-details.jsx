import { useState } from "react";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";

function PaymentDetails() {
  const { t } = useTranslation();
  const [cardInfo, setCardInfo] = useState({ cardNumber: "", expiry: "", cvv: "", name: "" });

  const handleInputChange = e => setCardInfo(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    const { cardNumber, expiry, cvv, name } = cardInfo;
    if (!cardNumber || !expiry || !cvv || !name)
      return Swal.fire({ icon: "warning", title: t("payment.warningTitle"), text: t("payment.warningMessage") });
    Swal.fire({ icon: "success", title: t("payment.successTitle"), text: t("payment.successMessage") });
  };

  const fields = [
    { name: "cardNumber", placeholder: t("payment.cardNumber"), icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3..." },
    { name: "expiry", placeholder: "MM/YY", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14..." },
    { name: "cvv", placeholder: "123", icon: "M12 15v2m-6 4h12a2..." },
    { name: "name", placeholder: t("payment.cardholderName"), icon: "M16 7a4 4 0 11-8 0..." },
  ];

  return (
    <>
      <TopHeader />
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3..." />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{t("payment.title")}</h1>
            <p className="text-gray-600">{t("payment.secureProcessing")}</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
              <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9..." />
              </svg>
              {t("payment.cardInfoTitle")}
            </h2>

            <div className="space-y-5">
              {fields.map(({ name, placeholder, icon }) => (
                <div key={name}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{placeholder}</label>
                  <div className="relative">
                    <input
                      type="text"
                      name={name}
                      placeholder={placeholder}
                      onChange={handleInputChange}
                      className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 pl-12"
                    />
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start">
              <svg className="w-5 h-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618..." />
              </svg>
              <div>
                <p className="text-sm font-medium text-green-800">{t("payment.securePaymentTitle")}</p>
                <p className="text-sm text-green-600">{t("payment.securePaymentMessage")}</p>
              </div>
            </div>

            <button type="submit" className="w-full mt-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-200 transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9..." />
              </svg>
              {t("payment.placeOrder")}
            </button>
          </form>

          <div className="mt-8 text-center flex items-center justify-center space-x-6 text-gray-500">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2..." /></svg>
              <span className="text-sm">{t("payment.sslSecured")}</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2..." /></svg>
              <span className="text-sm">{t("payment.encryption")}</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default PaymentDetails;
