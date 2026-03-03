import { useGlobalContext } from "../context/GlobalContext";
import { useState } from "react";

const UserBox = () => {
  const { user, updateUser } = useGlobalContext();
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>User Section</h2>
      <p>Logged in as: {user}</p>

      <input
        type="text"
        placeholder="Change user name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={() => updateUser(input)}>Update User</button>
    </div>
  );
};

export default UserBox;