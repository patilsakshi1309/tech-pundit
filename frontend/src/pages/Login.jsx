// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { users } from "../services/users";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     const foundUser = users.find((u) => u.email === email);

//     if (!foundUser) {
//       setError("Invalid email. Please use a test email.");
//       return;
//     }

    
//     localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

//     // Redirect to home
//     navigate("/");
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "100px auto", textAlign: "center" }}>
//       <h2>Login</h2>

//       <input
//         type="email"
//         placeholder="Enter email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
//       />

//       <button
//         onClick={handleLogin}
//         style={{
//           width: "100%",
//           padding: "8px",
//           backgroundColor: "#4CAF50",
//           color: "white",
//           border: "none",
//           cursor: "pointer",
//         }}
//       >
//         Login
//       </button>

//       {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

//       <p style={{ marginTop: "20px", fontSize: "14px", color: "#555" }}>
//         Test logins:<br />
//         user@test.com<br />
//         expert@test.com
//       </p>
//     </div>
//   );
// }

// export default Login;


//AFTER CODE : while applying the jwt authentication
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {

//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const response = await fetch("http://localhost:5000/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message);
//         return;
//       }

//       // ✅ STORE JWT + USER INFO
//       localStorage.setItem("authToken", data.token);
//       localStorage.setItem("email", data.email);
//       localStorage.setItem("role", data.role);

//       navigate("/");
//     } catch (err) {
//       setError("Server error");
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>

//       <input
//         type="email"
//         placeholder="Enter email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <button onClick={handleLogin}>Login</button>

//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </div>
//   );
// }

// export default Login;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });

//       if (!res.ok) {
//         setError("Invalid login");
//         return;
//       }

//       const data = await res.json();

//       // ✅ STORE ONLY TOKEN
//       localStorage.setItem("token", data.token);

//       navigate("/");
//     } catch {
//       setError("Server error");
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>

//       <input
//         type="email"
//         placeholder="Enter email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />

//       <button onClick={handleLogin}>Login</button>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <p>Test users:</p>
//       <p>expert@test.com</p>
//       <p>user@test.com</p>
//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        setError("Invalid login");
        return;
      }

      const data = await res.json();

      // ✅ STORE ONLY TOKEN
      localStorage.setItem("token", data.token);

      navigate("/");
    } catch {
      setError("Server error");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>Test users:</p>
      <p>expert@test.com</p>
      <p>user@test.com</p>
    </div>
  );
}

export default Login;

