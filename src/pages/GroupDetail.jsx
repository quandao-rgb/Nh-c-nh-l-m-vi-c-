import { ArrowLeft, CheckCircle2, Medal, Plus, UserPlus, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ProgressPhotoCard from "../components/ProgressPhotoCard";
import TaskCard from "../components/TaskCard";
import { localizeValue, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";
import { getGroupLeaderboard } from "../services/groupService";

export default function GroupDetail() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { language, t } = useTranslation();
  const {
    groups,
    tasks,
    reports,
    startTask,
    finishTask,
    approveTask,
    requestChanges,
    reassignTask,
    addDemoMember,
    showToast,
  } = useAppData();
  const group = groups.find((item) => item.id === groupId);
  const groupTasks = tasks.filter((task) => task.groupId === groupId);
  const [assignment, setAssignment] = useState({
    taskId: groupTasks[0]?.id || "",
    memberId: group?.members[0]?.userId || "",
  });

  const leaderboard = useMemo(() => (group ? getGroupLeaderboard(group) : []), [group]);
  const taskIds = groupTasks.map((task) => task.id);
  const groupReports = reports.filter((report) => taskIds.includes(report.taskId)).slice(0, 4);
  const pendingReview = groupTasks.filter((task) => task.status === "pending_review");

  if (!group) {
    return (
      <div className="mx-auto max-w-3xl">
        <EmptyState title={t("empty.groups")} />
      </div>
    );
  }

  const handleStart = (task) => {
    startTask(task.id);
    showToast(t("toast.started"));
  };

  const handleComplete = (task) => {
    if (task.requirePhotoProof) {
      showToast(t("toast.needProof"));
      navigate(`/tasks/${task.id}/report?type=completed`);
      return;
    }
    const result = finishTask(task.id, { forceReview: task.requiresApproval });
    showToast(
      result.pendingReview
        ? t("progressReport.pendingReview")
        : t("toast.completed", { points: result.reward }),
    );
  };

  const handleAssign = (event) => {
    event.preventDefault();
    const taskId = assignment.taskId || groupTasks[0]?.id;
    const memberId = assignment.memberId || group.members[0]?.userId;
    if (!taskId || !memberId) {
      return;
    }
    reassignTask(taskId, memberId);
    showToast(t("groupDetail.assigned"));
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <Link to="/groups" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft aria-hidden="true" size={17} />
        {t("common.back")}
      </Link>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div className="flex items-start gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-lg bg-indigo-50 text-lg font-bold text-primary">
              {group.avatar}
            </div>
            <div>
              <p className="text-sm font-semibold text-primary">{t("groupDetail.title")}</p>
              <h1 className="mt-1 text-3xl font-bold text-ink">{localizeValue(group.name, language)}</h1>
              <p className="mt-2 max-w-2xl text-slate-600">{localizeValue(group.description, language)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              addDemoMember(group.id);
              showToast(t("groupDetail.memberAdded"));
            }}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white shadow-sm transition hover:bg-indigo-500"
          >
            <UserPlus aria-hidden="true" size={20} />
            {t("groupDetail.addMember")}
          </button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <aside className="space-y-4">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <UsersRound aria-hidden="true" size={20} />
              {t("groupDetail.members")}
            </h2>
            <div className="mt-4 space-y-3">
              {group.members.map((member) => (
                <div key={member.id} className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700">
                      {member.avatar}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-ink">{member.name}</p>
                      <p className="text-sm text-slate-500">{t(`roles.${member.role}`)}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-primary">{member.points}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <Medal aria-hidden="true" size={20} />
              {t("groupDetail.leaderboard")}
            </h2>
            <div className="mt-4 space-y-3">
              {leaderboard.map((member, index) => (
                <div key={member.id} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{member.name}</p>
                    <p className="text-xs text-slate-500">
                      {member.completedTasks} {t("common.tasks")} · {member.streak} {t("common.days")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <form onSubmit={handleAssign} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-ink">{t("groupDetail.assignTitle")}</h2>
            <label className="mt-4 block">
              <span className="text-sm font-semibold text-slate-700">{t("common.selectTask")}</span>
              <select
                value={assignment.taskId || groupTasks[0]?.id || ""}
                onChange={(event) => setAssignment((current) => ({ ...current, taskId: event.target.value }))}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              >
                {groupTasks.map((task) => (
                  <option key={task.id} value={task.id}>
                    {localizeValue(task.title, language)}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 block">
              <span className="text-sm font-semibold text-slate-700">{t("common.selectMember")}</span>
              <select
                value={assignment.memberId || group.members[0]?.userId || ""}
                onChange={(event) => setAssignment((current) => ({ ...current, memberId: event.target.value }))}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              >
                {group.members.map((member) => (
                  <option key={member.userId} value={member.userId}>
                    {member.name}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 font-bold text-white transition hover:bg-slate-700"
            >
              <Plus aria-hidden="true" size={19} />
              {t("common.assign")}
            </button>
          </form>
        </aside>

        <section className="space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-ink">{t("groupDetail.reviewQueue")}</h2>
            <div className="mt-4 space-y-3">
              {pendingReview.map((task) => (
                <div key={task.id} className="flex flex-col justify-between gap-3 rounded-lg bg-slate-50 p-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-semibold text-ink">{localizeValue(task.title, language)}</p>
                    <p className="text-sm text-slate-500">{t(`status.${task.status}`)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const result = approveTask(task.id);
                        showToast(t("toast.completed", { points: result.reward }));
                      }}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 text-sm font-bold text-white"
                    >
                      <CheckCircle2 aria-hidden="true" size={17} />
                      {t("common.approve")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        requestChanges(task.id);
                        showToast(t("groupDetail.rejected"));
                      }}
                      className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700"
                    >
                      {t("common.requestChanges")}
                    </button>
                  </div>
                </div>
              ))}
              {!pendingReview.length ? <p className="text-sm text-slate-500">{t("groupDetail.emptyReview")}</p> : null}
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-ink">{t("groupDetail.tasks")}</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {groupTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStart={handleStart}
                  onReport={(item, type) => navigate(`/tasks/${item.id}/report?type=${type}`)}
                  onComplete={handleComplete}
                  compact
                />
              ))}
            </div>
            {!groupTasks.length ? <EmptyState title={t("empty.tasks")} /> : null}
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-ink">{t("groupDetail.reports")}</h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {groupReports.map((report) => (
                <ProgressPhotoCard key={report.id} report={report} />
              ))}
            </div>
            {!groupReports.length ? <EmptyState title={t("empty.reports")} /> : null}
          </section>
        </section>
      </section>
    </div>
  );
}
