require("dotenv").config();

const zoomRoutes = require("./src/routes/zoom.routes");
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const verifyToken = require("./middleware/auth");

const app = express();
app.use(cors()); // ✅ CRITICAL: Enable CORS
app.use(express.json());

app.use("/api", zoomRoutes);


const USERS = [
  { email: "expert@test.com", role: "expert" },
  { email: "user@test.com", role: "user" }
];

const JWT_SECRET = "supersecretkey";

// ✅ In-memory session storage
const activeSessions = {};

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.send("Backend is running");
});

// LOGIN
app.post("/auth/login", (req, res) => {
  const { email } = req.body;
  const user = USERS.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ message: "Invalid user" });
  }

  const token = jwt.sign(
    { email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token, email: user.email, role: user.role });
});

// ✅✅✅ START SESSION (EXPERT ONLY)
// app.post("/session/start", verifyToken, (req, res) => {
//   const { sessionId } = req.body;
  
//   if (req.user.role !== "expert") {
//     return res.status(403).json({ message: "Only experts can start sessions" });
//   }
  
//   activeSessions[sessionId] = {
//     expertEmail: req.user.email,
//     startedAt: new Date(),
//     active: true,
//     participants: []
//   };
  
//   console.log(`✅ Session ${sessionId} started by ${req.user.email}`);
  
//   res.json({ 
//     success: true,
//     session: activeSessions[sessionId]
//   });
// });

// Replace the /session/start endpoint
app.post("/session/start", verifyToken, async (req, res) => {
  const { sessionId, topic } = req.body;

  if (req.user.role !== "expert") {
    return res.status(403).json({ message: "Only experts can start sessions" });
  }

  try {
    const { getZoomAccessToken } = require("./src/services/zoomAuth");
    const axios = require("axios");

    const token = await getZoomAccessToken();

    const meetingRes = await axios.post(
      "https://api.zoom.us/v2/users/me/meetings",
      {
        topic: topic || "Expert Session",
        type: 1, // instant meeting
        settings: {
          host_video: true,
          participant_video: true,
          waiting_room: false,
          join_before_host: true,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const { id: meetingId, join_url, start_url } = meetingRes.data;

    activeSessions[sessionId] = {
      expertEmail: req.user.email,
      startedAt: new Date(),
      active: true,
      participants: [],
      meetingId,
      joinUrl: join_url,
      startUrl: start_url,
    };

    res.json({
      success: true,
      meetingUrl: req.user.role === "expert" ? start_url : join_url,
      joinUrl: join_url,
      startUrl: start_url,
    });
  } catch (err) {
    console.error("Zoom error:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to create Zoom meeting" });
  }
});

// ✅✅✅ CHECK SESSION STATUS
app.get("/session/:id/status", (req, res) => {
  const sessionId = req.params.id;
  const session = activeSessions[sessionId];
  
  console.log(`📡 Status check for session ${sessionId}:`, session ? "STARTED" : "NOT STARTED");
  
  if (!session) {
    return res.json({ started: false });
  }
  
  const duration = Math.floor((new Date() - session.startedAt) / 1000 / 60);
  
  // res.json({ 
  //   started: true,
  //   expertEmail: session.expertEmail,
  //   startedAt: session.startedAt,
  //   durationMinutes: duration,
  //   active: session.active
  // });
  
  // for zoom integration 
  res.json({
  started: true,
  expertEmail: session.expertEmail,
  startedAt: session.startedAt,
  durationMinutes: duration,
  active: session.active,
  joinUrl: session.joinUrl,  // ← add this
});
});

// ✅ JOIN SESSION
app.post("/session/join", verifyToken, (req, res) => {
  const { sessionId } = req.body;
  const session = activeSessions[sessionId];
  
  if (!session) {
    return res.status(404).json({ message: "Session not found" });
  }
  
  if (!session.participants.find(p => p.email === req.user.email)) {
    session.participants.push({
      email: req.user.email,
      role: req.user.role,
      joinedAt: new Date()
    });
    console.log(`👤 ${req.user.email} joined session ${sessionId}`);
  }
  
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log("\n🚀 Backend running on http://localhost:5000");
  console.log("\n📋 Available endpoints:");
  console.log("   POST   /auth/login");
  console.log("   POST   /session/start");
  console.log("   GET    /session/:id/status");
  console.log("   POST   /session/join\n");
});
