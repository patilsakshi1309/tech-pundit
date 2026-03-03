import { experts } from "../services/experts";
import ExpertCard from "../components/ExpertCard";
import { Link } from "react-router-dom";


function ExpertList() {
  return (
    <div>
      <h2>Available Experts</h2>

<div
  style={{
    display: "flex",
    gap: "24px",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "stretch",
  }}
>
  {experts.map((expert) => (
    <ExpertCard key={expert.id} expert={expert} />
  ))}
</div>


    </div>
  );
}

export default ExpertList;

// import { experts } from "../services/experts";
// import ExpertCard from "../components/ExpertCard";
// import "../styles/experts.css";

// function ExpertList() {
//   return (
//     <div className="experts-page">
//       <h2 className="experts-title">Available Experts</h2>

//       <div className="experts-container">
//         {experts.map((expert) => (
//           <ExpertCard key={expert.id} expert={expert} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default ExpertList;
