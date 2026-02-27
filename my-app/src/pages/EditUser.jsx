import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    axiosClient.get(`/users/${id}`).then(res => setForm({ name: res.data.name, email: res.data.email }));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axiosClient.put(`/users/${id}`, form);
    navigate("/users");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Edit User</h1>
      <form style={formStyle} onSubmit={handleUpdate}>
        <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} style={input} />
        <input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} style={input} />
        <button style={submitBtn}>Update</button>
      </form>
    </div>
  );
}

const formStyle = { display: "flex", flexDirection: "column", gap: "15px", width: "300px" };
const input = { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" };
const submitBtn = { padding: "10px", background: "green", color: "white", borderRadius: "6px", border: "none", cursor: "pointer" };