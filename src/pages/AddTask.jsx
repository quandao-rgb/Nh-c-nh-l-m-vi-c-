import { CalendarClock, CheckCircle2, ClipboardList, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { localizeValue, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

const optionKeys = {
  categories: ["work", "study", "family", "health", "finance", "personal"],
  priorities: ["low", "medium", "high"],
  repeats: ["none", "daily", "weekly", "monthly", "custom"],
};

const toInputDateTime = (date) => {
  const copy = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return copy.toISOString().slice(0, 16);
};

const now = new Date();
const later = new Date(Date.now() + 3 * 60 * 60 * 1000);

export default function AddTask() {
  const { language, t } = useTranslation();
  const { groups, addTask, showToast } = useAppData();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "work",
    priority: "medium",
    startDate: toInputDateTime(now),
    dueDate: toInputDateTime(later),
    reminderTime: "09:00",
    repeatType: "none",
    isGroupTask: false,
    groupId: groups[0]?.id || "",
    assignedTo: groups[0]?.members[0]?.userId || "",
    requirePhotoProof: false,
    requiresApproval: true,
  });

  const selectedGroup = useMemo(
    () => groups.find((group) => group.id === form.groupId),
    [groups, form.groupId],
  );

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const applyTemplate = (key) => {
    updateField("title", t(`addTask.${key}`));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const task = addTask(form);
    showToast(t("addTask.created"));
    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section>
        <p className="text-sm font-semibold text-primary">{t("common.addTask")}</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">{t("addTask.title")}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{t("addTask.subtitle")}</p>
      </section>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">{t("common.taskName")}</span>
            <input
              required
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">{t("common.taskDescription")}</span>
            <textarea
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              className="mt-2 min-h-28 w-full rounded-lg border border-slate-200 px-4 py-3 text-ink"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("common.startDate")}</span>
              <input
                type="datetime-local"
                value={form.startDate}
                onChange={(event) => updateField("startDate", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("common.deadline")}</span>
              <input
                type="datetime-local"
                value={form.dueDate}
                onChange={(event) => updateField("dueDate", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("common.reminderTime")}</span>
              <input
                type="time"
                value={form.reminderTime}
                onChange={(event) => updateField("reminderTime", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("common.repeat")}</span>
              <select
                value={form.repeatType}
                onChange={(event) => updateField("repeatType", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              >
                {optionKeys.repeats.map((repeat) => (
                  <option key={repeat} value={repeat}>
                    {t(`repeat.${repeat}`)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("common.category")}</span>
              <select
                value={form.category}
                onChange={(event) => updateField("category", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              >
                {optionKeys.categories.map((category) => (
                  <option key={category} value={category}>
                    {t(`category.${category}`)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">{t("common.priority")}</span>
              <select
                value={form.priority}
                onChange={(event) => updateField("priority", event.target.value)}
                className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
              >
                {optionKeys.priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {t(`priority.${priority}`)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-ink">
              <ClipboardList aria-hidden="true" size={19} />
              {t("addTask.templateTitle")}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {["templateStudy", "templateGym", "templateContent", "templateStore"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => applyTemplate(item)}
                  className="min-h-11 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {t(`addTask.${item}`)}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-ink">
              <UsersRound aria-hidden="true" size={19} />
              {t("addTask.mode")}
            </div>
            <div className="mt-3 grid gap-2">
              {[
                [false, "addTask.personalTask"],
                [true, "addTask.groupTask"],
              ].map(([value, label]) => (
                <button
                  key={String(value)}
                  type="button"
                  onClick={() => updateField("isGroupTask", value)}
                  className={`min-h-11 rounded-lg border px-3 text-sm font-semibold transition ${
                    form.isGroupTask === value
                      ? "border-primary bg-indigo-50 text-primary"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  {t(label)}
                </button>
              ))}
            </div>

            {form.isGroupTask ? (
              <div className="mt-4 space-y-4">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">{t("common.group")}</span>
                  <select
                    value={form.groupId}
                    onChange={(event) => {
                      const group = groups.find((item) => item.id === event.target.value);
                      setForm((current) => ({
                        ...current,
                        groupId: event.target.value,
                        assignedTo: group?.members[0]?.userId || "",
                      }));
                    }}
                    className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
                  >
                    {groups.map((group) => (
                      <option key={group.id} value={group.id}>
                        {localizeValue(group.name, language)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">{t("common.assignee")}</span>
                  <select
                    value={form.assignedTo}
                    onChange={(event) => updateField("assignedTo", event.target.value)}
                    className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
                  >
                    {selectedGroup?.members.map((member) => (
                      <option key={member.userId} value={member.userId}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : null}
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="space-y-3">
              <label className="flex items-start gap-3 rounded-lg border border-slate-200 p-3">
                <input
                  type="checkbox"
                  checked={form.requirePhotoProof}
                  onChange={(event) => updateField("requirePhotoProof", event.target.checked)}
                  className="mt-1 h-5 w-5 accent-primary"
                />
                <span>
                  <span className="block font-semibold text-ink">{t("common.proofRequired")}</span>
                  <span className="block text-sm text-slate-500">{t("common.captureProgressPhoto")}</span>
                </span>
              </label>
              {form.isGroupTask ? (
                <label className="flex items-start gap-3 rounded-lg border border-slate-200 p-3">
                  <input
                    type="checkbox"
                    checked={form.requiresApproval}
                    onChange={(event) => updateField("requiresApproval", event.target.checked)}
                    className="mt-1 h-5 w-5 accent-primary"
                  />
                  <span>
                    <span className="block font-semibold text-ink">{t("common.approvalRequired")}</span>
                    <span className="block text-sm text-slate-500">{t("status.pending_review")}</span>
                  </span>
                </label>
              ) : null}
            </div>
          </section>

          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white shadow-sm transition hover:bg-indigo-500"
          >
            <CalendarClock aria-hidden="true" size={20} />
            {t("addTask.createButton")}
          </button>
        </aside>
      </form>
    </div>
  );
}
