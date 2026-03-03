import Header from "./components/Header";
import UserPanel from "./components/UserPanel";
import Cart from "./components/Cart";
import ThemeSwitcher from "./components/ThemeSwitcher";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Header />
      <ThemeSwitcher />
      <UserPanel />
      <Cart />
    </div>
  );
};

export default App;