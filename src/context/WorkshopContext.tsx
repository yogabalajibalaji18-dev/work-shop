import React, { createContext, useContext, useState, useEffect } from "react";
import { Workshop, Participant, DashboardStats } from "../types";
import { apiService } from "../services/api";

interface WorkshopContextType {
  workshops: Workshop[];
  participants: Participant[];
  stats: DashboardStats | null;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
  darkMode: boolean;
  registeredParticipant: Participant | null;
  toggleDarkMode: () => void;
  fetchWorkshops: () => Promise<void>;
  fetchParticipants: () => Promise<void>;
  fetchStats: () => Promise<void>;
  register: (participantData: {
    name: string;
    email: string;
    phone: string;
    college: string;
    workshop: string;
  }) => Promise<Participant>;
  createWorkshop: (workshop: Omit<Workshop, "id" | "availableSeats">) => Promise<void>;
  editWorkshop: (id: string, workshop: Partial<Workshop>) => Promise<void>;
  removeWorkshop: (id: string) => Promise<void>;
  removeParticipant: (id: string) => Promise<void>;
  clearAlerts: () => void;
  setAlert: (errorMsg: string | null, successMsg: string | null) => void;
}

const WorkshopContext = createContext<WorkshopContextType | undefined>(undefined);

export const WorkshopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [registeredParticipant, setRegisteredParticipant] = useState<Participant | null>(null);

  // Load theme preference from localStorage or default to system preference (or default light)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  // Apply dark mode class to root HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const clearAlerts = () => {
    setError(null);
    setSuccessMessage(null);
  };

  const setAlert = (errorMsg: string | null, successMsg: string | null) => {
    setError(errorMsg);
    setSuccessMessage(successMsg);
  };

  const fetchWorkshops = async () => {
    setLoading(true);
    try {
      const data = await apiService.getWorkshops();
      setWorkshops(data);
    } catch (err: any) {
      setError(err.message || "Failed to load workshops.");
    } finally {
      setLoading(false);
    }
  };

  const fetchParticipants = async () => {
    setLoading(true);
    try {
      const data = await apiService.getParticipants();
      setParticipants(data);
    } catch (err: any) {
      setError(err.message || "Failed to load participants.");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await apiService.getDashboardStats();
      setStats(data);
    } catch (err: any) {
      console.error("Failed to load dashboard statistics:", err);
    }
  };

  const register = async (participantData: {
    name: string;
    email: string;
    phone: string;
    college: string;
    workshop: string;
  }) => {
    setLoading(true);
    clearAlerts();
    try {
      const newParticipant = await apiService.registerParticipant(participantData);
      setRegisteredParticipant(newParticipant);
      setSuccessMessage("Registration Successful! Your seat has been reserved.");
      // Refresh workshops and stats to reflect seat changes
      await fetchWorkshops();
      await fetchStats();
      return newParticipant;
    } catch (err: any) {
      setError(err.message || "Registration failed.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createWorkshop = async (workshopData: Omit<Workshop, "id" | "availableSeats">) => {
    setLoading(true);
    clearAlerts();
    try {
      await apiService.addWorkshop(workshopData);
      setSuccessMessage("Workshop added successfully.");
      await fetchWorkshops();
      await fetchStats();
    } catch (err: any) {
      setError(err.message || "Failed to add workshop.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editWorkshop = async (id: string, workshopData: Partial<Workshop>) => {
    setLoading(true);
    clearAlerts();
    try {
      await apiService.updateWorkshop(id, workshopData);
      setSuccessMessage("Workshop updated successfully.");
      await fetchWorkshops();
      await fetchStats();
    } catch (err: any) {
      setError(err.message || "Failed to update workshop.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeWorkshop = async (id: string) => {
    setLoading(true);
    clearAlerts();
    try {
      await apiService.deleteWorkshop(id);
      setSuccessMessage("Workshop and associated participant registrations deleted successfully.");
      await fetchWorkshops();
      await fetchStats();
    } catch (err: any) {
      setError(err.message || "Failed to delete workshop.");
    } finally {
      setLoading(false);
    }
  };

  const removeParticipant = async (id: string) => {
    setLoading(true);
    clearAlerts();
    try {
      await apiService.deleteParticipant(id);
      setSuccessMessage("Registration canceled successfully. Seat restored.");
      await fetchParticipants();
      await fetchWorkshops();
      await fetchStats();
    } catch (err: any) {
      setError(err.message || "Failed to delete registration.");
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchWorkshops();
    fetchStats();
  }, []);

  return (
    <WorkshopContext.Provider
      value={{
        workshops,
        participants,
        stats,
        loading,
        error,
        successMessage,
        darkMode,
        registeredParticipant,
        toggleDarkMode,
        fetchWorkshops,
        fetchParticipants,
        fetchStats,
        register,
        createWorkshop,
        editWorkshop,
        removeWorkshop,
        removeParticipant,
        clearAlerts,
        setAlert,
      }}
    >
      {children}
    </WorkshopContext.Provider>
  );
};

export const useWorkshop = () => {
  const context = useContext(WorkshopContext);
  if (context === undefined) {
    throw new Error("useWorkshop must be used within a WorkshopProvider");
  }
  return context;
};
