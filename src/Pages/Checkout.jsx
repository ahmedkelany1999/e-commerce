import { useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../contexts/CartContext";

const initialForm = {
  firstName: "", companyName: "", streetAddress: "", apartment: "",
  townCity: "", phoneNumber: "", emailAddress: "", saveInfo: false
};

const reducer = (s, { type, name, value }) =>
  type === "CHANGE" ? { ...s, [name]: value } :
  type === "TOGGLE" ? { ...s, [name]: !s[name] } :
  type === "RESET" ? initialForm : s;

export default function Checkout() {
  const { t } = useTranslation(), navigate = useNavigate();
  const { cartItems = [], cartTotal = 0 } = useCart() || {};
  const [form, dispatch] = useReducer(reducer, initialForm);
  const [payment, setPayment] = useState("cash");
  const [coupon, setCoupon] = useState("");

  const subtotal = cartTotal, tax = subtotal * 0.08, total = subtotal + tax;

  const handleSubmit = e => {
    e.preventDefault();
    const required = ["firstName","streetAddress","townCity","phoneNumber","emailAddress"];
    if (!required.every(f => form[f]?.trim()))
      return Swal.fire({ icon: "warning", title: t("checkout.missingTitle"), text: t("checkout.missingText") });
    payment === "cash"
      ? Swal.fire({ icon: "success", title: t("checkout.successTitle"), text: t("checkout.successText") })
      : navigate("/payment-details");
  };

  const applyCoupon = () => {
    if (!coupon.trim()) return setCoupon("");
    const ok = coupon === "DISCOUNT10";
    Swal.fire({
      icon: ok ? "success" : "error",
      title: t(ok ? "checkout.validCoupon" : "checkout.invalidCoupon"),
      text: t(ok ? "checkout.validCouponText" : "checkout.invalidCouponText"),
    });
    setCoupon("");
  };

  const Input = ({ label, name, type = "text", required }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}{required && "*"}
      </label>
      <input
        type={type} name={name} value={form[name]}
        onChange={e => dispatch({ type: "CHANGE", name, value: e.target.value })}
        placeholder={label}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
      />
    </div>
  );

  const OrderItem = ({ item }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-100">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg bg-gray-100" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-800 text-white text-xs rounded-full flex items-center justify-center">{item.quantity}</span>
        </div>
        <span className="font-medium text-gray-900">{item.name}</span>
      </div>
      <span className="font-semibold text-gray-900">${item.price}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHeader /><Header />
      <div className="container mx-auto px-4 py-6 xl:!mt-12 !my-12">
        <nav className="flex text-sm text-gray-600 mb-8">
          {["account","product","viewCart"].map((k,i)=>(
            <span key={k} className={`${i?"mx-2":""} ${i<2?"hover:text-blue-600 cursor-pointer":""}`}>
              {i?"/ ":""}{t(`checkout.nav.${k}`)}
            </span>
          ))}
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">{t("checkout.nav.checkout")}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12 xl:!mb-36">
          {/* Billing Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{t("checkout.billingDetails")}</h2>
            <div className="space-y-6">
              {["firstName","companyName","streetAddress","apartment","townCity","phoneNumber","emailAddress"]
                .map((f,i)=><Input key={f} label={t(`checkout.${f}`)} name={f} type={i===5?"tel":i===6?"email":"text"} required={i!==1&&i!==3}/>)}
              <label className="flex items-center">
                <input type="checkbox" checked={form.saveInfo}
                  onChange={()=>dispatch({ type: "TOGGLE", name: "saveInfo" })}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"/>
                <span className="ml-2 text-sm text-gray-700">{t("checkout.saveInfo")}</span>
              </label>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 lg:p-8 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{t("checkout.yourOrder")}</h2>
            <div className="space-y-4 mb-6">{cartItems.map(it=><OrderItem key={it.id} item={it}/>)}</div>

            {[["subtotal",subtotal],["tax",tax],["shipping",t("checkout.free")]].map(([k,v],i)=>(
              <div key={k} className={`flex justify-between py-2 ${i===2?"border-b border-gray-200":""}`}>
                <span className="text-gray-600">{t(`checkout.${k}`)}:</span>
                <span className={`font-semibold ${i===2?"text-green-600":""}`}>{typeof v==="number"?`$${v.toFixed(2)}`:v}</span>
              </div>
            ))}
            <div className="flex justify-between py-3">
              <span className="text-lg font-bold text-gray-900">{t("checkout.total")}:</span>
              <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">{t("checkout.paymentMethod")}</h3>
              {["bank","cash"].map(pm=>(
                <label key={pm} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition duration-200">
                  <input type="radio" value={pm} checked={payment===pm} onChange={e=>setPayment(e.target.value)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300"/>
                  <span className="ml-3 font-medium">{t(`checkout.${pm}`)}</span>
                  {pm==="bank"&&<div className="ml-auto flex gap-2">
                    {[
                      "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/visa.svg",
                      "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/mastercard.svg",
                      "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/paypal.svg"
                    ].map((src,i)=><img key={i} src={src} alt="payment-logo" className="h-6"/>)}
                  </div>}
                </label>
              ))}
            </div>

            {/* Coupon */}
            <div className="mb-6 flex flex-col gap-3">
              <input value={coupon} onChange={e=>setCoupon(e.target.value)} placeholder={t("checkout.couponCode")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none 
                           focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"/>
              <button type="button" onClick={applyCoupon}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 font-medium">
                {t("checkout.applyCoupon")}
              </button>
            </div>

            {/* Place Order */}
            <button onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 mb-4">
              {t("checkout.placeOrder")}
            </button>

            {/* Security Note */}
            <div className="text-center text-sm text-gray-500">
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
                {t("checkout.securePayment")}
              </div>
              <p className="text-xs text-gray-400">{t("checkout.ssl")}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
