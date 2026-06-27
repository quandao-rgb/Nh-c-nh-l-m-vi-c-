import {
  Bell,
  CheckCircle2,
  Flame,
  LayoutDashboard,
  Plus,
  Settings,
  Trophy,
  UserRound,
  UsersRound,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "../i18n";
import { useAppData } from "../services/AppDataContext";

const navItems = [
  { to: "/dashboard", key: "dashboard", icon: LayoutDashboard },
  { to: "/tasks/new", key: "addTask", icon: Plus },
  { to: "/groups", key: "groups", icon: UsersRound },
  { to: "/profile", key: "profile", icon: UserRound },
  { to: "/settings", key: "settings", icon: Settings },
];

const navClass = ({ isActive }) =>
  `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
  }`;

export default function AppLayout() {
  const { t } = useTranslation();
  const { user, toast } = useAppData();

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 md:flex md:flex-col">
        <div className="flex items-center gap-3 px-2">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-white">
            <CheckCircle2 aria-hidden="true" size={23} />
          </div>
          <div>
            <p className="text-lg font-bold text-ink">{t("app.name")}</p>
            <p className="text-xs font-medium text-slate-500">{t("app.shortTagline")}</p>
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={navClass}>
                <Icon aria-hidden="true" size={20} />
                <span>{t(`nav.${item.key}`)}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-white text-sm font-bold text-primary">
              {user.avatar}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{user.name}</p>
              <p className="text-sm text-slate-500">
                {t("common.level")} {user.level}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg bg-white p-3">
              <div className="flex items-center gap-1 text-amber-600">
                <Flame aria-hidden="true" size={15} />
                <span className="font-bold">{user.currentStreak}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{t("common.streak")}</p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <div className="flex items-center gap-1 text-primary">
                <Trophy aria-hidden="true" size={15} />
                <span className="font-bold">{user.points}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{t("common.points")}</p>
            </div>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white">
              <CheckCircle2 aria-hidden="true" size={21} />
            </div>
            <div>
              <p className="font-bold text-ink">{t("app.name")}</p>
              <p className="text-xs text-slate-500">{t("common.today")}</p>
            </div>
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600"
            title={t("dashboard.smartReminder")}
          >
            <Bell aria-hidden="true" size={19} />
          </button>
        </div>
      </header>

      <main className="min-h-screen px-4 pb-28 pt-5 md:pl-80 md:pr-8 md:pt-8">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur md:hidden safe-bottom">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 text-[11px] font-semibold transition ${
                    isActive ? "bg-indigo-50 text-primary" : "text-slate-500"
                  }`
                }
              >
                <Icon aria-hidden="true" size={20} />
                <span className="max-w-full truncate">{t(`nav.${item.key}`)}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {toast ? (
        <div
          className={`fixed right-4 top-4 z-50 max-w-sm rounded-lg px-4 py-3 text-sm font-semibold shadow-soft ${
            toast.type === "error" ? "bg-rose-600 text-white" : "bg-slate-900 text-white"
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}
