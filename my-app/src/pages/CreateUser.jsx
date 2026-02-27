import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function CreateUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axiosClient.post("/users", form);
    navigate("/users");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Create User</h1>
      <form style={formStyle} onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} style={input} />
        <input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} style={input} />
        <button style={submitBtn}>Create</button>
      </form>
    </div>
  );
}

const formStyle = { display: "flex", flexDirection: "column", gap: "15px", width: "300px" };
const input = { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" };
const submitBtn = { padding: "10px", background: "blue", color: "white", borderRadius: "6px", border: "none", cursor: "pointer" };