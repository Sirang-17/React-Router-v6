import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function User() {
  const { id } = useParams(); // Get dynamic param
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Fetch user data based on ID
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, [id]);

  if (!user) return <p>Loading or user not found...</p>;

  return (
    <div>
      <h2>User Detail</h2>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}

export default User;