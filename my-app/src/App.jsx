// App.jsx
import { useState } from "react";

export default function App() {
  // 1️⃣ List of data
  const [list, setList] = useState([
    { id: 1, name: "Ali", email: "ali@gmail.com", age: 25 },
    { id: 2, name: "Sara", email: "sara@gmail.com", age: 28 },
    { id: 3, name: "John", email: "john@gmail.com", age: 30 },
  ]);

  // 2️⃣ Selected item
  const [selectedItem, setSelectedItem] = useState(null);

  // Handle click on table row
  const handleSelect = (item) => {
    setSelectedItem(item);
  };

  // Handle input change in the detail form
  const handleChange = (e) => {
    setSelectedItem({
      ...selectedItem,
      [e.target.name]: e.target.value,
    });
  };

  // Optional: Save changes back to the list
  const handleSave = () => {
    const updatedList = list.map((item) =>
      item.id === selectedItem.id ? selectedItem : item
    );
    setList(updatedList);
    alert("Changes saved!");
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "20px",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      {/* Left: Table */}
      <div style={{ flex: 1 }}>
        <h2>Users Table</h2>
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr style={{ background: "#eee" }}>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item) => (
              <tr
                key={item.id}
                onClick={() => handleSelect(item)}
                style={{
                  cursor: "pointer",
                  background:
                    selectedItem?.id === item.id ? "#d3f0ff" : "white",
                }}
              >
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Right: Detail Form */}
      <div style={{ flex: 1 }}>
        <h2>Detail Form</h2>
        {selectedItem ? (
          <div>
            <label>
              Name: <br />
              <input
                type="text"
                name="name"
                value={selectedItem.name}
                onChange={handleChange}
                style={{ width: "100%", marginBottom: "10px", padding: "6px" }}
              />
            </label>
            <br />
            <label>
              Email: <br />
              <input
                type="email"
                name="email"
                value={selectedItem.email}
                onChange={handleChange}
                style={{ width: "100%", marginBottom: "10px", padding: "6px" }}
              />
            </label>
            <br />
            <label>
              Age: <br />
              <input
                type="number"
                name="age"
                value={selectedItem.age}
                onChange={handleChange}
                style={{ width: "100%", marginBottom: "10px", padding: "6px" }}
              />
            </label>
            <br />
            <button onClick={handleSave} style={{ padding: "8px 16px" }}>
              Save Changes
            </button>
          </div>
        ) : (
          <p>Select a row from the table to see details.</p>
        )}
      </div>
    </div>
  );
}