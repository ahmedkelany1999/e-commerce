import { isEmail } from "validator";
import { useReducer, useState, useCallback, useMemo, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import TopHeader from "../components/TopHeader";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";

const formReducer = (state, { type, field, value, payload }) => type === "UPDATE" ? { ...state, [field]: value } : payload;

const Input = ({ id, label, value, onChange, type = "text", disabled, placeholder, autoComplete }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input 
      id={id} 
      type={type} 
      value={value} 
      onChange={e => onChange(e.target.value)} 
      disabled={disabled} 
      placeholder={placeholder} 
      autoComplete={autoComplete} 
      className="w-full p-3 border border-gray-300 rounded-md bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60" 
    />
  </div>
);

function Account() {
  const { t } = useTranslation();
  const { currentUser, logout, changePassword, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("profile");
  const [submitting, setSubmitting] = useState({});

  const initialProfile = useMemo(() => {
    const [firstName = "", lastName = ""] = currentUser?.displayName?.split(" ") || [];
    return { firstName, lastName, email: currentUser?.email || "", address: "", phone: "" };
  }, [currentUser]);

  const [profile, dispatchProfile] = useReducer(formReducer, initialProfile);
  const [password, dispatchPassword] = useReducer(formReducer, { currentPassword: "", newPassword: "", confirmPassword: "" });

  useEffect(() => { dispatchProfile({ payload: initialProfile }); }, [initialProfile]);

  const showAlert = useCallback((icon, title, text, timer) => Swal.fire({ icon, title, text, showConfirmButton: !timer, timer }), []);

  const logoutHandler = useCallback(async () => {
    try { await logout(); navigate("/"); } catch { showAlert("error", t("profile.logoutError")); }
  }, [logout, navigate, t, showAlert]);

  const validate = useCallback((type, d) => {
    if (type === "profile") {
      if (!d.firstName || !d.lastName) return t("profile.nameRequired");
      if (!isEmail(d.email)) return t("profile.invalidEmail");
      return null;
    }
    if (!d.currentPassword || !d.newPassword) return { title: t("profile.passwordRequired") };
    if (d.newPassword !== d.confirmPassword) return { title: t("profile.passwordMismatch"), text: t("profile.passwordMismatchMessage") };
    if (d.newPassword.length < 6) return { title: t("profile.weakPassword") };
    return null;
  }, [t]);

  const submitHandler = useCallback(async (type, data, dispatch, initial) => {
    const validation = validate(type, data);
    if (validation) return showAlert("error", validation.title || validation, validation.text);
    setSubmitting(s => ({ ...s, [type]: true }));
    try {
      if (type === "profile") {
        await updateUserProfile(`${data.firstName} ${data.lastName}`.trim(), data);
        dispatch({ payload: data });
      } else {
        await changePassword(data.currentPassword, data.newPassword);
        dispatch({ payload: initial });
      }
      showAlert("success", t(`profile.${type === "profile" ? "update" : "passwordChange"}Success`), null, 2000);
    } catch (e) {
      const errorMsg = type === "password" && (e?.code === "auth/wrong-password" ? t("profile.incorrectPassword") : e?.code === "auth/weak-password" ? t("profile.weakPassword") : e?.message) || e?.message;
      showAlert("error", t(`profile.${type === "profile" ? "update" : "passwordChange"}Error`), errorMsg);
    } finally { setSubmitting(s => ({ ...s, [type]: false })); }
  }, [validate, updateUserProfile, changePassword, showAlert, t]);

  const forms = useMemo(() => [
    { title: t("profile.editProfile"), editing: true, type: "profile", data: profile, dispatch: dispatchProfile, initial: initialProfile,
      fields: [
        { id: "firstName", label: t("profile.firstName"), field: "firstName", autoComplete: "given-name" },
        { id: "lastName", label: t("profile.lastName"), field: "lastName", autoComplete: "family-name" },
        { id: "email", label: t("profile.email"), field: "email", type: "email", autoComplete: "email" },
        { id: "address", label: t("profile.address"), field: "address", placeholder: "Kingston, 5236, United State", autoComplete: "street-address" },
      ]
    },
    { title: t("profile.passwordChanges"), editing: false, type: "password", data: password, dispatch: dispatchPassword, initial: { currentPassword: "", newPassword: "", confirmPassword: "" },
      fields: [
        { id: "currentPassword", label: t("profile.currentPassword"), field: "currentPassword", type: "password", autoComplete: "current-password" },
        { id: "newPassword", label: t("profile.newPassword"), field: "newPassword", type: "password", autoComplete: "new-password" },
        { id: "confirmPassword", label: t("profile.confirmPassword"), field: "confirmPassword", type: "password", autoComplete: "new-password" },
      ]
    }
  ], [t, profile, password, initialProfile]);

  const tabs = useMemo(() => [
    { id: "profile", label: t("profile.myProfile"), forms },
    { id: "orders", label: t("profile.myOrders") },
    { id: "cancellations", label: t("profile.myCancellations") },
    { id: "reviews", label: t("profile.myReviews") },
  ], [t, forms]);

  const activeTab = tabs.find(c => c.id === tab);

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHeader />
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm mb-8">
          <span className="text-gray-500">{t("navigation.home")}</span>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900">{t("profile.manageAccount")}</span>
        </nav>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-80 bg-white rounded-lg shadow-sm p-6 space-y-6">
            <h3 className="font-medium text-gray-900 mb-2">{t("profile.manageAccount")}</h3>
            <ul className="space-y-2 text-sm">
              {tabs.map(c => (
                <li key={c.id}>
                  <button onClick={() => setTab(c.id)} className={`block w-full text-left pl-4 py-1 ${tab === c.id ? "text-blue-500" : "text-gray-600 hover:text-gray-900"}`}>{c.label}</button>
                </li>
              ))}
            </ul>
            <button onClick={logoutHandler} className="w-full text-left font-medium text-gray-900 hover:text-blue-500 pt-4 border-t border-gray-200">{t("profile.logout")}</button>
          </div>
          <div className="flex-1">
            {activeTab?.forms ? activeTab.forms.map((f, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm p-6 space-y-6">
                {f.editing && <h2 className="text-xl font-medium text-blue-500">{f.title}</h2>}
                <div>
                  <div className={`grid ${f.fields.length > 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-6 mb-6`}>
                    {f.fields.map(fi => <Input key={fi.id} {...fi} value={f.data?.[fi.field] || ""} onChange={v => f.dispatch({ type: "UPDATE", field: fi.field, value: v })} disabled={submitting[f.type] || !f.editing} />)}
                  </div>
                  <div className="flex gap-4 justify-end">
                    <button type="button" onClick={() => f.dispatch({ payload: f.initial })} className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50" disabled={submitting[f.type]}>{t("profile.cancel")}</button>
                    <button type="button" onClick={() => submitHandler(f.type, f.data, f.dispatch, f.initial)} className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600" disabled={submitting[f.type]}>{submitting[f.type] ? t("profile.saving") || "Saving..." : t("profile.saveChanges")}</button>
                  </div>
                </div>
              </div>
            )) : <div className="bg-white rounded-lg shadow-sm p-6">{activeTab?.label}</div>}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Account;