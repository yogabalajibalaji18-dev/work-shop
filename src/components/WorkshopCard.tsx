import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, Ticket, CheckCircle, AlertTriangle } from "lucide-react";
import { Workshop } from "../types";

interface WorkshopCardProps {
  workshop: Workshop;
  onSelect?: (workshopName: string) => void;
}

export const WorkshopCard: React.FC<WorkshopCardProps> = ({ workshop, onSelect }) => {
  const { workshopName, description, date, venue, maxSeats, availableSeats } = workshop;
  
  const isFull = availableSeats <= 0;
  const isLow = availableSeats > 0 && availableSeats <= 10;
  
  // Format the date beautifully
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const formattedTime = new Date(date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Calculate percentage filled
  const percentFilled = Math.min(100, Math.round(((maxSeats - availableSeats) / maxSeats) * 100));

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:scale-[1.01] hover:shadow-md dark:border-slate-800/80 dark:bg-slate-950">
      {/* Visual Accent top banner */}
      <div className={`h-2.5 w-full ${isFull ? "bg-red-500" : isLow ? "bg-amber-500" : "bg-indigo-600"}`} />
      
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          {/* Badge */}
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isFull
                ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                : isLow
                ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
            }`}
          >
            {isFull ? (
              <>
                <AlertTriangle className="mr-1 h-3.5 w-3.5" />
                Workshop Full
              </>
            ) : isLow ? (
              <>
                <AlertTriangle className="mr-1 h-3.5 w-3.5" />
                Only {availableSeats} Seats Left
              </>
            ) : (
              <>
                <CheckCircle className="mr-1 h-3.5 w-3.5" />
                {availableSeats} Seats Available
              </>
            )}
          </span>

          <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
            Capacity: {maxSeats}
          </span>
        </div>

        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white line-clamp-1">
          {workshopName}
        </h3>

        <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-450 line-clamp-3 leading-relaxed flex-1">
          {description}
        </p>

        {/* Date and Venue details */}
        <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-900 dark:text-slate-400">
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4 text-slate-450 dark:text-slate-500" />
            <span>{formattedDate} at {formattedTime}</span>
          </div>
          <div className="flex items-center">
            <MapPin className="mr-2 h-4 w-4 text-slate-450 dark:text-slate-500" />
            <span className="line-clamp-1">{venue}</span>
          </div>
        </div>

        {/* Seats Occupied Visual Meter */}
        <div className="mt-5 space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Seats Reserved</span>
            <span>{maxSeats - availableSeats} / {maxSeats} ({percentFilled}%)</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              style={{ width: `${percentFilled}%` }}
              className={`h-full transition-all duration-500 ${
                isFull ? "bg-red-500" : isLow ? "bg-amber-500" : "bg-indigo-600"
              }`}
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6">
          {isFull ? (
            <button
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-400 dark:bg-slate-900 dark:text-slate-600"
            >
              Registration Closed
            </button>
          ) : onSelect ? (
            <button
              onClick={() => onSelect(workshopName)}
              className="flex w-full items-center justify-center rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 hover:shadow-md dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              Select & Register
            </button>
          ) : (
            <Link
              to={`/register?workshop=${encodeURIComponent(workshopName)}`}
              className="flex w-full items-center justify-center rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 hover:shadow-md dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              Register Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
