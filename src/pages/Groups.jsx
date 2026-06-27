import { Plus, UsersRound } from "lucide-react";
import { useState } from "react";
import EmptyState from "../components/EmptyState";
import GroupCard from "../components/GroupCard";
import { useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

export default function Groups() {
  const { t } = useTranslation();
  const { groups, tasks, createNewGroup, showToast } = useAppData();
  const [form, setForm] = useState({ name: "", description: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      return;
    }
    createNewGroup(form);
    setForm({ name: "", description: "" });
    showToast(t("groups.created"));
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold text-primary">{t("common.group")}</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">{t("groups.title")}</h1>
          <p className="mt-2 max-w-2xl text-slate-600">{t("groups.subtitle")}</p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 font-bold text-ink">
            <UsersRound aria-hidden="true" size={20} />
            {t("groups.createTitle")}
          </div>
          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-700">{t("common.name")}</span>
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder={t("groups.namePlaceholder")}
              className="mt-2 min-h-12 w-full rounded-lg border border-slate-200 px-4 text-ink"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-semibold text-slate-700">{t("common.description")}</span>
            <textarea
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              placeholder={t("groups.descriptionPlaceholder")}
              className="mt-2 min-h-28 w-full rounded-lg border border-slate-200 px-4 py-3 text-ink"
            />
          </label>
          <button
            type="submit"
            className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white shadow-sm transition hover:bg-indigo-500"
          >
            <Plus aria-hidden="true" size={20} />
            {t("common.createGroup")}
          </button>
        </form>

        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              taskCount={tasks.filter((task) => task.groupId === group.id && task.status !== "completed").length}
            />
          ))}
          {!groups.length ? <EmptyState title={t("empty.groups")} /> : null}
        </div>
      </section>
    </div>
  );
}
