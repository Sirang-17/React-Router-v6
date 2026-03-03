import { useState, useEffect } from "react";

function UserForm({ selectedUser, onUpdate }) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    role: ""
  });

  // Fill form when a row is clicked
  useEffect(() => {
    if (selectedUser) {
      setForm(selectedUser);
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(form);
  };

  return (
    <div style={{ width: "300px", padding: "20px", border: "1px solid gray" }}>
      <h2>Update User</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        /> <br /><br />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        /> <br /><br />

        <input
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
        /> <br /><br />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default UserForm;