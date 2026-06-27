import {
  BriefcaseBusiness,
  Camera,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  GraduationCap,
  HeartPulse,
  Home,
  Play,
  UserRound,
  Users,
  WalletCards,
} from "lucide-react";
import { Link } from "react-router-dom";
import { formatDateTime, localizeValue, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

const categoryIcons = {
  work: BriefcaseBusiness,
  study: GraduationCap,
  family: Home,
  health: HeartPulse,
  finance: WalletCards,
  personal: UserRound,
};

const statusTone = {
  todo: "bg-slate-100 text-slate-700",
  in_progress: "bg-amber-50 text-amber-700",
  pending_review: "bg-indigo-50 text-primary",
  completed: "bg-emerald-50 text-emerald-700",
  overdue: "bg-rose-50 text-rose-700",
  rejected: "bg-orange-50 text-orange-700",
};

const priorityTone = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-rose-50 text-rose-700",
};

export default function TaskCard({ task, onStart, onComplete, onReport, compact = false }) {
  const { language, t } = useTranslation();
  const { groups, user } = useAppData();
  const Icon = categoryIcons[task.category] || Circle;
  const group = task.groupId ? groups.find((item) => item.id === task.groupId) : null;
  const assignee =
    group?.members.find((member) => member.userId === task.assignedTo) ||
    (task.assignedTo === user.id ? user : null);
  const title = localizeValue(task.title, language);
  const description = localizeValue(task.description, language);
  const isDone = task.status === "completed";

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-indigo-50 text-primary">
          <Icon aria-hidden="true" size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone[task.status]}`}
            >
              {t(`status.${task.status}`)}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityTone[task.priority]}`}
            >
              {t(`priority.${task.priority}`)}
            </span>
            {task.isGroupTask ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                <Users aria-hidden="true" size={13} />
                {t("common.group")}
              </span>
            ) : null}
          </div>
          <Link to={`/tasks/${task.id}`} className="mt-3 block">
            <h3 className="line-clamp-2 text-base font-bold text-ink">{title}</h3>
          </Link>
          {!compact ? (
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{description}</p>
          ) : null}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Clock3 aria-hidden="true" size={16} />
              {t("common.due")}: {formatDateTime(task.dueDate, language)}
            </span>
            {assignee ? (
              <span className="inline-flex items-center gap-1">
                <UserRound aria-hidden="true" size={16} />
                {assignee.name}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onStart?.(task)}
          disabled={isDone}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Play aria-hidden="true" size={17} />
          {t("common.startTask")}
        </button>
        <button
          type="button"
          onClick={() => onReport?.(task, "progress")}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <Camera aria-hidden="true" size={17} />
          {t("common.captureProgressPhoto")}
        </button>
        <button
          type="button"
          onClick={() => onComplete?.(task)}
          disabled={isDone}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-200"
        >
          <CheckCircle2 aria-hidden="true" size={17} />
          {isDone ? t("common.completed") : t("common.complete")}
        </button>
      </div>

      <Link
        to={`/tasks/${task.id}`}
        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary"
      >
        {t("common.viewDetail")}
        <ChevronRight aria-hidden="true" size={16} />
      </Link>
    </article>
  );
}
