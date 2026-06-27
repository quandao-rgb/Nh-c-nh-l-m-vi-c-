import { ChevronRight, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { localizeValue, useTranslation } from "../i18n";

export default function GroupCard({ group, taskCount = 0 }) {
  const { language, t } = useTranslation();

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-indigo-50 text-sm font-bold text-primary">
          {group.avatar}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-ink">{localizeValue(group.name, language)}</h3>
          <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">
            {localizeValue(group.description, language)}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1">
          <UsersRound aria-hidden="true" size={16} />
          {group.members.length} {t("common.members")}
        </span>
        <span>{t("groups.activeTasks", { count: taskCount })}</span>
      </div>
      <Link
        to={`/groups/${group.id}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
      >
        {t("common.viewDetail")}
        <ChevronRight aria-hidden="true" size={16} />
      </Link>
    </article>
  );
}
