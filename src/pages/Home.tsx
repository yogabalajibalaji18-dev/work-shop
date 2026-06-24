import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Award, ArrowRight, CheckCircle2, ShieldCheck, Mail } from "lucide-react";
import { useWorkshop } from "../context/WorkshopContext";
import { WorkshopCard } from "../components/WorkshopCard";

export const Home: React.FC = () => {
  const { workshops, loading } = useWorkshop();

  // Take first 3 workshops to display on the Home page
  const featuredWorkshops = workshops.slice(0, 3);

  return (
    <div className="space-y-16 py-6 md:py-10">
      {/* 1. Hero Landing Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-16 text-white dark:bg-slate-950 sm:px-12 sm:py-24">
        {/* Soft atmospheric gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.15),transparent_60%)]" />

        <div className="relative mx-auto max-w-3xl text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-400 border border-indigo-500/20">
            <Award className="h-3.5 w-3.5 animate-pulse" />
            College Seminar & Hackathon Series 2026
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
            Upskill Your Tech & Design Career Today
          </h1>

          <p className="mx-auto max-w-xl text-md text-slate-400 sm:text-lg">
            Register for professional college-sponsored technical workshops. Secure your seat instantly and receive verified registration confirmations.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-700 hover:scale-[1.01]"
            >
              <span>Register for Workshop</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>

            <Link
              to="/workshops"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-950 px-6 py-3.5 text-sm font-medium text-slate-300 transition-all hover:bg-slate-900 hover:text-white"
            >
              Browse All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Workflows Steps Overview */}
      <section className="space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            How It Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            A frictionless college event framework designed to book seats and prevent duplicates.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Select Your Subject",
              desc: "Browse through available technical or design workshops. Review schedules and available seats.",
              icon: BookOpen,
              color: "text-indigo-600 dark:text-indigo-400",
            },
            {
              step: "02",
              title: "Enter Professional Info",
              desc: "Provide your name, email, phone, and college. Our system checks and prevents duplicate registrations.",
              icon: ShieldCheck,
              color: "text-emerald-600 dark:text-emerald-400",
            },
            {
              step: "03",
              title: "Get Confirmed Seats",
              desc: "Upon registration, receive a unique Registration ID, instant confirmation, and seat validation details.",
              icon: Mail,
              color: "text-amber-500 dark:text-amber-400",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 dark:border-slate-800/80 dark:bg-slate-950 hover:shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 ${item.color} dark:bg-slate-900/60`}>
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <span className="text-2xl font-black text-slate-100 dark:text-slate-900">
                    {item.step}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Workshops Grid */}
      <section className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Featured College Workshops
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Limited capacity courses with expert lecturers. Reserve your seat before they become full.
            </p>
          </div>

          <Link
            to="/workshops"
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <span>View All {workshops.length} Workshops</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
          </div>
        ) : featuredWorkshops.length === 0 ? (
          <div className="text-center p-12 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">No active workshops found.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredWorkshops.map((workshop) => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
