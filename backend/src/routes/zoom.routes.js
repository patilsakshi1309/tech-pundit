// backend/src/routes/zoom.routes.js
const express = require("express");
const axios = require("axios");
const { getZoomAccessToken } = require("../services/zoomAuth");

const router = express.Router();

// TEST ROUTE (no Zoom API yet)
router.get("/zoom/test", async (req, res) => {
  try {
    const token = await getZoomAccessToken();

    const zoomRes = await axios.get(
      "https://api.zoom.us/v2/users/me",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    res.json({
      success: true,
      zoomUser: zoomRes.data
    });
  } catch (error) {
    res.status(500).json({
      error: error.response?.data || error.message
    });
  }
});

router.post("/zoom/create-meeting", async (req, res) => {
  try {
    // 🔒 Safety check
    if (process.env.ENABLE_ZOOM_MEETINGS !== "true") {
      return res.status(403).json({
        message: "Zoom meeting creation is disabled"
      });
    }

    const { topic, duration } = req.body;

    if (!topic) {
      return res.status(400).json({
        message: "Meeting topic is required"
      });
    }

    const token = await getZoomAccessToken();

    const meetingResponse = await axios.post(
      "https://api.zoom.us/v2/users/me/meetings",
      {
        topic: topic,
        type: 2,                 // Scheduled meeting
        duration: duration || 30,
        timezone: "Asia/Kolkata",
        settings: {
          host_video: true,
          participant_video: true,
          join_before_host: false,
          waiting_room: true
        }
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({
      success: true,
      meetingId: meetingResponse.data.id,
      joinUrl: meetingResponse.data.join_url,
      startUrl: meetingResponse.data.start_url
    });

  } catch (error) {
    res.status(500).json({
      error: error.response?.data || error.message
    });
  }
});



module.exports = router;
