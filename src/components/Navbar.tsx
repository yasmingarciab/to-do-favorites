import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
    position: "fixed",      
    top: 0,
    left: 0,
    right: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between", 
    padding: "0.75rem 2rem",
    backgroundColor: "#333",   
    color: "#fff",             
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)", 
    zIndex: 1000,              
    gap: "1rem"
  }}>
      <Link to="/home" style={{ color: "#fff", textDecoration: "none", transition: "color 0.2s" }}
   onMouseEnter={e => (e.currentTarget.style.color = "#f39c12")}
   onMouseLeave={e => (e.currentTarget.style.color = "#fff")}>Home</Link>
   <Link to="/favorites" style={{ color: "#fff", textDecoration: "none", transition: "color 0.2s" }}
   onMouseEnter={e => (e.currentTarget.style.color = "#f39c12")}
   onMouseLeave={e => (e.currentTarget.style.color = "#fff")}>Favorites</Link>
    </nav>
  );
}