import { useGlobalContext } from "../context/GlobalContext";

const Header = () => {
  const { theme, toggleTheme } = useGlobalContext();

  return (
    <header>
      <h1>Context API Full Example</h1>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
};

export default Header;