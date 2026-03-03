// function ExpertCard({ expert }) {
//   return (
//     <div style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "12px" }}>
//       <h3>{expert.name}</h3>
//       <p><strong>Role:</strong> {expert.role}</p>
//       <p><strong>Experience:</strong> {expert.experience}</p>

//       <p><strong>Available Slot:</strong> {expert.slots[0]}</p>

//       <button>View Profile</button>
//     </div>
//   );
// }

// export default ExpertCard;




// import { useNavigate } from "react-router-dom";

// function ExpertCard({ expert }) {
//   const navigate = useNavigate();

//   return (
// <div
//   style={{
//     border: "1px solid #ddd",
//     padding: "16px",
//     width: "220px",        // ✅ controlled width
//     borderRadius: "10px",
//     backgroundColor: "#fff",
//   }}
// >

//       <h3>{expert.name}</h3>
//       <p><strong>Role:</strong> {expert.role}</p>
//       <p><strong>Experience:</strong> {expert.experience}</p>
//       <p><strong>Available Slot:</strong> {expert.slots?.[0]}</p>

//       <button
//         onClick={() => navigate(`/expert/${expert.id}`)}
//         style={{ marginTop: "10px" }}
//       >
//         View Profile
//       </button>
//     </div>
//   );
// }

// export default ExpertCard;

// 


// function ExpertCard({ expert }) {
//   return (
//     <div className="expert-card">
//       {/* Header */}
//       <h3>{expert.name}</h3>
//       <p>{expert.role}</p>

//       {/* Body */}
//       <p>
//         <strong>Experience:</strong> {expert.experience} years
//       </p>
//       <p>
//         <strong>Available Slot:</strong> {expert.slot}
//       </p>

//       <button className="view-btn">View Profile</button>
//     </div>
//   );
// }

// export default ExpertCard;


// import { useNavigate } from "react-router-dom";

// function ExpertCard({ expert }) {
//   const navigate = useNavigate();

//   const handleViewProfile = () => {
//     navigate(`/experts/${expert.id}`);
//   };

//   return (
//     <div className="expert-card">
//       <div className="card-header">
//         <div className="avatar">
//           {expert.name.charAt(0)}
//         </div>

//         <div className="expert-info">
//           <h3 className="expert-name">{expert.name}</h3>
//           <span className="role-badge">{expert.role}</span>
//         </div>
//       </div>

//       <div className="card-body">
//         <p>
//           <strong>Experience:</strong>{" "}
//           <span>{expert.experience} years</span>
//         </p>

//         <p>
//           <strong>Available Slot:</strong>{" "}
//           <span className="slot">{expert.slot}</span>
//         </p>
//       </div>

//       <button className="view-btn" onClick={handleViewProfile}>
//         View Profile
//       </button>
//     </div>
//   );
// }

// export default ExpertCard;









import { useNavigate } from "react-router-dom";

function ExpertCard({ expert }) {
  const navigate = useNavigate();

  return (
    <div className="expert-card">
      <h3>{expert.name}</h3>
      <p>{expert.role}</p>

      <p><strong>Experience:</strong> {expert.experience} years</p>
      <p><strong>Available Slot:</strong> {expert.slot}</p>

      <button
        className="view-btn"
        onClick={() => navigate(`/expert/${expert.id}`)}
      >
        View Profile
      </button>
    </div>
  );
}

export default ExpertCard;
