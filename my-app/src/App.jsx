import { useState } from "react";
import UserTable from "./UserTable";
import UserForm from "./UserForm";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "John", email: "john@mail.com", role: "Admin" },
    { id: 2, name: "Sara", email: "sara@mail.com", role: "Editor" },
  ]);

  const [selectedUser, setSelectedUser] = useState(null);

  // Update user
  const handleUpdate = (updatedUser) => {
    setUsers(
      users.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setSelectedUser(null); // Close form after update
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <UserTable users={users} onSelect={setSelectedUser} />
      <UserForm selectedUser={selectedUser} onUpdate={handleUpdate} />
    </div>
  );
}

export default App;