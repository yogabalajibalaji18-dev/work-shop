import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import {
  loadDB,
  registerParticipant,
  deleteParticipant,
  addWorkshop,
  updateWorkshop,
  deleteWorkshop,
} from "./server/db.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON and URL-encoded body parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Endpoints

  // 1. Participant Registration
  app.post("/api/register", (req, res) => {
    try {
      const { name, email, phone, college, workshop } = req.body;

      // Basic validation
      if (!name || !email || !phone || !college || !workshop) {
        return res.status(400).json({
          success: false,
          message: "Please fill in all registration fields: name, email, phone, college, workshop.",
        });
      }

      // Check format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email address.",
        });
      }

      const result = registerParticipant({
        name,
        email,
        phone,
        college,
        workshop,
      });

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      // Log simulated email confirmation
      console.log("=================================================");
      console.log(`[EMAIL DISPATCH] Workshop Registration Confirmed`);
      console.log(`Recipient: ${email}`);
      console.log(`Registration ID: ${result.participant.registrationId}`);
      console.log(`Workshop: ${result.participant.workshop}`);
      console.log(`Venue: ${workshop}`);
      console.log(`Date: ${result.participant.registrationDate}`);
      console.log("=================================================");

      return res.status(201).json({
        success: true,
        message: result.message,
        participant: result.participant,
        emailSentSimulated: true,
      });
    } catch (err: any) {
      console.error("Register Error:", err);
      return res.status(500).json({
        success: false,
        message: "Internal server error occurred while registering.",
      });
    }
  });

  // 2. View All Participants
  app.get("/api/participants", (req, res) => {
    try {
      const db = loadDB();
      return res.json({
        success: true,
        participants: db.participants,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to load participants.",
      });
    }
  });

  // 3. Delete Participant Registration
  app.delete("/api/participants/:id", (req, res) => {
    try {
      const { id } = req.params;
      const success = deleteParticipant(id);
      if (!success) {
        return res.status(404).json({
          success: false,
          message: "Registration record not found.",
        });
      }
      return res.json({
        success: true,
        message: "Registration deleted successfully.",
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete registration.",
      });
    }
  });

  // 4. View All Workshops
  app.get("/api/workshops", (req, res) => {
    try {
      const db = loadDB();
      return res.json({
        success: true,
        workshops: db.workshops,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to load workshops.",
      });
    }
  });

  // 5. Add Workshop
  app.post("/api/workshops", (req, res) => {
    try {
      const { workshopName, description, date, venue, maxSeats } = req.body;

      if (!workshopName || !description || !date || !venue || maxSeats === undefined) {
        return res.status(400).json({
          success: false,
          message: "All workshop fields are required (workshopName, description, date, venue, maxSeats).",
        });
      }

      if (isNaN(Number(maxSeats)) || Number(maxSeats) <= 0) {
        return res.status(400).json({
          success: false,
          message: "Maximum seats must be a number greater than 0.",
        });
      }

      const result = addWorkshop({
        workshopName,
        description,
        date,
        venue,
        maxSeats: Number(maxSeats),
      });

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      return res.status(201).json({
        success: true,
        message: "Workshop added successfully.",
        workshop: result.workshop,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to create workshop.",
      });
    }
  });

  // 6. Update Workshop
  app.put("/api/workshops/:id", (req, res) => {
    try {
      const { id } = req.params;
      const { workshopName, description, date, venue, maxSeats } = req.body;

      const result = updateWorkshop(id, {
        workshopName,
        description,
        date,
        venue,
        maxSeats: maxSeats !== undefined ? Number(maxSeats) : undefined,
      });

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message || "Failed to update workshop.",
        });
      }

      return res.json({
        success: true,
        message: "Workshop updated successfully.",
        workshop: result.workshop,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to update workshop.",
      });
    }
  });

  // 7. Delete Workshop
  app.delete("/api/workshops/:id", (req, res) => {
    try {
      const { id } = req.params;
      const success = deleteWorkshop(id);
      if (!success) {
        return res.status(404).json({
          success: false,
          message: "Workshop not found.",
        });
      }
      return res.json({
        success: true,
        message: "Workshop and its registrations deleted successfully.",
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete workshop.",
      });
    }
  });

  // 8. Stats Helper Endpoint
  app.get("/api/stats", (req, res) => {
    try {
      const db = loadDB();
      const todayStr = new Date().toISOString().substring(0, 10);
      
      const todayRegs = db.participants.filter(p => {
        return p.registrationDate && p.registrationDate.substring(0, 10) === todayStr;
      }).length;

      return res.json({
        success: true,
        stats: {
          totalParticipants: db.participants.length,
          totalWorkshops: db.workshops.length,
          todayRegistrations: todayRegs,
        }
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to load dashboard metrics.",
      });
    }
  });

  // Integration with Vite dev server or serving static production assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA Fallback for client routes
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
