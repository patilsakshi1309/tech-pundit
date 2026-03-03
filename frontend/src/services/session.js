import axios from "axios";

const API_BASE = "http://localhost:5000";

// export async function startSession(topic, token) {
//   const res = await axios.post(
//     `${API_BASE}/session/start`,
//     { topic },
//     {
//       headers: {
//         Authorization: `Bearer ${token}`
//       }
//     }
//   );

//   return res.data;
// }

export async function startSession(topic, token, sessionId) {
  const res = await axios.post(
    `${API_BASE}/session/start`,
    { topic, sessionId },  // ← add sessionId
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );
  return res.data;
}

export async function joinSession(meetingUrl, token) {
  const res = await axios.post(
    `${API_BASE}/session/join`,
    { meetingUrl },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return res.data;
}
