import { CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

export default function Login() {
  const { t } = useTranslation();
  const { user, updateUser, showToast } = useAppData();
  const navigate = useNavigate();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    password: "workstreak",
    mode: "both",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    updateUser({
      name: form.name || user.name,
      email: form.email || user.email,
    });
    showToast(t("toast.saved"));
    navigate("/dashboard");
  };

  return (
    <main className="grid min-h-screen bg-canvas px-4 py-8 md:grid-cols-[1fr_1.1fr] md:gap-8 md:px-10">
      <section className="mx-auto flex w-full max-w-xl flex-col justify-center">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
          <CheckCircle2 aria-hidden="true" size={18} />
          {t("app.name")}
        </div>
        <h1 className="mt-6 text-4xl font-bold text-ink">{t("auth.title")}</h1>
        <p className="mt-3 text-lg leading-8 text-slate-600">{t("auth.subtitle")}</p>
        <div className="mt-8 max-w-sm">
          <LanguageSwitcher />
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-xl rounded-lg border border-slate-200 bg-white p-5 shadow-soft md:mt-0 md:self-center md:p-6">
        <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
          {["login", "register"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`min-h-11 rounded-md text-sm font-bold transition ${
                tab === item ? "bg-white text-primary shadow-sm" : "text-slate-600"
              }`}
            >
              {t(item === "login" ? "auth.loginTab" : "auth.registerTab")}
            </button>
          ))}
        </div>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {tab === "register" ? (
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("auth.nameLabel")}</span>
              <input
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              />
            </label>
          ) : null}

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">{t("auth.emailLabel")}</span>
            <div className="mt-2 flex min-h-12 items-center gap-2 rounded-lg border border-slate-200 px-4">
              <Mail aria-hidden="true" className="text-slate-400" size={18} />
              <input
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="min-w-0 flex-1 border-0 bg-transparent text-ink outline-none"
              />
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">{t("auth.passwordLabel")}</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
            />
          </label>

          <fieldset>
            <legend className="text-sm font-semibold text-slate-700">{t("auth.modeLabel")}</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {[
                ["personal", "auth.modePersonal"],
                ["group", "auth.modeGroup"],
                ["both", "auth.modeBoth"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setForm((current) => ({ ...current, mode: value }))}
                  className={`min-h-11 rounded-lg border px-3 text-sm font-semibold transition ${
                    form.mode === value
                      ? "border-primary bg-indigo-50 text-primary"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  {t(label)}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <ShieldCheck aria-hidden="true" size={19} />
            {t("auth.google")}
          </button>

          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 font-bold text-white transition hover:bg-indigo-500"
          >
            <CheckCircle2 aria-hidden="true" size={19} />
            {t(tab === "login" ? "auth.submitLogin" : "auth.submitRegister")}
          </button>
          <p className="text-center text-sm text-slate-500">{t("auth.helper")}</p>
        </form>
      </section>
    </main>
  );
}
