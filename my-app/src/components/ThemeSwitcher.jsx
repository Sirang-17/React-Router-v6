import { useAppContext } from "../context/AppContext";

const ThemeSwitcher = () => {
  const { state, dispatch } = useAppContext();

  return (
    <div>
      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme (current: {state.theme})
      </button>
    </div>
  );
};

export default ThemeSwitcher;