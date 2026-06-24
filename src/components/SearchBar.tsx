import React from "react";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { useWorkshop } from "../context/WorkshopContext";

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedWorkshopFilter: string;
  setSelectedWorkshopFilter: (filter: string) => void;
  placeholderText?: string;
  showWorkshopFilter?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedWorkshopFilter,
  setSelectedWorkshopFilter,
  placeholderText = "Search by name, email, or college...",
  showWorkshopFilter = true,
}) => {
  const { workshops } = useWorkshop();

  const handleReset = () => {
    setSearchQuery("");
    setSelectedWorkshopFilter("");
  };

  const isFiltered = searchQuery !== "" || selectedWorkshopFilter !== "";

  return (
    <div className="flex flex-col items-stretch gap-3 rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs transition-colors duration-300 dark:border-slate-800/85 dark:bg-slate-950 md:flex-row md:items-center">
      {/* Search Input */}
      <div className="relative flex-1">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 dark:text-slate-500">
          <Search className="h-4.5 w-4.5" />
        </span>
        <input
          id="search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={placeholderText}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white"
        />
      </div>

      {/* Workshop Filter Dropdown */}
      {showWorkshopFilter && (
        <div className="relative min-w-[200px]">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
            <SlidersHorizontal className="h-4 w-4" />
          </span>
          <select
            id="workshop-filter-select"
            value={selectedWorkshopFilter}
            onChange={(e) => setSelectedWorkshopFilter(e.target.value)}
            className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-9 pr-10 text-sm text-slate-900 outline-hidden transition-all focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40 dark:text-white"
          >
            <option value="">All Workshops</option>
            {workshops.map((w) => (
              <option key={w.id} value={w.workshopName}>
                {w.workshopName}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>
      )}

      {/* Reset Filter Button */}
      {isFiltered && (
        <button
          id="reset-filter-btn"
          onClick={handleReset}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 shadow-xs transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350 dark:hover:bg-slate-900"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Filters</span>
        </button>
      )}
    </div>
  );
};
