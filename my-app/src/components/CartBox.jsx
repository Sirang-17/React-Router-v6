import { useGlobalContext } from "../context/GlobalContext";

const CartBox = () => {
  const { cart, addToCart } = useGlobalContext();

  return (
    <div>
      <h2>Cart Section</h2>
      <button onClick={() => addToCart("Apple")}>Add Apple</button>
      <button onClick={() => addToCart("Banana")}>Add Banana</button>

      <h3>Cart Items:</h3>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default CartBox;