import { BarChart3, Bell, CheckCircle2, Flame, Plus, TimerReset, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import StatCard from "../components/StatCard";
import TaskCard from "../components/TaskCard";
import { useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

const statuses = ["todo", "in_progress", "pending_review", "completed"];

const isToday = (value) => {
  const date = new Date(value);
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
};

export default function Dashboard() {
  const { t } = useTranslation();
  const { user, tasks, startTask, finishTask, showToast } = useAppData();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");

  const todayTasks = useMemo(() => tasks.filter((task) => isToday(task.dueDate)), [tasks]);
  const completedToday = todayTasks.filter((task) => task.status === "completed");
  const remainingToday = todayTasks.filter((task) => task.status !== "completed");
  const filteredTasks =
    filter === "all" ? todayTasks : todayTasks.filter((task) => task.status === filter);
  const progress = todayTasks.length ? Math.round((completedToday.length / todayTasks.length) * 100) : 0;

  const handleStart = (task) => {
    startTask(task.id);
    showToast(t("toast.started"));
  };

  const handleReport = (task, type) => {
    navigate(`/tasks/${task.id}/report?type=${type}`);
  };

  const handleComplete = (task) => {
    if (task.requirePhotoProof) {
      showToast(t("toast.needProof"));
      navigate(`/tasks/${task.id}/report?type=completed`);
      return;
    }

    const result = finishTask(task.id, {
      forceReview: task.isGroupTask && task.requiresApproval,
    });

    showToast(
      result.pendingReview
        ? t("progressReport.pendingReview")
        : t("toast.completed", { points: result.reward }),
    );
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold text-primary">{t("common.today")}</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">
            {t("dashboard.greeting", { name: user.name, count: remainingToday.length })}
          </h1>
        </div>
        <Link
          to="/tasks/new"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white shadow-sm transition hover:bg-indigo-500"
        >
          <Plus aria-hidden="true" size={20} />
          {t("common.addTask")}
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BarChart3} label={t("dashboard.todayTasks")} value={todayTasks.length} tone="primary" />
        <StatCard
          icon={CheckCircle2}
          label={t("dashboard.completedToday")}
          value={completedToday.length}
          tone="success"
        />
        <StatCard
          icon={Flame}
          label={t("dashboard.currentStreak")}
          value={`${user.currentStreak} ${t("common.days")}`}
          tone="warning"
        />
        <StatCard icon={Trophy} label={t("dashboard.totalPoints")} value={user.points} tone="slate" />
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-ink">{t("dashboard.progressTitle")}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {t("dashboard.progressValue", { done: completedToday.length, total: todayTasks.length })}
            </p>
          </div>
          <span className="text-2xl font-bold text-primary">{progress}%</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold text-ink">{t("dashboard.statusBoard")}</h2>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {["all", ...statuses].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-sm font-bold transition ${
                    filter === status ? "bg-slate-900 text-white" : "bg-white text-slate-600"
                  }`}
                >
                  {status === "all" ? t("common.all") : t(`status.${status}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onStart={handleStart}
                onReport={handleReport}
                onComplete={handleComplete}
              />
            ))}
          </div>
          {!filteredTasks.length ? <EmptyState title={t("empty.tasks")} /> : null}
        </div>

        <aside className="space-y-4">
          {[
            {
              icon: TimerReset,
              title: t("dashboard.focusTitle"),
              body: t("dashboard.focusBody"),
              tone: "bg-amber-50 text-amber-700",
            },
            {
              icon: Bell,
              title: t("dashboard.smartReminder"),
              body: t("dashboard.smartReminderBody"),
              tone: "bg-indigo-50 text-primary",
            },
            {
              icon: BarChart3,
              title: t("dashboard.weeklyReport"),
              body: t("dashboard.weeklyReportBody"),
              tone: "bg-emerald-50 text-emerald-700",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <div className={`grid h-11 w-11 place-items-center rounded-lg ${item.tone}`}>
                  <Icon aria-hidden="true" size={22} />
                </div>
                <h3 className="mt-4 font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.body}</p>
              </article>
            );
          })}
        </aside>
      </section>
    </div>
  );
}
