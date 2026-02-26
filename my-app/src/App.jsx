import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

import DashboardHome from "./pages/Dashboard/DashboardHome";
import ProfileHome from "./pages/Dashboard/Profile/ProfileHome";
import ProfileSettings from "./pages/Dashboard/Profile/ProfileSettings";
import AnalyticsHome from "./pages/Dashboard/Analytics/AnalyticsHome";
import Sales from "./pages/Dashboard/Analytics/Sales";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="dashboard" element={<DashboardHome />}>
            <Route path="profile" element={<ProfileHome />}>
              <Route path="settings" element={<ProfileSettings />} />
            </Route>
            <Route path="analytics" element={<AnalyticsHome />}>
              <Route path="sales" element={<Sales />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;