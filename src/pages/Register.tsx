import React from "react";
import { RegistrationForm } from "../components/RegistrationForm";
import { useWorkshop } from "../context/WorkshopContext";
import { Users, Info, CalendarClock, Ban, MapPin } from "lucide-react";

export const Register: React.FC = () => {
  const { workshops, stats } = useWorkshop();

  return (
    <div className="py-6 md:py-10">
      {/* Title Header */}
      <div className="mb-10 text-center sm:text-left space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Register for Workshops
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Secure your certificate course seat instantly. Please complete all form validation fields.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Hand: Registration Form Column */}
        <div className="lg:col-span-7">
          <RegistrationForm />
        </div>

        {/* Right Hand: Context, Rules, and Active Seats Display */}
        <div className="space-y-6 lg:col-span-5">
          {/* Active Seats Statistics summary */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800/80 dark:bg-slate-950">
            <div className="flex items-center space-x-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">
                Live Class Availability
              </h3>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              Available seats reduce dynamically with each successful registration.
            </p>

            <div className="space-y-3.5">
              {workshops.map((w) => {
                const percentLeft = Math.round((w.availableSeats / w.maxSeats) * 100);
                const isFull = w.availableSeats <= 0;
                return (
                  <div key={w.id} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1 max-w-[220px]">
                        {w.workshopName}
                      </span>
                      <span className={`font-semibold ${isFull ? "text-red-500" : percentLeft <= 25 ? "text-amber-500" : "text-emerald-500"}`}>
                        {isFull ? "Workshop Full" : `${w.availableSeats} / ${w.maxSeats} left`}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${percentLeft}%` }}
                        className={`h-full ${isFull ? "bg-red-500" : percentLeft <= 25 ? "bg-amber-500" : "bg-emerald-500"}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Registration Protocols Policy Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800/80 dark:bg-slate-950">
            <div className="flex items-center space-x-2.5 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                <Info className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-950 dark:text-white">
                Registration Guidelines
              </h3>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-450">
              <li className="flex items-start gap-2">
                <Ban className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
                <span>
                  <strong>Duplicate prevention:</strong> Multiple registrations using the same email address for the same workshop are strictly blocked.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CalendarClock className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
                <span>
                  <strong>Reservation period:</strong> Seats are locked instantly upon registration confirmation. Please arrive 15 minutes prior to the workshop schedule.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
                <span>
                  <strong>Valid Venue:</strong> Verify your designated classrooms, laboratory, or theater hall prior to completing your submission.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
