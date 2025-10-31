import { useNavigate } from "react-router-dom";
import "../App.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>My Project</h2>
      {localStorage.getItem("loggedIn") && (
        <button 
  onClick={handleLogout}   // ✅ This makes logout work again
  style={{
    background: "white",
    color: "#0e0f0fff",
    padding: "8px 22px",
    borderRadius: "50px",
    border: "2px solid white",
    fontWeight: "600",
    transition: "0.3s",
    cursor: "pointer"
  }}
  onMouseOver={(e) => {
    e.target.style.background = "#ef8bc8ff";
    e.target.style.color = "white";
  }}
  onMouseOut={(e) => {
    e.target.style.background = "white";
    e.target.style.color = "#ee87bcff";
  }}
>
  Logout
</button>

      )}
    </div>
  );
}

export default Navbar;
