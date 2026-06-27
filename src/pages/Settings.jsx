import { DatabaseBackup, Globe2, UserRound } from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

export default function Settings() {
  const { t } = useTranslation();
  const { user, resetWorkspace, showToast } = useAppData();

  const handleReset = () => {
    resetWorkspace();
    showToast(t("settings.resetDone"));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section>
        <p className="text-sm font-semibold text-primary">{t("common.settings")}</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">{t("settings.title")}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{t("settings.subtitle")}</p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-indigo-50 text-primary">
            <Globe2 aria-hidden="true" size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-ink">{t("settings.languageTitle")}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">{t("settings.languageBody")}</p>
            <div className="mt-4">
              <LanguageSwitcher compact />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
            <UserRound aria-hidden="true" size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink">{t("settings.account")}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">{t("settings.accountBody")}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs font-semibold text-slate-500">{t("common.name")}</p>
                <p className="mt-1 font-bold text-ink">{user.name}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs font-semibold text-slate-500">{t("common.email")}</p>
                <p className="mt-1 break-all font-bold text-ink">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-rose-50 text-rose-700">
              <DatabaseBackup aria-hidden="true" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">{t("settings.demoData")}</h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">{t("settings.demoDataBody")}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-700"
          >
            {t("settings.resetButton")}
          </button>
        </div>
      </section>
    </div>
  );
}
