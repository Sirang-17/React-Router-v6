import React, { useState } from "react";

const EditUserForm = ({ user, onUpdate, onClose }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onUpdate(user.id, formData);
    onClose(); // Close form after update
  };

  return (
    <div style={{ marginTop: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
      <h2>Edit User: {user.name}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginTop: "1rem" }}>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginTop: "1rem" }}>
          <button type="submit">Update</button>
          <button type="button" onClick={onClose} style={{ marginLeft: "1rem" }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUserForm;