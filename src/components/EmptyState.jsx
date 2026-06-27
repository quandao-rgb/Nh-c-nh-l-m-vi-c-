import { ClipboardList } from "lucide-react";

export default function EmptyState({ title, action }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-slate-100 text-slate-500">
        <ClipboardList aria-hidden="true" size={24} />
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-600">{title}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
