import { useAppContext } from "../context/AppContext";

const Header = () => {
  const { state } = useAppContext();

  return (
    <header>
      <h1>Real Context API Example</h1>
      <p>Current User: {state.user}</p>
      <p>Theme: {state.theme}</p>
    </header>
  );
};

export default Header;