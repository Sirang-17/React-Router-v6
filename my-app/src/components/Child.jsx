import { useContext } from "react";
import UserContext from "../context/UserContext";
import SuperChild from "./SuperChild";

function Child() {

  const { message, changeMessage } = useContext(UserContext);

  return (
    <div>

      <h2>Child Component</h2>
      <p>{message}</p>

      <button onClick={() => changeMessage("Message updated by Child")}>
        Send Data To Parent
      </button>

      <SuperChild />

    </div>
  );
}

export default Child;