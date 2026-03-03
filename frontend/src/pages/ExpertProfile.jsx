// import { useParams, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { experts } from "../services/experts";
// import { getUserFromToken, isLoggedIn as checkLoggedIn } from "../utils/auth";

// function ExpertProfile() {
//   const [isBooked, setIsBooked] = useState(false);
//   const [selectedSlot, setSelectedSlot] = useState(null);

//   const navigate = useNavigate();
//   const { id } = useParams();

//   // 🔐 JWT-based auth (SINGLE SOURCE OF TRUTH)
//   const user = getUserFromToken();        // { email, role, iat, exp } or null
//   const loggedIn = checkLoggedIn();        // true / false

//   const expert = experts.find((e) => e.id === parseInt(id));

//   if (!expert) {
//     return <p>Expert not found</p>;
//   }

//   return (
//     <div>
//       <h2>Expert Profile</h2>

//       <p><strong>Name:</strong> {expert.name}</p>
//       <p><strong>Role:</strong> {expert.role}</p>
//       <p><strong>Experience:</strong> {expert.experience}</p>

//       <h4>Available Time Slots</h4>

//       <ul>
//         {expert.slots.map((slot, index) => (
//           <li
//             key={index}
//             onClick={() => setSelectedSlot(slot)}
//             style={{
//               cursor: "pointer",
//               fontWeight: selectedSlot === slot ? "bold" : "normal",
//               color: selectedSlot === slot ? "green" : "black",
//             }}
//           >
//             {slot}
//           </li>
//         ))}
//       </ul>

//       {/* BOOK SESSION (PUBLIC) */}
//       <button
//         disabled={!selectedSlot || isBooked}
//         onClick={() => setIsBooked(true)}
//         style={{
//           marginTop: "10px",
//           padding: "8px 12px",
//           backgroundColor: isBooked ? "#999" : "#4CAF50",
//           color: "white",
//           border: "none",
//           cursor: selectedSlot ? "pointer" : "not-allowed",
//         }}
//       >
//         {isBooked ? "Session Booked" : "Book Session"}
//       </button>

//       {isBooked && (
//         <p style={{ color: "green", marginTop: "10px" }}>
//           ✅ Session booked for <strong>{selectedSlot}</strong>
//         </p>
//       )}

//       {/* JOIN SESSION (JWT PROTECTED) */}
//       {isBooked && (
//         <div style={{ marginTop: "15px" }}>
//           <button
//             disabled={!loggedIn}
//             onClick={() => navigate(`/session/${expert.id}`)}
//             style={{
//               padding: "8px 12px",
//               backgroundColor: loggedIn ? "#2196F3" : "#ccc",
//               color: "white",
//               border: "none",
//               cursor: loggedIn ? "pointer" : "not-allowed",
//             }}
//           >
//             Join Session
//           </button>

//           {!loggedIn && (
//             <p style={{ color: "red", marginTop: "8px" }}>
//               Please login to join the session
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default ExpertProfile;


// import { useParams, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { experts } from "../services/experts";
// import { getUserFromToken, isLoggedIn } from "../utils/auth";
// import BookingCalendar from "../components/BookingCalendar";


// function ExpertProfile() {
//   const [isBooked, setIsBooked] = useState(false);
//   const [selectedSlot, setSelectedSlot] = useState(null);

//   const navigate = useNavigate();
//   const { id } = useParams();

//   const user = getUserFromToken(); // { email, role }
//   const loggedIn = isLoggedIn();

//   const expert = experts.find((e) => e.id === parseInt(id));

//   if (!expert) return <p>Expert not found</p>;

//   return (
//     <div>
//       <h2>Expert Profile</h2>

//       <p><strong>Name:</strong> {expert.name}</p>
//       <p><strong>Role:</strong> {expert.role}</p>
//       <p><strong>Experience:</strong> {expert.experience}</p>

//       <h4>Available Time Slots</h4>

//       <ul>
//         {expert.slots.map((slot, index) => (
//           <li
//             key={index}
//             onClick={() => setSelectedSlot(slot)}
//             style={{
//               cursor: "pointer",
//               fontWeight: selectedSlot === slot ? "bold" : "normal",
//               color: selectedSlot === slot ? "green" : "black",
//             }}
//           >
//             {slot}
//           </li>
//         ))}
//       </ul>

//       {/* BOOK SESSION (PUBLIC) */}
//       <button
//         disabled={!selectedSlot || isBooked}
//         onClick={() => setIsBooked(true)}
//       >
//         {isBooked ? "Session Booked" : "Book Session"}
//       </button>

//       {isBooked && (
//         <p style={{ color: "green" }}>
//           ✅ Session booked for {selectedSlot}
//         </p>
//       )}

//       {/* JOIN SESSION (JWT PROTECTED) */}
//       {isBooked && (
//         <div style={{ marginTop: "10px" }}>
//           <button
//             disabled={!loggedIn}
//             onClick={() => navigate(`/session/${expert.id}`)}
//           >
//             Join Session
//           </button>

//           {!loggedIn && (
//             <>
//               <p style={{ color: "red" }}>
//                 Please login to join the session
//               </p>
//               <button onClick={() => navigate("/login")}>Login</button>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default ExpertProfile;


//make chnages according to the calendar
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { experts } from "../services/experts";
import { getUserFromToken, isLoggedIn } from "../utils/auth";
import BookingCalendar from "../components/BookingCalendar";
import { bookings } from "../services/bookings";

function ExpertProfile() {
  const [isBooked, setIsBooked] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();

  const user = getUserFromToken();
  const loggedIn = isLoggedIn();

  const expert = experts.find((e) => e.id === parseInt(id));

  if (!expert) return <p>Expert not found</p>;

  return (
    <div>
      <h2>Expert Profile</h2>

      <p><strong>Name:</strong> {expert.name}</p>
      <p><strong>Role:</strong> {expert.role}</p>
      <p><strong>Experience:</strong> {expert.experience}</p>

      <h3>Book a Session</h3>

      {/* ✅ Calendar with callback */}
      <BookingCalendar
        onSelect={(date, slot) => {
          if (date && slot) {
            setBookingDetails({ date, slot });
          } else {
            setBookingDetails(null);
          }
        }}
      />

      <button
        disabled={!bookingDetails || isBooked}
        onClick={() => {
          bookings.push({
            expertId: expert.id,
            date: bookingDetails.date.toDateString(),
            slot: bookingDetails.slot,
          });

          setIsBooked(true);
          console.log("Current bookings:", bookings);
        }}
        style={{ marginTop: "20px" }}
      >
        {isBooked ? "Session Booked" : "Book Session"}
      </button>

      {isBooked && bookingDetails && (
        <p style={{ color: "green" }}>
          ✅ Session booked for{" "}
          {bookingDetails.date.toDateString()} at{" "}
          {bookingDetails.slot}
        </p>
      )}

      {isBooked && (
        <div style={{ marginTop: "10px" }}>
          <button
            disabled={!loggedIn}
            onClick={() => navigate(`/session/${expert.id}`)}
          >
            Join Session
          </button>

          {!loggedIn && (
            <>
              <p style={{ color: "red" }}>
                Please login to join the session
              </p>
              <button onClick={() => navigate("/login")}>Login</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ExpertProfile;
