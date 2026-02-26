import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 30 }}>
      <h1>User Profile</h1>
      <p>Email: user@gmail.com</p>

      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}

export default Profile;