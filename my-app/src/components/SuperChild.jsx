import { useContext } from "react";
import UserContext from "../context/UserContext";

function SuperChild() {

  const { message, changeMessage } = useContext(UserContext);

  return (
    <div>

      <h3>Super Child Component</h3>

      <p>{message}</p>

      <button onClick={() => changeMessage("Updated by SuperChild")}>
        Update Parent From SuperChild
      </button>

    </div>
  );
}

export default SuperChild;