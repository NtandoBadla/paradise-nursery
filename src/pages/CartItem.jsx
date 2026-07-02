import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import { removeItem, updateQuantity } from "../redux/CartSlice";

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleIncrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1,
      })
    );
  };

  return (
    <>
      <Navbar />

      <div className="cart-container">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <h2>Your cart is empty.</h2>
        ) : (
          <>
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>Unit Price: R{item.price}</p>

                  <p>Total: R{item.price * item.quantity}</p>

                  <div className="quantity-buttons">
                    <button onClick={() => handleDecrease(item)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => handleIncrease(item)}>
                      +
                    </button>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      dispatch(removeItem(item.id))
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            <h2>Total Amount: R{totalAmount}</h2>

            <div className="cart-actions">
              <button
                onClick={() => alert("Checkout Coming Soon")}
              >
                Checkout
              </button>

              <Link to="/products">
                <button>Continue Shopping</button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default CartItem;