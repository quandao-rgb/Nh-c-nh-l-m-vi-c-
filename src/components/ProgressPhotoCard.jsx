import { Camera, Clock } from "lucide-react";
import { formatDateTime, localizeValue, useTranslation } from "../i18n";

export default function ProgressPhotoCard({ report }) {
  const { language, t } = useTranslation();

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <img
        src={report.imageUrl}
        alt={t(`reportType.${report.reportType}`)}
        className="h-44 w-full object-cover"
      />
      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary">
            <Camera aria-hidden="true" size={14} />
            {t(`reportType.${report.reportType}`)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Clock aria-hidden="true" size={14} />
            {formatDateTime(report.createdAt, language)}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {localizeValue(report.note, language)}
        </p>
      </div>
    </article>
  );
}
