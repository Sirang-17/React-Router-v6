import { Outlet, Link } from "react-router-dom";

function AnalyticsHome() {
  return (
    <div>
      <h3>Analytics Page</h3>
      <nav>
        <Link to="sales">Sales</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default AnalyticsHome;