import { useAppContext } from "../context/AppContext";

const Cart = () => {
  const { state, dispatch } = useAppContext();

  return (
    <div>
      <h2>Cart Items</h2>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_TO_CART",
            payload: "Apple",
          })
        }
      >
        Add Apple
      </button>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_TO_CART",
            payload: "Banana",
          })
        }
      >
        Add Banana
      </button>

      <ul>
        {state.cart.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: index })
              }
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Cart;