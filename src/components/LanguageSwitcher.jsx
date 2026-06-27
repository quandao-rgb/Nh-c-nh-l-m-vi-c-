import { Languages } from "lucide-react";
import { translateWithLanguage, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

const languages = ["vi", "en"];

export default function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage, t } = useTranslation();
  const { updateUser, showToast } = useAppData();

  const handleLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    updateUser({ language: nextLanguage });
    showToast(translateWithLanguage(nextLanguage, "toast.languageChanged"));
  };

  return (
    <div className={compact ? "flex items-center gap-2" : "space-y-3"}>
      {!compact ? (
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Languages aria-hidden="true" size={18} />
          <span>{t("settings.languageTitle")}</span>
        </div>
      ) : null}
      <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
        {languages.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => handleLanguage(item)}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
              language === item
                ? "bg-primary text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t(`settings.languages.${item}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
