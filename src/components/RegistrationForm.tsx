import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { User, Mail, Phone, School, BookOpen, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import { useWorkshop } from "../context/WorkshopContext";

export const RegistrationForm: React.FC = () => {
  const { workshops, register, loading, error, clearAlerts, successMessage } = useWorkshop();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Form Fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    workshop: "",
  });

  // Client-side Validation Error State
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Pre-populate workshop if provided in the URL query string
  useEffect(() => {
    const queryWorkshop = searchParams.get("workshop");
    if (queryWorkshop) {
      // Find matching workshop name (case-insensitive check or direct match)
      const matched = workshops.find(
        (w) => w.workshopName.toLowerCase().trim() === queryWorkshop.toLowerCase().trim()
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, workshop: matched.workshopName }));
      }
    } else if (workshops.length > 0 && !formData.workshop) {
      // If no query workshop, default to first available workshop (that is not full, if possible)
      const available = workshops.find((w) => w.availableSeats > 0);
      if (available) {
        setFormData((prev) => ({ ...prev, workshop: available.workshopName }));
      } else {
        setFormData((prev) => ({ ...prev, workshop: workshops[0].workshopName }));
      }
    }
  }, [searchParams, workshops]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = "Participant name is required.";
    }

    if (!formData.email.trim()) {
      errors.email = "Email address is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else {
      // Simple phone length/format validation
      const digitsOnly = formData.phone.replace(/\D/g, "");
      if (digitsOnly.length < 7) {
        errors.phone = "Please enter a valid phone number.";
      }
    }

    if (!formData.college.trim()) {
      errors.college = "College/Organization name is required.";
    }

    if (!formData.workshop) {
      errors.workshop = "Please select a workshop.";
    } else {
      // Check if selected workshop is full
      const selected = workshops.find((w) => w.workshopName === formData.workshop);
      if (selected && selected.availableSeats <= 0) {
        errors.workshop = "Selected workshop is full. Please register for another workshop.";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAlerts();

    if (!validateForm()) return;

    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        college: formData.college.trim(),
        workshop: formData.workshop,
      });
      
      // On success, state is set in context, navigate to confirmation page
      navigate("/confirmation");
    } catch (err) {
      // Handled in context, will display in error banner
      console.error("Registration error:", err);
    }
  };

  // Find currently selected workshop details
  const selectedWorkshopDetails = workshops.find((w) => w.workshopName === formData.workshop);

  return (
    <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950 sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Secure Your Seat
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Enter your professional details below to register for the workshop.
        </p>
      </div>

      {/* Global Context Error Alert */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950/20 dark:text-red-400">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
          <div>
            <p className="font-semibold">Registration Failed</p>
            <p className="mt-0.5">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label htmlFor="name-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
            Full Name
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
              <User className="h-4.5 w-4.5" />
            </span>
            <input
              id="name-input"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Emily Watson"
              className={`w-full rounded-xl border ${
                formErrors.name
                  ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40"
              } py-3 pl-10 pr-4 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 dark:text-white`}
            />
          </div>
          {formErrors.name && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.name}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
              <Mail className="h-4.5 w-4.5" />
            </span>
            <input
              id="email-input"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. emily@college.edu"
              className={`w-full rounded-xl border ${
                formErrors.email
                  ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40"
              } py-3 pl-10 pr-4 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 dark:text-white`}
            />
          </div>
          {formErrors.email && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.email}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
            Phone Number
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
              <Phone className="h-4.5 w-4.5" />
            </span>
            <input
              id="phone-input"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +1 (555) 012-3456"
              className={`w-full rounded-xl border ${
                formErrors.phone
                  ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40"
              } py-3 pl-10 pr-4 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 dark:text-white`}
            />
          </div>
          {formErrors.phone && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.phone}</p>
          )}
        </div>

        {/* College / Organization */}
        <div>
          <label htmlFor="college-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
            College / Organization Name
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
              <School className="h-4.5 w-4.5" />
            </span>
            <input
              id="college-input"
              type="text"
              name="college"
              value={formData.college}
              onChange={handleChange}
              placeholder="e.g. Harvard University"
              className={`w-full rounded-xl border ${
                formErrors.college
                  ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40"
              } py-3 pl-10 pr-4 text-sm text-slate-900 outline-hidden transition-all placeholder:text-slate-400 dark:text-white`}
            />
          </div>
          {formErrors.college && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.college}</p>
          )}
        </div>

        {/* Workshop Selection */}
        <div>
          <label htmlFor="workshop-select" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
            Choose Workshop
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
              <BookOpen className="h-4.5 w-4.5" />
            </span>
            <select
              id="workshop-select"
              name="workshop"
              value={formData.workshop}
              onChange={handleChange}
              className={`w-full appearance-none rounded-xl border ${
                formErrors.workshop
                  ? "border-red-500 bg-red-50/20 focus:border-red-500 focus:ring-red-500/20"
                  : "border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/40"
              } py-3 pl-10 pr-10 text-sm text-slate-900 outline-hidden transition-all dark:text-white`}
            >
              <option value="" disabled>Select from available workshops</option>
              {workshops.map((w) => (
                <option key={w.id} value={w.workshopName}>
                  {w.workshopName} {w.availableSeats <= 0 ? "(Workshop Full)" : `(${w.availableSeats} seats left)`}
                </option>
              ))}
            </select>
            {/* Custom arrow for select dropdown */}
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </div>
          {formErrors.workshop && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.workshop}</p>
          )}
        </div>

        {/* Dynamic Workshop Helper Detail Indicator */}
        {selectedWorkshopDetails && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/40 p-4 transition-colors dark:border-slate-800 dark:bg-slate-900/30">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Workshop Info
            </h4>
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Seats Available:</span>
              <span className={`font-semibold ${selectedWorkshopDetails.availableSeats <= 0 ? "text-red-500" : "text-emerald-500"}`}>
                {selectedWorkshopDetails.availableSeats} of {selectedWorkshopDetails.maxSeats}
              </span>
            </div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mt-1">
              <span>Venue:</span>
              <span className="font-medium">{selectedWorkshopDetails.venue}</span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          id="registration-submit-btn"
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 transition-all hover:bg-indigo-700 hover:shadow-lg focus:outline-hidden dark:bg-indigo-500 dark:hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4.5 w-4.5 animate-spin" />
              Processing Registration...
            </>
          ) : (
            "Complete Free Registration"
          )}
        </button>
      </form>
    </div>
  );
};
