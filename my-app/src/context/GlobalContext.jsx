import { createContext, useContext, useState } from "react";

// 1️⃣ Create context
const GlobalContext = createContext();

// 2️⃣ Provider component
export const GlobalProvider = ({ children }) => {
  // ===== Global States ===== //
  const [user, setUser] = useState("John Doe");
  const [theme, setTheme] = useState("light");
  const [cart, setCart] = useState([]);

  // ===== Global Functions ===== //

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Update user
  const updateUser = (name) => {
    setUser(name);
  };

  // Add item to cart
  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  return (
    <GlobalContext.Provider
      value={{
        user,
        theme,
        cart,
        toggleTheme,
        updateUser,
        addToCart,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

// 3️⃣ Custom hook
export const useGlobalContext = () => useContext(GlobalContext);