import { Link } from "react-router-dom";

function Home() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];

  return (
    <div>
      <h1>Home Page</h1>
      <h3>User List</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/user/${user.id}`}>Go to {user.name}'s Page</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;