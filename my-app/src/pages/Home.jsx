import { Navigate } from "react-router-dom";

export default function Home() {
  // Redirect to /users automatically
  return <Navigate to="/users" replace />;
}