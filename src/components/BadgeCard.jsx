import { Award, Crown, ShieldCheck, Sparkles } from "lucide-react";
import { localizeValue, useTranslation } from "../i18n";

const badgeIcons = {
  award: Award,
  crown: Crown,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export default function BadgeCard({ badge, earned = false }) {
  const { language } = useTranslation();
  const Icon = badgeIcons[badge.iconName] || Award;

  return (
    <article
      className={`rounded-lg border p-4 transition ${
        earned ? "border-emerald-200 bg-emerald-50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${
            earned ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
          }`}
        >
          <Icon aria-hidden="true" size={22} />
        </div>
        <div>
          <h3 className="font-semibold text-ink">{localizeValue(badge.name, language)}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {localizeValue(badge.description, language)}
          </p>
        </div>
      </div>
    </article>
  );
}
