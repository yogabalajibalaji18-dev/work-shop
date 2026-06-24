import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, Calendar, MapPin, Hash, User, School, ArrowRight, Printer, Copy, Check } from "lucide-react";
import { useWorkshop } from "../context/WorkshopContext";

export const Confirmation: React.FC = () => {
  const { registeredParticipant, workshops } = useWorkshop();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  // If no user was recently registered, redirect or offer fallback
  const participant = registeredParticipant;

  const handleCopy = () => {
    if (!participant) return;
    const text = `Registration ID: ${participant.registrationId}\nName: ${participant.name}\nWorkshop: ${participant.workshop}\nCollege: ${participant.college}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Find the workshop info to display venue & date
  const workshopInfo = participant
    ? workshops.find((w) => w.workshopName === participant.workshop)
    : null;

  const formattedDate = workshopInfo
    ? new Date(workshopInfo.date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const formattedTime = workshopInfo
    ? new Date(workshopInfo.date).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  if (!participant) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="rounded-full bg-slate-50 p-4 text-slate-450 dark:bg-slate-900 dark:text-slate-650">
          <Hash className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          No Recent Registration Receipt Found
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
          You might have arrived here directly. Please register for an available workshop to receive a confirmation ticket.
        </p>
        <Link
          to="/register"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700"
        >
          <span>Go to Registration Form</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-6 md:py-12">
      <div className="space-y-8 text-center">
        {/* Success Alert Icon Banner */}
        <div className="flex flex-col items-center space-y-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-md shadow-emerald-500/10 dark:bg-emerald-950/20 dark:text-emerald-400 animate-bounce">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Registration Successful!
          </h1>
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            Your seat has been reserved.
          </p>
        </div>

        {/* The Ticket Layout container */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-950 sm:p-8">
          {/* Top visual ticket header strip */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-indigo-600" />

          {/* Ticket Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 pb-6 border-b border-dashed border-slate-150 dark:border-slate-850">
            <div className="text-left">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Official Receipt
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                EduWorkshops Pass
              </h2>
            </div>

            {/* Registration ID Badge */}
            <div className="flex flex-col items-start sm:items-end">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Registration ID
              </span>
              <span className="font-mono text-md font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                {participant.registrationId}
              </span>
            </div>
          </div>

          {/* Ticket Body Content */}
          <div className="py-6 space-y-4 text-left">
            {/* Participant Name */}
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Participant Name
                </span>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {participant.name}
                </p>
                <p className="text-xs text-slate-500">{participant.email}</p>
              </div>
            </div>

            {/* College */}
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                <School className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  College / Organization
                </span>
                <p className="text-sm font-semibold text-slate-850 dark:text-slate-300">
                  {participant.college}
                </p>
              </div>
            </div>

            {/* Workshop Selection */}
            <div className="flex items-start gap-3 border-t border-slate-100 dark:border-slate-900 pt-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-indigo-450">
                  Registered Course
                </span>
                <p className="text-md font-bold text-indigo-600 dark:text-indigo-400">
                  {participant.workshop}
                </p>
              </div>
            </div>

            {/* Time and Venue details */}
            {workshopInfo && (
              <div className="grid gap-4 sm:grid-cols-2 bg-slate-50/50 dark:bg-slate-900/20 rounded-xl p-4 mt-2 border border-slate-100 dark:border-slate-900">
                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 text-slate-450 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">
                      Date & Time
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mt-0.5">
                      {formattedDate}
                    </span>
                    <span className="text-xs text-slate-500 block">
                      {formattedTime}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-slate-450 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">
                      Venue Location
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mt-0.5">
                      {workshopInfo.venue}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Ticket Footer Notes */}
          <div className="border-t border-dashed border-slate-150 dark:border-slate-850 pt-5 text-left text-xs text-slate-500 dark:text-slate-400">
            <p className="leading-relaxed">
              💡 <strong>Note to Participant:</strong> Please present your digital ticket containing this Registration ID at the venue gate for check-in. Check your inbox for simulated mail logs!
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap justify-center items-center gap-3">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-xs transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            {copied ? (
              <>
                <Check className="h-4.5 w-4.5 text-emerald-500" />
                <span>Copied Receipt!</span>
              </>
            ) : (
              <>
                <Copy className="h-4.5 w-4.5" />
                <span>Copy Ticket Text</span>
              </>
            )}
          </button>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-xs transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            <Printer className="h-4.5 w-4.5" />
            <span>Print Pass</span>
          </button>

          <Link
            to="/workshops"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            <span>Explore Other Classes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
