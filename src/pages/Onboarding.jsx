import { Camera, CheckCircle2, Flame, Trophy, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useTranslation } from "../i18n";

const slides = [
  { key: "slideOne", icon: CheckCircle2 },
  { key: "slideTwo", icon: Flame },
  { key: "slideThree", icon: Camera },
];

export default function Onboarding() {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-canvas px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-7xl flex-col gap-8 lg:flex-row lg:items-center">
        <section className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            <CheckCircle2 aria-hidden="true" size={18} />
            {t("app.name")}
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            {t("onboarding.headline")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{t("onboarding.intro")}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {slides.map((slide) => {
              const Icon = slide.icon;
              return (
                <article key={slide.key} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-50 text-primary">
                    <Icon aria-hidden="true" size={20} />
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-6 text-slate-700">
                    {t(`onboarding.${slide.key}`)}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:max-w-md">
            <p className="mb-3 text-sm font-semibold text-slate-700">{t("onboarding.chooseLanguage")}</p>
            <LanguageSwitcher />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/dashboard"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-indigo-500"
            >
              <CheckCircle2 aria-hidden="true" size={20} />
              {t("onboarding.start")}
            </Link>
            <Link
              to="/login"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-base font-bold text-slate-700 transition hover:bg-slate-50"
            >
              {t("onboarding.login")}
            </Link>
          </div>
        </section>

        <section className="flex-1">
          <div className="mx-auto max-w-md rounded-[2rem] border border-slate-200 bg-white p-4 shadow-soft">
            <div className="rounded-[1.5rem] bg-slate-950 p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">{t("onboarding.previewTitle")}</p>
                  <p className="text-2xl font-bold">7 {t("common.days")}</p>
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-white/10">
                  <Flame aria-hidden="true" size={24} />
                </div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-2/3 rounded-full bg-emerald-400" />
              </div>
              <div className="mt-5 space-y-3">
                {[t("onboarding.previewTaskOne"), t("onboarding.previewTaskTwo"), t("onboarding.previewTaskThree")].map(
                  (item, index) => (
                    <div key={item} className="flex items-center gap-3 rounded-lg bg-white/10 p-3">
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-white text-primary">
                        {index === 0 ? (
                          <Trophy aria-hidden="true" size={19} />
                        ) : index === 1 ? (
                          <Flame aria-hidden="true" size={19} />
                        ) : (
                          <UsersRound aria-hidden="true" size={19} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{item}</p>
                        <p className="text-xs text-slate-300">{t("status.in_progress")}</p>
                      </div>
                      <CheckCircle2 aria-hidden="true" className="text-emerald-300" size={20} />
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
