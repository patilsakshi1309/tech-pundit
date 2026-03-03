// // import { useParams, useNavigate } from "react-router-dom";

// // function VideoSession() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();

// //   const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
// //   const isLoggedIn = !!loggedInUser;

// //   // Create a unique room name (MVP-level)
// //   const roomName = `ExpertSession-${id}`;
// //   const jitsiUrl = `https://meet.jit.si/${roomName}`;

// //   return (
// //     <div>
// //       <h2>Video Session</h2>
// //       <p>Session ID: {id}</p>

// //       <button
// //         disabled={!isLoggedIn}
// //         onClick={() => window.open(jitsiUrl, "_blank")}
// //         style={{
// //           padding: "10px 14px",
// //           backgroundColor: isLoggedIn ? "#4CAF50" : "#ccc",
// //           color: "white",
// //           border: "none",
// //           cursor: isLoggedIn ? "pointer" : "not-allowed",
// //           marginTop: "10px",
// //         }}
// //       >
// //         Join Video Session
// //       </button>

// //       {!isLoggedIn && (
// //         <>
// //           <p style={{ color: "red", marginTop: "10px" }}>
// //             Please login to join the video session
// //           </p>

// //           <button
// //             onClick={() => navigate("/login")}
// //             style={{
// //               marginTop: "8px",
// //               padding: "8px 12px",
// //               backgroundColor: "#2196F3",
// //               color: "white",
// //               border: "none",
// //               cursor: "pointer",
// //             }}
// //           >
// //             Login
// //           </button>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default VideoSession;


// // import { useParams, useNavigate } from "react-router-dom";
// // import { isLoggedIn } from "../utils/auth";

// // function VideoSession() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();

// //   const loggedIn = isLoggedIn();

// //   const roomName = `ExpertSession-${id}`;
// //   const jitsiUrl = `https://meet.jit.si/${roomName}`;

// //   return (
// //     <div>
// //       <h2>Video Session</h2>
// //       <p>Session ID: {id}</p>

// //       <button
// //         disabled={!loggedIn}
// //         onClick={() => window.open(jitsiUrl, "_blank")}
// //       >
// //         Join Video Session
// //       </button>

// //       {!loggedIn && (
// //         <>
// //           <p style={{ color: "red" }}>
// //             Please login to join the video session
// //           </p>
// //           <button onClick={() => navigate("/login")}>Login</button>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default VideoSession;

// // import { useParams, useNavigate } from "react-router-dom";
// // import { getUserFromToken } from "../utils/auth";

// // function VideoSession() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();

// //   const user = getUserFromToken(); // { email, role }

// //   async function joinJitsi() {
// //     const token = localStorage.getItem("token");
// //     if (user?.role === "expert") {
// //     localStorage.setItem(`session_started_${id}`, "true");
// // }


// //     if (!token) {
// //       alert("Please login first");
// //       navigate("/login");
// //       return;
// //     }

// //     try {
// //       const res = await fetch("http://localhost:5000/jitsi/token", {
// //         method: "POST",
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });

// //       if (!res.ok) {
// //         alert("Unable to join session");
// //         return;
// //       }

// //       const data = await res.json();

// //       const roomName = `ExpertSession-${id}`;
// //       const jitsiUrl = `https://meet.jit.si/${roomName}?jwt=${data.jitsiToken}`;

// //       window.open(jitsiUrl, "_blank");
// //     } catch (error) {
// //       alert("Something went wrong");
// //     }
// //   }

// //   return (
// //     <div>
// //       <h2>Video Session</h2>
// //       <p>Session ID: {id}</p>

// //       <button
// //         onClick={joinJitsi}
// //         style={{
// //           padding: "10px 14px",
// //           backgroundColor: "#4CAF50",
// //           color: "white",
// //           border: "none",
// //           cursor: "pointer",
// //           marginTop: "10px",
// //         }}
// //       >
// //         {user?.role === "expert" ? "Start Session" : "Join Session"}
// //       </button>

// //       {!user && (
// //         <p style={{ color: "red", marginTop: "10px" }}>
// //           Please login to join the video session
// //         </p>
// //       )}
// //     </div>
// //   );
// // }

// // export default VideoSession;



// // import { useParams, useNavigate } from "react-router-dom";
// // import { getUserFromToken, isLoggedIn } from "../utils/auth";

// // function VideoSession() {
// //   const { id } = useParams();
// //   const navigate = useNavigate();

// //   const loggedIn = isLoggedIn();
// //   const user = getUserFromToken(); // { email, role }

// //   const sessionStarted =
// //     localStorage.getItem("sessionStarted") === "true";

// //   async function joinJitsi() {
// //     if (!loggedIn) {
// //       alert("Please login first");
// //       navigate("/login");
// //       return;
// //     }

// //     // ✅ Expert starts the session
// //     if (user?.role === "expert") {
// //       localStorage.setItem("sessionStarted", "true");
// //     }

// //     const token = localStorage.getItem("token");

// //     const res = await fetch("http://localhost:5000/jitsi/token", {
// //       method: "POST",
// //       headers: {
// //         Authorization: `Bearer ${token}`,
// //       },
// //     });

// //     const data = await res.json();

// //     const roomName = `ExpertSession-${id}`;
// //     const jitsiUrl = `https://meet.jit.si/${roomName}?jwt=${data.jitsiToken}`;

// //     window.open(jitsiUrl, "_blank");
// //   }

// //   return (
// //     <div>
// //       <h2>Video Session</h2>
// //       <p>Session ID: {id}</p>

// //       <button
// //         disabled={user?.role === "user" && !sessionStarted}
// //         onClick={joinJitsi}
// //         style={{
// //           padding: "10px 14px",
// //           backgroundColor:
// //             user?.role === "user" && !sessionStarted ? "#ccc" : "#4CAF50",
// //           color: "white",
// //           border: "none",
// //           cursor:
// //             user?.role === "user" && !sessionStarted
// //               ? "not-allowed"
// //               : "pointer",
// //           marginTop: "10px",
// //         }}
// //       >
// //         {user?.role === "expert"
// //           ? "Start Session"
// //           : sessionStarted
// //           ? "Join Session"
// //           : "Waiting for Expert"}
// //       </button>

// //       {user?.role === "user" && !sessionStarted && (
// //         <p style={{ color: "orange", marginTop: "10px" }}>
// //           Waiting for expert to start the session
// //         </p>
// //       )}
// //     </div>
// //   );
// // }

// // export default VideoSession;


























import { useParams, useNavigate } from "react-router-dom";
import { getUserFromToken, isLoggedIn } from "../utils/auth";
import { useEffect, useState } from "react";
import { startSession } from "../services/session";
import { getToken } from "../utils/auth";


const token = getToken();

const handleStart = async () => {
  const response = await startSession("Expert Session", token);
  window.location.href = response.meetingUrl;
};


function VideoSession() {
  const { id } = useParams();
  const navigate = useNavigate();

  const loggedIn = isLoggedIn();
  const user = getUserFromToken();
  
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionData, setSessionData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔄 Poll backend every 2 seconds
  useEffect(() => {
    const checkStatus = async () => {
      try {
        console.log(`🔍 Checking session ${id} status...`);
        
        const res = await fetch(`http://localhost:5000/session/${id}/status`);
        const data = await res.json();
        
        console.log(`📡 Session status:`, data);
        
        setSessionStarted(data.started);
        if (data.started) {
          setSessionData(data);
        }
        setLoading(false);
      } catch (err) {
        console.error("❌ Failed to check session:", err);
        setLoading(false);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 2000);
    
    return () => clearInterval(interval);
  }, [id]);

  async function joinJitsi() {
    if (!loggedIn) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const token = localStorage.getItem("token");

    // Expert starts session
    if (user?.role === "expert") {
      try {
        console.log(`🎓 Expert starting session ${id}...`);
        
        const res = await fetch("http://localhost:5000/session/start", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ sessionId: id })
        });

        const data = await res.json();
        console.log(`✅ Session start response:`, data);
        
        setSessionStarted(true);
      } catch (err) {
        console.error("❌ Failed to start session:", err);
        alert("Failed to start session");
        return;
      }
    }

    // User joins session
    // if (user?.role === "user") {
    //   try {
    //     await fetch("http://localhost:5000/session/join", {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //         "Authorization": `Bearer ${token}`
    //       },
    //       body: JSON.stringify({ sessionId: id })
    //     });
    //   } catch (err) {
    //     console.error("Failed to track join:", err);
    //   }

    // }

    // const roomName = `ExpertSession-${id}`;
    // User → use joinUrl from polling data (already has the Zoom link)
    if (user?.role === "user") {
      window.location.href = sessionData.joinUrl;
      return;
    }

    // Expert → create Zoom meeting and get start_url
    if (user?.role === "expert") {
      const response = await startSession("Expert Session", token, id);
      window.location.href = response.meetingUrl;
    }


  }

  if (!loggedIn) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Please login</h2>
        <button onClick={() => navigate("/login")}>Go to Login</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Video Session</h2>
      
      <div style={{ backgroundColor: "#f5f5f5", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <p><strong>Session ID:</strong> {id}</p>
        <p><strong>Your Role:</strong> {user?.role === "expert" ? "🎓 Expert" : "👤 User"}</p>
        {sessionData && (
          <>
            <p><strong>Started by:</strong> {sessionData.expertEmail}</p>
            <p><strong>Duration:</strong> {sessionData.durationMinutes} min</p>
          </>
        )}
      </div>

      {user?.role === "user" && !sessionStarted && (
        <div style={{ backgroundColor: "#fff3e0", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
          <h4> Waiting for Expert</h4>
          {/* <p>The page updates every 2 seconds automatically.</p> */}
        </div>
      )}

      {user?.role === "user" && sessionStarted && (
        <div style={{ backgroundColor: "#e8f5e9", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
          <h4>✅ Session Active</h4>
          <p>Expert {sessionData?.expertEmail} has started!</p>
        </div>
      )}

      <button
        disabled={user?.role === "user" && !sessionStarted}
        onClick={joinJitsi}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          fontWeight: "bold",
          backgroundColor: user?.role === "user" && !sessionStarted ? "#ccc" : "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: user?.role === "user" && !sessionStarted ? "not-allowed" : "pointer",
          width: "100%"
        }}
      >
        {user?.role === "expert"
          ? " Start Session"
          : sessionStarted
          ? " Join Session"
          : " Waiting for Expert to Start..."}
      </button>
    </div>
  );
}

const handleJoinSession = async () => {
  try {
    const token = getToken();

    const response = await startSession(
      "Expert Session", // topic
      token
    );

    // 🔥 THIS is the switch from Jitsi → Zoom
    window.location.href = response.meetingUrl;

  } catch (err) {
    console.error("Failed to start session", err);
    alert("Unable to start session");
  }
};
export default VideoSession;