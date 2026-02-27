import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axiosClient.get(`/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "30px" }}>
      <Link to="/users" style={backBtn}>⬅ Back</Link>
      <h1>{user.name}</h1>
      <p>📧 {user.email}</p>
      <p>📍 {user.address.city}</p>
      <p>🏢 {user.company.name}</p>
    </div>
  );
}

const backBtn = {
  background: "#222",
  padding: "10px 15px",
  borderRadius: "8px",
  color: "white",
  textDecoration: "none",
};