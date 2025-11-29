import { NavLink } from "react-router-dom";
import "../styles.css";

export default function Navbar() {
  return (
    <nav style={{ padding: "12px", background: "#003566", display: "flex", gap: "15px" }}>
      
      <NavLink 
        to="/" 
        className="nav-item"
        style={{ color: "white" }}
      >
        Login
      </NavLink>

      <NavLink 
        to="/signup" 
        className="nav-item"
        style={{ color: "white" }}
      >
        Signup
      </NavLink>

      <NavLink 
        to="/citizen" 
        className="nav-item"
        style={{ color: "white" }}
      >
        Citizen
      </NavLink>

      <NavLink 
        to="/politician" 
        className="nav-item"
        style={{ color: "white" }}
      >
        Politician
      </NavLink>

      <NavLink 
        to="/moderator" 
        className="nav-item"
        style={{ color: "white" }}
      >
        Moderator
      </NavLink>

      <NavLink 
        to="/admin" 
        className="nav-item"
        style={{ color: "white" }}
      >
        Admin
      </NavLink>

    </nav>
  );
}