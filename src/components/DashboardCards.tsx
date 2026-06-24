import React from "react";
import { Users, BookOpen, CalendarRange, TrendingUp, Sparkles } from "lucide-react";
import { useWorkshop } from "../context/WorkshopContext";

export const DashboardCards: React.FC = () => {
  const { stats, loading } = useWorkshop();

  // Handle load state gracefully
  const participantsCount = loading ? "..." : stats?.totalParticipants ?? 0;
  const workshopsCount = loading ? "..." : stats?.totalWorkshops ?? 0;
  const todayCount = loading ? "..." : stats?.todayRegistrations ?? 0;

  const cardData = [
    {
      id: "stat-total-participants",
      title: "Total Participants",
      value: participantsCount,
      description: "Active workshop registrations",
      icon: Users,
      color: "bg-indigo-600",
      lightBg: "bg-indigo-50/60 dark:bg-indigo-950/20",
      textColor: "text-indigo-600 dark:text-indigo-400",
    },
    {
      id: "stat-total-workshops",
      title: "Total Workshops",
      value: workshopsCount,
      description: "Educational courses managed",
      icon: BookOpen,
      color: "bg-emerald-600",
      lightBg: "bg-emerald-50/60 dark:bg-emerald-950/20",
      textColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      id: "stat-today-registrations",
      title: "Today's Registrations",
      value: todayCount,
      description: "New participant seats reserved today",
      icon: CalendarRange,
      color: "bg-amber-500",
      lightBg: "bg-amber-50/60 dark:bg-amber-950/20",
      textColor: "text-amber-500 dark:text-amber-400",
    },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cardData.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            id={card.id}
            className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-350 dark:border-slate-800/80 dark:bg-slate-950 hover:shadow-md"
          >
            {/* Soft decorative background circles for visual flair */}
            <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${card.lightBg} blur-2xl opacity-80`} />

            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {card.title}
                </span>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {card.value}
                  </span>
                  {!loading && card.id === "stat-today-registrations" && todayCount > 0 && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                      <TrendingUp className="h-3 w-3" />
                      +{todayCount}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {card.description}
                </p>
              </div>

              {/* Dynamic Icon Wrapper */}
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.lightBg} ${card.textColor} shadow-inner`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
