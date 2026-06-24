import { Workshop, Participant, DashboardStats } from "../types";

export const apiService = {
  // Workshops API
  async getWorkshops(): Promise<Workshop[]> {
    const res = await fetch("/api/workshops");
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch workshops.");
    return data.workshops;
  },

  async addWorkshop(workshop: Omit<Workshop, "id" | "availableSeats">): Promise<Workshop> {
    const res = await fetch("/api/workshops", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(workshop),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to add workshop.");
    return data.workshop;
  },

  async updateWorkshop(id: string, workshop: Partial<Workshop>): Promise<Workshop> {
    const res = await fetch(`/api/workshops/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(workshop),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to update workshop.");
    return data.workshop;
  },

  async deleteWorkshop(id: string): Promise<void> {
    const res = await fetch(`/api/workshops/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to delete workshop.");
  },

  // Participants API
  async getParticipants(): Promise<Participant[]> {
    const res = await fetch("/api/participants");
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch participants.");
    return data.participants;
  },

  async registerParticipant(participant: {
    name: string;
    email: string;
    phone: string;
    college: string;
    workshop: string;
  }): Promise<Participant> {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(participant),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to register.");
    return data.participant;
  },

  async deleteParticipant(id: string): Promise<void> {
    const res = await fetch(`/api/participants/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to delete participant registration.");
  },

  // Stats Helper API
  async getDashboardStats(): Promise<DashboardStats> {
    const res = await fetch("/api/stats");
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch dashboard stats.");
    return data.stats;
  },
};
