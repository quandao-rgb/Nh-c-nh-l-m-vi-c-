import { ArrowLeft, Camera, CheckCircle2, ImagePlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import { localizeValue, useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

export default function ProgressReport() {
  const { taskId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language, t } = useTranslation();
  const { tasks, addReport, finishTask, showToast } = useAppData();
  const task = tasks.find((item) => item.id === taskId);
  const initialType = searchParams.get("type") === "completed" ? "completed" : "progress";
  const [reportType, setReportType] = useState(initialType);
  const [note, setNote] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  if (!task) {
    return (
      <div className="mx-auto max-w-3xl">
        <EmptyState title={t("empty.tasks")} />
      </div>
    );
  }

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageUrl(reader.result);
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!imageUrl) {
      setError(t("progressReport.photoRequired"));
      return;
    }

    addReport({
      taskId: task.id,
      imageUrl,
      note,
      reportType,
    });

    if (reportType === "completed") {
      const result = finishTask(task.id, {
        forceReview: task.isGroupTask && task.requiresApproval,
      });
      showToast(
        result.pendingReview
          ? t("progressReport.pendingReview")
          : t("toast.completed", { points: result.reward }),
      );
    } else {
      showToast(t("progressReport.saved"));
    }

    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link to={`/tasks/${task.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft aria-hidden="true" size={17} />
        {t("common.back")}
      </Link>

      <section>
        <p className="text-sm font-semibold text-primary">{t("common.captureProgressPhoto")}</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">{t("progressReport.title")}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{t("progressReport.subtitle")}</p>
      </section>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_330px]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-500">{t("common.task")}</p>
            <h2 className="mt-1 text-xl font-bold text-ink">{localizeValue(task.title, language)}</h2>
            <p className="mt-2 text-sm text-slate-500">{t(`status.${task.status}`)}</p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {["progress", "completed"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setReportType(type)}
                className={`min-h-12 rounded-lg border px-4 font-bold transition ${
                  reportType === type
                    ? "border-primary bg-indigo-50 text-primary"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                {t(`reportType.${type}`)}
              </button>
            ))}
          </div>

          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-700">{t("progressReport.noteLabel")}</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={t("progressReport.notePlaceholder")}
              className="mt-2 min-h-32 w-full rounded-lg border border-slate-200 px-4 py-3 text-ink"
            />
          </label>

          {error ? <p className="mt-3 text-sm font-semibold text-rose-600">{error}</p> : null}
        </section>

        <aside className="space-y-4">
          <label className="block rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center shadow-sm">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFile}
              className="sr-only"
            />
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-indigo-50 text-primary">
              <ImagePlus aria-hidden="true" size={24} />
            </div>
            <p className="mt-3 font-bold text-ink">{t("progressReport.photoLabel")}</p>
            <p className="mt-1 text-sm text-slate-500">{t("common.captureProgressPhoto")}</p>
          </label>

          {imageUrl ? (
            <img src={imageUrl} alt={t("progressReport.photoLabel")} className="h-64 w-full rounded-lg object-cover shadow-sm" />
          ) : (
            <div className="grid h-64 place-items-center rounded-lg border border-slate-200 bg-white text-slate-400">
              <Camera aria-hidden="true" size={36} />
            </div>
          )}

          <button
            type="submit"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white shadow-sm transition hover:bg-indigo-500"
          >
            <CheckCircle2 aria-hidden="true" size={20} />
            {reportType === "completed" ? t("progressReport.completionSubmit") : t("progressReport.submit")}
          </button>
        </aside>
      </form>
    </div>
  );
}
