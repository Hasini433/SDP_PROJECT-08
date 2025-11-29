import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Default demo users
  const defaultUsers = [
    { username: "admin123", password: "adminpass", role: "admin" },
    { username: "citizen123", password: "citizenpass", role: "citizen" },
    { username: "politician123", password: "politicianpass", role: "politician" },
    { username: "moderator123", password: "moderatorpass", role: "moderator" },
  ];

  // Get stored users + default users
  const getUsers = () => {
    const storedUsers = JSON.parse(localStorage.getItem("users"));
    if (storedUsers && Array.isArray(storedUsers)) {
      return [...defaultUsers, ...storedUsers];
    }
    return defaultUsers;
  };

  // Login handler
  const handleLogin = () => {
    const users = getUsers();

    const foundUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (!foundUser) {
      alert("Invalid username or password!");
      return;
    }

    // Use string concatenation to avoid parser issues in some setups
    navigate("/" + foundUser.role);
  };

  // Signup handler
  const handleSignup = () => {
    const users = getUsers();

    if (!username || !password) {
      alert("All fields are required!");
      return;
    }

    if (users.some((u) => u.username === username)) {
      alert("Username already exists!");
      return;
    }

    const newUser = { username, password, role: "citizen" }; // Default new users as "citizen"
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    alert("Signup successful! Please login.");
    setIsSignup(false);
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">{isSignup ? "Sign Up" : "Login"}</h1>

        <input
          type="text"
          placeholder="Enter Username"
          className="login-input"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="login-input"
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isSignup ? (
          <>
            <button className="login-btn" onClick={handleLogin}>Login</button>
            <p className="switch-text">
              Don't have an account?{" "}
              <span className="switch-link" onClick={() => setIsSignup(true)}>
                Sign up
              </span>
            </p>
          </>
        ) : (
          <>
            <button className="login-btn" onClick={handleSignup}>Sign Up</button>
            <p className="switch-text">
              Already have an account?{" "}
              <span className="switch-link" onClick={() => setIsSignup(false)}>
                Login
              </span>
            </p>
          </>
        )}

        {!isSignup && (
          <div className="creds-box">
            <h3>Demo Credentials</h3>
            <ul>
              <li>Admin — admin123 / adminpass</li>
              <li>Citizen — citizen123 / citizenpass</li>
              <li>Politician — politician123 / politicianpass</li>
              <li>Moderator — moderator123 / moderatorpass</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;