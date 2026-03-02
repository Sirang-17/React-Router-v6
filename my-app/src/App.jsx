import React, { useState, useEffect } from "react";
import EditUserForm from "./components/EditUserForm";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // Fetch initial users
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users") // Sample API
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // Handle user update
  const handleUpdateUser = async (id, updatedUser) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      const data = await response.json();

      // Update state locally
      setUsers(users.map(user => (user.id === id ? data : user)));
      alert("User updated successfully!");
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Update Users with PUT Method</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} ({user.email}){" "}
            <button onClick={() => setSelectedUser(user)}>Edit</button>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <EditUserForm
          user={selectedUser}
          onUpdate={handleUpdateUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

export default App;