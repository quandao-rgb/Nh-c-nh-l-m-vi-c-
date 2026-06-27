import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Play,
  TimerReset,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ProgressPhotoCard from "../components/ProgressPhotoCard";
import { formatDateTime, localizeValue, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

export default function TaskDetail() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { language, t } = useTranslation();
  const {
    user,
    tasks,
    groups,
    reports,
    comments,
    startTask,
    finishTask,
    addComment,
    showToast,
  } = useAppData();
  const [comment, setComment] = useState("");
  const task = tasks.find((item) => item.id === taskId);
  const group = task?.groupId ? groups.find((item) => item.id === task.groupId) : null;
  const assignee =
    group?.members.find((member) => member.userId === task?.assignedTo) ||
    (task?.assignedTo === user.id ? user : null);

  const timeline = useMemo(() => {
    const taskReports = reports
      .filter((report) => report.taskId === taskId)
      .map((report) => ({ id: report.id, type: "report", createdAt: report.createdAt, report }));
    const taskComments = comments
      .filter((item) => item.taskId === taskId)
      .map((item) => ({ id: item.id, type: "comment", createdAt: item.createdAt, comment: item }));
    return [...taskReports, ...taskComments].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [comments, reports, taskId]);

  if (!task) {
    return (
      <div className="mx-auto max-w-3xl">
        <EmptyState title={t("empty.tasks")} />
      </div>
    );
  }

  const handleStart = () => {
    startTask(task.id);
    showToast(t("toast.started"));
  };

  const handleComplete = () => {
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

  const handleComment = (event) => {
    event.preventDefault();
    if (!comment.trim()) {
      return;
    }
    addComment({ taskId: task.id, content: comment });
    setComment("");
    showToast(t("toast.commentAdded"));
  };

  const infoItems = [
    ["common.status", t(`status.${task.status}`)],
    ["common.priority", t(`priority.${task.priority}`)],
    ["common.category", t(`category.${task.category}`)],
    ["common.repeat", t(`repeat.${task.repeatType}`)],
    ["common.deadline", formatDateTime(task.dueDate, language)],
    ["common.reminder", task.reminderTime],
    ["common.assignee", assignee?.name || t("common.personal")],
    ["common.proofRequired", task.requirePhotoProof ? t("common.required") : t("common.optional")],
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft aria-hidden="true" size={17} />
        {t("common.back")}
      </Link>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <p className="text-sm font-semibold text-primary">{t("taskDetail.title")}</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">{localizeValue(task.title, language)}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">
              {localizeValue(task.description, language)}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleStart}
              disabled={task.status === "completed"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 font-bold text-white transition hover:bg-slate-700 disabled:bg-slate-300"
            >
              <Play aria-hidden="true" size={19} />
              {t("common.startTask")}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/tasks/${task.id}/report?type=progress`)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 transition hover:bg-slate-50"
            >
              <Camera aria-hidden="true" size={19} />
              {t("common.captureProgressPhoto")}
            </button>
            <button
              type="button"
              onClick={handleComplete}
              disabled={task.status === "completed"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white transition hover:bg-emerald-500 disabled:bg-emerald-200"
            >
              <CheckCircle2 aria-hidden="true" size={19} />
              {t("common.complete")}
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <aside className="space-y-4">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-ink">{t("taskDetail.meta")}</h2>
            <div className="mt-4 space-y-3">
              {infoItems.map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <span className="text-sm text-slate-500">{t(label)}</span>
                  <span className="text-right text-sm font-semibold text-slate-800">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-amber-50 text-amber-700">
              <TimerReset aria-hidden="true" size={22} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-ink">{t("taskDetail.focusMode")}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{t("taskDetail.focusBody")}</p>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
              <CheckCircle2 aria-hidden="true" size={22} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-ink">{t("taskDetail.completionTitle")}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{t("taskDetail.completionBody")}</p>
          </section>
        </aside>

        <section className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-ink">{t("taskDetail.timelineTitle")}</h2>
            <form onSubmit={handleComment} className="mt-4 flex flex-col gap-2 sm:flex-row">
              <div className="flex min-h-12 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-4">
                <MessageCircle aria-hidden="true" className="text-slate-400" size={18} />
                <input
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder={t("common.commentPlaceholder")}
                  className="min-w-0 flex-1 border-0 bg-transparent outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 font-bold text-white transition hover:bg-indigo-500"
              >
                {t("taskDetail.addComment")}
              </button>
            </form>
          </div>

          {timeline.length ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {timeline.map((item) =>
                item.type === "report" ? (
                  <ProgressPhotoCard key={item.id} report={item.report} />
                ) : (
                  <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-slate-600">
                        <UserRound aria-hidden="true" size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-ink">{item.comment.userName}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {localizeValue(item.comment.content, language)}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
                          <Clock3 aria-hidden="true" size={13} />
                          {formatDateTime(item.comment.createdAt, language)}
                        </p>
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>
          ) : (
            <EmptyState title={t("taskDetail.emptyTimeline")} />
          )}
        </section>
      </section>
    </div>
  );
}
