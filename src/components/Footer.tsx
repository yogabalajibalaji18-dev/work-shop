import React from "react";
import { GraduationCap, Code, FileCode } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 bg-white py-8 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center space-x-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="text-xs font-semibold tracking-tight text-slate-700 dark:text-slate-300">
              EduWorkshops College Platform
            </span>
          </div>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 md:text-left">
            © 2026 EduWorkshops. All rights reserved. Designed for professional college event management.
          </p>

          <div className="flex items-center space-x-1 text-xs text-slate-400 dark:text-slate-500">
            <Code className="h-3.5 w-3.5 mr-1" />
            <span>Full-Stack App Node-Express-React</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
