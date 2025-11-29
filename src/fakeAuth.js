// Demo user database (frontend only)
export const users = [
  {
    username: "admin123",
    password: "adminpass",
    role: "admin",
  },
  {
    username: "citizen123",
    password: "citizenpass",
    role: "citizen",
  },
  {
    username: "politician123",
    password: "politicianpass",
    role: "politician",
  },
  {
    username: "moderator123",
    password: "moderatorpass",
    role: "moderator",
  },
];

// Function to validate login
export function authenticate(username, password) {
  return users.find(
    (u) => u.username === username && u.password === password
  );
}