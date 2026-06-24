import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Define the file paths
const DB_PATH = path.join(process.cwd(), "db.json");

interface DBStructure {
  workshops: Array<{
    id: string;
    workshopName: string;
    description: string;
    date: string;
    venue: string;
    maxSeats: number;
    availableSeats: number;
  }>;
  participants: Array<{
    id: string;
    registrationId: string;
    name: string;
    email: string;
    phone: string;
    college: string;
    workshop: string;
    registrationDate: string;
  }>;
}

// Default initial workshops and participants
const DEFAULT_DATA: DBStructure = {
  workshops: [
    {
      id: "w1",
      workshopName: "Generative AI Hackathon Prep",
      description: "Learn how to build real-world AI applications using Gemini models. Covers prompt engineering, API integration, and agent design.",
      date: "2026-06-28T09:00:00.000Z",
      venue: "Main Auditorium, Block C",
      maxSeats: 100,
      availableSeats: 98,
    },
    {
      id: "w2",
      workshopName: "Full-Stack Web Development with React",
      description: "Dive deep into modern full-stack engineering. Build high-performance React frontends paired with resilient Express backends.",
      date: "2026-06-29T10:30:00.000Z",
      venue: "Computer Lab 3, IT Block",
      maxSeats: 45,
      availableSeats: 40,
    },
    {
      id: "w3",
      workshopName: "UI/UX Design Masterclass",
      description: "Master typography, spatial rhythm, grid systems, visual hierarchy, and interaction design. Perfect for designers and developers.",
      date: "2026-06-30T14:00:00.000Z",
      venue: "Creative Arts Studio, Ground Floor",
      maxSeats: 30,
      availableSeats: 12,
    },
    {
      id: "w4",
      workshopName: "Cybersecurity Essentials",
      description: "Hands-on lab for securing APIs, database encryption, common vulnerabilities, and secure coding practices.",
      date: "2026-07-01T13:00:00.000Z",
      venue: "Seminar Hall B, Block A",
      maxSeats: 50,
      availableSeats: 0, // Mark as full for verification of full workshops
    },
  ],
  participants: [
    {
      id: "p1",
      registrationId: "REG-AI-8291",
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 (555) 019-2831",
      college: "Stanford University",
      workshop: "Generative AI Hackathon Prep",
      registrationDate: "2026-06-23T11:20:00.000Z",
    },
    {
      id: "p2",
      registrationId: "REG-AI-9214",
      name: "Alice Smith",
      email: "alice@example.com",
      phone: "+1 (555) 021-4819",
      college: "MIT",
      workshop: "Generative AI Hackathon Prep",
      registrationDate: "2026-06-24T08:15:00.000Z",
    },
    {
      id: "p3",
      registrationId: "REG-FS-1032",
      name: "Bob Johnson",
      email: "bob@example.com",
      phone: "+1 (555) 012-7384",
      college: "University of California, Berkeley",
      workshop: "Full-Stack Web Development with React",
      registrationDate: "2026-06-24T10:00:00.000Z",
    },
  ],
};

// Helper to load database
export function loadDB(): DBStructure {
  try {
    if (!fs.existsSync(DB_PATH)) {
      saveDB(DEFAULT_DATA);
      return DEFAULT_DATA;
    }
    const data = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(data) as DBStructure;
  } catch (error) {
    console.error("Failed to load local DB, fallback to default", error);
    return DEFAULT_DATA;
  }
}

// Helper to save database
export function saveDB(data: DBStructure): void {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write to local DB file:", error);
  }
}

// Check for duplicate registration: same email, same workshop name
export function hasDuplicateRegistration(email: string, workshopName: string): boolean {
  const db = loadDB();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedWorkshop = workshopName.trim();
  return db.participants.some(
    (p) => p.email.trim().toLowerCase() === normalizedEmail && p.workshop.trim() === normalizedWorkshop
  );
}

// Register Participant
export function registerParticipant(participantData: {
  name: string;
  email: string;
  phone: string;
  college: string;
  workshop: string;
}): { success: boolean; message: string; participant?: any } {
  const db = loadDB();

  // Validate duplicate
  if (hasDuplicateRegistration(participantData.email, participantData.workshop)) {
    return {
      success: false,
      message: "You have already registered for this workshop.",
    };
  }

  // Find workshop to verify seat availability
  const workshopIndex = db.workshops.findIndex(
    (w) => w.workshopName.toLowerCase().trim() === participantData.workshop.toLowerCase().trim()
  );

  if (workshopIndex === -1) {
    return {
      success: false,
      message: "Selected workshop does not exist.",
    };
  }

  const w = db.workshops[workshopIndex];
  if (w.availableSeats <= 0) {
    return {
      success: false,
      message: "Workshop Full! No seats remaining.",
    };
  }

  // Deduct available seat
  db.workshops[workshopIndex].availableSeats -= 1;

  // Generate Reg ID (e.g. REG-AI-1234)
  const code = participantData.workshop
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 3);
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const registrationId = `REG-${code}-${randomNum}`;

  const newParticipant = {
    id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    registrationId,
    name: participantData.name.trim(),
    email: participantData.email.trim(),
    phone: participantData.phone.trim(),
    college: participantData.college.trim(),
    workshop: w.workshopName, // Keep exact matched case-sensitive name
    registrationDate: new Date().toISOString(),
  };

  db.participants.push(newParticipant);
  saveDB(db);

  return {
    success: true,
    message: "Registration Successful! Your seat has been reserved.",
    participant: newParticipant,
  };
}

// Delete registration and recover the seat
export function deleteParticipant(id: string): boolean {
  const db = loadDB();
  const index = db.participants.findIndex((p) => p.id === id);
  if (index === -1) return false;

  const participant = db.participants[index];
  
  // Find workshop to restore seat
  const wIndex = db.workshops.findIndex((w) => w.workshopName === participant.workshop);
  if (wIndex !== -1) {
    // Make sure we don't exceed maxSeats
    if (db.workshops[wIndex].availableSeats < db.workshops[wIndex].maxSeats) {
      db.workshops[wIndex].availableSeats += 1;
    }
  }

  db.participants.splice(index, 1);
  saveDB(db);
  return true;
}

// Workshops Management
export function addWorkshop(workshopData: {
  workshopName: string;
  description: string;
  date: string;
  venue: string;
  maxSeats: number;
}): { success: boolean; workshop?: any; message?: string } {
  const db = loadDB();

  // Prevent duplicate workshop name
  const exists = db.workshops.some(
    (w) => w.workshopName.toLowerCase().trim() === workshopData.workshopName.toLowerCase().trim()
  );
  if (exists) {
    return { success: false, message: "A workshop with this name already exists." };
  }

  const newWorkshop = {
    id: `w-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    workshopName: workshopData.workshopName.trim(),
    description: workshopData.description.trim(),
    date: workshopData.date,
    venue: workshopData.venue.trim(),
    maxSeats: Number(workshopData.maxSeats),
    availableSeats: Number(workshopData.maxSeats), // Initially fully available
  };

  db.workshops.push(newWorkshop);
  saveDB(db);

  return { success: true, workshop: newWorkshop };
}

export function updateWorkshop(
  id: string,
  updatedData: Partial<{
    workshopName: string;
    description: string;
    date: string;
    venue: string;
    maxSeats: number;
  }>
): { success: boolean; workshop?: any; message?: string } {
  const db = loadDB();
  const index = db.workshops.findIndex((w) => w.id === id);
  if (index === -1) return { success: false, message: "Workshop not found" };

  const current = db.workshops[index];

  // If changing name, ensure no collision with another workshop
  if (updatedData.workshopName && updatedData.workshopName.toLowerCase().trim() !== current.workshopName.toLowerCase().trim()) {
    const collision = db.workshops.some(
      (w) => w.id !== id && w.workshopName.toLowerCase().trim() === updatedData.workshopName!.toLowerCase().trim()
    );
    if (collision) {
      return { success: false, message: "A workshop with this name already exists." };
    }

    // Update all matching registrations with the new name!
    db.participants.forEach((p) => {
      if (p.workshop === current.workshopName) {
        p.workshop = updatedData.workshopName!.trim();
      }
    });
  }

  const prevMax = current.maxSeats;
  const newMax = updatedData.maxSeats !== undefined ? Number(updatedData.maxSeats) : prevMax;
  
  // Calculate new available seats
  // Number of registered participants is (prevMax - availableSeats)
  const registeredCount = prevMax - current.availableSeats;
  const newAvailable = Math.max(0, newMax - registeredCount);

  db.workshops[index] = {
    ...current,
    workshopName: updatedData.workshopName !== undefined ? updatedData.workshopName.trim() : current.workshopName,
    description: updatedData.description !== undefined ? updatedData.description.trim() : current.description,
    date: updatedData.date !== undefined ? updatedData.date : current.date,
    venue: updatedData.venue !== undefined ? updatedData.venue.trim() : current.venue,
    maxSeats: newMax,
    availableSeats: newAvailable,
  };

  saveDB(db);
  return { success: true, workshop: db.workshops[index] };
}

export function deleteWorkshop(id: string): boolean {
  const db = loadDB();
  const index = db.workshops.findIndex((w) => w.id === id);
  if (index === -1) return false;

  const targetName = db.workshops[index].workshopName;

  // Remove the workshop
  db.workshops.splice(index, 1);

  // Note: We can either delete participants, or keep them with "Workshop Deleted" reference.
  // Let's delete participants too, or filter them out. Let's delete associated participants as well
  // to avoid dangling registration IDs, or keep them. Let's delete them as standard cleanup.
  db.participants = db.participants.filter((p) => p.workshop !== targetName);

  saveDB(db);
  return true;
}
