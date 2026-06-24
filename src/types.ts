export interface Workshop {
  id?: string; // Used internally for local database management
  workshopName: string;
  description: string;
  date: string; // ISO String or date string
  venue: string;
  maxSeats: number;
  availableSeats: number;
}

export interface Participant {
  id?: string;
  registrationId: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  workshop: string; // Workshop Name
  registrationDate: string; // ISO String or date string
}

export interface DashboardStats {
  totalParticipants: number;
  totalWorkshops: number;
  todayRegistrations: number;
}
