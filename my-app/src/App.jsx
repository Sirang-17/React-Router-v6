import { useState } from "react";
import UserContext from "./context/UserContext";
import Child from "./components/Child";

function App() {

  const [message, setMessage] = useState("Hello from Parent");

  const changeMessage = (data) => {
    setMessage(data);
  };

  return (
    <UserContext.Provider value={{ message, changeMessage }}>
      
      <div>
        <h1>Parent Component</h1>
        <p>{message}</p>

        <Child />

      </div>

    </UserContext.Provider>
  );
}

export default App;