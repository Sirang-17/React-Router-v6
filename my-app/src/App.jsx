import Header from "./components/Header";
import UserBox from "./components/UserBox";
import CartBox from "./components/CartBox";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Header />
      <hr />
      <UserBox />
      <hr />
      <CartBox />
    </div>
  );
};

export default App;