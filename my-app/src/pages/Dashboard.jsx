import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Welcome to Dashboard</h1>
      <button onClick={() => navigate("/profile")}>Go to Profile</button>
      <br/><br/>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;