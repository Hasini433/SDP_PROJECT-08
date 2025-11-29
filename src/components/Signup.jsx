import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!role || !name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // Save user in localStorage (temporary storage)
    const newUser = { role, name, email, password };
    localStorage.setItem("signupUser", JSON.stringify(newUser));

    alert("Signup Successful! Please Login.");

    navigate("/"); // redirect to login page
  };

  return (
    <div className="login-box">
      <h2>Sign Up</h2>

      <form onSubmit={handleSignup}>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Create Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="">-- Select Your Role --</option>
          <option value="citizen">Citizen</option>
          <option value="politician">Politician</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
        </select>

        <button type="submit">Create Account</button>
      </form>

      <p>
        Already have an account? <a href="/">Login</a>
      </p>
    </div>
  );
}