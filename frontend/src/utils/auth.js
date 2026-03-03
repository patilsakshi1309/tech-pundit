// import { jwtDecode } from "jwt-decode";

// export function getUserFromToken() {
//   const token = localStorage.getItem("token");
//   if (!token) return null;

//   try {
//     return jwtDecode(token); // { email, role, iat, exp }
//   } catch (err) {
//     console.error("Invalid token", err);
//     return null;
//   }
// }

// export function isLoggedIn() {
//   return !!localStorage.getItem("token");
// }

// export function logout() {
//   localStorage.removeItem("token");
// }


import { jwtDecode } from "jwt-decode";

export function getUserFromToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return jwtDecode(token); // { email, role, iat, exp }
  } catch {
    return null;
  }
}

export function getToken() {
  return localStorage.getItem("token");
}


export function isLoggedIn() {
  return !!localStorage.getItem("token");
}

export function logout() {
  localStorage.removeItem("token");
}
