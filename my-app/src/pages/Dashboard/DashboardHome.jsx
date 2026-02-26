import { Outlet, Link } from "react-router-dom";

function DashboardHome() {
  return (
    <div>
      <h2>Dashboard Home</h2>
      <nav>
        <Link to="profile">Profile</Link> |{" "}
        <Link to="analytics">Analytics</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default DashboardHome;