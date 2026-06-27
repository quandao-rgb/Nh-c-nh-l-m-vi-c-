import { Award, BarChart3, CheckCircle2, Flame, ShieldCheck, Ticket, Trophy } from "lucide-react";
import BadgeCard from "../components/BadgeCard";
import StatCard from "../components/StatCard";
import { localizeValue, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";
import { getLevelProgress } from "../services/pointService";

export default function Profile() {
  const { language, t } = useTranslation();
  const { user, tasks, badges } = useAppData();
  const completedTasks = tasks.filter((task) => task.status === "completed");
  const onTimeTasks = completedTasks.filter(
    (task) => task.completedAt && task.dueDate && new Date(task.completedAt) <= new Date(task.dueDate),
  );
  const onTimeRate = completedTasks.length
    ? Math.round((onTimeTasks.length / completedTasks.length) * 100)
    : 0;
  const levelProgress = getLevelProgress(user.points);

  const isEarned = (badge) =>
    user.currentStreak >= (badge.minStreak || 0) && user.level >= (badge.minLevel || 1);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div className="grid h-20 w-20 place-items-center rounded-2xl bg-indigo-50 text-2xl font-bold text-primary">
            {user.avatar}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-primary">{t("profile.title")}</p>
            <h1 className="mt-1 text-3xl font-bold text-ink">{user.name}</h1>
            <p className="mt-2 max-w-2xl text-slate-600">{t("profile.subtitle")}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 md:min-w-64">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-700">{t("profile.nextLevel")}</span>
              <span className="font-bold text-primary">{levelProgress.value}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-primary" style={{ width: `${levelProgress.value}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Trophy} label={t("common.points")} value={user.points} tone="primary" />
        <StatCard icon={Award} label={t("common.level")} value={user.level} tone="slate" />
        <StatCard
          icon={Flame}
          label={t("dashboard.currentStreak")}
          value={`${user.currentStreak} ${t("common.days")}`}
          tone="warning"
        />
        <StatCard
          icon={ShieldCheck}
          label={t("profile.longestStreak")}
          value={`${user.longestStreak} ${t("common.days")}`}
          tone="success"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section>
            <h2 className="mb-4 text-xl font-bold text-ink">{t("profile.earnedBadges")}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {badges.map((badge) => (
                <BadgeCard key={badge.id} badge={badge} earned={isEarned(badge)} />
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold text-ink">{t("profile.completedTasks")}</h2>
            <div className="mt-4 divide-y divide-slate-100">
              {completedTasks.slice(0, 6).map((task) => (
                <div key={task.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-semibold text-ink">{localizeValue(task.title, language)}</p>
                    <p className="text-sm text-slate-500">{t(`category.${task.category}`)}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 aria-hidden="true" size={14} />
                    {task.pointsReward}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-indigo-50 text-primary">
              <BarChart3 aria-hidden="true" size={22} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-ink">{t("profile.statsTitle")}</h2>
            <div className="mt-4 space-y-3">
              {[
                [t("profile.weeklySummary"), `${completedTasks.length} ${t("common.tasks")}`],
                [t("profile.onTimeRate"), `${onTimeRate}%`],
                [t("profile.focusTime"), "6.5h"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                  <span className="text-sm text-slate-600">{label}</span>
                  <span className="font-bold text-ink">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-amber-50 text-amber-700">
              <Ticket aria-hidden="true" size={22} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-ink">{t("profile.streakSaver")}</h2>
            <p className="mt-2 text-3xl font-bold text-ink">{user.streakSavers}</p>
            <p className="mt-1 text-sm text-slate-500">{t("dashboard.currentStreak")}</p>
          </section>
        </aside>
      </section>
    </div>
  );
}
