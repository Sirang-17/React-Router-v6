import { useNavigate } from "react-router-dom";

export default function NavigationDemo() {
  const navigate = useNavigate();

  // Navigation through function
  const goToLogin = () => {
    alert("Navigating to Login Page...");
    navigate("/login");
  };

  const goToProfile = () => {
    alert("Navigating to Profile Page...");
    navigate("/profile");
  };

  return (
    <div style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
      <h2>React Router v6 Navigation Project</h2>

      {/* Navigation on Click */}
      <button onClick={() => navigate("/about")}>
        Go to About (Click Navigation)
      </button>

      <button onClick={() => navigate("/contact")} style={{ marginLeft: "10px" }}>
        Go to Contact (Click Navigation)
      </button>

      <hr />

      {/* Navigation on Function Call */}
      <button onClick={goToLogin}>
        Go to Login (Function Navigation)
      </button>

      <button onClick={goToProfile} style={{ marginLeft: "10px" }}>
        Go to Profile (Function Navigation)
      </button>
    </div>
  );
}