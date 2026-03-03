import { createContext, useContext, useReducer, useEffect } from "react";

// ----------------------------------------------
// INITIAL STATE
// ----------------------------------------------
const initialState = {
  user: "John Doe",
  theme: "light",
  cart: [],
};

// ----------------------------------------------
// REDUCER (All global actions)
// ----------------------------------------------
function reducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };

    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };

    case "ADD_TO_CART":
      return { ...state, cart: [...state.cart, action.payload] };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item, index) => index !== action.payload),
      };

    default:
      return state;
  }
}

// ----------------------------------------------
// CREATE CONTEXT
// ----------------------------------------------
const AppContext = createContext();

// ----------------------------------------------
// PROVIDER
// ----------------------------------------------
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    // Load from localStorage
    const saved = localStorage.getItem("app_state");
    return saved ? JSON.parse(saved) : initialState;
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("app_state", JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom Hook to Use Context
export const useAppContext = () => useContext(AppContext);