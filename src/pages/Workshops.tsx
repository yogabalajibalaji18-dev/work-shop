import React, { useState } from "react";
import { useWorkshop } from "../context/WorkshopContext";
import { WorkshopCard } from "../components/WorkshopCard";
import { SearchBar } from "../components/SearchBar";
import { LayoutDashboard, Plus, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export const Workshops: React.FC = () => {
  const { workshops, loading } = useWorkshop();
  
  // Search and Filtering states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWorkshopFilter, setSelectedWorkshopFilter] = useState("");

  // Filter workshops dynamically
  const filteredWorkshops = workshops.filter((w) => {
    const matchesSearch =
      w.workshopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.venue.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = selectedWorkshopFilter === "" || w.workshopName === selectedWorkshopFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="py-6 md:py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-center sm:text-left">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Educational Workshops
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Browse through active courses, lectures, and hackathons. Set your filter and register instantly.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-350 dark:hover:bg-slate-900"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Manage Classes</span>
          </Link>
        </div>
      </div>

      {/* Interactive Search Tool */}
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedWorkshopFilter={selectedWorkshopFilter}
        setSelectedWorkshopFilter={setSelectedWorkshopFilter}
        placeholderText="Search workshops by course title, description, or classroom..."
        showWorkshopFilter={false} // Hide the workshop filter dropdown on this page since it maps workshops directly
      />

      {/* Grid of Workshop Cards */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        </div>
      ) : filteredWorkshops.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-3xl border border-dashed border-slate-200 dark:border-slate-850 py-20">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-450 dark:bg-slate-900 dark:text-slate-650">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h4 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
            No workshops match your search
          </h4>
          <p className="mt-1.5 text-xs text-slate-500 max-w-sm">
            Try adjusting your query strings or clear search filters to display all college workshops.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorkshops.map((w) => (
            <WorkshopCard key={w.id} workshop={w} />
          ))}
        </div>
      )}
    </div>
  );
};
