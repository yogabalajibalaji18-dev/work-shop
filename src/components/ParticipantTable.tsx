import React from "react";
import { Trash2, Download, ShieldAlert, CheckCircle, Calendar, GraduationCap, Phone, Mail, Search } from "lucide-react";
import { Participant } from "../types";
import { useWorkshop } from "../context/WorkshopContext";

interface ParticipantTableProps {
  participants: Participant[];
  searchQuery: string;
  selectedWorkshopFilter: string;
}

export const ParticipantTable: React.FC<ParticipantTableProps> = ({
  participants,
  searchQuery,
  selectedWorkshopFilter,
}) => {
  const { removeParticipant, loading } = useWorkshop();

  // Filter the list based on query and workshop selection
  const filteredParticipants = participants.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.registrationId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = selectedWorkshopFilter === "" || p.workshop === selectedWorkshopFilter;

    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to cancel the registration for ${name}? This will immediately restore 1 seat in their chosen workshop.`)) {
      removeParticipant(id);
    }
  };

  // CSV Export Utility
  const exportToCSV = () => {
    if (filteredParticipants.length === 0) {
      alert("No data available to export.");
      return;
    }

    const headers = ["Registration ID", "Name", "Email", "Phone", "College/Organization", "Workshop Name", "Registration Date"];
    const rows = filteredParticipants.map((p) => [
      p.registrationId,
      p.name,
      p.email,
      p.phone,
      p.college,
      p.workshop,
      new Date(p.registrationDate).toLocaleDateString(),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((row) => row.map((val) => `"${val.replace(/"/g, '""')}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `workshop_participants_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950 overflow-hidden">
      {/* Table Header Section */}
      <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/50 p-5 dark:border-slate-800/50 dark:bg-slate-900/10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-md font-bold text-slate-950 dark:text-white">
            Registrations ({filteredParticipants.length})
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            View, search, or export current academic registrations.
          </p>
        </div>

        <button
          id="export-csv-btn"
          onClick={exportToCSV}
          disabled={filteredParticipants.length === 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export as CSV</span>
        </button>
      </div>

      {/* Table Area */}
      {filteredParticipants.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-450 dark:bg-slate-900 dark:text-slate-650">
            <Search className="h-6 w-6" />
          </div>
          <h4 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
            No registrations found
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-450 max-w-sm">
            Try adjusting your search query, choosing a different workshop filter, or registering a new participant.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-slate-500 dark:text-slate-400">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/30 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900/20 dark:text-slate-450">
                <th className="px-6 py-4">Participant Details</th>
                <th className="px-6 py-4">College</th>
                <th className="px-6 py-4">Workshop</th>
                <th className="px-6 py-4">Registration ID</th>
                <th className="px-6 py-4">Registered Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
              {filteredParticipants.map((p) => {
                const formattedDate = new Date(p.registrationDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });

                return (
                  <tr key={p.id} className="hover:bg-slate-50/40 transition-colors dark:hover:bg-slate-900/10">
                    {/* Name, Email, Phone */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-950 dark:text-white text-sm">
                          {p.name}
                        </span>
                        <div className="flex flex-col gap-0.5 mt-1">
                          <span className="inline-flex items-center text-xs text-slate-550 dark:text-slate-400">
                            <Mail className="mr-1 h-3 w-3 shrink-0" />
                            {p.email}
                          </span>
                          <span className="inline-flex items-center text-xs text-slate-500 dark:text-slate-450">
                            <Phone className="mr-1 h-3 w-3 shrink-0" />
                            {p.phone}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* College */}
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-350 max-w-[200px] truncate">
                      <div className="flex items-center gap-1.5">
                        <GraduationCap className="h-4 w-4 shrink-0 text-slate-400" />
                        <span>{p.college}</span>
                      </div>
                    </td>

                    {/* Workshop */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-lg bg-indigo-50/60 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/20 dark:text-indigo-400">
                        {p.workshop}
                      </span>
                    </td>

                    {/* Registration ID */}
                    <td className="px-6 py-4 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {p.registrationId}
                    </td>

                    {/* Registration Date */}
                    <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-450">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{formattedDate}</span>
                      </div>
                    </td>

                    {/* Delete Action Button */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(p.id!, p.name)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-red-500 transition-all hover:bg-red-50 hover:border-red-200 dark:border-slate-800 dark:hover:bg-red-950/20 dark:hover:border-red-900/30"
                        title="Cancel Registration"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
