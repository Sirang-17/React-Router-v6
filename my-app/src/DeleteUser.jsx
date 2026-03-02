import React, { useState } from "react";

const DeleteUser = () => {
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!userId) {
      setError("User ID is required!");
      return;
    }

    setError("");
    setLoading(true);
    setResponseMsg("");

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userId}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setResponseMsg(`User with ID ${userId} deleted successfully.`);
      } else {
        setError("Failed to delete user.");
      }
    } catch (err) {
      setError("Network error while deleting.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "Arial" }}>
      <h2>Delete User (DELETE Method)</h2>

      <input
        type="number"
        placeholder="Enter User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
      />

      <button
        onClick={handleDelete}
        style={{ padding: "10px 20px", width: "100%" }}
      >
        {loading ? "Deleting..." : "Delete User"}
      </button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
      {responseMsg && (
        <p style={{ color: "green", marginTop: "10px" }}>{responseMsg}</p>
      )}
    </div>
  );
};

export default DeleteUser;