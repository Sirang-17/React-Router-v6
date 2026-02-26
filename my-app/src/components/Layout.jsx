import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Deep Nested Routing App</h1>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/dashboard/profile">Profile</Link> |{" "}
        <Link to="/dashboard/profile/settings">Profile Settings</Link> |{" "}
        <Link to="/dashboard/analytics">Analytics</Link> |{" "}
        <Link to="/dashboard/analytics/sales">Sales</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default Layout;