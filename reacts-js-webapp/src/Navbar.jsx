import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* Active Link using CLASS NAME */}
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? "link active" : "link"}
      >
        Home
      </NavLink>

      {/* Active Link using STYLE */}
      <NavLink
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? "green" : "black",
          fontWeight: isActive ? "bold" : "normal",
        })}
        className="link"
      >
        About
      </NavLink>

      {/* Active Link using CLASS NAME */}
      <NavLink 
        to="/contact" 
        className={({ isActive }) => isActive ? "link active" : "link"}
      >
        Contact
      </NavLink>

    </nav>
  );
}