import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function Users() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await axiosClient.get("/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Users Dashboard</h1>
      <Link to="/users/create" style={btn}>+ Create User</Link>

      <div style={grid}>
        {users.map((user) => (
          <div key={user.id} style={card}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <Link to={`/users/${user.id}`} style={btnSmall}>View</Link>
              <Link to={`/users/${user.id}/edit`} style={btnSmall}>Edit</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
  marginTop: "20px",
};

const card = {
  background: "#111",
  color: "white",
  padding: "20px",
  borderRadius: "12px",
};

const btn = {
  background: "blue",
  color: "white",
  padding: "10px 15px",
  borderRadius: "8px",
  textDecoration: "none",
};

const btnSmall = {
  background: "#333",
  color: "white",
  padding: "5px 10px",
  borderRadius: "6px",
  textDecoration: "none",
};