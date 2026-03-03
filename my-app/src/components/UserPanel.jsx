import { useAppContext } from "../context/AppContext";
import { useState } from "react";

const UserPanel = () => {
  const { state, dispatch } = useAppContext();
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Update User</h2>
      <input
        type="text"
        placeholder="New user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={() =>
          dispatch({ type: "SET_USER", payload: name || state.user })
        }
      >
        Update
      </button>
    </div>
  );
};

export default UserPanel;