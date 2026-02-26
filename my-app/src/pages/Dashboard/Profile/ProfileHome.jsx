import { Outlet, Link } from "react-router-dom";

function ProfileHome() {
  return (
    <div>
      <h3>Profile Page</h3>
      <nav>
        <Link to="settings">Settings</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default ProfileHome;